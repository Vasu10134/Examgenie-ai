const API_BASE_URL = 'https://examgenie-backend.onrender.com/api';

export interface Department {
  _id: string;
  name: string;
  description: string;
  totalCategory: number;
  category: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Exam {
  _id: string;
  name: string | {
    name: string;
    description: string;
    example_data?: any;
  };
  description: string;
  durationMinutes: number;
  totalQuestions: number | null;
  negativeMarking: string;
  difficulty: string;
  participants: number | string;
  category: string;
  level: string;
  type: string;
  attempts: string;
  instructions: string[];
  relatedExams: {
    name: string;
    totalQuestions: number | null;
    durationMinutes: number;
  }[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  timingConfig?: any;
}

export interface SubCategory {
  _id: string;
  name: string;
  description: string;
  exams: Exam[];
}

export interface Category {
  _id: string;
  name: string;
  description: string;
  totalExams: number;
  exams: Exam[];
  subCategories: SubCategory[];
}

export interface DepartmentDetails {
  categories: Category[];
}

export const fetchDepartments = async (): Promise<Department[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/departments`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching departments:', error);
    throw error;
  }
};

export const fetchDepartmentDetails = async (departmentId: string): Promise<DepartmentDetails> => {
  try {
    const response = await fetch(`${API_BASE_URL}/departments/${departmentId}/details`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching department details:', error);
    throw error;
  }
};

export interface ExamSet {
  _id: string;
  name: string;
  description: string;
  difficulty: string;
  questions: number;
  duration: number;
  attempts: number;
  examId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExamWithSets {
  exam: Exam;
  examSets: ExamSet[];
}

export const fetchExamDetails = async (examId: string): Promise<Exam> => {
  try {
    const response = await fetch(`${API_BASE_URL}/exam-details/${examId}`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching exam details:', error);
    throw error;
  }
};

export const fetchExamWithSets = async (examId: string): Promise<ExamWithSets> => {
  if (!examId) {
    throw new Error('Exam ID is required');
  }

  try {
    // Fetch exam details first
    const examResponse = await fetch(`${API_BASE_URL}/exam-details/${examId}`, { 
      credentials: 'include',
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (!examResponse.ok) {
      throw new Error(`Failed to fetch exam details: ${examResponse.status} ${examResponse.statusText}`);
    }
    
    const exam = await examResponse.json();
    
    if (!exam) {
      throw new Error('No exam data received from server');
    }
    
    // Try to fetch exam sets, but handle 404 gracefully
    let examSets;
    try {
      const setsResponse = await fetch(`${API_BASE_URL}/exam-details/${examId}/sets`, { 
        credentials: 'include',
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (setsResponse.ok) {
        examSets = await setsResponse.json();
      } else if (setsResponse.status === 404) {
        // Sets endpoint doesn't exist, use mock data
        console.log('Sets endpoint not found, using mock data');
        examSets = generateMockExamSets(examId);
      } else {
        console.warn(`Sets endpoint failed with status ${setsResponse.status}, using mock data`);
        examSets = generateMockExamSets(examId);
      }
    } catch (error) {
      // If sets fetch fails, fall back to mock data
      console.log('Failed to fetch sets, using mock data:', error);
      examSets = generateMockExamSets(examId);
    }
    
    // Ensure examSets is an array
    if (!Array.isArray(examSets)) {
      examSets = generateMockExamSets(examId);
    }
    
    return { exam, examSets };
  } catch (error) {
    console.error('Error fetching exam with sets:', error);
    
    // Fallback: try the alternative endpoint
    try {
      console.log('Attempting fallback to fetchExamDetails...');
      const exam = await fetchExamDetails(examId);
      const examSets = generateMockExamSets(examId);
      return { exam, examSets };
    } catch (fallbackError) {
      console.error('Fallback also failed:', fallbackError);
      throw new Error(`Failed to load exam details. Please check your internet connection and try again. (${error instanceof Error ? error.message : 'Unknown error'})`);
    }
  }
};

export interface DepartmentWithExams {
  _id: string;
  name: string;
  description: string;
  exams: Exam[];
}

export const fetchDepartmentsWithExams = async (): Promise<DepartmentWithExams[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams/departments-with-exams`, {
      credentials: 'include',
    });
    
    if (!response.ok) {
      console.error(`API Error: ${response.status} ${response.statusText}`);
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    const responseData = await response.json();
    console.log('Raw API response:', responseData);
    
    // Extract departments and exams from the nested structure
    const departments = responseData.data?.departments || [];
    const exams = responseData.data?.exams || [];
    
    console.log('Departments:', departments.length);
    console.log('Exams:', exams.length);
    
    // Group exams by department_id and create the DepartmentWithExams structure
    const departmentsWithExams: DepartmentWithExams[] = departments.map((dept: any) => {
      const departmentExams = exams.filter((exam: any) => exam.department_id === dept._id);
      
      return {
        _id: dept._id,
        name: dept.name,
        description: dept.description,
        exams: departmentExams
      };
    });
    
    console.log('Processed departments with exams:', departmentsWithExams.map(d => ({
      name: d.name,
      examCount: d.exams.length
    })));
    
    return departmentsWithExams;
  } catch (error) {
    console.error('Error fetching departments with exams:', error);
    throw error;
  }
};

// Exam session types
export interface ExamSection {
  sectionId: string;
  name: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'expired';
  startTime: string | null;
  endTime: string | null;
  durationMinutes: number;
  timeSpentSeconds: number;
  remainingSeconds: number;
  isActive: boolean;
  autoSubmitted: boolean;
  order: number;
}

export interface ExamTiming {
  type: 'section-based' | 'overall' | 'hybrid';
  startTime: string;
  endTime?: string;
  expectedEndTime: string;
  lastActivityTime: string;
  totalDurationMinutes: number;
  sections?: ExamSection[];
  overall?: {
    durationMinutes: number;
    timeSpentSeconds: number;
    remainingSeconds: number;
    isActive: boolean;
  };
}

export interface ExamQuestion {
  _id: string;
  question_id: string;
  domain: string;
  task: string;
  question: string;
  options: string[];
  correct_answer: string;
  explanation: string;
  difficulty: string;
  points: number;
  aws_services?: string[];
  tags?: string[];
  option_explanations?: Array<{
    _id: string;
    option: string;
    explanation: string;
    is_correct: boolean;
  }>;
}

export interface QuestionStatus {
  questionIndex: number;
  questionId: string;
  hasAnswer: boolean;
  selectedOption: string | null;
  isMarkedForReview: boolean;
  timeSpent: number;
}

// Focus and violation tracking interfaces
export interface FocusEvent {
  type: 'focus_lost' | 'focus_gained' | 'tab_switch' | 'window_minimize';
  timestamp: string;
  reason?: 'tab_switch' | 'window_minimize' | 'browser_blur' | 'manual_pause';
  pauseDurationSeconds?: number;
}

export interface Violation {
  type: 'multiple_tab_switch' | 'copy_paste' | 'right_click' | 'dev_tools' | 'excessive_pause';
  timestamp: string;
  details?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  handled: boolean;
}

export interface SessionMetadata {
  ipAddress: string;
  userAgent: string;
  browserInfo?: {
    name: string;
    version: string;
  };
  deviceType: 'desktop' | 'tablet' | 'mobile';
  screenResolution?: string;
  timezone?: string;
  autoSaveCount: number;
  lastAutoSave?: string;
  startLocation?: string;
}

export interface NavigationData {
  currentQuestionIndex: number;
  currentSectionId?: string;
  visitedQuestions: number[];
  bookmarkedQuestions: number[];
  questionSequence: Array<{
    questionIndex: number;
    timestamp: string;
    timeSpent: number;
  }>;
}

export interface ExamSessionData {
  sessionId: string;
  userId?: string;
  examDetailsId?: string;
  examPaperId?: string;
  isPracticeMode?: boolean;
  status?: 'not_started' | 'in_progress' | 'completed' | 'auto_submitted' | 'expired' | 'terminated';
  examTitle: string;
  totalQuestions: number;
  durationMinutes: number;
  timingType: 'section-based' | 'overall' | 'hybrid';
  currentQuestion?: {
    index: number;
    question: ExamQuestion;
    sectionId?: string;
  };
  timing: ExamTiming;
  instructions: string[];
  questionsStatus?: QuestionStatus[];
  navigation?: NavigationData;
  focusEvents?: FocusEvent[];
  violations?: Violation[];
  metadata?: SessionMetadata;
  totalPausedSeconds?: number;
  isPaused?: boolean;
  maxAllowedPauseSeconds?: number;
  progress?: {
    attempted: number;
    markedForReview: number;
    totalQuestions: number;
  };
}

export interface StartExamRequest {
  userId: string;
  examDetailsId: string;
  examPaperId: string;
  isPracticeMode?: boolean;
  location?: string;
  metadata?: {
    ipAddress?: string;
    userAgent?: string;
    browserInfo?: {
      name: string;
      version: string;
    };
    deviceType?: 'desktop' | 'tablet' | 'mobile';
    screenResolution?: string;
    timezone?: string;
  };
}

export interface StartExamResponse {
  success: boolean;
  message: string;
  data: ExamSessionData;
}

export const startExamSession = async (request: StartExamRequest): Promise<StartExamResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/start`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(request),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error starting exam session:', error);
    throw error;
  }
};

export interface GetCurrentSessionResponse {
  success: boolean;
  message: string;
  data: ExamSessionData & {
    status?: string;
    progress?: {
      attempted: number;
      markedForReview: number;
      totalQuestions: number;
    };
  };
}

export const getCurrentExamSession = async (userId: string, examDetailsId: string): Promise<GetCurrentSessionResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/current/${userId}/${examDetailsId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error getting current exam session:', error);
    throw error;
  }
};

export interface ResumeExamRequest {
  sessionId: string;
}

export interface ResumeExamResponse {
  success: boolean;
  message: string;
  data: ExamSessionData & {
    userResponse?: UserResponse;
    progress?: {
      totalQuestions: number;
      attempted: number;
      markedForReview: number;
      skipped: number;
      notAttempted: number;
    };
  };
}

export const resumeExamSession = async (request: ResumeExamRequest): Promise<ResumeExamResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/resume`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(request),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error resuming exam session:', error);
    throw error;
  }
};

export interface PauseExamRequest {
  sessionId: string;
}

export interface PauseExamResponse {
  success: boolean;
  message: string;
  data: {
    sessionId: string;
    status: string;
    pausedAt: string;
    totalTimeSpentSeconds?: number;
  };
}

export const pauseExamSession = async (request: PauseExamRequest): Promise<PauseExamResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/pause`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(request),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error pausing exam session:', error);
    throw error;
  }
};

// Navigation API interfaces
export interface NavigationRequest {
  sessionId: string;
  questionIndex: number;
  timeSpentOnCurrent: number;
  currentQuestionId: string;
  selectedOption: string;
  focusEvents?: FocusEvent[];
  violations?: Violation[];
}

export interface UserResponse {
  selectedOption: string | null;
  isMarkedForReview: boolean;
  isSkipped: boolean;
  timeSpent: number;
}

// This interface is now defined above with the new session data structure

export interface NavigationTiming {
  remainingTime: number;
  currentSection: string;
}

export interface NavigationResponse {
  success: boolean;
  message: string;
  data: {
    questionIndex: number;
    question: ExamQuestion;
    userResponse: UserResponse;
    navigation: NavigationData;
    timing: NavigationTiming;
  };
}

export const navigateToQuestion = async (request: NavigationRequest): Promise<NavigationResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/navigate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(request),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error navigating to question:', error);
    throw error;
  }
};

export interface SubmitExamRequest {
  sessionId: string;
  submissionType?: 'user_submitted' | 'auto_submitted';
}

export interface SubmitExamResponse {
  success: boolean;
  message: string;
  data: {
    sessionId: string;
    submissionType: string;
    finalScore: number;
    percentage: number;
    isPassed: boolean;
    completedAt: string;
    resultId: string;
    totalTimeSpentSeconds?: number;
  };
}

// Auto-save API interfaces
export interface AutoSaveRequest {
  sessionId: string;
  currentResponses: {
    questionId: string;
    selectedOption: string;
    isMarkedForReview?: boolean;
    timeSpent: number;
  }[];
  navigationState: {
    currentQuestionIndex: number;
    visitedQuestions: number[];
    bookmarkedQuestions?: number[];
  };
  timeSpentData: { [key: string]: number };
  focusEvents?: FocusEvent[];
  violations?: Violation[];
}

export interface AutoSaveResponse {
  success: boolean;
  message?: string;
  error?: string;
  action?: 'auto_submit_section' | 'auto_submit_test';
  data?: {
    savedResponses: number;
    autoSaveCount: number;
    lastSaved: string;
    remainingTime: number;
  };
}

export const autoSaveExam = async (request: AutoSaveRequest): Promise<AutoSaveResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/auto-save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(request),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      // Return the error data as AutoSaveResponse for proper handling
      return {
        success: false,
        error: data.error || data.message || `HTTP error! status: ${response.status}`,
        action: data.action
      };
    }
    
    return data;
  } catch (error) {
    console.error('Auto-save error:', error);
    throw error;
  }
};

export const submitExam = async (request: SubmitExamRequest): Promise<SubmitExamResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(request),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error submitting exam:', error);
    throw error;
  }
};

// Section choice and question handling utilities
export interface SectionChoiceRequest {
  sessionId: string;
  selectedSectionId: string;
}

export interface SectionChoiceResponse {
  success: boolean;
  message: string;
  data: {
    sessionId: string;
    currentQuestion: {
      index: number;
      question: ExamQuestion;
      sectionId: string;
    };
    timing: ExamTiming;
    progress: {
      totalQuestions: number;
      attempted: number;
      markedForReview: number;
    };
  };
}

export const selectExamSection = async (request: SectionChoiceRequest): Promise<SectionChoiceResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/select-section`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(request),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error selecting exam section:', error);
    throw error;
  }
};

