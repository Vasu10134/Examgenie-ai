import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, XCircle, Clock, ArrowLeft, Target, AlertCircle } from 'lucide-react';

interface QuestionData {
  questionIndex: number;
  questionId: string;
  sectionId: string;
  domain: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  optionExplanations: Array<{
    option: string;
    explanation: string;
    is_correct: boolean;
  }>;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  userAnswer: string | null;
  isCorrect: boolean;
  timeSpent: number;
  isMarkedForReview: boolean;
  isSkipped: boolean;
  attemptCount: number;
}

interface ExamInfo {
  title: string;
  totalQuestions: number;
  completedAt: string;
}

interface ReviewData {
  sessionId: string;
  examInfo: ExamInfo;
  questions: QuestionData[];
}

const QuestionReview: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const [reviewData, setReviewData] = useState<ReviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!sessionId) return;

    fetchQuestionReview();
  }, [sessionId]);

  const fetchQuestionReview = async () => {
    try {
      const userStr = localStorage.getItem('user');
      const user = userStr ? JSON.parse(userStr) : null;
      const userId = user?._id;
      const response = await fetch(`https://examgenie-backend.onrender.com/api/paper/review/${sessionId}?userId=${userId}`);
      const data = await response.json();

      if (data.success) {
        setReviewData(data.data);
      } else {
        setError(data.error || 'Failed to fetch question review');
      }
    } catch (err) {
      setError('Failed to fetch question review');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const getDifficultyColor = (difficulty: string): string => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getOptionLabel = (index: number): string => {
    return String.fromCharCode(65 + index); // A, B, C, D, etc.
  };

  const renderOptionExplanation = (question: QuestionData, optionIndex: number) => {
    const optionLabel = getOptionLabel(optionIndex);
    const optionExplanation = question.optionExplanations.find(
      exp => exp.option === `${optionLabel}.`
    );

    if (!optionExplanation?.explanation) return null;

    return (
      <div className="mt-2 p-3 bg-gray-50 rounded-lg text-sm">
        <p className="font-medium text-gray-700 mb-1">
          Why option {optionLabel} is {optionExplanation.is_correct ? 'correct' : 'incorrect'}:
        </p>
        <p className="text-gray-600">{optionExplanation.explanation}</p>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading question review...</p>
        </div>
      </div>
    );
  }

  if (error || !reviewData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Error</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={handleGoBack} variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button onClick={handleGoBack} variant="outline" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Results
          </Button>

          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Question Review</h1>
            <p className="text-lg text-gray-600">{reviewData.examInfo.title}</p>
            <p className="text-sm text-gray-500">
              {reviewData.examInfo.totalQuestions} questions • Completed on{' '}
              {new Date(reviewData.examInfo.completedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-8">
          {reviewData.questions.map((question, index) => (
            <Card key={question.questionId} className="overflow-hidden">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <CardTitle className="flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      Q{question.questionIndex}
                    </span>
                    {question.isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : question.isSkipped ? (
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <span className={
                      question.isCorrect ? 'text-green-700' :
                        question.isSkipped ? 'text-yellow-700' : 'text-red-700'
                    }>
                      {question.isCorrect ? 'Correct' :
                        question.isSkipped ? 'Skipped' : 'Incorrect'}
                    </span>
                  </CardTitle>

                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="outline"
                      className={`${getDifficultyColor(question.difficulty)} text-white border-0`}
                    >
                      {question.difficulty}
                    </Badge>
                    <Badge variant="secondary">
                      {question.domain.replace(/_/g, ' ')}
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatTime(question.timeSpent)}
                    </Badge>
                    {question.isMarkedForReview && (
                      <Badge variant="outline" className="bg-purple-100 text-purple-800">
                        <Target className="h-3 w-3 mr-1" />
                        Marked
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Question Text */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4 leading-relaxed">
                    {question.question}
                  </h3>
                </div>

                {/* Options */}
                <div className="space-y-3">
                  {question.options.map((option, optionIndex) => {
                    const optionLabel = getOptionLabel(optionIndex);
                    const correctAnswer = question.correctAnswer.charAt(0);
                    const userAnswer = question.userAnswer;
                    const isCorrectOption = optionLabel === correctAnswer;
                    const isUserSelection = optionLabel === userAnswer;

                    return (
                      <div key={optionIndex} className="space-y-2">
                        <div
                          className={`p-4 rounded-lg border-2 ${isCorrectOption
                              ? 'border-green-500 bg-green-50'
                              : isUserSelection && !isCorrectOption
                                ? 'border-red-500 bg-red-50'
                                : 'border-gray-200 bg-white'
                            }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-medium text-sm ${isCorrectOption
                                  ? 'bg-green-500 text-white'
                                  : isUserSelection && !isCorrectOption
                                    ? 'bg-red-500 text-white'
                                    : 'bg-gray-200 text-gray-600'
                                }`}
                            >
                              {optionLabel}
                            </span>
                            <div className="flex-1">
                              <p className="text-gray-900">{option}</p>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {isCorrectOption && (
                                  <Badge variant="default" className="bg-green-500">
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Correct Answer
                                  </Badge>
                                )}
                                {isUserSelection && (
                                  <Badge
                                    variant={isCorrectOption ? "default" : "destructive"}
                                    className={isCorrectOption ? "bg-green-500" : ""}
                                  >
                                    Your Answer
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        {renderOptionExplanation(question, optionIndex)}
                      </div>
                    );
                  })}
                </div>

                {/* Overall Explanation */}
                {question.explanation && (
                  <>
                    <Separator />
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Explanation:</h4>
                      <p className="text-blue-800 leading-relaxed">{question.explanation}</p>
                    </div>
                  </>
                )}

                {/* Question Stats */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
                    <div>
                      <div className="font-medium text-gray-900">{question.points}</div>
                      <div className="text-gray-600">Points</div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{question.attemptCount}</div>
                      <div className="text-gray-600">Attempts</div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{formatTime(question.timeSpent)}</div>
                      <div className="text-gray-600">Time Spent</div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{question.difficulty}</div>
                      <div className="text-gray-600">Difficulty</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <Button onClick={handleGoBack} size="lg" variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Results
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuestionReview;