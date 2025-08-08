import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useExamHandler } from '@/hooks/useExamHandler';
import SectionSelector from './SectionSelector';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle, Loader2 } from 'lucide-react';

interface ExamContainerProps {
  userId: string;
  examDetailsId: string;
  examPaperId: string;
  location?: string;
}

export const ExamContainer: React.FC<ExamContainerProps> = ({
  userId,
  examDetailsId,
  examPaperId,
  location
}) => {
  const navigate = useNavigate();
  const { state, actions, helpers } = useExamHandler();

  // Auto-start exam when component mounts
  useEffect(() => {
    if (!state.examData && !state.isStarting) {
      actions.startExam({
        userId,
        examDetailsId,
        examPaperId,
        location
      });
    }
  }, [userId, examDetailsId, examPaperId, location]);

  const handleSectionSelect = async (sectionId: string) => {
    await actions.selectSection(sectionId);
  };

  const handleProceedToExam = () => {
    if (helpers.hasActiveQuestion && state.examData) {
      // Navigate to main exam interface
      navigate(`/exam/${state.examData.data.sessionId}`, {
        state: { 
          examData: state.examData,
          scenario: state.scenario 
        }
      });
    }
  };

  // Loading state during exam start
  if (state.isStarting) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-8 text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
            <h3 className="text-lg font-semibold mb-2">Starting Your Exam</h3>
            <p className="text-gray-600">Please wait while we prepare your examination...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error state
  if (state.error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-8 h-8 mx-auto mb-4 text-red-500" />
            <h3 className="text-lg font-semibold mb-2 text-red-700">Error Starting Exam</h3>
            <p className="text-gray-600 mb-4">{state.error}</p>
            <div className="space-x-2">
              <Button onClick={actions.clearError} variant="outline">
                Try Again
              </Button>
              <Button onClick={() => navigate(-1)} variant="default">
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Section selection needed
  if (helpers.needsSectionSelection && !state.isSelectingSection) {
    return (
      <SectionSelector
        sections={helpers.availableSections}
        onSectionSelect={handleSectionSelect}
        isLoading={state.isSelectingSection}
        examTitle={state.examData?.data.examTitle || 'Examination'}
      />
    );
  }

  // Section being selected
  if (state.isSelectingSection) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-8 text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
            <h3 className="text-lg font-semibold mb-2">Loading Section</h3>
            <p className="text-gray-600">Preparing your selected section...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Fixed section exam ready or section selected - show start button
  if (helpers.hasActiveQuestion && state.scenario) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold mb-2">
              {state.examData?.data.examTitle}
            </h3>
            
            {state.scenario.type === 'fixed-section' ? (
              <div className="mb-6">
                <p className="text-gray-600 mb-2">
                  Your exam is ready to begin with:
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="font-semibold text-blue-900">
                    {state.scenario.activeSection?.name}
                  </p>
                  <p className="text-sm text-blue-700">
                    Duration: {state.scenario.activeSection?.durationMinutes} minutes
                  </p>
                </div>
              </div>
            ) : (
              <div className="mb-6">
                <p className="text-gray-600 mb-2">
                  Section selected successfully!
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="font-semibold text-green-900">Ready to begin</p>
                  <p className="text-sm text-green-700">
                    Question {state.scenario.currentQuestion?.index + 1} loaded
                  </p>
                </div>
              </div>
            )}
            
            <Button 
              onClick={handleProceedToExam}
              className="w-full"
              size="lg"
            >
              Start Examination
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Fallback loading state
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <Card className="w-96">
        <CardContent className="p-8 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <h3 className="text-lg font-semibold mb-2">Loading...</h3>
          <p className="text-gray-600">Preparing your examination</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExamContainer;