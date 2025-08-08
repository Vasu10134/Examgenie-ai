// React and Router imports
import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

// UI Components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// Icons
import { 
  ArrowLeft, 
  ArrowRight,
  Flag,
  Eye,
  EyeOff,
  Pause,
  LogOut
} from "lucide-react";

// API and Types
import { 
  getCurrentExamSession, 
  ExamSessionData, 
  QuestionStatus, 
  StartExamRequest, 
  navigateToQuestion, 
  NavigationRequest, 
  submitExam, 
  SubmitExamRequest, 
  autoSaveExam, 
  AutoSaveRequest, 
  resumeExamSession, 
  ResumeExamRequest, 
  pauseExamSession, 
  PauseExamRequest 
} from "@/utils/api";

// Components
import SectionSelector from "@/components/SectionSelector";

// Types and Interfaces
interface LocationState {
  examId: string;
  examData?: {
    _id: string;
    name: string;
    description: string;
    durationMinutes: number;
    totalQuestions: number;
    difficulty: string;
    category: string;
  };
  userId?: string;
  examDetailsId?: string;
  examPaperId?: string;
}

interface TestSection {
  id: string;
  name: string;
  timeLimit: number; // in seconds
  questions: number[];
  isCompleted: boolean;
}

// Constants
const DEFAULT_EXAM_PAPER_ID = "689089a78c0b480245d54a43";
const AUTO_SAVE_INTERVAL_MS = 60000; // 1 minute
const HEARTBEAT_INTERVAL_MS = 12000; // 12 seconds
const CRITICAL_TIME_THRESHOLD = 300; // 5 minutes
const MAX_HEARTBEAT_FAILURES = 5; // Maximum allowed consecutive failures
const MIN_HEARTBEAT_INTERVAL = 10000; // Minimum allowed interval (10 seconds)
const MAX_HEARTBEAT_INTERVAL = 30000; // Maximum allowed interval (30 seconds)


// Helper Functions
const getUserIdFromStorage = (): string | null => {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      return user._id;
    } catch {
      return null;
    }
  }
  return null;
};

const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const getTimerColorClass = (seconds: number): string => {
  if (seconds < 60) return 'text-destructive animate-pulse font-bold';
  if (seconds < CRITICAL_TIME_THRESHOLD) return 'text-destructive';
  if (seconds < 600) return 'text-warning';
  return 'text-foreground';
};


const TestInterface = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  
  // Extract state from location
  const { 
    examId: stateExamId, 
    examData, 
    userId: stateUserId, 
    examDetailsId: stateExamDetailsId, 
    examPaperId: stateExamPaperId 
  } = (location.state as LocationState) || {};

  // Determine user ID from state or localStorage
  const userId = stateUserId || getUserIdFromStorage();

  console.log("🚀 ~ :53 ~ TestInterface ~ userId:", userId)

  
  // Determine exam identifiers
  const examDetailsId = stateExamDetailsId || stateExamId || id;
  const examPaperId = stateExamPaperId || DEFAULT_EXAM_PAPER_ID;
  const examId = stateExamId || id;

  // Fallback exam data if not provided
  const examInfoData = examData || {
    _id: DEFAULT_EXAM_PAPER_ID,
    name: "Default Exam",
    description: "Default exam for testing",
    durationMinutes: 60,
    totalQuestions: 50,
    difficulty: "medium",
    category: "general"
  };

  // Debug logging
  console.log("🚀 TestInterface Debug Info:", {
    userId,
    examDetailsId,
    examPaperId,
    examInfoData
  });

  // State Management
  // Session state
  const [examSession, setExamSession] = useState<ExamSessionData | null>(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [isResuming, setIsResuming] = useState(false);
  
  // Question state
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [navigationLoading, setNavigationLoading] = useState(false);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [showExplanation, setShowExplanation] = useState(false);
  
  // Timing state
  const [timeLeft, setTimeLeft] = useState(examInfoData?.durationMinutes * 60 || 3600);
  const [displayTime, setDisplayTime] = useState(examInfoData?.durationMinutes * 60 || 3600);
  
  // Section-based test state
  const [currentSection, setCurrentSection] = useState(0);
  const [sectionTimeLeft, setSectionTimeLeft] = useState<{ [key: number]: number }>({});
  const [displaySectionTime, setDisplaySectionTime] = useState<{ [key: number]: number }>({});
  const [isTestSectionBased, setIsTestSectionBased] = useState(false);
  const [testSections, setTestSections] = useState<TestSection[]>([]);
  
  // Auto-save and tracking state
  const [visitedQuestions, setVisitedQuestions] = useState<Set<number>>(new Set());
  const [questionTimeSpent, setQuestionTimeSpent] = useState<{ [key: string]: number }>({});
  const [autoSaveInterval, setAutoSaveInterval] = useState<NodeJS.Timeout | null>(null);
  const [heartbeatInterval, setHeartbeatInterval] = useState<NodeJS.Timeout | null>(null);
  const [lastHeartbeat, setLastHeartbeat] = useState<number>(Date.now());
  
  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [heartbeatFailures, setHeartbeatFailures] = useState(0);
  const [lastHeartbeatTimestamp, setLastHeartbeatTimestamp] = useState<number>(Date.now());
  const [suspiciousActivity, setSuspiciousActivity] = useState(false);
  const [showSectionSelector, setShowSectionSelector] = useState(false);
  const [sectionSelectLoading, setSectionSelectLoading] = useState(false);
  const [isSectionTransitioning, setIsSectionTransitioning] = useState(false);

  // Current question data reference
  const currentQuestionData = examSession?.currentQuestion?.question;

  // Utility Functions
  /**
   * Converts selected option text to option letter (A, B, C, D)
   * Used for API communication which expects letter format
   */
  const getOptionLetter = (selectedOptionText: string): string => {
    if (!selectedOptionText || !currentQuestionData?.options) return '';
    
    const optionIndex = currentQuestionData.options.findIndex(option => option === selectedOptionText);
    if (optionIndex === -1) return '';
    
    return String.fromCharCode(65 + optionIndex); // 65 is ASCII for 'A'
  };

  /**
   * Converts option letter (A, B, C, D) to option text
   * Used to display previously selected options from API response
   */
  const getOptionText = (selectedOptionLetter: string, options: string[]): string => {
    if (!selectedOptionLetter || !options?.length) return '';
    
    const optionIndex = selectedOptionLetter.charCodeAt(0) - 65; // 65 is ASCII for 'A'
    if (optionIndex < 0 || optionIndex >= options.length) return '';
    
    return options[optionIndex];
  };

  /**
   * Checks if a question has been answered by the user
   * Uses both API questionsStatus and local state for accurate determination
   */
  const isQuestionAnswered = (questionIndex: number): boolean => {
    // Check local state first (most current)
    const hasLocalAnswer = answers.hasOwnProperty(questionIndex) && 
                           answers[questionIndex] && 
                           answers[questionIndex].trim() !== '';
    
    // Check API status as backup
    const questionStatus = examSession?.questionsStatus?.find(
      status => status.questionIndex === questionIndex
    );
    const hasApiAnswer = questionStatus?.hasAnswer || false;
    
    return hasLocalAnswer || hasApiAnswer;
  };

  /**
   * Performs automatic saving of current progress
   * Saves current question response, navigation state, and time tracking data
   */
  const performAutoSave = async () => {
    if (!examSession?.sessionId || !currentQuestionData) return;
    
    try {
      const currentTimeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
      const updatedTimeSpent = {
        ...questionTimeSpent,
        [`question_${currentQuestion}`]: currentTimeSpent
      };
      
      const autoSaveRequest: AutoSaveRequest = {
        sessionId: examSession.sessionId,
        currentResponses: [{
          questionId: currentQuestionData?.question_id || '',
          selectedOption: answers[currentQuestion] || '',
          isMarkedForReview: flaggedQuestions.has(currentQuestion),
          timeSpent: currentTimeSpent
        }],
        navigationState: {
          currentQuestionIndex: currentQuestion,
          visitedQuestions: Array.from(visitedQuestions)
        },
        timeSpentData: updatedTimeSpent
      };
      
      const response = await autoSaveExam(autoSaveRequest);
      console.log('Auto-save completed successfully');
      
      // Handle section time expiry from auto-save response
      if (!response.success && response.error && response.action === 'auto_submit_section') {
        console.log('Auto-save indicates section time expired:', response.error);
        moveToNextSection();
      }
    } catch (error) {
      console.error('Auto-save failed:', error);
      
      // Handle section time expiry from error response
      if (error.response?.data?.action === 'auto_submit_section') {
        console.log('Auto-save error indicates section time expired:', error.response.data.error);
        moveToNextSection();
      }
    }
  };

  /**
   * Loads exam interface with session data from API
   * Initializes all state variables based on current or resumed session
   */
  const loadExamInterface = (sessionData: any) => {
    setExamSession(sessionData);
    
    // Check if this is a section-based exam that needs section selection
    if (sessionData.timingType === 'section-based' && sessionData.timing?.sections) {
      const hasActiveSection = sessionData.timing.sections.some((s: any) => s.isActive);
      const hasCurrentQuestion = sessionData.currentQuestion?.question;
      
      // Show section selector if no section is active and no current question
      if (!hasActiveSection && !hasCurrentQuestion) {
        setShowSectionSelector(true);
        return;
      }
    }
    
    setCurrentQuestion(sessionData.currentQuestion?.index || 0);
    setQuestionStartTime(Date.now());
    
    // Initialize navigation state from session data
    if (sessionData.progress && sessionData.navigation) {
      if (sessionData.navigation.visitedQuestions) {
        setVisitedQuestions(new Set(sessionData.navigation.visitedQuestions));
      }
      
      if (sessionData.navigation.bookmarkedQuestions) {
        setFlaggedQuestions(new Set(sessionData.navigation.bookmarkedQuestions));
      }
      
      // Load current question's answer if available
      if (sessionData.currentQuestion.userResponse?.selectedOption && sessionData.currentQuestion.question?.options) {
        const selectedOptionLetter = sessionData.currentQuestion.userResponse.selectedOption;
        const selectedOptionText = getOptionText(selectedOptionLetter, sessionData.currentQuestion.question.options);
        if (selectedOptionText) {
          setAnswers(prev => ({
            ...prev,
            [sessionData.currentQuestion.index]: selectedOptionText
          }));
        }
      }
    }

    // Initialize answers and flags from questionsStatus (API source of truth)
    if (sessionData.questionsStatus && Array.isArray(sessionData.questionsStatus)) {
      const answersFromStatus: { [key: number]: string } = {};
      const flaggedFromStatus: number[] = [];
      
      sessionData.questionsStatus.forEach((status: QuestionStatus) => {
        if (status.hasAnswer && status.selectedOption) {
          // For current question, we have access to options directly
          if (sessionData.currentQuestion?.index === status.questionIndex && sessionData.currentQuestion?.question?.options) {
            const selectedOptionText = getOptionText(status.selectedOption, sessionData.currentQuestion.question.options);
            if (selectedOptionText) {
              answersFromStatus[status.questionIndex] = selectedOptionText;
            }
          } else {
            // For other questions, we'll need to convert when we navigate to them
            // Store the letter format for now
            answersFromStatus[status.questionIndex] = status.selectedOption;
          }
        }
        if (status.isMarkedForReview) {
          flaggedFromStatus.push(status.questionIndex);
        }
      });
      
      setAnswers(answersFromStatus);
      if (flaggedFromStatus.length > 0) {
        setFlaggedQuestions(new Set(flaggedFromStatus));
      }
    }
    
    // Initialize timing configuration
    if (sessionData.timingType === 'section-based' && sessionData.timing.sections) {
      initializeSectionBasedTest(sessionData);
    } else if (sessionData.timing.overall) {
      setTimeLeft(sessionData.timing.overall.remainingSeconds);
      setDisplayTime(sessionData.timing.overall.remainingSeconds);
    }
  };

  /**
   * Initializes section-based test configuration
   * Converts API section data to internal TestSection format
   */
  const initializeSectionBasedTest = (sessionData: any) => {
    setIsTestSectionBased(true);
    
    // Convert API sections to TestSection format
    const apiSections = sessionData.timing.sections.map((section: any, index: number) => ({
      id: section.sectionId,
      name: section.name,
      timeLimit: section.durationMinutes * 60,
      questions: Array.from(
        { length: Math.ceil(sessionData.totalQuestions / sessionData.timing.sections!.length) }, 
        (_, i) => index * Math.ceil(sessionData.totalQuestions / sessionData.timing.sections!.length) + i
      ).filter((q: number) => q < sessionData.totalQuestions),
      isCompleted: section.status === 'completed'
    }));
    
    setTestSections(apiSections);
    
    // Initialize section timers
    const initialSectionTimes: { [key: number]: number } = {};
    const initialDisplayTimes: { [key: number]: number } = {};
    sessionData.timing.sections.forEach((section: any, index: number) => {
      initialSectionTimes[index] = section.remainingSeconds;
      initialDisplayTimes[index] = section.remainingSeconds;
    });
    setSectionTimeLeft(initialSectionTimes);
    setDisplaySectionTime(initialDisplayTimes);
    
    // Set active section
    const activeSectionIndex = sessionData.timing.sections.findIndex((s: any) => s.isActive);
    if (activeSectionIndex !== -1) {
      setCurrentSection(activeSectionIndex);
    }
  };

  // Session Initialization Effect
  useEffect(() => {
    /**
     * Initializes or resumes an exam session
     * Handles both new sessions and resuming paused sessions
     */
    const initializeExamSession = async () => {
      console.log('🚀 InitializeExamSession - userId:', userId, 'examDetailsId:', examDetailsId, 'examPaperId:', examPaperId);
      
      if (userId && examDetailsId && examPaperId) {
        setSessionLoading(true);
        setSessionError(null);
        
        try {
          const request: StartExamRequest = {
            userId,
            examDetailsId,
            examPaperId
          };
          
          console.log('🚀 Starting exam session with request:', request);
          const response = await fetch('https://examgenie-backend.onrender.com/api/paper/start', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(request)
          });

          const data = await response.json();

          if (response.status === 409) {
            // Session already active - check if it needs to be resumed or is already active
            console.log('Session already active:', data.data.sessionId);
            
            const currentSessionResponse = await getCurrentExamSession(userId, examDetailsId);
            
            if (currentSessionResponse.success) {
              // Check if the session is paused and needs to be resumed
              const sessionData = currentSessionResponse.data;
              
              if (sessionData.status === 'paused') {
                console.log('Session is paused, attempting to resume...');
                
                const resumeRequest: ResumeExamRequest = {
                  sessionId: sessionData.sessionId
                };
                
                try {
                  const resumeResponse = await resumeExamSession(resumeRequest);
                  
                  if (resumeResponse.success) {
                    // Load the resumed session
                    loadExamInterface(resumeResponse.data);
                    setIsResuming(true);
                    console.log('Session resumed successfully');
                  } else {
                    throw new Error(resumeResponse.message || 'Failed to resume session');
                  }
                } catch (resumeError) {
                  console.error('Error resuming session:', resumeError);
                  // Fall back to current session if resume fails
                  loadExamInterface(sessionData);
                  setIsResuming(true);
                }
              } else {
                // Session is already active, load it directly
                loadExamInterface(sessionData);
                setIsResuming(true);
              }
            }
          } else if (data.success) {
            // New session started successfully
            loadExamInterface(data.data);
            setIsResuming(false);
          } else {
            throw new Error(data.error || 'Failed to start exam session');
          }
          
        } catch (error) {
          console.error('Error initializing exam session:', error);
          setSessionError(error instanceof Error ? error.message : 'Failed to start exam session');
        } finally {
          setSessionLoading(false);
        }
      } else {
        console.warn('🚀 Missing required parameters - userId:', userId, 'examDetailsId:', examDetailsId, 'examPaperId:', examPaperId);
      }
    };
    
    initializeExamSession();
  }, [userId, examDetailsId, examPaperId]);
  
  // Section-based test initialization is now handled only by the API response in the exam session initialization above

  // Enhanced heartbeat function with security validation
  const performHeartbeat = async () => {
    if (!examSession?.sessionId) return;
    
    // Security: Validate heartbeat interval
    const now = Date.now();
    const actualInterval = now - lastHeartbeatTimestamp;
    
    if (actualInterval < MIN_HEARTBEAT_INTERVAL - 1000) {
      console.warn('Suspicious heartbeat frequency detected');
      setSuspiciousActivity(true);
      return;
    }
    
    if (actualInterval > MAX_HEARTBEAT_INTERVAL + 5000) {
      console.warn('Heartbeat interval too large, possible tampering');
    }
    
    try {
      const timeSinceLastHeartbeat = Math.floor(actualInterval / 1000);
      
      setLastHeartbeatTimestamp(now);
      
      const heartbeatRequest = {
        sessionId: examSession.sessionId,
        currentQuestionIndex: currentQuestion,
        timeSpentOnCurrent: timeSinceLastHeartbeat,
        timestamp: now,
        tabVisible: isTabVisible,
        clientTime: new Date().toISOString()
      };
      
      const response = await fetch('https://examgenie-backend.onrender.com/api/paper/heartbeat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(heartbeatRequest)
      });
      
      const data = await response.json();
      
      if (data.success) {
        setLastHeartbeat(Date.now());
        
        if (data.status === 'in_progress') {
          // Only validate session - don't sync time, let timer run normally
          setHeartbeatFailures(0);
          console.log('Heartbeat validation successful - timer continues running normally');
          
          // Check if section time expired (remainingTime is 0 for section-based tests)
          if (isTestSectionBased && data.remainingTime === 0) {
            console.log('Heartbeat indicates section time expired, moving to next section');
            moveToNextSection();
          } else if (!isTestSectionBased && data.remainingTime === 0) {
            console.log('Heartbeat indicates exam time expired, auto-submitting test');
            submitTest('auto_submitted');
          }
        } else if (data.status === 'auto_submitted') {
          // Handle auto-submit from backend
          if (data.action === 'auto_submit_section') {
            console.log('Backend indicates section auto-submitted, moving to next section');
            moveToNextSection();
          } else {
            submitTest('auto_submitted');
          }
        } else if (data.status === 'completed') {
          // Session already completed
          navigate('/dashboard', { 
            state: { 
              message: 'Your exam session has been completed.' 
            } 
          });
        }
      } else {
        console.error('Heartbeat failed:', data.error);
        if (data.error === 'Session not found') {
          navigate('/dashboard', { 
            state: { 
              message: 'Your exam session was not found. Please restart the exam.' 
            } 
          });
        } else if (data.action === 'choose_next_section' && data.expired_section) {
          // Check if the expired section matches the current section
          const currentSectionName = testSections[currentSection]?.name;
          const expiredSectionName = data.expired_section;
          
          console.log('Heartbeat error - expired section:', expiredSectionName, 'current section:', currentSectionName);
          
          // Only move to next section if the expired section is actually the current section
          if (currentSectionName && currentSectionName.includes(expiredSectionName)) {
            console.log('Current section has expired, moving to next section');
            moveToNextSection();
          } else {
            console.log('Expired section is not the current section, staying in current section');
          }
        }
      }
    } catch (error) {
      console.error('Heartbeat error:', error);
      setHeartbeatFailures(prev => {
        const newFailures = prev + 1;
        
        if (newFailures >= MAX_HEARTBEAT_FAILURES) {
          console.error('Maximum heartbeat failures reached - potential security issue');
          setSuspiciousActivity(true);
          
          // Force session validation
          if (examSession?.sessionId) {
            console.log('Forcing session validation due to heartbeat failures');
          }
        } else if (newFailures >= 3) {
          console.warn(`Multiple heartbeat failures detected (${newFailures}/${MAX_HEARTBEAT_FAILURES})`);
        }
        
        return newFailures;
      });
    }
  };
  
  // Heartbeat interval effect
  useEffect(() => {
    if (examSession?.sessionId) {
      // Perform initial heartbeat
      performHeartbeat();
      
      // Set up heartbeat interval
      const interval = setInterval(performHeartbeat, HEARTBEAT_INTERVAL_MS);
      setHeartbeatInterval(interval);
      
      return () => {
        if (interval) {
          clearInterval(interval);
        }
      };
    }
  }, [examSession?.sessionId, currentQuestion, currentSection, isTestSectionBased, testSections]);

  // Auto-save interval effect
  useEffect(() => {
    if (examSession?.sessionId) {
      // Set up auto-save interval
      const interval = setInterval(() => {
        performAutoSave();
      }, AUTO_SAVE_INTERVAL_MS);
      
      setAutoSaveInterval(interval);
      
      return () => {
        if (interval) {
          clearInterval(interval);
        }
      };
    }
  }, [examSession?.sessionId, currentQuestion, answers, flaggedQuestions, questionStartTime]);

  // Normal timer countdown effect - runs independently
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (examSession?.sessionId && !isTestSectionBased && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          const newTime = prev - 1;
          setDisplayTime(newTime);
          return newTime;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [examSession?.sessionId, isTestSectionBased]);

  // Section timer countdown effect - runs independently
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (examSession?.sessionId && isTestSectionBased && sectionTimeLeft[currentSection] > 0) {
      interval = setInterval(() => {
        setSectionTimeLeft(prev => {
          const newTime = prev[currentSection] - 1;
          const updatedTimes = {
            ...prev,
            [currentSection]: newTime
          };
          
          setDisplaySectionTime(prevDisplay => ({
            ...prevDisplay,
            [currentSection]: newTime
          }));
          
          // Auto-move to next section when current section time reaches 0
          if (newTime <= 0 && !isSectionTransitioning) {
            console.log(`Section ${currentSection} time expired, moving to next section`);
            setTimeout(() => moveToNextSection(), 100); // Small delay to ensure state updates
          }
          
          return updatedTimes;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [examSession?.sessionId, isTestSectionBased, currentSection, isSectionTransitioning]);

  // Tab visibility detection for security
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
      
      if (document.hidden) {
        console.log('Tab hidden - pausing client-side timer');
      } else {
        console.log('Tab visible - resuming and syncing with backend');
        // Force immediate heartbeat when tab becomes visible
        if (examSession?.sessionId) {
          performHeartbeat();
        }
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [examSession?.sessionId]);

  // Track visited questions
  useEffect(() => {
    if (currentQuestion !== undefined) {
      setVisitedQuestions(prev => new Set([...prev, currentQuestion]));
    }
  }, [currentQuestion]);

  // Update time spent when question changes
  useEffect(() => {
    if (currentQuestion !== undefined) {
      const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
      if (timeSpent > 0) {
        setQuestionTimeSpent(prev => ({
          ...prev,
          [`question_${currentQuestion}`]: timeSpent
        }));
      }
    }
  }, [currentQuestion, questionStartTime]);


  const handleAnswerSelect = (answer: string) => {
    setAnswers({ ...answers, [currentQuestion]: answer });
  };

  const toggleFlag = () => {
    const newFlagged = new Set(flaggedQuestions);
    if (newFlagged.has(currentQuestion)) {
      newFlagged.delete(currentQuestion);
    } else {
      newFlagged.add(currentQuestion);
    }
    setFlaggedQuestions(newFlagged);
  };


  /**
   * Gets the next available section index
   * Returns null if current section is the last one
   */
  const getNextSectionIndex = (): number | null => {
    return currentSection < testSections.length - 1 ? currentSection + 1 : null;
  };

  /**
   * Automatically moves to the next section when current section time expires
   * If it's the last section, submits the test
   */
  const moveToNextSection = () => {
    // Prevent multiple simultaneous transitions
    if (isSectionTransitioning) {
      console.log('Section transition already in progress, skipping');
      return;
    }
    
    const nextSectionIndex = getNextSectionIndex();
    
    if (nextSectionIndex !== null) {
      // Check if we're already at the target section
      if (currentSection === nextSectionIndex) {
        console.log('Already at target section, skipping transition');
        return;
      }
      
      setIsSectionTransitioning(true);
      
      // Move to next section
      setCurrentSection(nextSectionIndex);
      setCurrentQuestion(testSections[nextSectionIndex].questions[0]);
      setShowExplanation(false);
      setQuestionStartTime(Date.now());
      
      console.log(`Auto-moved to section ${nextSectionIndex + 1}: ${testSections[nextSectionIndex].name}`);
      
      // Reset transition flag after state updates
      setTimeout(() => {
        setIsSectionTransitioning(false);
      }, 500);
    } else {
      // Last section - auto submit test
      console.log('Last section completed, auto-submitting test');
      submitTest('auto_submitted');
    }
  };

  /**
   * Switches to a different section in section-based tests
   * Prevents navigation to previous sections and future sections until current section time expires
   */
  const switchToSection = (sectionIndex: number) => {
    // Prevent navigation if transition is already in progress
    if (isSectionTransitioning) {
      console.log('Section transition in progress, cannot switch manually');
      return;
    }
    
    if (sectionIndex < testSections.length) {
      // Prevent navigation to previous sections
      if (sectionIndex < currentSection) {
        console.log('Navigation to previous sections is not allowed');
        return;
      }
      
      // Check if already at target section
      if (sectionIndex === currentSection) {
        console.log('Already at target section');
        return;
      }
      
      // Prevent navigation to future sections unless current section time has expired
      if (sectionIndex > currentSection) {
        const currentSectionTimeRemaining = sectionTimeLeft[currentSection] || 0;
        if (currentSectionTimeRemaining > 0) {
          console.log('Cannot navigate to future sections until current section time expires');
          return;
        }
      }
      
      setIsSectionTransitioning(true);
      
      // Allow navigation to current section or future sections (only if time expired)
      setCurrentSection(sectionIndex);
      setCurrentQuestion(testSections[sectionIndex].questions[0]);
      setShowExplanation(false);
      setQuestionStartTime(Date.now());
      
      // Reset transition flag after state updates
      setTimeout(() => {
        setIsSectionTransitioning(false);
      }, 500);
    }
  };

  /**
   * Gets the list of questions for the current section or all questions
   * Used for navigation and progress tracking
   */
  const getCurrentSectionQuestions = (): number[] => {
    if (isTestSectionBased && testSections[currentSection]) {
      return testSections[currentSection].questions;
    }
    return Array.from({ length: examSession?.totalQuestions || 0 }, (_, i) => i);
  };

  // Navigation Functions
  /**
   * Navigates to a specific question by index
   * Handles API communication and state updates
   */
  const navigateToSpecificQuestion = async (targetQuestionIndex: number) => {
    if (!examSession?.sessionId || navigationLoading) return;
    
    // Validate question belongs to current section for section-based tests
    if (isTestSectionBased) {
      const currentSectionData = testSections[currentSection];
      if (!currentSectionData?.questions.includes(targetQuestionIndex)) {
        return; // Question not in current section
      }
    }
    
    setNavigationLoading(true);
    const timeSpentOnCurrent = Math.floor((Date.now() - questionStartTime) / 1000);
    
    try {
      const navigationRequest: NavigationRequest = {
        sessionId: examSession.sessionId,
        questionIndex: targetQuestionIndex,
        timeSpentOnCurrent,
        currentQuestionId: currentQuestionData?.question_id || '',
        selectedOption: getOptionLetter(answers[currentQuestion] || '')
      };
      
      const response = await navigateToQuestion(navigationRequest);
      
      if (response.success) {
        updateExamSessionAfterNavigation(response.data);
      }
    } catch (error) {
      console.error('Navigation error:', error);
    } finally {
      setNavigationLoading(false);
    }
  };

  /**
   * Updates exam session state after successful navigation
   */
  const updateExamSessionAfterNavigation = (responseData: any) => {
    setExamSession(prev => prev ? {
      ...prev,
      currentQuestion: {
        index: responseData.questionIndex,
        question: responseData.question,
        sectionId: responseData.navigation.currentSectionId,
        userResponse: responseData.userResponse
      }
    } : null);
    
    setCurrentQuestion(responseData.questionIndex);
    setShowExplanation(false);
    setQuestionStartTime(Date.now());
    
    // Load the selected option if available
    if (responseData.userResponse?.selectedOption && responseData.question?.options) {
      const selectedOptionLetter = responseData.userResponse.selectedOption;
      const selectedOptionText = getOptionText(selectedOptionLetter, responseData.question.options);
      if (selectedOptionText) {
        setAnswers(prev => ({
          ...prev,
          [responseData.questionIndex]: selectedOptionText
        }));
      }
    } else {
      // Clear any previous answer for this question if no response from API
      setAnswers(prev => {
        const newAnswers = { ...prev };
        delete newAnswers[responseData.questionIndex];
        return newAnswers;
      });
    }
    
    // Update timing if provided
    if (responseData.timing?.remainingTime) {
      if (isTestSectionBased) {
        const activeSectionIndex = testSections.findIndex(s => s.id === responseData.navigation.currentSectionId);
        if (activeSectionIndex !== -1) {
          setSectionTimeLeft(prev => ({
            ...prev,
            [activeSectionIndex]: responseData.timing.remainingTime
          }));
        }
      } else {
        setTimeLeft(responseData.timing.remainingTime);
      }
    }
  };


  /**
   * Navigates to the next question in sequence
   * Respects section boundaries for section-based tests
   */
  const navigateToNextQuestion = async () => {
    if (!examSession?.sessionId || navigationLoading) return;
    
    const nextQuestionIndex = getNextQuestionIndex();
    if (nextQuestionIndex === null) return;
    
    await performNavigation(nextQuestionIndex);
  };

  /**
   * Gets the index of the next question, respecting section boundaries
   */
  const getNextQuestionIndex = (): number | null => {
    if (isTestSectionBased) {
      const currentSectionData = testSections[currentSection];
      if (currentSectionData) {
        const currentIndexInSection = currentSectionData.questions.indexOf(currentQuestion);
        if (currentIndexInSection < currentSectionData.questions.length - 1) {
          return currentSectionData.questions[currentIndexInSection + 1];
        }
      }
      return null;
    } else {
      return currentQuestion < (examSession?.totalQuestions || 0) - 1 ? currentQuestion + 1 : null;
    }
  };

  /**
   * Navigates to the previous question in sequence
   * Respects section boundaries for section-based tests
   */
  const navigateToPreviousQuestion = async () => {
    if (!examSession?.sessionId || navigationLoading) return;
    
    const previousQuestionIndex = getPreviousQuestionIndex();
    if (previousQuestionIndex === null) return;
    
    await performNavigation(previousQuestionIndex);
  };

  /**
   * Gets the index of the previous question, respecting section boundaries
   */
  const getPreviousQuestionIndex = (): number | null => {
    if (isTestSectionBased) {
      const currentSectionData = testSections[currentSection];
      if (currentSectionData) {
        const currentIndexInSection = currentSectionData.questions.indexOf(currentQuestion);
        if (currentIndexInSection > 0) {
          return currentSectionData.questions[currentIndexInSection - 1];
        }
      }
      return null;
    } else {
      return currentQuestion > 0 ? currentQuestion - 1 : null;
    }
  };

  /**
   * Performs the actual navigation request to the API
   */
  const performNavigation = async (targetIndex: number) => {
    setNavigationLoading(true);
    const timeSpentOnCurrent = Math.floor((Date.now() - questionStartTime) / 1000);
    
    try {
      const navigationRequest: NavigationRequest = {
        sessionId: examSession!.sessionId,
        questionIndex: targetIndex,
        timeSpentOnCurrent,
        currentQuestionId: currentQuestionData?.question_id || '',
        selectedOption: getOptionLetter(answers[currentQuestion] || '')
      };
      
      const response = await navigateToQuestion(navigationRequest);
      
      if (response.success) {
        updateExamSessionAfterNavigation(response.data);
      }
    } catch (error) {
      console.error('Navigation error:', error);
    } finally {
      setNavigationLoading(false);
    }
  };

  const submitTest = async (submissionType: 'user_submitted' | 'auto_submitted' = 'user_submitted') => {
    if (!examSession?.sessionId) {
      console.error("No session ID available for submission");
      return;
    }

    // Clean up intervals before submitting
    if (autoSaveInterval) {
      clearInterval(autoSaveInterval);
      setAutoSaveInterval(null);
    }
    if (heartbeatInterval) {
      clearInterval(heartbeatInterval);
      setHeartbeatInterval(null);
    }

    setIsSubmitting(true);
    
    try {
      console.log("Submitting test with answers:", answers);
      
      const request: SubmitExamRequest = {
        sessionId: examSession.sessionId,
        submissionType
      };
      
      const response = await submitExam(request);
      
      if (response.success) {
        console.log("Exam submitted successfully:", response);
        
        if (response.message === "Exam already submitted") {
          console.warn("Exam was already submitted previously");
        }
        
        navigate('/dashboard', { 
          state: { 
            submissionResult: response.data 
          } 
        });
      } else {
        console.error("Failed to submit exam:", response.message);
        alert(`Failed to submit exam: ${response.message || 'Unknown error'}`);
      }
      
    } catch (error: any) {
      console.error("Error submitting exam:", error);
      
      if (error.message?.includes('Session not found')) {
        alert('Exam session not found. Please restart the exam.');
        navigate('/dashboard');
      } else if (error.message?.includes('Failed to submit exam')) {
        alert('Failed to submit exam due to server error. Please try again.');
      } else {
        alert(`An error occurred while submitting: ${error.message || 'Unknown error'}`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePauseExam = async () => {
    if (!examSession?.sessionId) return;
    
    try {
      // Perform auto-save before pausing
      await performAutoSave();
      
      // Call pause API
      const pauseRequest: PauseExamRequest = {
        sessionId: examSession.sessionId
      };
      
      const response = await pauseExamSession(pauseRequest);
      
      if (response.success) {
        // Clear intervals
        if (autoSaveInterval) {
          clearInterval(autoSaveInterval);
          setAutoSaveInterval(null);
        }
        if (heartbeatInterval) {
          clearInterval(heartbeatInterval);
          setHeartbeatInterval(null);
        }
        
        // Navigate to dashboard
        navigate('/dashboard', { 
          state: { 
            message: 'Exam paused successfully. You can resume it later from your dashboard.',
            sessionId: examSession.sessionId
          } 
        });
      } else {
        throw new Error(response.message || 'Failed to pause exam');
      }
    } catch (error) {
      console.error('Error pausing exam:', error);
      alert('Failed to pause exam. Please try again.');
    }
  };

  const handleQuitExam = async () => {
    if (!examSession?.sessionId) return;
    
    try {
      // Submit the exam as user_submitted
      await submitTest('user_submitted');
    } catch (error) {
      console.error('Error quitting exam:', error);
      alert('Failed to quit exam. Please try again.');
    }
  };

  const handleSectionSelect = async (sectionId: string) => {
    if (!examSession?.sessionId) return;
    
    setSectionSelectLoading(true);
    
    try {
      // Call API to activate the selected section
      const response = await fetch('https://examgenie-backend.onrender.com/api/paper/select-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          sessionId: examSession.sessionId,
          sectionId: sectionId
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Update exam session with new data
        const updatedSession = {
          ...examSession,
          currentQuestion: data.data.currentQuestion,
          timing: data.data.timing
        };
        
        // Hide section selector and load the exam interface
        setShowSectionSelector(false);
        loadExamInterface(updatedSession);
      } else {
        throw new Error(data.message || 'Failed to select section');
      }
    } catch (error) {
      console.error('Error selecting section:', error);
      alert('Failed to select section. Please try again.');
    } finally {
      setSectionSelectLoading(false);
    }
  };

  const handleExitClick = () => {
    setShowExitDialog(true);
  };

  const progress = isTestSectionBased 
    ? ((getCurrentSectionQuestions().indexOf(currentQuestion) + 1) / getCurrentSectionQuestions().length) * 100 
    : ((currentQuestion + 1) / (examSession?.totalQuestions || 1)) * 100;
    
  const answeredCount = isTestSectionBased
    ? getCurrentSectionQuestions().filter(q => isQuestionAnswered(q)).length
    : (examSession?.questionsStatus?.filter(status => status.hasAnswer).length || Object.keys(answers).length);

  // handleSectionSelect function removed - API provides fixed section order

  // Show loading state while initializing session
  if (sessionLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Card className="w-96 shadow-card">
          <CardContent className="p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">
              {isResuming ? 'Resuming Exam Session' : 'Starting Exam Session'}
            </h3>
            <p className="text-muted-foreground">
              {isResuming 
                ? 'Restoring your previous session...' 
                : 'Please wait while we initialize your exam...'
              }
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show error state if session initialization failed
  if (sessionError) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Card className="w-96 shadow-card">
          <CardContent className="p-6 text-center">
            <div className="text-destructive mb-4">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Failed to Start Exam</h3>
            <p className="text-muted-foreground mb-4">{sessionError}</p>
            <Button onClick={() => navigate('/dashboard')} variant="outline">
              Return to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Redirect back if no exam session found
  if (!examSession && !sessionLoading && !sessionError) {
    console.error("Exam session not found for ID:", examId);
    navigate('/dashboard');
    return null;
  }

  // Show section selector if needed
  if (showSectionSelector && examSession?.timing?.sections) {
    return (
      <SectionSelector
        sections={examSession.timing.sections}
        onSectionSelect={handleSectionSelect}
        isLoading={sectionSelectLoading}
        examTitle={examSession.examTitle || examInfoData.name}
        totalQuestions={examSession.totalQuestions || 0}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-border p-3 sm:p-4 md:p-6 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 sm:gap-4 min-w-0 flex-1">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleExitClick}
                className="shrink-0 px-3 py-2 text-sm sm:text-base"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="ml-1 hidden xs:inline sm:text-sm">Exit</span>
              </Button>
              <div className="min-w-0 flex-1">
                <h1 className="text-sm sm:text-base md:text-lg font-semibold text-foreground truncate">
                  {examInfoData?.name || 'Test'}
                </h1>
                <p className="text-xs text-muted-foreground">
                  {(examInfoData?.difficulty || 'medium').toUpperCase()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 md:gap-6 shrink-0">
              {isTestSectionBased && (
                <div className="text-center hidden sm:block">
                  <div className="text-xs text-muted-foreground">Section</div>
                  <div className="text-sm font-bold text-foreground">
                    {testSections[currentSection]?.name.split(' ')[0] || 'Section'}
                  </div>
                </div>
              )}
              <div className="text-center relative min-w-0">
                <div className="text-xs text-muted-foreground">
                  {isTestSectionBased ? 'Section Time' : 'Time'}
                </div>
                <div className={`text-sm sm:text-base md:text-lg font-bold transition-all duration-300 ${
                  getTimerColorClass(isTestSectionBased ? displaySectionTime[currentSection] || 0 : displayTime)
                }`}>
                  {formatTime(isTestSectionBased ? displaySectionTime[currentSection] || 0 : displayTime)}
                </div>
                {/* Connection status indicator */}
                {heartbeatFailures > 0 && (
                  <div className={`absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-xs ${
                    suspiciousActivity || heartbeatFailures >= MAX_HEARTBEAT_FAILURES 
                      ? 'text-destructive animate-pulse' 
                      : heartbeatFailures >= 3 
                        ? 'text-destructive' 
                        : 'text-warning'
                  }`}>
                    {suspiciousActivity || heartbeatFailures >= MAX_HEARTBEAT_FAILURES 
                      ? '⚠️ Security Alert' 
                      : heartbeatFailures >= 3 
                        ? '⚠️ Connection Issues' 
                        : '📡 Syncing...'}
                  </div>
                )}
                {/* Tab visibility warning */}
                {!isTabVisible && (
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-warning">
                    ⏸️ Timer Paused
                  </div>
                )}
              </div>
              <div className="text-center min-w-0">
                <div className="text-xs text-muted-foreground">Progress</div>
                <div className="text-sm sm:text-base md:text-lg font-bold text-foreground">
                  {isTestSectionBased 
                    ? `${getCurrentSectionQuestions().indexOf(currentQuestion) + 1}/${getCurrentSectionQuestions().length}`
                    : `${currentQuestion + 1}/${examSession?.totalQuestions || 0}`
                  }
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 sm:mt-4">
            <Progress value={progress} className="h-2 md:h-2.5" />
          </div>

          {/* Section Navigation Tabs */}
          {isTestSectionBased && (
            <div className="mt-4 flex flex-wrap gap-1 sm:gap-2 justify-center overflow-x-auto">
              {testSections.map((section, index) => {
                const isPreviousSection = index < currentSection;
                const isCurrentSection = index === currentSection;
                const isFutureSection = index > currentSection;
                const currentSectionTimeRemaining = sectionTimeLeft[currentSection] || 0;
                const canAccessFutureSection = currentSectionTimeRemaining <= 0;
                const isDisabled = isPreviousSection || (isFutureSection && !canAccessFutureSection);
                
                return (
                  <Button
                    key={section.id}
                    variant={isCurrentSection ? "default" : "outline"}
                    size="sm"
                    onClick={() => !isDisabled ? switchToSection(index) : undefined}
                    disabled={isDisabled}
                    className={`text-xs px-2 sm:px-3 py-1 whitespace-nowrap ${
                      isCurrentSection 
                        ? 'bg-primary text-primary-foreground' 
                        : isDisabled
                          ? 'opacity-50 cursor-not-allowed bg-muted text-muted-foreground'
                          : ''
                    }`}
                  >
                    <span className="truncate max-w-[120px]">
                      {section.name.split(' ')[0]}
                    </span>
                    <Badge 
                      variant="secondary" 
                      className={`ml-2 text-xs h-4 px-1 ${
                        isDisabled ? 'bg-muted-foreground/20' : ''
                      }`}
                    >
                      {formatTime(displaySectionTime[index] || 0)}
                    </Badge>
                    {isPreviousSection && (
                      <span className="ml-1 text-xs opacity-75">✓</span>
                    )}
                    {isFutureSection && !canAccessFutureSection && (
                      <span className="ml-1 text-xs opacity-75">🔒</span>
                    )}
                  </Button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Question Navigation Panel - LEFT SIDE */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <Card className="shadow-md lg:sticky lg:top-24 border-0 sm:border">
              <CardHeader className="p-4 sm:p-6 pb-3">
                <CardTitle className="text-lg sm:text-xl">
                  {isTestSectionBased 
                    ? `${testSections[currentSection]?.name || 'Section'} Questions`
                    : 'All questions'
                  }
                </CardTitle>
                <CardDescription className="text-sm">
                  {answeredCount}/{isTestSectionBased ? getCurrentSectionQuestions().length : examSession?.totalQuestions || 0} answered
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <div className="space-y-2 max-h-[250px] sm:max-h-[350px] lg:max-h-[600px] overflow-y-auto scrollbar-thin">
                  {(isTestSectionBased ? getCurrentSectionQuestions() : Array.from({ length: examSession?.totalQuestions || 0 }, (_, i) => i)).map((questionIndex, displayIndex) => {
                    const questionData = { question: `Question ${questionIndex + 1}` };
                    const isAnswered = isQuestionAnswered(questionIndex);
                    const isFlagged = flaggedQuestions.has(questionIndex);
                    const isCurrent = questionIndex === currentQuestion;
                    const questionPreview = questionData.question.length > 40
                      ? questionData.question.substring(0, 40) + "..."
                      : questionData.question;

                    return (
                      <button
                        key={questionIndex}
                        onClick={() => navigateToSpecificQuestion(questionIndex)}
                        className={`w-full p-3 sm:p-4 text-left border rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${isCurrent
                          ? 'border-primary bg-primary/10 text-primary shadow-sm'
                          : isAnswered
                            ? 'border-success bg-success/5 text-foreground'
                            : 'border-border hover:border-primary/50 hover:bg-muted/50'
                          }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 w-6 h-6 rounded text-xs font-medium flex items-center justify-center shrink-0 ${isCurrent
                            ? 'bg-primary text-primary-foreground'
                            : isAnswered
                              ? 'bg-success text-success-foreground'
                              : 'bg-muted text-muted-foreground'
                            }`}>
                            {isTestSectionBased ? displayIndex + 1 : questionIndex + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-foreground mb-1">
                              Question {isTestSectionBased ? displayIndex + 1 : questionIndex + 1}
                            </div>
                            <div className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                              {questionPreview}
                            </div>
                          </div>
                          {isFlagged && (
                            <Flag className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Panel - RIGHT SIDE */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <Card className="shadow-md border-0 sm:border">
              <CardHeader className="p-4 sm:p-6 pb-4">
                <div className="flex items-center justify-between flex-wrap gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Badge variant="outline" className="text-sm">
                      Question {currentQuestion + 1}
                    </Badge>
                    <Badge className="text-sm">
                      {(currentQuestionData?.domain || 'General').toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowExplanation(!showExplanation)}
                      className="text-sm p-2 sm:p-3"
                    >
                      {showExplanation ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      <span className="hidden sm:ml-1 sm:inline">{showExplanation ? 'Hide' : 'Show'}</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={toggleFlag}
                      className={`p-2 sm:p-3 ${flaggedQuestions.has(currentQuestion) ? 'text-warning' : ''}`}
                    >
                      <Flag className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground mb-4 sm:mb-6 leading-relaxed">
                  {currentQuestionData?.question}
                </h3>

                {((currentQuestionData as any)?.type === 'multiple-choice' || currentQuestionData?.options) && (
                  <div className="space-y-3 sm:space-y-4">
                    {currentQuestionData.options.map((option, index) => {
                      // Check both full option text and letter format for selection
                      const currentAnswer = answers[currentQuestion];
                      const isSelectedByText = currentAnswer === option;
                      const isSelectedByLetter = currentAnswer === String.fromCharCode(65 + index); // A, B, C, D
                      const isSelected = isSelectedByText || isSelectedByLetter;
                      
                      return (
                        <button
                          key={index}
                          onClick={() => handleAnswerSelect(option)}
                          className={`w-full p-3 sm:p-4 text-left border rounded-lg transition-all duration-200 hover:scale-[1.01] ${isSelected
                            ? 'border-success bg-success/10 text-success shadow-sm'
                            : 'border-border hover:border-primary/50 hover:bg-muted/50'
                            }`}
                        >
                          <div className="flex items-center gap-3 sm:gap-4">
                            <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${isSelected ? 'border-success bg-success' : 'border-muted-foreground'
                              }`}>
                              {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                            <span className="text-sm sm:text-base text-foreground leading-relaxed">{option}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {showExplanation && (
                  <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-muted/50 rounded-lg border border-border">
                    <h4 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Explanation:</h4>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{(currentQuestionData as any)?.explanation}</p>
                  </div>
                )}

                <div className="flex items-center justify-between mt-6 sm:mt-8 gap-3">
                  <Button
                    variant="outline"
                    onClick={navigateToPreviousQuestion}
                    disabled={navigationLoading || (isTestSectionBased 
                      ? getCurrentSectionQuestions().indexOf(currentQuestion) === 0
                      : currentQuestion === 0)
                    }
                    className="flex items-center gap-1 sm:gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm sm:text-base">{navigationLoading ? 'Loading...' : 'Previous'}</span>
                  </Button>

                  {(isTestSectionBased 
                    ? (currentSection === testSections.length - 1 && getCurrentSectionQuestions().indexOf(currentQuestion) === getCurrentSectionQuestions().length - 1)
                    : currentQuestion === (examSession?.totalQuestions || 0) - 1
                  ) ? (
                    <Button 
                      variant="gradient" 
                      onClick={() => submitTest('user_submitted')} 
                      disabled={isSubmitting}
                      className="text-sm sm:text-base px-4 sm:px-6 md:px-8"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Test'}
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button 
                        onClick={navigateToNextQuestion} 
                        disabled={navigationLoading}
                        className="flex items-center gap-1 sm:gap-2"
                      >
                        <span className="text-sm sm:text-base">{navigationLoading ? 'Loading...' : 'Next'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                      {isTestSectionBased && getCurrentSectionQuestions().indexOf(currentQuestion) === getCurrentSectionQuestions().length - 1 && currentSection < testSections.length - 1 && (
                        <Button 
                          variant="outline" 
                          onClick={() => switchToSection(currentSection + 1)}
                          disabled={(sectionTimeLeft[currentSection] || 0) > 0}
                          className="flex items-center gap-1 sm:gap-2"
                        >
                          <span className="text-sm sm:text-base">
                            {(sectionTimeLeft[currentSection] || 0) > 0 ? 'Complete Section First' : 'Next Section'}
                          </span>
                          {(sectionTimeLeft[currentSection] || 0) > 0 ? (
                            <span className="text-xs opacity-75">🔒</span>
                          ) : (
                            <ArrowRight className="w-4 h-4" />
                          )}
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>

      {/* Exit Confirmation Dialog */}
      <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Exit Exam</AlertDialogTitle>
            <AlertDialogDescription>
              What would you like to do? You can pause the exam and resume it later, or quit and submit your current answers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handlePauseExam}
              className="flex items-center gap-2 bg-muted hover:bg-muted/80 text-muted-foreground"
            >
              <Pause className="w-4 h-4" />
              Pause Exam
            </AlertDialogAction>
            <AlertDialogAction
              onClick={handleQuitExam}
              className="flex items-center gap-2 bg-destructive hover:bg-destructive/90"
            >
              <LogOut className="w-4 h-4" />
              Quit & Submit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default TestInterface;