// Utility functions for handling different exam scenarios
export const isFixedSectionExam = (examData: StartExamResponse): boolean => {
  return examData.data.currentQuestion !== undefined && examData.data.currentQuestion !== null;
};

export const isUserSectionChoiceExam = (examData: StartExamResponse): boolean => {
  return !examData.data.currentQuestion && 
         examData.data.timing.sections && 
         examData.data.timing.sections.length > 0 &&
         examData.data.timing.sections.every(section => section.status === 'not_started');
};

export const getAvailableSections = (examData: StartExamResponse): ExamSection[] => {
  if (!examData.data.timing.sections) return [];
  return examData.data.timing.sections.filter(section => section.status === 'not_started');
};

export const getCurrentActiveSection = (examData: StartExamResponse | GetCurrentSessionResponse): ExamSection | null => {
  if (!examData.data.timing.sections) return null;
  return examData.data.timing.sections.find(section => section.isActive) || null;
};

// Section Transition API Types
export interface SectionTransitionRequest {
  sessionId: string;
  newSectionId: string;
  newSectionIndex: number;
  transitionReason: 'auto_expired' | 'manual_switch';
}

export interface SectionTransitionResponse {
  success: boolean;
  message?: string;
  error?: string;
  data?: {
    newSectionId: string;
    newSectionIndex: number;
    transitionReason: string;
    timestamp: string;
  };
  sectionTimes?: { [key: number]: number };
  currentSectionId?: string;
}

/**
 * Notify backend about section transition
 */
export const sectionTransition = async (request: SectionTransitionRequest): Promise<SectionTransitionResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/section-transition`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(request)
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error in section transition API:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Section transition failed'
    };
  }
};

export const handleExamStartScenario = async (examData: StartExamResponse) => {
  if (isFixedSectionExam(examData)) {
    // Scenario 1: Fixed section with current question loaded
    return {
      type: 'fixed-section',
      needsSectionSelection: false,
      currentQuestion: examData.data.currentQuestion,
      activeSection: getCurrentActiveSection(examData),
      availableSections: []
    };
  } 
  
  if (isUserSectionChoiceExam(examData)) {
    // Scenario 2: User needs to choose section first
    return {
      type: 'user-choice',
      needsSectionSelection: true,
      currentQuestion: null,
      activeSection: null,
      availableSections: getAvailableSections(examData)
    };
  }
  
  // Fallback case
  return {
    type: 'unknown',
    needsSectionSelection: false,
    currentQuestion: examData.data.currentQuestion || null,
    activeSection: getCurrentActiveSection(examData),
    availableSections: getAvailableSections(examData)
  };
};

// Dashboard Activity API interfaces
export interface DashboardActivitySummary {
  totalExams: number;
  totalPausedExams: number;
  totalCompletedExams: number;
}

export interface ExamActivityItem {
  sessionId: string;
  examDetailsId?: string;
  examPaperId?: string;
  examTitle: string;
  examDescription: string;
  category: string;
  department?: string;
  totalQuestions: number;
  status: "submitted" | "paused";
  type: "completed" | "paused";
  progress: number;
  completedAt?: string;
  startedAt: string;
  pausedAt?: string;
  expectedEndTime?: string;
  totalTimeSpentSeconds?: number;
  totalPausedSeconds?: number;
  score?: number | null;
  maxScore?: number | null;
  percentage?: number | null;
  correctAnswers?: number | null;
  incorrectAnswers?: number | null;
  skippedQuestions?: number | null;
  resultId?: string | null;
  submissionType?: string;
  currentQuestionIndex?: number;
  timeSpentSeconds?: number;
  remainingSeconds?: number;
  lastActivityTime?: string;
  action: "Resume" | "Review";
}

export interface DashboardActivityResponse {
  success: boolean;
  data: {
    summary: DashboardActivitySummary;
    allExams: ExamActivityItem[];
    pausedExams: ExamActivityItem[];
    completedExams: ExamActivityItem[];
  };
}

export const fetchDashboardActivity = async (userId: string): Promise<DashboardActivityResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/activity/${userId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching dashboard activity:', error);
    throw error;
  }
};

// Focus and Violation Tracking APIs
export interface ReportViolationRequest {
  sessionId: string;
  violation: {
    type: 'multiple_tab_switch' | 'copy_paste' | 'right_click' | 'dev_tools' | 'excessive_pause';
    details?: string;
    severity?: 'low' | 'medium' | 'high' | 'critical';
  };
}

export interface ReportViolationResponse {
  success: boolean;
  message?: string;
  warning?: string;
  action?: 'warning' | 'terminate_session';
}

export const reportViolation = async (request: ReportViolationRequest): Promise<ReportViolationResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/report-violation`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(request),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error reporting violation:', error);
    throw error;
  }
};

