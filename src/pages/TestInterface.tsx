// React and Router imports
import { useState, useEffect, useCallback } from "react";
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
  PauseExamRequest,
  sectionTransition,
  SectionTransitionRequest,
  FocusEvent,
  Violation,
  reportFocusEvent,
  ReportFocusEventRequest,
  reportViolation,
  ReportViolationRequest,
  getSessionStatus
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
  isResuming?: boolean;
  mode?: 'exam' | 'practice';
  isPracticeMode?: boolean;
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
const HEARTBEAT_INTERVAL_MS = 15000; // 15 seconds - reduced frequency for better server performance
const CRITICAL_TIME_THRESHOLD = 300; // 5 minutes
const MAX_HEARTBEAT_FAILURES = 3; // Reduced for faster failure detection
const MIN_HEARTBEAT_INTERVAL = 12000; // Minimum allowed interval (12 seconds) - more lenient
const MAX_HEARTBEAT_INTERVAL = 60000; // Maximum allowed interval (60 seconds) - more lenient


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
  // Handle NaN, null, undefined, or negative values
  if (isNaN(seconds) || seconds == null || seconds < 0) {
    return '00:00:00';
  }
  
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
    examPaperId: stateExamPaperId,
    isResuming: stateIsResuming,
    mode: examMode,
    isPracticeMode: practiceMode 
  } = (location.state as LocationState) || {};

  // Determine user ID from state or localStorage
  const userId = stateUserId || getUserIdFromStorage();

  // Determine exam identifiers
  const examDetailsId = stateExamDetailsId || stateExamId || id;
  const examPaperId = stateExamPaperId || DEFAULT_EXAM_PAPER_ID;
  const examId = stateExamId || id;

  // Determine if this is practice mode
  const isPracticeMode = practiceMode || examMode === 'practice';
  
  // Debug log for practice mode detection
  console.log('🎭 Practice mode detection:', {
    practiceMode,
    examMode,
    isPracticeMode,
    locationState: location.state
  });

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

  // State Management
  // Session state
  const [examSession, setExamSession] = useState<ExamSessionData | null>(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [isResuming, setIsResuming] = useState(stateIsResuming || false);
  
  // Question state
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [navigationLoading, setNavigationLoading] = useState(false);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [showExplanation, setShowExplanation] = useState(false);
  
  // Timing state
  const [timeLeft, setTimeLeft] = useState(() => {
    const duration = (examInfoData?.durationMinutes && typeof examInfoData.durationMinutes === 'number') 
      ? examInfoData.durationMinutes * 60 
      : 3600;
    return duration;
  });
  const [displayTime, setDisplayTime] = useState(() => {
    const duration = (examInfoData?.durationMinutes && typeof examInfoData.durationMinutes === 'number') 
      ? examInfoData.durationMinutes * 60 
      : 3600;
    return duration;
  });
  const [overallTimeLeft, setOverallTimeLeft] = useState(() => {
    const duration = (examInfoData?.durationMinutes && typeof examInfoData.durationMinutes === 'number') 
      ? examInfoData.durationMinutes * 60 
      : 3600;
    return duration;
  });
  const [displayOverallTime, setDisplayOverallTime] = useState(() => {
    const duration = (examInfoData?.durationMinutes && typeof examInfoData.durationMinutes === 'number') 
      ? examInfoData.durationMinutes * 60 
      : 3600;
    return duration;
  });

  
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
  
  // New session tracking state
  const [focusEvents, setFocusEvents] = useState<FocusEvent[]>([]);
  const [violations, setViolations] = useState<Violation[]>([]);
  const [sessionMetadata, setSessionMetadata] = useState<any>(null);
  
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
  const [networkLatency, setNetworkLatency] = useState<number>(0);
  const [clockOffset, setClockOffset] = useState<number>(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showPauseModal, setShowPauseModal] = useState(false);
  
  // Security and monitoring state
  const [violationCount, setViolationCount] = useState<{ [key: string]: number }>({});
  const [lastFocusLostTime, setLastFocusLostTime] = useState<number | null>(null);
  const [totalPausedTime, setTotalPausedTime] = useState<number>(0);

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
   * Reports a violation to the backend
   */
  const handleViolation = useCallback(async (violationType: Violation['type'], details?: string, severity: Violation['severity'] = 'medium') => {
    if (!examSession?.sessionId || isPracticeMode) return;
    
    try {
      const violationRequest: ReportViolationRequest = {
        sessionId: examSession.sessionId,
        violation: {
          type: violationType,
          details,
          severity
        }
      };
      
      const response = await reportViolation(violationRequest);
      
      if (response.success) {
        console.log('Violation reported:', violationType);
        
        // Update local violation count
        setViolationCount(prev => ({
          ...prev,
          [violationType]: (prev[violationType] || 0) + 1
        }));
        
        // Handle severe violations (skip in practice mode)
        if (response.action === 'terminate_session' && !isPracticeMode) {
          alert('Session terminated due to violations. Submitting exam.');
          await submitTest('auto_submitted');
        } else if (response.warning) {
          console.warn('Violation warning:', response.warning);
        }
      }
    } catch (error) {
      console.error('Error reporting violation:', error);
    }
  }, [examSession?.sessionId, isPracticeMode]);
  
  /**
   * Reports focus events to the backend
   */
  const handleFocusEvent = useCallback(async (eventType: FocusEvent['type'], reason?: FocusEvent['reason']) => {
    if (!examSession?.sessionId || isPracticeMode) return;
    
    try {
      const focusRequest: ReportFocusEventRequest = {
        sessionId: examSession.sessionId,
        focusEvent: {
          type: eventType,
          reason
        }
      };
      
      const response = await reportFocusEvent(focusRequest);
      
      if (response.success) {
        console.log('Focus event reported:', eventType);
        
        if (response.shouldPause) {
          setIsPaused(true);
          setShowPauseModal(true);
        }
        
        if (response.pausedTime) {
          setTotalPausedTime(prev => prev + response.pausedTime!);
        }
      }
    } catch (error) {
      console.error('Error reporting focus event:', error);
    }
  }, [examSession?.sessionId, isPracticeMode]);

  /**
   * Performs automatic saving of current progress
   * Saves current question response, navigation state, and time tracking data
   */
  const performAutoSave = useCallback(async () => {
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
          visitedQuestions: Array.from(visitedQuestions),
          bookmarkedQuestions: Array.from(flaggedQuestions)
        },
        timeSpentData: updatedTimeSpent,
        focusEvents: focusEvents.slice(-10), // Send last 10 focus events
        violations: violations.slice(-5) // Send last 5 violations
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
  }, [examSession?.sessionId, currentQuestionData, questionStartTime, currentQuestion, questionTimeSpent, answers, flaggedQuestions, visitedQuestions, focusEvents, violations]);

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

    // Load session tracking data
    if (sessionData.focusEvents) {
      setFocusEvents(sessionData.focusEvents);
    }
    if (sessionData.violations) {
      setViolations(sessionData.violations);
    }
    if (sessionData.metadata) {
      setSessionMetadata(sessionData.metadata);
    }
    if (sessionData.totalPausedSeconds) {
      setTotalPausedTime(sessionData.totalPausedSeconds);
    }
    if (sessionData.isPaused) {
      setIsPaused(sessionData.isPaused);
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
      // Set overall time for section-based tests
      if (sessionData.timing.overall && sessionData.timing.overall.remainingSeconds > 0) {
        setOverallTimeLeft(sessionData.timing.overall.remainingSeconds);
        setDisplayOverallTime(sessionData.timing.overall.remainingSeconds);
      }
    } else if (sessionData.timing.overall && sessionData.timing.overall.remainingSeconds > 0) {
      setTimeLeft(sessionData.timing.overall.remainingSeconds);
      setDisplayTime(sessionData.timing.overall.remainingSeconds);
      setOverallTimeLeft(sessionData.timing.overall.remainingSeconds);
      setDisplayOverallTime(sessionData.timing.overall.remainingSeconds);
    } else {
      // Fallback to exam duration if no session timing is available
      const fallbackDuration = (examInfoData?.durationMinutes && typeof examInfoData.durationMinutes === 'number') 
        ? examInfoData.durationMinutes * 60 
        : 3600;
      setTimeLeft(fallbackDuration);
      setDisplayTime(fallbackDuration);
      setOverallTimeLeft(fallbackDuration);
      setDisplayOverallTime(fallbackDuration);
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
          // Collect browser and device metadata
          const metadata = {
            ipAddress: '', // Will be set by backend
            userAgent: navigator.userAgent,
            browserInfo: {
              name: navigator.userAgent.includes('Chrome') ? 'Chrome' : 
                    navigator.userAgent.includes('Firefox') ? 'Firefox' : 
                    navigator.userAgent.includes('Safari') ? 'Safari' : 'Unknown',
              version: navigator.userAgent.match(/(?:Chrome|Firefox|Safari)\/(\d+)/)?.[1] || 'Unknown'
            },
            deviceType: window.innerWidth > 1024 ? 'desktop' as const : 
                       window.innerWidth > 768 ? 'tablet' as const : 'mobile' as const,
            screenResolution: `${screen.width}x${screen.height}`,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
          };
          
          const request: StartExamRequest = {
            userId,
            examDetailsId,
            examPaperId,
            isPracticeMode,
            metadata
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
              
              if (sessionData.isPaused) {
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

  // Enhanced heartbeat function with server-authoritative timing and network compensation
  const performHeartbeat = useCallback(async () => {
    if (!examSession?.sessionId) return;
    
    // Security: Validate heartbeat interval with more lenient checks
    const now = Date.now();
    const actualInterval = now - lastHeartbeatTimestamp;
    
    // Only check frequency if this isn't the first heartbeat
    if (lastHeartbeatTimestamp > 0 && actualInterval < MIN_HEARTBEAT_INTERVAL - 2000) {
      console.warn('Suspicious heartbeat frequency detected');
      setSuspiciousActivity(true);
      return;
    }
    
    if (lastHeartbeatTimestamp > 0 && actualInterval > MAX_HEARTBEAT_INTERVAL + 10000) {
      console.warn('Heartbeat interval too large, possible tampering');
    }
    
    try {
      const requestStartTime = Date.now();
      const timeSinceLastHeartbeat = Math.floor(actualInterval / 1000);
      
      setLastHeartbeatTimestamp(now);
      
      const heartbeatRequest = {
        sessionId: examSession.sessionId,
        currentQuestionIndex: currentQuestion,
        timeSpentOnCurrent: timeSinceLastHeartbeat,
        timestamp: requestStartTime,
        tabVisible: isTabVisible,
        clientTime: new Date().toISOString(),
        networkLatency: networkLatency
      };
      
      const response = await fetch('https://examgenie-backend.onrender.com/api/paper/heartbeat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(heartbeatRequest)
      });
      
      const responseEndTime = Date.now();
      const roundTripLatency = responseEndTime - requestStartTime;
      
      // Update network latency with exponential smoothing
      setNetworkLatency(prev => prev === 0 ? roundTripLatency : (prev * 0.8 + roundTripLatency * 0.2));
      
      const data = await response.json();
      
      if (data.success) {
        setLastHeartbeat(Date.now());
        setHeartbeatFailures(0);
        
        // CRITICAL: Sync with server-authoritative time
        if (data.remainingTime !== undefined) {
          if (isTestSectionBased) {
            // Sync overall time for section-based tests
            if (data.overallTime !== undefined) {
              setOverallTimeLeft(data.overallTime);
              setDisplayOverallTime(data.overallTime);
            }
            // Sync section times with server, but prevent bouncing back from 0
            if (data.sectionTimes) {
              console.log('Heartbeat: Syncing section times from server:', data.sectionTimes);
              console.log('Current section before sync:', currentSection);
              
              // Only sync if current section time is not already at 0 on client
              setSectionTimeLeft(prev => {
                const updatedTimes = { ...prev };
                Object.keys(data.sectionTimes).forEach(sectionIndex => {
                  const idx = parseInt(sectionIndex);
                  const serverTime = data.sectionTimes[idx];
                  const clientTime = prev[idx] || 0;
                  
                  // Add check to prevent bouncing back from 0
                  if (clientTime === 0 && isSectionTransitioning) {
                    return; // Don't sync this section
                  }
                  
                  // Only update if client time is not already at 0 or if server has more time
                  if (clientTime > 0 || serverTime > clientTime) {
                    updatedTimes[idx] = serverTime;
                  }
                });
                return updatedTimes;
              });
              
              setDisplaySectionTime(prev => {
                const updatedDisplayTimes = { ...prev };
                Object.keys(data.sectionTimes).forEach(sectionIndex => {
                  const idx = parseInt(sectionIndex);
                  const serverTime = data.sectionTimes[idx];
                  const clientTime = prev[idx] || 0;
                  
                  // Only update display if client time is not already at 0 or if server has more time
                  if (clientTime > 0 || serverTime > clientTime) {
                    updatedDisplayTimes[idx] = serverTime;
                  }
                });
                return updatedDisplayTimes;
              });
              
              // Check if current section has expired and we need to move to next section
              const currentSectionTime = data.sectionTimes[currentSection];
              if (currentSectionTime === 0) {
                console.log(`Heartbeat: Current section ${currentSection} has expired (${currentSectionTime}s), checking for next section`);
                // Check if there's a next section with time remaining
                const nextSectionIndex = currentSection + 1;
                if (nextSectionIndex < Object.keys(data.sectionTimes).length) {
                  const nextSectionTime = data.sectionTimes[nextSectionIndex];
                  if (nextSectionTime > 0) {
                    console.log(`Heartbeat: Moving to section ${nextSectionIndex} with ${nextSectionTime}s remaining`);
                    moveToNextSection();
                  }
                }
              } else {
                console.log(`Heartbeat: Current section ${currentSection} has ${currentSectionTime}s remaining`);
              }
            }
          } else {
            // Sync overall time with server
            setTimeLeft(data.remainingTime);
            setDisplayTime(data.remainingTime);
          }
        }
        
        // Handle clock drift compensation with network latency consideration
        if (data.clockSync && data.clockSync.drift) {
          const adjustedDrift = data.clockSync.drift - (roundTripLatency / 2); // Compensate for network delay
          setClockOffset(adjustedDrift);
          
          if (Math.abs(adjustedDrift) > 5000) {
            console.warn(`Significant clock drift detected: ${adjustedDrift}ms (after network compensation)`);
          }
        }
        
        if (data.status === 'in_progress') {
          console.log('Heartbeat validation successful - time synced with server');
          
          // Skip time-based actions in practice mode
          if (!isPracticeMode) {
            // Check if section time expired (remainingTime is 0 for section-based tests)
            if (isTestSectionBased && data.remainingTime === 0) {
              console.log('Server indicates section time expired, moving to next section');
              moveToNextSection();
            } else if (!isTestSectionBased && data.remainingTime === 0) {
              console.log('Server indicates exam time expired, auto-submitting test');
              submitTest('auto_submitted');
            }
          }
        } else if (data.status === 'auto_submitted') {
          // Handle auto-submit from backend (skip in practice mode)
          if (!isPracticeMode) {
            if (data.action === 'auto_submit_section') {
              console.log('Backend indicates section auto-submitted, moving to next section');
              moveToNextSection();
            } else {
              submitTest('auto_submitted');
            }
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
          // Server says section expired - trust server completely
          console.log('Server indicates section expired:', data.expired_section);
          
          // Sync with server time (which should be 0 for expired section)
          if (data.remainingTime !== undefined && data.sectionTimes) {
            setSectionTimeLeft(data.sectionTimes);
            setDisplaySectionTime(data.sectionTimes);
          }
          
          // Move to next section as instructed by server
          moveToNextSection();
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
  }, [examSession?.sessionId, currentQuestion, isTestSectionBased, currentSection, isSectionTransitioning, isTabVisible, networkLatency, lastHeartbeatTimestamp, suspiciousActivity, heartbeatFailures, testSections, sectionTimeLeft]);
  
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
  }, [examSession?.sessionId]);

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
  }, [examSession?.sessionId]);

  // Conservative timer countdown effect - defers to server for critical decisions
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    // Skip timer for practice mode
    if (examSession?.sessionId && !isTestSectionBased && timeLeft > 0 && !isPaused && !isPracticeMode) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          const newTime = Math.max(0, prev - 1);
          setDisplayTime(newTime);
          
          // Only trigger local auto-submit if critically low time AND tab is visible
          if (newTime <= 0 && isTabVisible) {
            console.log('Client timer reached 0, checking with server via heartbeat');
            // Let the next heartbeat handle the actual decision
            setTimeout(() => performHeartbeat(), 100);
          }
          
          return newTime;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [examSession?.sessionId, isTestSectionBased, isTabVisible, isPaused, isPracticeMode]);

  // Overall timer countdown effect for section-based tests
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    // Skip timer for practice mode
    if (examSession?.sessionId && isTestSectionBased && overallTimeLeft > 0 && !isPaused && !isPracticeMode) {
      interval = setInterval(() => {
        setOverallTimeLeft(prev => {
          const newTime = Math.max(0, prev - 1);
          setDisplayOverallTime(newTime);
          
          // Only trigger local auto-submit if critically low time AND tab is visible
          if (newTime <= 0 && isTabVisible) {
            console.log('Overall exam time reached 0, checking with server via heartbeat');
            setTimeout(() => performHeartbeat(), 100);
          }
          
          return newTime;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [examSession?.sessionId, isTestSectionBased, overallTimeLeft, isTabVisible, isPaused, isPracticeMode]);

  // Conservative section timer countdown effect - defers to server for critical decisions
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    // Skip section timer for practice mode
    if (examSession?.sessionId && isTestSectionBased && !isPaused && !isPracticeMode) {
      const currentSectionTime = sectionTimeLeft[currentSection];
      
      // Start timer if current section has time remaining and section is valid
      if (currentSectionTime > 0 && currentSection >= 0 && testSections[currentSection]) {
        interval = setInterval(() => {
          setSectionTimeLeft(prev => {
            // Validate section still exists before updating
            if (!prev.hasOwnProperty(currentSection)) {
              return prev;
            }
            
            const currentTime = prev[currentSection];
            // Prevent timer from going below 0 or bouncing back once it hits 0
            if (currentTime <= 0) {
              return prev; // Don't update if already at 0 or below
            }
            
            const newTime = Math.max(0, currentTime - 1);
            const updatedTimes = {
              ...prev,
              [currentSection]: newTime
            };
            
            setDisplaySectionTime(prevDisplay => ({
              ...prevDisplay,
              [currentSection]: newTime
            }));
            
            // Only trigger section transition when we first reach 0 AND tab is visible
            if (newTime === 0 && currentTime > 0 && !isSectionTransitioning && isTabVisible) {
              setIsSectionTransitioning(true);
              moveToNextSection(); // Move immediately, don't wait for heartbeat
            }
            
            return updatedTimes;
          });
        }, 1000);
        
        console.log(`Section timer started for section ${currentSection} with ${currentSectionTime} seconds remaining`);
      } else {
        console.log(`Section ${currentSection} timer not started: time=${currentSectionTime}, sectionExists=${!!testSections[currentSection]}`);
      }
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
        console.log(`Section timer stopped for section ${currentSection}`);
      }
    };
  }, [examSession?.sessionId, isTestSectionBased, currentSection, sectionTimeLeft, testSections, isSectionTransitioning, isTabVisible, isPaused, isPracticeMode]);

  // Tab visibility detection for security and time sync with auto-pause
  useEffect(() => {
    const handleVisibilityChange = () => {
      const isVisible = !document.hidden;
      setIsTabVisible(isVisible);
      
      // Skip auto-pause for practice mode
      if (document.hidden && !isPracticeMode) {
        console.log('Tab hidden - reporting focus lost and showing pause modal');
        const focusLostTime = Date.now();
        setLastFocusLostTime(focusLostTime);
        
        // Report focus lost event
        handleFocusEvent('focus_lost', 'tab_switch');
        
        // Report violation if excessive tab switching
        const recentFocusEvents = focusEvents.filter(e => 
          Date.now() - new Date(e.timestamp).getTime() < 60000 // Last 1 minute
        );
        if (recentFocusEvents.length > 5) {
          handleViolation('multiple_tab_switch', 'Excessive tab switching detected', 'high');
        }
        
        // Auto-pause when tab becomes hidden
        setIsPaused(true);
        setShowPauseModal(true);
      } else {
        console.log('Tab visible - reporting focus gained and syncing with server');
        
        // Calculate pause duration if we have focus lost time
        if (lastFocusLostTime) {
          const pauseDuration = Math.floor((Date.now() - lastFocusLostTime) / 1000);
          
          // Report focus gained event with pause duration
          handleFocusEvent('focus_gained');
          
          // Add to focus events with pause duration
          const focusEvent: FocusEvent = {
            type: 'focus_gained',
            timestamp: new Date().toISOString(),
            pauseDurationSeconds: pauseDuration
          };
          setFocusEvents(prev => [...prev, focusEvent]);
          
          setLastFocusLostTime(null);
        }
        
        // Force immediate heartbeat when tab becomes visible to sync time (skip for practice mode)
        if (examSession?.sessionId && !isPracticeMode) {
          // Small delay to ensure state is updated
          setTimeout(() => performHeartbeat(), 100);
        }
      }
    };
    
    const handleWindowBlur = () => {
      // Skip auto-pause for practice mode
      if (!isPracticeMode) {
        console.log('Window lost focus - reporting focus lost and showing pause modal');
        
        // Report window blur event
        handleFocusEvent('focus_lost', 'window_minimize');
        
        // Auto-pause when window loses focus
        setIsPaused(true);
        setShowPauseModal(true);
      }
    };
    
    const handleWindowFocus = () => {
      if (examSession?.sessionId && !document.hidden && !isPracticeMode) {
        console.log('Window focused - reporting focus gained and syncing time with server');
        
        // Report focus gained event
        handleFocusEvent('focus_gained');
        
        setTimeout(() => performHeartbeat(), 100);
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, [examSession?.sessionId, performHeartbeat, isPracticeMode, handleFocusEvent, handleViolation, focusEvents, lastFocusLostTime]);

  // Keyboard and right-click violation detection
  useEffect(() => {
    if (isPracticeMode) return;
    
    const handleKeyDown = (event: KeyboardEvent) => {
      // Detect copy (Ctrl+C), paste (Ctrl+V), and dev tools (F12)
      if (event.ctrlKey || event.metaKey) {
        if (event.key === 'c' || event.key === 'C') {
          handleViolation('copy_paste', 'Copy operation detected', 'medium');
        } else if (event.key === 'v' || event.key === 'V') {
          handleViolation('copy_paste', 'Paste operation detected', 'high');
        }
      }
      
      // Detect developer tools
      if (event.key === 'F12' || 
          (event.ctrlKey && event.shiftKey && event.key === 'I') ||
          (event.ctrlKey && event.shiftKey && event.key === 'C')) {
        handleViolation('dev_tools', 'Developer tools access attempted', 'critical');
      }
    };
    
    const handleRightClick = (event: MouseEvent) => {
      event.preventDefault();
      handleViolation('right_click', 'Right-click context menu attempted', 'low');
    };
    
    // Detect dev tools by checking window dimensions
    const handleResize = () => {
      const threshold = 160; // Common dev tools height
      const heightDiff = window.outerHeight - window.innerHeight;
      const widthDiff = window.outerWidth - window.innerWidth;
      
      if (heightDiff > threshold || widthDiff > threshold) {
        handleViolation('dev_tools', `Suspicious window resize detected: ${heightDiff}x${widthDiff}`, 'high');
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('contextmenu', handleRightClick);
    window.addEventListener('resize', handleResize);
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('contextmenu', handleRightClick);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPracticeMode, handleViolation]);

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


  const handleAnswerSelect = useCallback((answer: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion]: answer }));
  }, [currentQuestion]);

  const toggleFlag = useCallback(() => {
    setFlaggedQuestions(prev => {
      const newFlagged = new Set(prev);
      if (newFlagged.has(currentQuestion)) {
        newFlagged.delete(currentQuestion);
      } else {
        newFlagged.add(currentQuestion);
      }
      return newFlagged;
    });
  }, [currentQuestion]);


  /**
   * Gets the next available section index
   * Returns null if current section is the last one
   */
  const getNextSectionIndex = (): number | null => {
    return currentSection < testSections.length - 1 ? currentSection + 1 : null;
  };

  /**
   * Notifies backend about section transition using centralized API
   */
  const notifyBackendSectionTransition = async (newSectionIndex: number, reason: 'auto_expired' | 'manual_switch' = 'auto_expired') => {
    if (!examSession?.sessionId || !testSections[newSectionIndex]) {
      console.error('Cannot notify backend: missing session or section data');
      return false;
    }
    
    try {
      const sectionId = testSections[newSectionIndex].id;
      console.log(`Notifying backend about section transition to section ${newSectionIndex}: ${sectionId} (${reason})`);
      
      const request: SectionTransitionRequest = {
        sessionId: examSession.sessionId,
        newSectionId: sectionId,
        newSectionIndex: newSectionIndex,
        transitionReason: reason
      };
      
      const response = await sectionTransition(request);
      
      if (response.success) {
        console.log('Backend notified successfully about section transition:', response.message);
        
        // Update timings from backend response if provided
        if (response.sectionTimes) {
          console.log('Updating section times from backend:', response.sectionTimes);
          setSectionTimeLeft(response.sectionTimes);
          setDisplaySectionTime(response.sectionTimes);
        }
        
        // Update current section ID if provided
        if (response.currentSectionId) {
          console.log('Backend confirmed active section:', response.currentSectionId);
        }
        
        return true; // Success
      } else {
        console.error('Backend section transition notification failed:', response.error);
        return false; // Failure
      }
    } catch (error) {
      console.error('Error notifying backend about section transition:', error);
      return false; // Failure
    }
  };

  /**
   * Automatically moves to the next section when current section time expires
   * If it's the last section, submits the test
   */
  const moveToNextSection = async () => {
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
      
      console.log(`Starting section transition from ${currentSection} to ${nextSectionIndex}`);
      setIsSectionTransitioning(true);
      
      // Set current section time to 0 to prevent bouncing
      setSectionTimeLeft(prev => ({
        ...prev,
        [currentSection]: 0
      }));
      setDisplaySectionTime(prev => ({
        ...prev,
        [currentSection]: 0
      }));
      
      // Notify backend about the section transition FIRST
      const backendSuccess = await notifyBackendSectionTransition(nextSectionIndex, 'auto_expired');
      
      // Move to next section (continue even if backend call fails)
      setCurrentSection(nextSectionIndex);
      setCurrentQuestion(testSections[nextSectionIndex].questions[0]);
      setShowExplanation(false);
      setQuestionStartTime(Date.now());
      
      if (backendSuccess) {
        console.log(`Auto-moved to section ${nextSectionIndex + 1}: ${testSections[nextSectionIndex].name} (backend synced)`);
      } else {
        console.warn(`Auto-moved to section ${nextSectionIndex + 1}: ${testSections[nextSectionIndex].name} (backend sync failed, continuing client-side)`);
        // Trigger a heartbeat to sync with backend
        setTimeout(() => performHeartbeat(), 2000);
      }
      
      // Reset transition flag after state updates
      setTimeout(() => {
        setIsSectionTransitioning(false);
      }, 500);
    } else {
      // Last section - auto submit test (skip in practice mode)
      console.log('Last section completed, auto-submitting test');
      if (!isPracticeMode) {
        submitTest('auto_submitted');
      }
    }
  };

  /**
   * Switches to a different section in section-based tests
   * Prevents navigation to previous sections and future sections until current section time expires (except in practice mode)
   */
  const switchToSection = async (sectionIndex: number) => {
    console.log('🔄 switchToSection called with index:', sectionIndex);
    console.log('📊 Section switch state:', {
      isSectionTransitioning,
      currentSection,
      sectionIndex,
      testSectionsLength: testSections.length,
      isPracticeMode
    });
    
    // Prevent navigation if transition is already in progress
    if (isSectionTransitioning) {
      console.log('❌ Section transition in progress, cannot switch manually');
      return;
    }
    
    if (sectionIndex < testSections.length) {
      // In practice mode, allow free navigation
      if (!isPracticeMode) {
        // Prevent navigation to previous sections
        if (sectionIndex < currentSection) {
          console.log('❌ Navigation to previous sections is not allowed');
          return;
        }
        
        // Prevent navigation to future sections unless current section time has expired
        if (sectionIndex > currentSection) {
          const currentSectionTimeRemaining = sectionTimeLeft[currentSection] || 0;
          if (currentSectionTimeRemaining > 0) {
            console.log('❌ Cannot navigate to future sections until current section time expires');
            return;
          }
        }
      } else {
        console.log('✅ Practice mode: allowing free navigation');
      }
      
      // Check if already at target section
      if (sectionIndex === currentSection) {
        console.log('⚠️ Already at target section');
        return;
      }
      
      console.log('🚀 Starting section transition');
      setIsSectionTransitioning(true);
      
      // Notify backend about manual section transition (skip for practice mode)
      let backendSuccess = true;
      if (!isPracticeMode) {
        console.log('🌐 Notifying backend about section transition');
        backendSuccess = await notifyBackendSectionTransition(sectionIndex, 'manual_switch');
      } else {
        console.log('🏃 Practice mode: skipping backend notification');
      }
      
      // Allow navigation
      console.log('🎯 Setting new section:', sectionIndex);
      console.log('🎯 Setting first question of new section:', testSections[sectionIndex].questions[0]);
      setCurrentSection(sectionIndex);
      setCurrentQuestion(testSections[sectionIndex].questions[0]);
      setShowExplanation(false);
      setQuestionStartTime(Date.now());
      
      if (!backendSuccess && !isPracticeMode) {
        console.warn(`⚠️ Manual section switch to ${sectionIndex} - backend sync failed, triggering heartbeat`);
        setTimeout(() => performHeartbeat(), 1000);
      }
      
      // Reset transition flag after state updates
      setTimeout(() => {
        console.log('✅ Section transition completed');
        setIsSectionTransitioning(false);
      }, 500);
    } else {
      console.log('❌ Invalid section index:', sectionIndex);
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
    console.log('🎯 navigateToSpecificQuestion called with index:', targetQuestionIndex);
    
    // For practice mode, bypass session checks and do local navigation
    if (isPracticeMode) {
      console.log('🏃 Practice mode: bypassing API calls for direct navigation');
      
      if (navigationLoading) {
        console.log('❌ Navigation already in progress');
        return;
      }
      
      // Validate question belongs to current section for section-based tests
      if (isTestSectionBased) {
        const currentSectionData = testSections[currentSection];
        if (!currentSectionData?.questions.includes(targetQuestionIndex)) {
          console.log('❌ Question not in current section');
          return; // Question not in current section
        }
      }
      
      console.log('🚀 Practice mode: setting question directly to:', targetQuestionIndex);
      setCurrentQuestion(targetQuestionIndex);
      setShowExplanation(false);
      setQuestionStartTime(Date.now());
      return;
    }
    
    // Regular exam mode with API calls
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
    console.log('🔄 updateExamSessionAfterNavigation called with data:', responseData);
    
    setExamSession(prev => prev ? {
      ...prev,
      currentQuestion: {
        index: responseData.questionIndex,
        question: responseData.question,
        sectionId: responseData.navigation.currentSectionId,
        userResponse: responseData.userResponse
      }
    } : null);
    
    console.log('🎯 Setting current question to:', responseData.questionIndex);
    setCurrentQuestion(responseData.questionIndex);
    setShowExplanation(false);
    setQuestionStartTime(Date.now());
    
    // Load the selected option if available
    if (responseData.userResponse?.selectedOption && responseData.question?.options) {
      const selectedOptionLetter = responseData.userResponse.selectedOption;
      const selectedOptionText = getOptionText(selectedOptionLetter, responseData.question.options);
      console.log('💾 Loading saved answer:', { selectedOptionLetter, selectedOptionText });
      if (selectedOptionText) {
        setAnswers(prev => ({
          ...prev,
          [responseData.questionIndex]: selectedOptionText
        }));
      }
    } else {
      // Clear any previous answer for this question if no response from API
      console.log('🧹 Clearing answer for question:', responseData.questionIndex);
      setAnswers(prev => {
        const newAnswers = { ...prev };
        delete newAnswers[responseData.questionIndex];
        return newAnswers;
      });
    }
    
    // Update timing if provided
    if (responseData.timing?.remainingTime) {
      console.log('⏰ Updating timing:', responseData.timing);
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
    
    console.log('✅ Navigation update completed');
  };


  /**
   * Navigates to the next question in sequence
   * Respects section boundaries for section-based tests
   */
  const navigateToNextQuestion = async () => {
    console.log('🔄 navigateToNextQuestion called');
    console.log('📊 Current state:', {
      sessionId: examSession?.sessionId,
      navigationLoading,
      currentQuestion,
      currentSection,
      isTestSectionBased,
      isPracticeMode,
      testSectionsLength: testSections.length
    });
    
    // For practice mode, bypass session checks and do local navigation
    if (isPracticeMode) {
      console.log('🏃 Practice mode: bypassing API calls for local navigation');
      
      if (navigationLoading) {
        console.log('❌ Navigation already in progress');
        return;
      }
      
      const nextQuestionIndex = getNextQuestionIndex();
      console.log('🎯 Next question index:', nextQuestionIndex);
      
      if (nextQuestionIndex === null) {
        console.log('🚫 No next question available');
        // In practice mode, allow moving to next section if available
        if (isTestSectionBased && currentSection < testSections.length - 1) {
          console.log('🔄 Practice mode: switching to next section');
          await switchToSection(currentSection + 1);
        }
        return;
      }
      
      console.log('🚀 Practice mode: setting question directly to:', nextQuestionIndex);
      setCurrentQuestion(nextQuestionIndex);
      setShowExplanation(false);
      setQuestionStartTime(Date.now());
      return;
    }
    
    // Regular exam mode with API calls
    if (!examSession?.sessionId || navigationLoading) {
      console.log('❌ Early return - sessionId:', examSession?.sessionId, 'navigationLoading:', navigationLoading);
      return;
    }
    
    const nextQuestionIndex = getNextQuestionIndex();
    console.log('🎯 Next question index:', nextQuestionIndex);
    
    if (nextQuestionIndex === null) {
      console.log('🚫 No next question available');
      // In exam mode, allow moving to next section if available
      if (isTestSectionBased && currentSection < testSections.length - 1) {
        console.log('🔄 Exam mode: switching to next section');
        await switchToSection(currentSection + 1);
      }
      return;
    }
    
    console.log('🚀 Calling performNavigation with index:', nextQuestionIndex);
    await performNavigation(nextQuestionIndex);
  };

  /**
   * Gets the index of the next question, respecting section boundaries
   */
  const getNextQuestionIndex = (): number | null => {
    console.log('🔍 getNextQuestionIndex called');
    
    if (isTestSectionBased) {
      console.log('📚 Section-based test mode');
      const currentSectionData = testSections[currentSection];
      console.log('📖 Current section data:', {
        sectionIndex: currentSection,
        sectionData: currentSectionData,
        questions: currentSectionData?.questions
      });
      
      // Fallback for practice mode when testSections is not properly initialized
      if (isPracticeMode && (!testSections.length || !currentSectionData)) {
        console.log('🏃 Practice mode fallback: using simple sequential navigation');
        const totalQuestions = examSession?.totalQuestions || examInfoData?.totalQuestions || 50;
        const nextIndex = currentQuestion < totalQuestions - 1 ? currentQuestion + 1 : null;
        console.log('📋 Practice fallback next:', {
          currentQuestion,
          totalQuestions,
          nextIndex
        });
        return nextIndex;
      }
      
      if (currentSectionData) {
        const currentIndexInSection = currentSectionData.questions.indexOf(currentQuestion);
        console.log('📍 Position in section:', {
          currentQuestion,
          currentIndexInSection,
          sectionLength: currentSectionData.questions.length
        });
        
        if (currentIndexInSection < currentSectionData.questions.length - 1) {
          const nextIndex = currentSectionData.questions[currentIndexInSection + 1];
          console.log('✅ Next question in same section:', nextIndex);
          return nextIndex;
        }
        
        // In practice mode, allow moving to next section
        if (isPracticeMode && currentSection < testSections.length - 1) {
          const nextSectionFirstQuestion = testSections[currentSection + 1].questions[0];
          console.log('🔄 Practice mode: next section first question:', nextSectionFirstQuestion);
          return nextSectionFirstQuestion;
        }
        
        console.log('🔚 End of section reached, no next question available');
      }
      return null;
    } else {
      console.log('📝 Regular test mode');
      const totalQuestions = examSession?.totalQuestions || 0;
      const nextIndex = currentQuestion < totalQuestions - 1 ? currentQuestion + 1 : null;
      console.log('📋 Regular mode next:', {
        currentQuestion,
        totalQuestions,
        nextIndex
      });
      return nextIndex;
    }
  };

  /**
   * Navigates to the previous question in sequence
   * Respects section boundaries for section-based tests
   */
  const navigateToPreviousQuestion = async () => {
    console.log('⏮️ navigateToPreviousQuestion called');
    
    // For practice mode, bypass session checks and do local navigation
    if (isPracticeMode) {
      console.log('🏃 Practice mode: bypassing API calls for local navigation');
      
      if (navigationLoading) {
        console.log('❌ Navigation already in progress');
        return;
      }
      
      const previousQuestionIndex = getPreviousQuestionIndex();
      console.log('⬅️ Previous question index:', previousQuestionIndex);
      
      if (previousQuestionIndex === null) {
        console.log('🚫 No previous question available');
        return;
      }
      
      console.log('🚀 Practice mode: setting question directly to:', previousQuestionIndex);
      setCurrentQuestion(previousQuestionIndex);
      setShowExplanation(false);
      setQuestionStartTime(Date.now());
      return;
    }
    
    // Regular exam mode with API calls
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
      // Fallback for practice mode when testSections is not properly initialized
      if (isPracticeMode && (!testSections.length || !testSections[currentSection])) {
        return currentQuestion > 0 ? currentQuestion - 1 : null;
      }
      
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
    console.log('🔧 performNavigation called with targetIndex:', targetIndex);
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
      
      console.log('🌐 Making navigation API request:', navigationRequest);
      const response = await navigateToQuestion(navigationRequest);
      console.log('📨 Navigation API response:', response);
      
      if (response.success) {
        console.log('✅ Navigation successful, updating session');
        updateExamSessionAfterNavigation(response.data);
      } else {
        console.log('❌ Navigation failed:', response);
      }
    } catch (error) {
      console.error('💥 Navigation error:', error);
    } finally {
      console.log('🏁 Navigation completed, setting loading to false');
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
        
        // Redirect to results page if resultId is available
        if (response.data && response.data.resultId) {
          navigate(`/exam-result/${response.data.resultId}`);
        } else {
          // Fallback to dashboard if no resultId
          navigate('/dashboard', { 
            state: { 
              submissionResult: response.data 
            } 
          });
        }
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

  const handleHeaderPause = async () => {
    if (!examSession?.sessionId) return;
    
    try {
      // Call pause API only, without auto-save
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
        
        // Stay on same page - set paused state and show pause modal
        setIsPaused(true);
        setShowPauseModal(true);
      } else {
        throw new Error(response.message || 'Failed to pause exam');
      }
    } catch (error) {
      console.error('Error pausing exam:', error);
      alert('Failed to pause exam. Please try again.');
    }
  };

  const handleResume = () => {
    setIsPaused(false);
    setShowPauseModal(false);
    console.log('Exam resumed - continuing with current session');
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
    // Don't show exit dialog if pause modal is open
    if (!isPaused && !showPauseModal) {
      setShowExitDialog(true);
    }
  };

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
              {/* Overall Exam Time */}
              <div className="text-center relative min-w-0">
                <div className="text-xs text-muted-foreground">
                  {isPracticeMode ? 'Practice Mode' : 'Overall Time'}
                </div>
                <div className={`text-sm sm:text-base md:text-lg font-bold transition-all duration-300 ${
                  isPracticeMode 
                    ? 'text-green-600' // Show green for practice mode
                    : getTimerColorClass(isTestSectionBased ? displayOverallTime : displayTime)
                }`}>
                  {isPracticeMode 
                    ? '∞ Unlimited' 
                    : formatTime(isTestSectionBased ? displayOverallTime : displayTime)
                  }
                </div>
                {/* Connection status indicator */}
                {(heartbeatFailures > 0 || networkLatency > 2000) && (
                  <div className={`absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-xs ${
                    suspiciousActivity || heartbeatFailures >= MAX_HEARTBEAT_FAILURES 
                      ? 'text-destructive animate-pulse' 
                      : heartbeatFailures >= 2 || networkLatency > 3000
                        ? 'text-destructive' 
                        : 'text-warning'
                  }`}>
                    {suspiciousActivity || heartbeatFailures >= MAX_HEARTBEAT_FAILURES 
                      ? '⚠️ Security Alert' 
                      : networkLatency > 3000
                        ? '🐌 Slow Connection'
                        : heartbeatFailures >= 2 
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
              
              {/* Overall Progress */}
              <div className="text-center min-w-0">
                <div className="text-xs text-muted-foreground">Progress</div>
                <div className="text-sm sm:text-base md:text-lg font-bold text-foreground">
                  {currentQuestion + 1}/{examSession?.totalQuestions || 0}
                </div>
              </div>
              
              {/* Pause and Submit Buttons */}
              <div className="flex items-center gap-1 sm:gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleHeaderPause}
                  className="flex items-center gap-1 px-2 sm:px-3 py-1 text-xs sm:text-sm"
                >
                  <Pause className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden xs:inline">Pause</span>
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => submitTest('user_submitted')}
                  disabled={isSubmitting}
                  className="flex items-center gap-1 px-2 sm:px-3 py-1 text-xs sm:text-sm bg-primary hover:bg-primary/90"
                >
                  <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden xs:inline">{isSubmitting ? 'Submitting...' : 'Submit'}</span>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-3 sm:mt-4">
            <Progress value={((currentQuestion + 1) / (examSession?.totalQuestions || 1)) * 100} className="h-2 md:h-2.5" />
          </div>

          {/* Section Navigation Tabs */}
          {isTestSectionBased && (
            <div className="mt-4 flex flex-wrap gap-1 sm:gap-2 justify-center overflow-x-auto">
              {testSections.map((section, index) => {
                const isCurrentSection = index === currentSection;
                
                // In practice mode, allow access to all sections
                const isDisabled = isPracticeMode ? false : (
                  index < currentSection || 
                  (index > currentSection && (sectionTimeLeft[currentSection] || 0) > 0)
                );
                
                return (
                  <Button
                    key={`section-${section.id}-${index}`}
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
                      {isPracticeMode 
                        ? 'Practice' 
                        : formatTime(displaySectionTime[index] || 0)
                      }
                    </Badge>
                    {!isPracticeMode && index < currentSection && (
                      <span className="ml-1 text-xs opacity-75">✓</span>
                    )}
                    {!isPracticeMode && index > currentSection && (sectionTimeLeft[currentSection] || 0) > 0 && (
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
                        key={`question-${questionIndex}-${currentSection}`}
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
                        onClick={() => {
                          console.log('🖱️ Next button clicked!');
                          navigateToNextQuestion();
                        }}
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
                          disabled={!isPracticeMode && (sectionTimeLeft[currentSection] || 0) > 0}
                          className="flex items-center gap-1 sm:gap-2"
                        >
                          <span className="text-sm sm:text-base">
                            {!isPracticeMode && (sectionTimeLeft[currentSection] || 0) > 0 ? 'Complete Section First' : 'Next Section'}
                          </span>
                          {!isPracticeMode && (sectionTimeLeft[currentSection] || 0) > 0 ? (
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

      {/* Pause Modal */}
      <AlertDialog open={showPauseModal} onOpenChange={setShowPauseModal}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <div className="flex justify-between items-start">
              <AlertDialogTitle className="text-center flex-1">Your test is paused</AlertDialogTitle>
              <button
                onClick={handleResume}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                ✕
              </button>
            </div>
            <AlertDialogDescription className="text-center">
              You can leave this page and resume this test at any time. Your progress will be saved.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex justify-center">
            <AlertDialogAction
              onClick={handleResume}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-2"
            >
              Resume test
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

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