import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  BookOpen,
  Target,
  TrendingUp,
  CheckCircle,
  Info,
  Loader2,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import ExamChatRobot from "@/components/ExamChatRobot";
import { fetchExamWithSets, ExamWithSets, ExamSet } from "@/utils/api";

const ExamDetails = () => {
  const navigate = useNavigate();
  const { examId } = useParams<{ examId: string }>();
  const [examWithSets, setExamWithSets] = useState<ExamWithSets | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAllInstructions, setShowAllInstructions] = useState(false);
  const [showScrollButtons, setShowScrollButtons] = useState(false);

  useEffect(() => {
    const loadExamDetails = async () => {
      if (!examId) {
        setError("Exam ID is required");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        console.log("Fetching exam details for ID:", examId);
        const data = await fetchExamWithSets(examId);
        console.log("Exam with sets data received:", data);
        
        if (!data || !data.exam) {
          throw new Error("No exam data received");
        }
        
        setExamWithSets(data);
      } catch (err) {
        console.error("Error loading exam details:", err);
        setError(err instanceof Error ? err.message : "Failed to load exam details");
      } finally {
        setLoading(false);
      }
    };

    loadExamDetails();
  }, [examId]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setShowScrollButtons(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    });
  };

  const getExamName = (
    name: string | { name: string; description: string; example_data?: any }
  ) => {
    if (typeof name === "string") {
      return name;
    }
    return name.name || "Unnamed Exam";
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "bg-green-100 text-green-800 border-green-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "hard":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatParticipants = (participants: number | string) => {
    if (typeof participants === "number") {
      return participants.toLocaleString();
    }
    return participants || "N/A";
  };

  const groupExamSetsByDifficulty = (examSets: ExamSet[]) => {
    return {
      Easy: examSets.filter((set) => set.difficulty.toLowerCase() === "easy"),
      Medium: examSets.filter(
        (set) => set.difficulty.toLowerCase() === "medium"
      ),
      Hard: examSets.filter((set) => set.difficulty.toLowerCase() === "hard"),
    };
  };

  const getDifficultyColorForSet = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return {
          border: "border-green-500",
          bg: "bg-green-50",
          badge: "bg-green-100 text-green-700",
          button: "bg-green-600 hover:bg-green-700",
          header: "text-green-600",
        };
      case "medium":
        return {
          border: "border-yellow-500",
          bg: "bg-yellow-50",
          badge: "bg-yellow-100 text-yellow-700",
          button: "bg-yellow-600 hover:bg-yellow-700",
          header: "text-yellow-600",
        };
      case "hard":
        return {
          border: "border-red-500",
          bg: "bg-red-50",
          badge: "bg-red-100 text-red-700",
          button: "bg-red-600 hover:bg-red-700",
          header: "text-red-600",
        };
      default:
        return {
          border: "border-gray-500",
          bg: "bg-gray-50",
          badge: "bg-gray-100 text-gray-700",
          button: "bg-gray-600 hover:bg-gray-700",
          header: "text-gray-600",
        };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading exam details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !examWithSets) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-medium mb-2">Error Loading Exam</h3>
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        </div>
      </div>
    );
  }

  const { exam, examSets } = examWithSets;

  console.log("🚀 ~ :160 ~ exam:", exam)

  const groupedSets = groupExamSetsByDifficulty(examSets);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <Navigation />

      {/* Hero Section */}
      <div className="bg-gradient-primary text-white pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-4">
            <Button
              onClick={() => navigate(-1)}
              className="bg-white text-primary font-medium hover:bg-gray-100 rounded-full px-4 py-2 text-sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
          </div>
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-3xl md:text-4xl font-bold">
                {getExamName(exam.name)}
              </h1>
              <Badge
                className={`text-sm ${getDifficultyColor(exam.difficulty)}`}
              >
                {exam.difficulty}
              </Badge>
            </div>
            <p className="text-white/90 text-lg mb-6">{exam.description}</p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {exam.totalQuestions || "N/A"}
                </div>
                <div className="text-white/80 text-sm">Questions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{exam.durationMinutes}</div>
                <div className="text-white/80 text-sm">Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {formatParticipants(exam.participants)}
                </div>
                <div className="text-white/80 text-sm">Participants</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{examSets.length}</div>
                <div className="text-white/80 text-sm">Practice Sets</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Exam Overview Section */}
        <div className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Exam Info */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="h-5 w-5" />
                    About This Exam
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-muted-foreground">
                        Category
                      </div>
                      <div className="font-medium">{exam.category}</div>
                    </div>
                    {/* <div>
                      <div className="text-sm text-muted-foreground">Level</div>
                      <div className="font-medium">{exam.level}</div>
                    </div> */}
                    <div>
                      <div className="text-sm text-muted-foreground">Type</div>
                      <div className="font-medium">{exam.type}</div>
                    </div>
                    {/* <div>
                      <div className="text-sm text-muted-foreground">
                        Attempts
                      </div>
                      <div className="font-medium">{exam.attempts}</div>
                    </div> */}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {exam.description}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div>
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="text-center text-sm">
                    Quick Start
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-3">
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <Target className="h-6 w-6 text-primary mx-auto mb-1" />
                    <div className="text-xs text-muted-foreground">
                      {examSets.length} practice sets available
                    </div>
                  </div>
                  <Button size="sm" className="w-full">
                    <BookOpen className="h-3 w-3 mr-1" />
                    View Instructions
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Instructions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(showAllInstructions ? exam.instructions : exam.instructions.slice(0, 6)).map((instruction, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm">{instruction}</span>
                </div>
              ))}
            </div>
            {exam.instructions.length > 6 && (
              <Button 
                variant="outline" 
                size="sm" 
                className="mt-3 border-primary text-primary hover:bg-primary hover:text-white"
                onClick={() => setShowAllInstructions(!showAllInstructions)}
              >
                {showAllInstructions ? 'Show Less' : 'View All Instructions'}
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Practice Sets - Easy */}
        {groupedSets.Easy.length > 0 && (
          <div className="mb-8">
            <h2
              className={`text-xl font-semibold mb-4 ${
                getDifficultyColorForSet("easy").header
              }`}
            >
              Easy Level ({groupedSets.Easy.length} sets)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {groupedSets.Easy.map((examSet) => {
                const colors = getDifficultyColorForSet(examSet.difficulty);
                return (
                  <Card
                    key={examSet._id}
                    className={`${colors.border} ${colors.bg} hover:shadow-lg transition-all duration-300`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">
                          {examSet.name}
                        </CardTitle>
                        <Badge className={`text-xs ${colors.badge}`}>
                          {examSet.difficulty}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {examSet.description}
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Questions:
                          </span>
                          <span className="font-medium">
                            {examSet.questions}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Duration:
                          </span>
                          <span className="font-medium">
                            {examSet.duration} min
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Attempts:
                          </span>
                          <span className="font-medium">
                            {examSet.attempts}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          className={`${colors.button} text-white text-xs`}
                          onClick={() => navigate(`/test/${examSet._id}`, { 
                            state: { examId: examSet._id, mode: 'exam', timingConfig: exam.timingConfig } 
                          })}
                        >
                          📝 Exam Mode
                        </Button>
                        <Button 
                          className={`${colors.button} text-white text-xs`}
                          onClick={() => navigate(`/test/${examSet._id}`, { 
                            state: { examId: examSet._id, mode: 'practice', timingConfig: exam.timingConfig, isPracticeMode: true } 
                          })}
                        >
                          📚 Practice Mode
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Practice Sets - Medium */}
        {groupedSets.Medium.length > 0 && (
          <div className="mb-8">
            <h2
              className={`text-xl font-semibold mb-4 ${
                getDifficultyColorForSet("medium").header
              }`}
            >
              Medium Level ({groupedSets.Medium.length} sets)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {groupedSets.Medium.map((examSet) => {
                const colors = getDifficultyColorForSet(examSet.difficulty);
                return (
                  <Card
                    key={examSet._id}
                    className={`${colors.border} ${colors.bg} hover:shadow-lg transition-all duration-300`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">
                          {examSet.name}
                        </CardTitle>
                        <Badge className={`text-xs ${colors.badge}`}>
                          {examSet.difficulty}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {examSet.description}
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Questions:
                          </span>
                          <span className="font-medium">
                            {examSet.questions}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Duration:
                          </span>
                          <span className="font-medium">
                            {examSet.duration} min
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Attempts:
                          </span>
                          <span className="font-medium">
                            {examSet.attempts}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          className={`${colors.button} text-white text-xs`}
                          onClick={() => navigate(`/test/${examSet._id}`, { 
                            state: { examId: examSet._id, mode: 'exam', timingConfig: exam.timingConfig } 
                          })}
                        >
                          📝 Exam Mode
                        </Button>
                        <Button 
                          className={`${colors.button} text-white text-xs`}
                          onClick={() => navigate(`/test/${examSet._id}`, { 
                            state: { examId: examSet._id, mode: 'practice', timingConfig: exam.timingConfig, isPracticeMode: true } 
                          })}
                        >
                          📚 Practice Mode
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Practice Sets - Hard */}
        {groupedSets.Hard.length > 0 && (
          <div className="mb-8">
            <h2
              className={`text-xl font-semibold mb-4 ${
                getDifficultyColorForSet("hard").header
              }`}
            >
              Hard Level ({groupedSets.Hard.length} sets)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {groupedSets.Hard.map((examSet) => {
                const colors = getDifficultyColorForSet(examSet.difficulty);
                return (
                  <Card
                    key={examSet._id}
                    className={`${colors.border} ${colors.bg} hover:shadow-lg transition-all duration-300`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">
                          {examSet.name}
                        </CardTitle>
                        <Badge className={`text-xs ${colors.badge}`}>
                          {examSet.difficulty}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {examSet.description}
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Questions:
                          </span>
                          <span className="font-medium">
                            {examSet.questions}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Duration:
                          </span>
                          <span className="font-medium">
                            {examSet.duration} min
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Attempts:
                          </span>
                          <span className="font-medium">
                            {examSet.attempts}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          className={`${colors.button} text-white text-xs`}
                          onClick={() => navigate(`/test/${examSet._id}`, { 
                            state: { examId: examSet._id, mode: 'exam', timingConfig: exam.timingConfig } 
                          })}
                        >
                          📝 Exam Mode
                        </Button>
                        <Button 
                          className={`${colors.button} text-white text-xs`}
                          onClick={() => navigate(`/test/${examSet._id}`, { 
                            state: { examId: examSet._id, mode: 'practice', timingConfig: exam.timingConfig, isPracticeMode: true } 
                          })}
                        >
                          📚 Practice Mode
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Related Exams */}
        {exam.relatedExams && exam.relatedExams.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Related Exams
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {exam.relatedExams.map((relatedExam, index) => (
                  <div
                    key={index}
                    className="p-3 border rounded-lg hover:bg-secondary/30 transition-colors"
                  >
                    <div className="font-medium text-sm">
                      {relatedExam.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {relatedExam.totalQuestions || "N/A"} questions •{" "}
                      {relatedExam.durationMinutes} min
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Footer />
      <ScrollToTopButton />
      <ExamChatRobot examName={getExamName(exam.name)} />
      
      {/* Custom Scroll Buttons for ExamDetails Page */}
      {showScrollButtons && (
        <div className="fixed left-6 bottom-6 z-40 flex flex-col gap-2">
          {/* Scroll to Top */}
          <Button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-secondary/90 text-primary hover:bg-secondary hover:text-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-primary/20"
            size="icon"
          >
            <ChevronUp className="h-5 w-5" />
          </Button>
          
          {/* Scroll to Bottom */}
          <Button
            onClick={scrollToBottom}
            className="w-12 h-12 rounded-full bg-secondary/90 text-primary hover:bg-secondary hover:text-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-primary/20"
            size="icon"
          >
            <ChevronDown className="h-5 w-5" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default ExamDetails;
