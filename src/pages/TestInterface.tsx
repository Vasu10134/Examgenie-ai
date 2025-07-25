import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  ArrowRight,
  Flag,
  Eye,
  EyeOff
} from "lucide-react";

const TestInterface = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds
  const [answers, setAnswers] = useState<{[key: number]: string}>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [showExplanation, setShowExplanation] = useState(false);

  // Mock test data - This would come from your AI generation API
  const testData = {
    title: "Advanced Mathematics",
    category: "Algebra & Calculus",
    totalQuestions: 25,
    duration: 60, // minutes
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "What is the derivative of f(x) = 3x² + 2x - 5?",
        options: [
          "6x + 2",
          "3x + 2", 
          "6x² + 2x",
          "6x - 2"
        ],
        correctAnswer: "6x + 2",
        explanation: "Using the power rule: d/dx(3x²) = 6x, d/dx(2x) = 2, d/dx(-5) = 0. Therefore, the derivative is 6x + 2.",
        difficulty: "Medium"
      },
      {
        id: 2,
        type: "multiple-choice", 
        question: "Solve for x: 2x² - 8x + 6 = 0",
        options: [
          "x = 1, x = 3",
          "x = 2, x = 4",
          "x = -1, x = -3", 
          "x = 0, x = 2"
        ],
        correctAnswer: "x = 1, x = 3",
        explanation: "Factor out 2: 2(x² - 4x + 3) = 0. Factor the quadratic: 2(x - 1)(x - 3) = 0. Therefore x = 1 or x = 3.",
        difficulty: "Easy"
      }
      // More questions would be loaded from API
    ]
  };

  const currentQuestionData = testData.questions[currentQuestion];

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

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
    setCurrentQuestion(index);
    setShowExplanation(false);
  };

  const nextQuestion = () => {
    if (currentQuestion < testData.totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowExplanation(false);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setShowExplanation(false);
    }
  };

  const submitTest = () => {
    console.log("Submitting test with answers:", answers);
    // API call to submit test and get results
    navigate('/dashboard');
  };

  const progress = ((currentQuestion + 1) / testData.totalQuestions) * 100;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-gradient-secondary">
      {/* Header */}
      <div className="bg-white border-b border-border p-3 md:p-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 md:gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
                <ArrowLeft className="w-4 h-4 mr-1 md:mr-2" />
                <span className="hidden sm:inline">Exit Test</span>
                <span className="sm:hidden">Exit</span>
              </Button>
              <div>
                <h1 className="text-sm md:text-lg font-semibold text-foreground">{testData.title}</h1>
                <p className="text-xs md:text-sm text-muted-foreground">{testData.category}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 md:gap-6">
              <div className="text-center">
                <div className="text-xs md:text-sm text-muted-foreground">Time</div>
                <div className={`text-sm md:text-lg font-bold ${timeLeft < 300 ? 'text-destructive' : 'text-foreground'}`}>
                  {formatTime(timeLeft)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs md:text-sm text-muted-foreground">Progress</div>
                <div className="text-sm md:text-lg font-bold text-foreground">
                  {currentQuestion + 1}/{testData.totalQuestions}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-3">
            <Progress value={progress} className="h-1.5 md:h-2" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-3 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
          {/* Question Navigation Panel - LEFT SIDE */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <Card className="shadow-card lg:sticky lg:top-24">
              <CardHeader className="pb-3 md:pb-6">
                <CardTitle className="text-base md:text-lg">All questions</CardTitle>
                <CardDescription className="text-xs md:text-sm">
                  {answeredCount}/{testData.totalQuestions} answered
                </CardDescription>
              </CardHeader>
              <CardContent className="p-3 md:p-6 pt-0">
                <div className="space-y-2 max-h-[300px] lg:max-h-[600px] overflow-y-auto">
                  {Array.from({ length: testData.totalQuestions }, (_, index) => {
                    const questionData = testData.questions[index] || { question: `Question ${index + 1}` };
                    const isAnswered = answers.hasOwnProperty(index);
                    const isFlagged = flaggedQuestions.has(index);
                    const isCurrent = index === currentQuestion;
                    const questionPreview = questionData.question.length > 40 
                      ? questionData.question.substring(0, 40) + "..." 
                      : questionData.question;
                    
                    return (
                      <button
                        key={index}
                        onClick={() => goToQuestion(index)}
                        className={`w-full p-2 md:p-3 text-left border rounded-lg transition-all duration-200 hover:scale-[1.02] ${
                          isCurrent 
                            ? 'border-primary bg-primary/10 text-primary shadow-sm' 
                            : isAnswered
                            ? 'border-success bg-success/5 text-foreground'
                            : 'border-border hover:border-primary/50 hover:bg-muted/50'
                        }`}
                      >
                        <div className="flex items-start gap-2 md:gap-3">
                          <div className={`mt-0.5 w-5 h-5 md:w-6 md:h-6 rounded text-xs font-medium flex items-center justify-center shrink-0 ${
                            isCurrent 
                              ? 'bg-primary text-primary-foreground' 
                              : isAnswered 
                              ? 'bg-success text-success-foreground' 
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs md:text-sm font-medium text-foreground mb-1">
                              Question {index + 1}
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
                    <Badge variant={currentQuestionData?.difficulty === 'Easy' ? 'secondary' : 
                               currentQuestionData?.difficulty === 'Medium' ? 'default' : 'destructive'}
                           className="text-xs md:text-sm">
                      {currentQuestionData?.difficulty}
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
                          className={`w-full p-3 md:p-4 text-left border rounded-lg transition-all duration-200 hover:scale-[1.01] ${
                            isSelected 
                              ? 'border-primary bg-primary/5 text-primary shadow-sm' 
                              : 'border-border hover:border-primary/50 hover:bg-muted/50'
                          }`}
                        >
                          <div className="flex items-center gap-3 md:gap-4">
                            <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                              isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'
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
                    disabled={currentQuestion === 0}
                    className="flex items-center gap-1 md:gap-2"
                  >
                    <ArrowLeft className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="text-sm md:text-base">Previous</span>
                  </Button>
                  
                  {currentQuestion === testData.totalQuestions - 1 ? (
                    <Button variant="gradient" onClick={submitTest} className="text-sm md:text-base px-6 md:px-8">
                      Submit Test
                    </Button>
                  ) : (
                    <Button onClick={nextQuestion} className="flex items-center gap-1 md:gap-2">
                      <span className="text-sm md:text-base">Next</span>
                      <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                    </Button>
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