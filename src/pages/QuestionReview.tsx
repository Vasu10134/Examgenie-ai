import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle, XCircle, Clock, ArrowLeft, Target, AlertCircle, ChevronDown, ChevronUp, Filter } from 'lucide-react';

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
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!sessionId) return;

    fetchQuestionReview();
  }, [sessionId]);

  useEffect(() => {
    if (reviewData && reviewData.questions.length > 0) {
      const firstQuestionId = reviewData.questions[0].questionId;
      setExpandedQuestions(new Set([firstQuestionId]));
    }
  }, [reviewData]);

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

  const toggleQuestionExpansion = (questionId: string) => {
    setExpandedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const uniqueSections = useMemo(() => {
    if (!reviewData) return [];
    const sections = Array.from(new Set(reviewData.questions.map(q => q.sectionId)));
    return sections.sort();
  }, [reviewData]);

  const uniqueDomains = useMemo(() => {
    if (!reviewData) return [];
    const domains = Array.from(new Set(reviewData.questions.map(q => q.domain)));
    return domains.sort();
  }, [reviewData]);

  const filteredQuestions = useMemo(() => {
    if (!reviewData) return [];
    
    return reviewData.questions.filter(question => {
      const sectionMatch = selectedSection === 'all' || question.sectionId === selectedSection;
      const domainMatch = selectedDomain === 'all' || question.domain === selectedDomain;
      return sectionMatch && domainMatch;
    });
  }, [reviewData, selectedSection, selectedDomain]);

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
    
    // Try different matching patterns to find the correct explanation
    let optionExplanation = question.optionExplanations.find(
      exp => exp.option === `${optionLabel}. ${question.options[optionIndex]}`
    );
    
    if (!optionExplanation) {
      optionExplanation = question.optionExplanations.find(
        exp => exp.option.startsWith(`${optionLabel}.`)
      );
    }
    
    if (!optionExplanation) {
      optionExplanation = question.optionExplanations.find(
        exp => exp.option === question.options[optionIndex] || 
               exp.option.includes(question.options[optionIndex])
      );
    }

    if (!optionExplanation?.explanation) {
      return (
        <div className="mt-2 p-3 bg-gray-50 border-l-4 border-gray-300 rounded-lg">
          <p className="text-gray-500 text-sm italic">
            No explanation available for this option.
          </p>
        </div>
      );
    }

    const isCorrect = optionExplanation.is_correct;

    return (
      <div className={`mt-2 p-4 rounded-lg border-l-4 ${
        isCorrect 
          ? 'bg-green-50 border-green-400' 
          : 'bg-red-50 border-red-400'
      }`}>
        <div className="flex items-start gap-2">
          {isCorrect ? (
            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
          ) : (
            <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
          )}
          <div className="flex-1">
            <p className={`font-medium mb-2 text-sm ${
              isCorrect ? 'text-green-800' : 'text-red-800'
            }`}>
              Why option {optionLabel} is {isCorrect ? 'correct' : 'incorrect'}:
            </p>
            <p className={`text-sm leading-relaxed ${
              isCorrect ? 'text-green-700' : 'text-red-700'
            }`}>
              {optionExplanation.explanation}
            </p>
          </div>
        </div>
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
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button 
            onClick={handleGoBack} 
            variant="outline" 
            className="mb-6 rounded-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white border-2 border-blue-600 hover:border-blue-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Results
          </Button>

          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-violet-600 text-white p-8 rounded-2xl shadow-2xl mb-6 border border-blue-500/20">
              <h1 className="text-4xl font-bold mb-3">Question Review</h1>
              <p className="text-xl text-blue-100 mb-2">{reviewData.examInfo.title}</p>
              <p className="text-base text-blue-200">
                {reviewData.examInfo.totalQuestions} questions • Completed on{' '}
                {new Date(reviewData.examInfo.completedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <Card className="mb-6 shadow-lg border-0 bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-blue-900">Filter Questions</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Filter by Section:</label>
                <Select value={selectedSection} onValueChange={setSelectedSection}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select section" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sections</SelectItem>
                    {uniqueSections.map((section) => (
                      <SelectItem key={section} value={section}>
                        Section {section}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Filter by Domain:</label>
                <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select domain" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Domains</SelectItem>
                    {uniqueDomains.map((domain) => (
                      <SelectItem key={domain} value={domain}>
                        {domain.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {(selectedSection !== 'all' || selectedDomain !== 'all') && (
              <div className="mt-4 p-3 bg-blue-100 rounded-lg">
                <p className="text-sm text-blue-800">
                  Showing {filteredQuestions.length} of {reviewData?.questions.length || 0} questions
                  {selectedSection !== 'all' && ` • Section: ${selectedSection}`}
                  {selectedDomain !== 'all' && ` • Domain: ${selectedDomain.replace(/_/g, ' ')}`}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Questions */}
        <div className="space-y-8">
          {filteredQuestions.map((question) => {
            const isExpanded = expandedQuestions.has(question.questionId);
            return (
            <Card key={question.questionId} className="overflow-hidden shadow-xl border-0 bg-gradient-to-br from-white to-gray-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader className="cursor-pointer" onClick={() => toggleQuestionExpansion(question.questionId)}>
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

                  <div className="flex flex-wrap gap-2 items-center">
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
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-2 h-auto hover:bg-blue-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleQuestionExpansion(question.questionId);
                      }}
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-blue-600" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-blue-600" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {isExpanded && (
              <CardContent className="space-y-6">
                {/* Question Text */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4 leading-relaxed">
                    {question.question}
                  </h3>
                </div>

                {/* Options with Explanations */}
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-gray-800 mb-3">
                    Options & Explanations:
                  </h4>
                  {question.options.map((option, optionIndex) => {
                    const optionLabel = getOptionLabel(optionIndex);
                    const correctAnswer = question.correctAnswer.charAt(0);
                    const userAnswer = question.userAnswer;
                    const isCorrectOption = optionLabel === correctAnswer;
                    const isUserSelection = optionLabel === userAnswer;

                    return (
                      <div key={optionIndex} className="border rounded-lg overflow-hidden bg-white shadow-md hover:shadow-lg transition-all duration-200">
                        {/* Option */}
                        <div
                          className={`p-4 border-l-4 ${isCorrectOption
                              ? 'border-l-green-500 bg-green-50'
                              : isUserSelection && !isCorrectOption
                                ? 'border-l-red-500 bg-red-50'
                                : 'border-l-gray-300 bg-gray-50'
                            }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${isCorrectOption
                                  ? 'bg-green-500 text-white'
                                  : isUserSelection && !isCorrectOption
                                    ? 'bg-red-500 text-white'
                                    : 'bg-gray-400 text-white'
                                }`}
                            >
                              {optionLabel}
                            </span>
                            <div className="flex-1">
                              <p className="text-gray-900 font-medium">{option}</p>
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
                        
                        {/* Option Explanation */}
                        <div className="px-4 pb-4">
                          {renderOptionExplanation(question, optionIndex)}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Overall Explanation */}
                {question.explanation && (
                  <>
                    <Separator className="my-6" />
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 p-6 rounded-xl shadow-md">
                      <div className="flex items-start gap-2 mb-3">
                        <div className="bg-blue-500 rounded-full p-1">
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                        <h4 className="font-semibold text-blue-900 text-base">
                          Overall Explanation:
                        </h4>
                      </div>
                      <p className="text-blue-800 leading-relaxed pl-7">{question.explanation}</p>
                    </div>
                  </>
                )}

                {/* Question Stats */}
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl border border-gray-200 shadow-sm">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-sm">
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
              )}
            </Card>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <Button 
            onClick={handleGoBack} 
            size="lg" 
            className="rounded-full px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 font-semibold text-lg"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Results
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuestionReview;