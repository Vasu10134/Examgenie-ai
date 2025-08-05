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
import { examPapers } from "@/data/examPapers"
import { useLocation } from "react-router-dom";
import { exams } from "@/data/examsInfo";

interface LocationState {
  examId: string;
  mode?: string;
}

interface TestSection {
  id: string;
  name: string;
  timeLimit: number; // in seconds
  questions: number[];
  isCompleted: boolean;
}

interface SectionBasedExam {
  sections: TestSection[];
  totalTime: number;
  type: 'section-based' | 'overall';
}

const TestInterface = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const location = useLocation();
  const { examId: stateExamId, mode } = (location.state as LocationState) || {};

  // Use examId from state first, then from URL params
  const examId = stateExamId || id;

  const testData = examPapers.find((p) => p.exam_id === "f5dffec1-9f67-4271-ad62-fd2df912900f");
  const examInfoData = exams.find((e) => e._id === "f5dffec1-9f67-4271-ad62-fd2df912900f");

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
  const [canSwitchSection, setCanSwitchSection] = useState(true);

  // Redirect back if no exam data found
  if (!testData || !examInfoData) {
    console.error("Exam data not found for ID:", examId);
    navigate('/dashboard');
    return null;
  }

  const currentQuestionData = testData.questions[currentQuestion];

  // Initialize section-based test
  useEffect(() => {
    // Mock section-based test data for CAT-style exams
    if (mode === 'section-based' || testData.topic.toLowerCase().includes('cat')) {
      setIsTestSectionBased(true);
      const mockSections: TestSection[] = [
        {
          id: 'quant',
          name: 'Quantitative Aptitude',
          timeLimit: 40 * 60, // 40 minutes
          questions: Array.from({ length: Math.ceil(testData.total_questions / 3) }, (_, i) => i),
          isCompleted: false
        },
        {
          id: 'di',
          name: 'Data Interpretation & Logical Reasoning',
          timeLimit: 40 * 60, // 40 minutes
          questions: Array.from({ length: Math.ceil(testData.total_questions / 3) }, (_, i) => Math.ceil(testData.total_questions / 3) + i),
          isCompleted: false
        },
        {
          id: 'english',
          name: 'Verbal Ability & Reading Comprehension',
          timeLimit: 40 * 60, // 40 minutes
          questions: Array.from({ length: Math.floor(testData.total_questions / 3) }, (_, i) => Math.ceil(testData.total_questions * 2 / 3) + i),
          isCompleted: false
        }
      ];
      setTestSections(mockSections);
      
      // Initialize section timers
      const initialSectionTimes: { [key: number]: number } = {};
      mockSections.forEach((section, index) => {
        initialSectionTimes[index] = section.timeLimit;
      });
      setSectionTimeLeft(initialSectionTimes);
    }
  }, [mode, testData]);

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
        // Auto move to next section when time expires
        if (currentSection < testSections.length - 1) {
          setCurrentSection(currentSection + 1);
          setCurrentQuestion(testSections[currentSection + 1].questions[0]);
        }
      }
    } else {
      // Overall timer
      if (timeLeft > 0) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [timeLeft, sectionTimeLeft, currentSection, isTestSectionBased, testSections]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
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

  const goToQuestion = (index: number) => {
    if (isTestSectionBased) {
      // Check if question belongs to current section
      const currentSectionData = testSections[currentSection];
      if (currentSectionData && currentSectionData.questions.includes(index)) {
        setCurrentQuestion(index);
        setShowExplanation(false);
      }
    } else {
      setCurrentQuestion(index);
      setShowExplanation(false);
    }
  };

  const switchToSection = (sectionIndex: number) => {
    if (canSwitchSection && sectionIndex < testSections.length) {
      setCurrentSection(sectionIndex);
      setCurrentQuestion(testSections[sectionIndex].questions[0]);
      setShowExplanation(false);
    }
  };

  const getCurrentSectionQuestions = () => {
    if (isTestSectionBased && testSections[currentSection]) {
      return testSections[currentSection].questions;
    }
    return Array.from({ length: testData.total_questions }, (_, i) => i);
  };

  const isQuestionInCurrentSection = (questionIndex: number) => {
    if (!isTestSectionBased) return true;
    const currentSectionData = testSections[currentSection];
    return currentSectionData ? currentSectionData.questions.includes(questionIndex) : false;
  };

  const nextQuestion = () => {
    if (isTestSectionBased) {
      const currentSectionData = testSections[currentSection];
      if (currentSectionData) {
        const currentIndex = currentSectionData.questions.indexOf(currentQuestion);
        if (currentIndex < currentSectionData.questions.length - 1) {
          setCurrentQuestion(currentSectionData.questions[currentIndex + 1]);
          setShowExplanation(false);
        }
      }
    } else {
      if (currentQuestion < testData.total_questions - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setShowExplanation(false);
      }
    }
  };

  const previousQuestion = () => {
    if (isTestSectionBased) {
      const currentSectionData = testSections[currentSection];
      if (currentSectionData) {
        const currentIndex = currentSectionData.questions.indexOf(currentQuestion);
        if (currentIndex > 0) {
          setCurrentQuestion(currentSectionData.questions[currentIndex - 1]);
          setShowExplanation(false);
        }
      }
    } else {
      if (currentQuestion > 0) {
        setCurrentQuestion(currentQuestion - 1);
        setShowExplanation(false);
      }
    }
  };

  const submitTest = () => {
    console.log("Submitting test with answers:", answers);
    // API call to submit test and get results
    navigate('/dashboard');
  };

  const progress = isTestSectionBased 
    ? ((getCurrentSectionQuestions().indexOf(currentQuestion) + 1) / getCurrentSectionQuestions().length) * 100 
    : ((currentQuestion + 1) / testData.total_questions) * 100;
    
  const answeredCount = isTestSectionBased
    ? getCurrentSectionQuestions().filter(q => answers.hasOwnProperty(q)).length
    : Object.keys(answers).length;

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
                  {testData.topic}
                </h1>
                <p className="text-xs text-muted-foreground">
                  {(testData.difficulty_level).toUpperCase()}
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
                  (isTestSectionBased ? sectionTimeLeft[currentSection] : timeLeft) < 300 
                    ? 'text-destructive' : 'text-foreground'
                }`}>
                  {formatTime(isTestSectionBased ? sectionTimeLeft[currentSection] || 0 : timeLeft)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-muted-foreground">Progress</div>
                <div className="text-xs sm:text-sm md:text-lg font-bold text-foreground">
                  {isTestSectionBased 
                    ? `${getCurrentSectionQuestions().indexOf(currentQuestion) + 1}/${getCurrentSectionQuestions().length}`
                    : `${currentQuestion + 1}/${testData.total_questions}`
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
                  disabled={!canSwitchSection}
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
                  {answeredCount}/{isTestSectionBased ? getCurrentSectionQuestions().length : testData.total_questions} answered
                </CardDescription>
              </CardHeader>
              <CardContent className="p-3 md:p-6 pt-0">
                <div className="space-y-2 max-h-[300px] lg:max-h-[600px] overflow-y-auto">
                  {(isTestSectionBased ? getCurrentSectionQuestions() : Array.from({ length: testData.total_questions }, (_, i) => i)).map((questionIndex, displayIndex) => {
                    const questionData = testData.questions[questionIndex] || { question: `Question ${questionIndex + 1}` };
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

                {currentQuestionData?.type === 'multiple-choice' && (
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
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{currentQuestionData?.explanation}</p>
                  </div>
                )}

                <div className="flex items-center justify-between mt-6 md:mt-8 gap-3">
                  <Button
                    variant="outline"
                    onClick={previousQuestion}
                    disabled={isTestSectionBased 
                      ? getCurrentSectionQuestions().indexOf(currentQuestion) === 0
                      : currentQuestion === 0
                    }
                    className="flex items-center gap-1 md:gap-2"
                  >
                    <ArrowLeft className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="text-sm md:text-base">Previous</span>
                  </Button>

                  {(isTestSectionBased 
                    ? (currentSection === testSections.length - 1 && getCurrentSectionQuestions().indexOf(currentQuestion) === getCurrentSectionQuestions().length - 1)
                    : currentQuestion === testData.total_questions - 1
                  ) ? (
                    <Button variant="gradient" onClick={submitTest} className="text-sm md:text-base px-6 md:px-8">
                      Submit Test
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button onClick={nextQuestion} className="flex items-center gap-1 md:gap-2">
                        <span className="text-sm md:text-base">Next</span>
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