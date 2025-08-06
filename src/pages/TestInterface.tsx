import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  ArrowRight,
  Flag,
  Eye,
  EyeOff
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { startExamSession, getCurrentExamSession, ExamSessionData, StartExamRequest, navigateToQuestion, NavigationRequest, submitExam, SubmitExamRequest, autoSaveExam, AutoSaveRequest } from "@/utils/api";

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


const TestInterface = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const location = useLocation();
  const { examId: stateExamId, examData, userId: stateUserId, examDetailsId: stateExamDetailsId, examPaperId: stateExamPaperId } = (location.state as LocationState) || {};

  // Get userId from localStorage if not in state
  const getUserIdFromStorage = () => {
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
  
  const userId = stateUserId || getUserIdFromStorage();

  console.log("🚀 ~ :53 ~ TestInterface ~ userId:", userId)

  
  // Use examDetailsId from state, or use examId as fallback
  const examDetailsId = stateExamDetailsId || stateExamId || id;

  console.log("🚀 ~ :59 ~ TestInterface ~ examDetailsId:", examDetailsId)

  
  // Use hardcoded examPaperId for now
  const examPaperId = stateExamPaperId || "689089a78c0b480245d54a43";

  console.log("🚀 ~ :65 ~ TestInterface ~ examPaperId:", examPaperId)


  console.log("🚀 ~ :53 ~ TestInterface ~ examData:", examData)



  // Use examId from state first, then from URL params
  const examId = stateExamId || id;


  // Use examData from props if available, otherwise fallback to hardcoded data
  const examInfoData = examData || {
    _id: "689089a78c0b480245d54a43",
    name: "Default Exam",
    description: "Default exam for testing",
    durationMinutes: 60,
    totalQuestions: 50,
    difficulty: "medium",
    category: "general"
  };

  console.log("🚀 ~ :53 ~ TestInterface ~ examInfoData:", examInfoData)

  // Section selection state - for section-based exams (removed as API provides fixed order)
  // const [showSectionSelection, setShowSectionSelection] = useState(false);
  
  // Exam session state
  const [examSession, setExamSession] = useState<ExamSessionData | null>(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [isResuming, setIsResuming] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [navigationLoading, setNavigationLoading] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(examInfoData?.durationMinutes * 60 || 3600); // 1 hour in seconds fallback
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [showExplanation, setShowExplanation] = useState(false);
  
  // Section-based test state
  const [currentSection, setCurrentSection] = useState(0);
  const [sectionTimeLeft, setSectionTimeLeft] = useState<{ [key: number]: number }>({});
  const [isTestSectionBased, setIsTestSectionBased] = useState(false);
  const [testSections, setTestSections] = useState<TestSection[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Auto-save state
  const [visitedQuestions, setVisitedQuestions] = useState<Set<number>>(new Set());
  const [questionTimeSpent, setQuestionTimeSpent] = useState<{ [key: string]: number }>({});
  const [autoSaveInterval, setAutoSaveInterval] = useState<NodeJS.Timeout | null>(null);

  const currentQuestionData = examSession?.currentQuestion?.question;

  // Helper function to get option letter (A, B, C, D) from full option text
  const getOptionLetter = (selectedOptionText: string): string => {
    if (!selectedOptionText || !currentQuestionData?.options) return '';
    
    const optionIndex = currentQuestionData.options.findIndex(option => option === selectedOptionText);
    if (optionIndex === -1) return '';
    
    return String.fromCharCode(65 + optionIndex); // 65 is ASCII for 'A'
  };

  // Helper function to get full option text from letter (A, B, C, D)
  const getOptionTextFromLetter = (letter: string, options: string[]): string => {
    if (!letter || !options) return '';
    
    const optionIndex = letter.charCodeAt(0) - 65; // 65 is ASCII for 'A'
    if (optionIndex >= 0 && optionIndex < options.length) {
      return options[optionIndex];
    }
    
    return '';
  };

  const performAutoSave = async () => {
    if (!examSession?.sessionId || !currentQuestionData) return;
    
    try {
      // Update time spent on current question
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
      
      await autoSaveExam(autoSaveRequest);
      console.log('Auto-save completed successfully');
    } catch (error) {
      console.error('Auto-save failed:', error);
    }
  };

  const loadCurrentQuestionState = async (sessionId: string, questionIndex: number) => {
    try {
      const navigationRequest: NavigationRequest = {
        sessionId,
        questionIndex,
        timeSpentOnCurrent: 0,
        currentQuestionId: '',
        selectedOption: ''
      };
      
      const response = await navigateToQuestion(navigationRequest);
      
      if (response.success && response.data.userResponse?.selectedOption && response.data.question?.options) {
        const fullOptionText = getOptionTextFromLetter(response.data.userResponse.selectedOption, response.data.question.options);
        if (fullOptionText) {
          setAnswers(prev => ({
            ...prev,
            [questionIndex]: fullOptionText
          }));
        }
        
        // Update flagged questions state if marked for review
        if (response.data.userResponse.isMarkedForReview) {
          setFlaggedQuestions(prev => new Set([...prev, questionIndex]));
        }
      }
    } catch (error) {
      console.error('Error loading current question state:', error);
      // Don't throw error, just log - this is not critical for exam functioning
    }
  };

  const loadExamInterface = (sessionData: any) => {
    setExamSession(sessionData);
    
    // Set current question from session data - API provides the exact question to show
    setCurrentQuestion(sessionData.currentQuestion.index);
    
    // Initialize question start time for time tracking
    setQuestionStartTime(Date.now());
    
    // Load previously selected answers and flags when resuming session
    // We need to fetch the current question's userResponse to get the selected option
    if (sessionData.currentQuestion?.question?.options) {
      // The sessionData should contain userResponse, but if not, we'll get it via navigation API
      loadCurrentQuestionState(sessionData.sessionId, sessionData.currentQuestion.index);
    }
    
    // Initialize timing based on session data
    if (sessionData.timingType === 'section-based' && sessionData.timing.sections) {
      setIsTestSectionBased(true);
      // Directly start with the current question from API, no section selection screen
      
      // Convert API sections to TestSection format
      const apiSections = sessionData.timing.sections.map((section: any, index: number) => ({
        id: section.sectionId,
        name: section.name,
        timeLimit: section.durationMinutes * 60,
        questions: Array.from({ length: Math.ceil(sessionData.totalQuestions / sessionData.timing.sections!.length) }, (_, i) => 
          index * Math.ceil(sessionData.totalQuestions / sessionData.timing.sections!.length) + i
        ).filter((q: number) => q < sessionData.totalQuestions),
        isCompleted: section.status === 'completed'
      }));
      
      setTestSections(apiSections);
      
      // Initialize section timers from API data
      const initialSectionTimes: { [key: number]: number } = {};
      sessionData.timing.sections.forEach((section: any, index: number) => {
        initialSectionTimes[index] = section.remainingSeconds;
      });
      setSectionTimeLeft(initialSectionTimes);
      
      // Set current section based on active section from API
      const activeSectionIndex = sessionData.timing.sections.findIndex((s: any) => s.isActive);
      if (activeSectionIndex !== -1) {
        setCurrentSection(activeSectionIndex);
      }
      
      // Since API provides fixed section order, user cannot change sections
      // The current question is already set from sessionData.currentQuestion.index
      
    } else if (sessionData.timing.overall) {
      setTimeLeft(sessionData.timing.overall.remainingSeconds);
    }
  };

  // Initialize exam session
  useEffect(() => {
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
            // Session already active - fetch current session state
            console.log('Session already active:', data.data.sessionId);
            
            const currentSessionResponse = await getCurrentExamSession(userId, examDetailsId);
            
            if (currentSessionResponse.success) {
              // Load the existing session
              loadExamInterface(currentSessionResponse.data);
              setIsResuming(true);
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

  // Timer effect - handles both overall and section-based timers
  useEffect(() => {
    if (isTestSectionBased) {
      // Section-based timer
      if (sectionTimeLeft[currentSection] > 0) {
        const timer = setTimeout(() => {
          setSectionTimeLeft(prev => ({
            ...prev,
            [currentSection]: prev[currentSection] - 1
          }));
        }, 1000);
        return () => clearTimeout(timer);
      } else if (sectionTimeLeft[currentSection] === 0) {
        // Auto submit when time expires
        if (currentSection < testSections.length - 1) {
          setCurrentSection(currentSection + 1);
          setCurrentQuestion(testSections[currentSection + 1].questions[0]);
        } else {
          submitTest('auto_submitted');
        }
      }
    } else {
      // Overall timer
      if (timeLeft > 0) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      } else if (timeLeft === 0) {
        submitTest('auto_submitted');
      }
    }
  }, [timeLeft, sectionTimeLeft, currentSection, isTestSectionBased, testSections]);

  // Auto-save interval effect
  useEffect(() => {
    if (examSession?.sessionId) {
      // Set up auto-save interval (60 seconds)
      const interval = setInterval(() => {
        performAutoSave();
      }, 60000);
      
      setAutoSaveInterval(interval);
      
      return () => {
        if (interval) {
          clearInterval(interval);
        }
      };
    }
  }, [examSession?.sessionId, currentQuestion, answers, flaggedQuestions, questionStartTime]);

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

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColorClass = (seconds: number) => {
    return seconds < 300 ? 'text-destructive' : 'text-foreground';
  };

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

  const goToQuestion = async (index: number) => {
    if (!examSession?.sessionId || navigationLoading) return;
    
    // Check if question belongs to current section for section-based tests
    if (isTestSectionBased) {
      const currentSectionData = testSections[currentSection];
      if (!currentSectionData || !currentSectionData.questions.includes(index)) {
        return; // Question not in current section
      }
    }
    
    setNavigationLoading(true);
    const timeSpentOnCurrent = Math.floor((Date.now() - questionStartTime) / 1000);
    
    try {
      const navigationRequest: NavigationRequest = {
        sessionId: examSession.sessionId,
        questionIndex: index,
        timeSpentOnCurrent,
        currentQuestionId: currentQuestionData?.question_id || '',
        selectedOption: getOptionLetter(answers[currentQuestion] || '')
      };
      
      const response = await navigateToQuestion(navigationRequest);
      
      if (response.success) {
        // Update exam session with new question data
        setExamSession(prev => prev ? {
          ...prev,
          currentQuestion: {
            index: response.data.questionIndex,
            question: response.data.question,
            sectionId: response.data.navigation.currentSectionId
          }
        } : null);
        
        setCurrentQuestion(response.data.questionIndex);
        setShowExplanation(false);
        setQuestionStartTime(Date.now());
        
        // Update answers state with the user's previous response if available
        if (response.data.userResponse?.selectedOption && response.data.question?.options) {
          const fullOptionText = getOptionTextFromLetter(response.data.userResponse.selectedOption, response.data.question.options);
          if (fullOptionText) {
            setAnswers(prev => ({
              ...prev,
              [response.data.questionIndex]: fullOptionText
            }));
          }
        } else {
          // Clear answer if no previous response
          setAnswers(prev => {
            const updated = { ...prev };
            delete updated[response.data.questionIndex];
            return updated;
          });
        }
        
        // Update flagged questions state if marked for review
        if (response.data.userResponse?.isMarkedForReview) {
          setFlaggedQuestions(prev => new Set([...prev, response.data.questionIndex]));
        } else {
          setFlaggedQuestions(prev => {
            const updated = new Set(prev);
            updated.delete(response.data.questionIndex);
            return updated;
          });
        }
        
        // Update timing if provided
        if (response.data.timing && response.data.timing.remainingTime) {
          if (isTestSectionBased) {
            // Update section timer based on current section
            const activeSectionIndex = testSections.findIndex(s => s.id === response.data.navigation.currentSectionId);
            if (activeSectionIndex !== -1) {
              setSectionTimeLeft(prev => ({
                ...prev,
                [activeSectionIndex]: response.data.timing.remainingTime
              }));
            }
          } else {
            setTimeLeft(response.data.timing.remainingTime);
          }
        }
      }
    } catch (error) {
      console.error('Navigation error:', error);
      // Don't navigate if API fails - stay on current question
    } finally {
      setNavigationLoading(false);
    }
  };

  const switchToSection = (sectionIndex: number) => {
    if (sectionIndex < testSections.length) {
      setCurrentSection(sectionIndex);
      setCurrentQuestion(testSections[sectionIndex].questions[0]);
      setShowExplanation(false);
    }
  };

  const getCurrentSectionQuestions = () => {
    if (isTestSectionBased && testSections[currentSection]) {
      return testSections[currentSection].questions;
    }
    return Array.from({ length: examSession?.totalQuestions || 0 }, (_, i) => i);
  };


  const nextQuestion = async () => {
    if (!examSession?.sessionId || navigationLoading) return;
    
    setNavigationLoading(true);
    const timeSpentOnCurrent = Math.floor((Date.now() - questionStartTime) / 1000);
    
    try {
      let targetIndex: number;
      
      if (isTestSectionBased) {
        const currentSectionData = testSections[currentSection];
        if (currentSectionData) {
          const currentIndexInSection = currentSectionData.questions.indexOf(currentQuestion);
          if (currentIndexInSection < currentSectionData.questions.length - 1) {
            targetIndex = currentSectionData.questions[currentIndexInSection + 1];
          } else {
            return; // Can't go beyond current section
          }
        } else {
          return;
        }
      } else {
        if (currentQuestion < (examSession?.totalQuestions || 0) - 1) {
          targetIndex = currentQuestion + 1;
        } else {
          return; // Can't go beyond last question
        }
      }
      
      const navigationRequest: NavigationRequest = {
        sessionId: examSession.sessionId,
        questionIndex: targetIndex,
        timeSpentOnCurrent,
        currentQuestionId: currentQuestionData?.question_id || '',
        selectedOption: getOptionLetter(answers[currentQuestion] || '')
      };
      
      const response = await navigateToQuestion(navigationRequest);
      
      if (response.success) {
        // Update exam session with new question data
        setExamSession(prev => prev ? {
          ...prev,
          currentQuestion: {
            index: response.data.questionIndex,
            question: response.data.question,
            sectionId: response.data.navigation.currentSectionId
          }
        } : null);
        
        setCurrentQuestion(response.data.questionIndex);
        setShowExplanation(false);
        setQuestionStartTime(Date.now());
        
        // Update answers state with the user's previous response if available
        if (response.data.userResponse?.selectedOption && response.data.question?.options) {
          const fullOptionText = getOptionTextFromLetter(response.data.userResponse.selectedOption, response.data.question.options);
          if (fullOptionText) {
            setAnswers(prev => ({
              ...prev,
              [response.data.questionIndex]: fullOptionText
            }));
          }
        } else {
          // Clear answer if no previous response
          setAnswers(prev => {
            const updated = { ...prev };
            delete updated[response.data.questionIndex];
            return updated;
          });
        }
        
        // Update flagged questions state if marked for review
        if (response.data.userResponse?.isMarkedForReview) {
          setFlaggedQuestions(prev => new Set([...prev, response.data.questionIndex]));
        } else {
          setFlaggedQuestions(prev => {
            const updated = new Set(prev);
            updated.delete(response.data.questionIndex);
            return updated;
          });
        }
        
        // Update timing if provided
        if (response.data.timing && response.data.timing.remainingTime) {
          if (isTestSectionBased) {
            // Update section timer based on current section
            const activeSectionIndex = testSections.findIndex(s => s.id === response.data.navigation.currentSectionId);
            if (activeSectionIndex !== -1) {
              setSectionTimeLeft(prev => ({
                ...prev,
                [activeSectionIndex]: response.data.timing.remainingTime
              }));
            }
          } else {
            setTimeLeft(response.data.timing.remainingTime);
          }
        }
      }
    } catch (error) {
      console.error('Navigation error:', error);
      // Don't navigate if API fails - stay on current question
    } finally {
      setNavigationLoading(false);
    }
  };

  const previousQuestion = async () => {
    if (!examSession?.sessionId || navigationLoading) return;
    
    setNavigationLoading(true);
    const timeSpentOnCurrent = Math.floor((Date.now() - questionStartTime) / 1000);
    
    try {
      let targetIndex: number;
      
      if (isTestSectionBased) {
        const currentSectionData = testSections[currentSection];
        if (currentSectionData) {
          const currentIndexInSection = currentSectionData.questions.indexOf(currentQuestion);
          if (currentIndexInSection > 0) {
            targetIndex = currentSectionData.questions[currentIndexInSection - 1];
          } else {
            return; // Can't go before first question in section
          }
        } else {
          return;
        }
      } else {
        if (currentQuestion > 0) {
          targetIndex = currentQuestion - 1;
        } else {
          return; // Can't go before first question
        }
      }
      
      const navigationRequest: NavigationRequest = {
        sessionId: examSession.sessionId,
        questionIndex: targetIndex,
        timeSpentOnCurrent,
        currentQuestionId: currentQuestionData?.question_id || '',
        selectedOption: getOptionLetter(answers[currentQuestion] || '')
      };
      
      const response = await navigateToQuestion(navigationRequest);
      
      if (response.success) {
        // Update exam session with new question data
        setExamSession(prev => prev ? {
          ...prev,
          currentQuestion: {
            index: response.data.questionIndex,
            question: response.data.question,
            sectionId: response.data.navigation.currentSectionId
          }
        } : null);
        
        setCurrentQuestion(response.data.questionIndex);
        setShowExplanation(false);
        setQuestionStartTime(Date.now());
        
        // Update answers state with the user's previous response if available
        if (response.data.userResponse?.selectedOption && response.data.question?.options) {
          const fullOptionText = getOptionTextFromLetter(response.data.userResponse.selectedOption, response.data.question.options);
          if (fullOptionText) {
            setAnswers(prev => ({
              ...prev,
              [response.data.questionIndex]: fullOptionText
            }));
          }
        } else {
          // Clear answer if no previous response
          setAnswers(prev => {
            const updated = { ...prev };
            delete updated[response.data.questionIndex];
            return updated;
          });
        }
        
        // Update flagged questions state if marked for review
        if (response.data.userResponse?.isMarkedForReview) {
          setFlaggedQuestions(prev => new Set([...prev, response.data.questionIndex]));
        } else {
          setFlaggedQuestions(prev => {
            const updated = new Set(prev);
            updated.delete(response.data.questionIndex);
            return updated;
          });
        }
        
        // Update timing if provided
        if (response.data.timing && response.data.timing.remainingTime) {
          if (isTestSectionBased) {
            // Update section timer based on current section
            const activeSectionIndex = testSections.findIndex(s => s.id === response.data.navigation.currentSectionId);
            if (activeSectionIndex !== -1) {
              setSectionTimeLeft(prev => ({
                ...prev,
                [activeSectionIndex]: response.data.timing.remainingTime
              }));
            }
          } else {
            setTimeLeft(response.data.timing.remainingTime);
          }
        }
      }
    } catch (error) {
      console.error('Navigation error:', error);
      // Don't navigate if API fails - stay on current question
    } finally {
      setNavigationLoading(false);
    }
  };

  const submitTest = async (submissionType: 'user_submitted' | 'auto_submitted' = 'user_submitted') => {
    if (!examSession?.sessionId) {
      console.error("No session ID available for submission");
      return;
    }

    // Clean up auto-save interval before submitting
    if (autoSaveInterval) {
      clearInterval(autoSaveInterval);
      setAutoSaveInterval(null);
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

  const progress = isTestSectionBased 
    ? ((getCurrentSectionQuestions().indexOf(currentQuestion) + 1) / getCurrentSectionQuestions().length) * 100 
    : ((currentQuestion + 1) / (examSession?.totalQuestions || 1)) * 100;
    
  const answeredCount = isTestSectionBased
    ? getCurrentSectionQuestions().filter(q => answers.hasOwnProperty(q)).length
    : Object.keys(answers).length;

  // handleSectionSelect function removed - API provides fixed section order

  // Show loading state while initializing session
  if (sessionLoading) {
    return (
      <div className="min-h-screen bg-gradient-secondary flex items-center justify-center">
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
      <div className="min-h-screen bg-gradient-secondary flex items-center justify-center">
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

  // Section selection screen removed - API provides fixed order and current question
  // Users are directly redirected to the current question from the active section

  return (
    <div className="min-h-screen bg-gradient-secondary">
      {/* Header */}
      <div className="bg-white border-b border-border p-2 sm:p-3 md:p-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-1 sm:gap-2 md:gap-4 min-w-0 flex-1">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate('/')}
                className="shrink-0 px-2 sm:px-3"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="ml-1 text-xs sm:text-sm">Exit</span>
              </Button>
              <div className="min-w-0 flex-1">
                <h1 className="text-xs sm:text-sm md:text-lg font-semibold text-foreground truncate">
                  {examInfoData?.name || 'Test'}
                </h1>
                <p className="text-xs text-muted-foreground">
                  {(examInfoData?.difficulty || 'medium').toUpperCase()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 md:gap-6 shrink-0">
              {isTestSectionBased && (
                <div className="text-center">
                  <div className="text-xs text-muted-foreground">Section</div>
                  <div className="text-xs sm:text-sm md:text-base font-bold text-foreground">
                    {testSections[currentSection]?.name.split(' ')[0] || 'Section'}
                  </div>
                </div>
              )}
              <div className="text-center">
                <div className="text-xs text-muted-foreground">
                  {isTestSectionBased ? 'Section Time' : 'Time'}
                </div>
                <div className={`text-xs sm:text-sm md:text-lg font-bold ${
                  getTimerColorClass(isTestSectionBased ? sectionTimeLeft[currentSection] || 0 : timeLeft)
                }`}>
                  {formatTime(isTestSectionBased ? sectionTimeLeft[currentSection] || 0 : timeLeft)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-muted-foreground">Progress</div>
                <div className="text-xs sm:text-sm md:text-lg font-bold text-foreground">
                  {isTestSectionBased 
                    ? `${getCurrentSectionQuestions().indexOf(currentQuestion) + 1}/${getCurrentSectionQuestions().length}`
                    : `${currentQuestion + 1}/${examSession?.totalQuestions || 0}`
                  }
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2 sm:mt-3">
            <Progress value={progress} className="h-1.5 md:h-2" />
          </div>

          {/* Section Navigation Tabs */}
          {isTestSectionBased && (
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {testSections.map((section, index) => (
                <Button
                  key={section.id}
                  variant={currentSection === index ? "default" : "outline"}
                  size="sm"
                  onClick={() => switchToSection(index)}
                  className={`text-xs px-3 py-1 ${
                    currentSection === index 
                      ? 'bg-primary text-primary-foreground' 
                      : sectionTimeLeft[index] === 0 
                        ? 'bg-destructive/10 text-destructive border-destructive' 
                        : ''
                  }`}
                >
                  <span className="truncate max-w-[120px]">
                    {section.name.split(' ')[0]}
                  </span>
                  <Badge 
                    variant="secondary" 
                    className="ml-2 text-xs h-4 px-1"
                  >
                    {formatTime(sectionTimeLeft[index] || 0)}
                  </Badge>
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-3 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
          {/* Question Navigation Panel - LEFT SIDE */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <Card className="shadow-card lg:sticky lg:top-24">
              <CardHeader className="pb-3 md:pb-6">
                <CardTitle className="text-base md:text-lg">
                  {isTestSectionBased 
                    ? `${testSections[currentSection]?.name || 'Section'} Questions`
                    : 'All questions'
                  }
                </CardTitle>
                <CardDescription className="text-xs md:text-sm">
                  {answeredCount}/{isTestSectionBased ? getCurrentSectionQuestions().length : examSession?.totalQuestions || 0} answered
                </CardDescription>
              </CardHeader>
              <CardContent className="p-3 md:p-6 pt-0">
                <div className="space-y-2 max-h-[300px] lg:max-h-[600px] overflow-y-auto">
                  {(isTestSectionBased ? getCurrentSectionQuestions() : Array.from({ length: examSession?.totalQuestions || 0 }, (_, i) => i)).map((questionIndex, displayIndex) => {
                    const questionData = { question: `Question ${questionIndex + 1}` };
                    const isAnswered = answers.hasOwnProperty(questionIndex);
                    const isFlagged = flaggedQuestions.has(questionIndex);
                    const isCurrent = questionIndex === currentQuestion;
                    const questionPreview = questionData.question.length > 40
                      ? questionData.question.substring(0, 40) + "..."
                      : questionData.question;

                    return (
                      <button
                        key={questionIndex}
                        onClick={() => goToQuestion(questionIndex)}
                        className={`w-full p-2 md:p-3 text-left border rounded-lg transition-all duration-200 hover:scale-[1.02] ${isCurrent
                          ? 'border-primary bg-primary/10 text-primary shadow-sm'
                          : isAnswered
                            ? 'border-success bg-success/5 text-foreground'
                            : 'border-border hover:border-primary/50 hover:bg-muted/50'
                          }`}
                      >
                        <div className="flex items-start gap-2 md:gap-3">
                          <div className={`mt-0.5 w-5 h-5 md:w-6 md:h-6 rounded text-xs font-medium flex items-center justify-center shrink-0 ${isCurrent
                            ? 'bg-primary text-primary-foreground'
                            : isAnswered
                              ? 'bg-success text-success-foreground'
                              : 'bg-muted text-muted-foreground'
                            }`}>
                            {isTestSectionBased ? displayIndex + 1 : questionIndex + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs md:text-sm font-medium text-foreground mb-1">
                              Question {isTestSectionBased ? displayIndex + 1 : questionIndex + 1}
                            </div>
                            <div className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                              {questionPreview}
                            </div>
                          </div>
                          {isFlagged && (
                            <Flag className="w-3 h-3 text-warning shrink-0 mt-0.5" />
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
            <Card className="shadow-card">
              <CardHeader className="pb-4 md:pb-6">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2 md:gap-3">
                    <Badge variant="outline" className="text-xs md:text-sm">
                      Question {currentQuestion + 1}
                    </Badge>
                    <Badge className="text-xs md:text-sm">
                      {(currentQuestionData?.domain).toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 md:gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowExplanation(!showExplanation)}
                      className="text-xs md:text-sm p-2 md:p-3"
                    >
                      {showExplanation ? <EyeOff className="w-3 h-3 md:w-4 md:h-4" /> : <Eye className="w-3 h-3 md:w-4 md:h-4" />}
                      <span className="hidden sm:ml-1 sm:inline">{showExplanation ? 'Hide' : 'Show'}</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={toggleFlag}
                      className={`p-2 md:p-3 ${flaggedQuestions.has(currentQuestion) ? 'text-warning' : ''}`}
                    >
                      <Flag className="w-3 h-3 md:w-4 md:h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-semibold text-foreground mb-4 md:mb-6 leading-relaxed">
                  {currentQuestionData?.question}
                </h3>

                {((currentQuestionData as any)?.type === 'multiple-choice' || currentQuestionData?.options) && (
                  <div className="space-y-3 md:space-y-4">
                    {currentQuestionData.options.map((option, index) => {
                      const isSelected = answers[currentQuestion] === option;
                      return (
                        <button
                          key={index}
                          onClick={() => handleAnswerSelect(option)}
                          className={`w-full p-3 md:p-4 text-left border rounded-lg transition-all duration-200 hover:scale-[1.01] ${isSelected
                            ? 'border-primary bg-primary/5 text-primary shadow-sm'
                            : 'border-border hover:border-primary/50 hover:bg-muted/50'
                            }`}
                        >
                          <div className="flex items-center gap-3 md:gap-4">
                            <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'
                              }`}>
                              {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                            <span className="text-sm md:text-base text-foreground leading-relaxed">{option}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {showExplanation && (
                  <div className="mt-4 md:mt-6 p-3 md:p-4 bg-muted/50 rounded-lg border border-border">
                    <h4 className="font-semibold text-foreground mb-2 text-sm md:text-base">Explanation:</h4>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{(currentQuestionData as any)?.explanation}</p>
                  </div>
                )}

                <div className="flex items-center justify-between mt-6 md:mt-8 gap-3">
                  <Button
                    variant="outline"
                    onClick={previousQuestion}
                    disabled={navigationLoading || (isTestSectionBased 
                      ? getCurrentSectionQuestions().indexOf(currentQuestion) === 0
                      : currentQuestion === 0)
                    }
                    className="flex items-center gap-1 md:gap-2"
                  >
                    <ArrowLeft className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="text-sm md:text-base">{navigationLoading ? 'Loading...' : 'Previous'}</span>
                  </Button>

                  {(isTestSectionBased 
                    ? (currentSection === testSections.length - 1 && getCurrentSectionQuestions().indexOf(currentQuestion) === getCurrentSectionQuestions().length - 1)
                    : currentQuestion === (examSession?.totalQuestions || 0) - 1
                  ) ? (
                    <Button 
                      variant="gradient" 
                      onClick={() => submitTest('user_submitted')} 
                      disabled={isSubmitting}
                      className="text-sm md:text-base px-6 md:px-8"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Test'}
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button 
                        onClick={nextQuestion} 
                        disabled={navigationLoading}
                        className="flex items-center gap-1 md:gap-2"
                      >
                        <span className="text-sm md:text-base">{navigationLoading ? 'Loading...' : 'Next'}</span>
                        <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                      </Button>
                      {isTestSectionBased && getCurrentSectionQuestions().indexOf(currentQuestion) === getCurrentSectionQuestions().length - 1 && currentSection < testSections.length - 1 && (
                        <Button 
                          variant="outline" 
                          onClick={() => switchToSection(currentSection + 1)}
                          className="flex items-center gap-1 md:gap-2"
                        >
                          <span className="text-sm md:text-base">Next Section</span>
                          <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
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
    </div>
  );
};

export default TestInterface;