export interface ReportFocusEventRequest {
  sessionId: string;
  focusEvent: {
    type: 'focus_lost' | 'focus_gained' | 'tab_switch' | 'window_minimize';
    reason?: 'tab_switch' | 'window_minimize' | 'browser_blur' | 'manual_pause';
  };
}

export interface ReportFocusEventResponse {
  success: boolean;
  message?: string;
  pausedTime?: number;
  shouldPause?: boolean;
}

export const reportFocusEvent = async (request: ReportFocusEventRequest): Promise<ReportFocusEventResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/focus-event`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(request),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error reporting focus event:', error);
    throw error;
  }
};

// Session Status API
export interface SessionStatusResponse {
  success: boolean;
  data: {
    sessionId: string;
    status: string;
    isPaused: boolean;
    totalPausedSeconds: number;
    violations: Violation[];
    focusEvents: FocusEvent[];
    lastActivityTime: string;
  };
}

export const getSessionStatus = async (sessionId: string): Promise<SessionStatusResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/paper/session-status/${sessionId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error getting session status:', error);
    throw error;
  }
};

// Temporary function to generate mock exam sets until API is ready
const generateMockExamSets = (examId: string): ExamSet[] => [
  {
    _id: examId,
    name: "Basic Concepts",
    description: "Fundamental concepts and basic problems",
    difficulty: "Easy",
    questions: 15,
    duration: 30,
    attempts: 3,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: examId,
    name: "Practice Set",
    description: "Quick practice questions for confidence building",
    difficulty: "Easy",
    questions: 10,
    duration: 20,
    attempts: 5,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: examId,
    name: "Intermediate Problems",
    description: "Standard difficulty questions with practical applications",
    difficulty: "Medium",
    questions: 20,
    duration: 45,
    attempts: 2,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: examId,
    name: "Mock Test 1",
    description: "Full-length mock test simulating real exam conditions",
    difficulty: "Medium",
    questions: 25,
    duration: 60,
    attempts: 2,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: examId,
    name: "Advanced Applications",
    description: "Complex problems requiring deep understanding",
    difficulty: "Hard",
    questions: 15,
    duration: 45,
    attempts: 1,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: examId,
    name: "Final Assessment",
    description: "Comprehensive test covering all advanced topics",
    difficulty: "Hard",
    questions: 30,
    duration: 90,
    attempts: 1,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];