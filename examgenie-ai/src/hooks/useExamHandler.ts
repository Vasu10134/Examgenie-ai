import { useState, useCallback } from 'react';
import { 
  startExamSession, 
  StartExamRequest, 
  StartExamResponse,
  selectExamSection,
  SectionChoiceRequest,
  handleExamStartScenario,
  ExamSection,
  ExamQuestion
} from '@/utils/api';

export type ExamScenarioType = 'fixed-section' | 'user-choice' | 'unknown';

export interface ExamHandlerState {
  // Loading states
  isStarting: boolean;
  isSelectingSection: boolean;
  
  // Exam data
  examData: StartExamResponse | null;
  scenario: {
    type: ExamScenarioType;
    needsSectionSelection: boolean;
    currentQuestion: any;
    activeSection: ExamSection | null;
    availableSections: ExamSection[];
  } | null;
  
  // Error handling
  error: string | null;
}

export interface UseExamHandlerReturn {
  state: ExamHandlerState;
  actions: {
    startExam: (request: StartExamRequest) => Promise<void>;
    selectSection: (sectionId: string) => Promise<void>;
    clearError: () => void;
    reset: () => void;
  };
  helpers: {
    isReady: boolean;
    needsSectionSelection: boolean;
    hasActiveQuestion: boolean;
    availableSections: ExamSection[];
  };
}

const initialState: ExamHandlerState = {
  isStarting: false,
  isSelectingSection: false,
  examData: null,
  scenario: null,
  error: null,
};

export const useExamHandler = (): UseExamHandlerReturn => {
  const [state, setState] = useState<ExamHandlerState>(initialState);

  const setError = useCallback((error: string) => {
    setState(prev => ({ ...prev, error, isStarting: false, isSelectingSection: false }));
  }, []);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  const startExam = useCallback(async (request: StartExamRequest) => {
    try {
      setState(prev => ({ ...prev, isStarting: true, error: null }));
      
      const examResponse = await startExamSession(request);
      const scenario = await handleExamStartScenario(examResponse);
      
      setState(prev => ({
        ...prev,
        isStarting: false,
        examData: examResponse,
        scenario,
        error: null
      }));
      
    } catch (error) {
      console.error('Error starting exam:', error);
      setError(error instanceof Error ? error.message : 'Failed to start exam');
    }
  }, [setError]);

  const selectSection = useCallback(async (sectionId: string) => {
    if (!state.examData?.data.sessionId) {
      setError('No active exam session');
      return;
    }

    try {
      setState(prev => ({ ...prev, isSelectingSection: true, error: null }));
      
      const request: SectionChoiceRequest = {
        sessionId: state.examData.data.sessionId,
        selectedSectionId: sectionId
      };
      
      const sectionResponse = await selectExamSection(request);
      
      // Update exam data with section selection response
      const updatedExamData: StartExamResponse = {
        ...state.examData,
        data: {
          ...state.examData.data,
          currentQuestion: sectionResponse.data.currentQuestion,
          timing: sectionResponse.data.timing
        }
      };
      
      // Re-evaluate scenario after section selection
      const scenario = await handleExamStartScenario(updatedExamData);
      
      setState(prev => ({
        ...prev,
        isSelectingSection: false,
        examData: updatedExamData,
        scenario,
        error: null
      }));
      
    } catch (error) {
      console.error('Error selecting section:', error);
      setError(error instanceof Error ? error.message : 'Failed to select section');
    }
  }, [state.examData, setError]);

  // Helper computed values
  const helpers = {
    isReady: !state.isStarting && !state.isSelectingSection && !!state.examData && !state.error,
    needsSectionSelection: state.scenario?.needsSectionSelection ?? false,
    hasActiveQuestion: !!state.scenario?.currentQuestion,
    availableSections: state.scenario?.availableSections ?? []
  };

  return {
    state,
    actions: {
      startExam,
      selectSection,
      clearError,
      reset
    },
    helpers
  };
};

export default useExamHandler;