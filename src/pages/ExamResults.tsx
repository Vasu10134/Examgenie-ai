import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  XCircle,
  CheckCircle,
  Clock,
  Target,
  TrendingUp,
  FileText,
  Home,
} from "lucide-react";

interface ExamResult {
  _id: string;
  sessionId: string;
  score: {
    totalQuestions: number;
    attempted: number;
    correct: number;
    incorrect: number;
    skipped: number;
    markedForReview: number;
    percentage: number;
    passingScore: number;
    isPassed: boolean;
    finalScore: number;
  };
  sectionWiseScore: Array<{
    sectionId: string;
    sectionName: string;
    totalQuestions: number;
    attempted: number;
    correct: number;
    incorrect: number;
    percentage: number;
    timeSpent?: number;
  }>;
  domainWiseScore: Array<{
    domain: string;
    totalQuestions: number;
    correct: number;
    percentage: number;
    strength: "weak" | "average" | "good" | "excellent";
  }>;
  completionDetails: {
    completedAt: string;
    totalTimeSpent: number;
    completionType: string;
    remainingTime: number;
  };
}

interface ExamInfo {
  title: string;
  totalTime?: number;
  description?: string;
}

const ExamResults: React.FC = () => {
  const { resultId } = useParams<{ resultId: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<ExamResult | null>(null);
  const [examInfo, setExamInfo] = useState<ExamInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (resultId) {
      fetchExamResult();
    }
  }, [resultId]);

const [sectionPerformance, setSectionPerformance] = useState([
  { name: 'Section 1', percentage: 80, feedback: 'Good' },
  { name: 'Section 2', percentage: 60, feedback: 'Fair' },
]);

  const fetchExamResult = async () => {
    setLoading(true);
    try {
      const userStr = localStorage.getItem("user");
      const userId = userStr ? JSON.parse(userStr)?._id : null;

      const response = await fetch(
        `https://examgenie-backend.onrender.com/api/paper/result/${resultId}?userId=${userId}`
      );
      const data = await response.json();

      if (data.success && data.data?.result) {
        setResult(data.data.result);
        setExamInfo(data.data.examInfo || null);
        setError("");
      } else {
        setError(data.error || "Failed to fetch exam results");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to fetch exam results");
    } finally {
      setLoading(false);
    }
  };

  const handleReviewQuestions = () => {
    if (result) {
      navigate(`/question-review/${result.sessionId}`);
    }
  };

  const handleGoHome = () => navigate("/dashboard");

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) return `${hours}h ${minutes}m ${remainingSeconds}s`;
    if (minutes > 0) return `${minutes}m ${remainingSeconds}s`;
    return `${remainingSeconds}s`;
  };

  const getStrengthColor = (strength: string): string => {
    switch (strength) {
      case "excellent":
        return "bg-green-600";
      case "good":
        return "bg-blue-500";
      case "average":
        return "bg-yellow-500";
      case "weak":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStrengthText = (strength: string): string => {
    switch (strength) {
      case "excellent":
        return "Excellent";
      case "good":
        return "Good";
      case "average":
        return "Average";
      case "weak":
        return "Needs Improvement";
      default:
        return "Unknown";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading your results...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <XCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Error</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={handleGoHome} variant="outline">
              <Home className="h-4 w-4 mr-2" />
              Go to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-4 md:py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header with Back Button */}
        <div className="mb-8">
          {/* Mobile-first: Button on top */}
          <div className="flex justify-start mb-4 md:hidden">
            <Button
              onClick={handleGoHome}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Home className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
          
          {/* Desktop: Button on left, title centered */}
          <div className="hidden md:flex items-center justify-between">
            <Button
              onClick={handleGoHome}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Home className="h-4 w-4" />
              Back to Dashboard
            </Button>
            <div className="text-center flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Exam Results
              </h1>
              <p className="text-lg text-gray-600">{examInfo?.title}</p>
              <p className="text-sm text-gray-500">
                Completed on{" "}
                {new Date(
                  result.completionDetails.completedAt
                ).toLocaleDateString()}
              </p>
            </div>
            <div className="w-[120px]" />
          </div>
          
          {/* Mobile: Centered title */}
          <div className="text-center md:hidden">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Exam Results
            </h1>
            <p className="text-base md:text-lg text-gray-600">{examInfo?.title}</p>
            <p className="text-xs md:text-sm text-gray-500">
              Completed on{" "}
              {new Date(
                result.completionDetails.completedAt
              ).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Overall Score Card */}
        <Card className="mb-6 md:mb-8">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              {result.score.isPassed ? (
                <CheckCircle className="h-8 w-8 text-green-600" />
              ) : (
                <XCircle className="h-8 w-8 text-red-600" />
              )}
              <span
                className={
                  result.score.isPassed ? "text-green-600" : "text-red-600"
                }
              >
                {result.score.isPassed ? "Passed" : "Not Passed"}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600">
                  {result.score.percentage.toFixed(1)}%
                </div>
                <p className="text-xs md:text-sm text-gray-800">Overall Score</p>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-green-600">
                  {result.score.correct}
                </div>
                <p className="text-xs md:text-sm text-gray-800">Correct</p>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-red-600">
                  {result.score.incorrect}
                </div>
                <p className="text-xs md:text-sm text-gray-800">Incorrect</p>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-yellow-500">
                  {result.score.skipped}
                </div>
                <p className="text-xs md:text-sm text-gray-800">Skipped</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Score Progress</span>
                <span>
                  {result.score.correct}/{result.score.totalQuestions}
                </span>
              </div>
              <Progress value={result.score.percentage} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Side-by-side Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Domain-wise Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Domain-wise Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {result.domainWiseScore.map((domain, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium capitalize">
                        {domain.domain.replace(/_/g, " ")}
                      </h4>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={`${getStrengthColor(
                            domain.strength
                          )} text-white border-0`}
                        >
                          {getStrengthText(domain.strength)}
                        </Badge>
                        <Badge variant="secondary" className="text-blue-700">
                          {domain.percentage.toFixed(1)}%
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-800 mb-2">
                      <span>
                        Correct: {domain.correct}/{domain.totalQuestions}
                      </span>
                      <span>{domain.percentage.toFixed(1)}%</span>
                    </div>
                    <Progress value={domain.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          {/* Section-wise Performance */}
          <Card className="border-green-500">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-green-600">
                Section-wise Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              {sectionPerformance.map((section, index) => (
                <div
                  key={index}
                  className="border-b last:border-b-0 py-3 flex justify-between items-center"
                >
                  <div>
                    <p className="font-medium capitalize">{section.name}</p>
                    <p
                      className={`text-sm ${
                        section.percentage < 40
                          ? "text-red-500"
                          : section.percentage < 70
                          ? "text-yellow-500"
                          : "text-green-500"
                      }`}
                    >
                      {section.feedback}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold">
                      {section.percentage}%
                    </p>
                    <p className="text-xs text-gray-500">
                      Correct: {section.percentage}/{section.feedback}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Completion Details */}
        <Card className="mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Completion Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 text-center">
              <div>
                <div className="text-xl md:text-2xl font-bold text-blue-600">
                  {formatTime(result.completionDetails.totalTimeSpent)}
                </div>
                <p className="text-xs md:text-sm text-gray-800">Time Taken</p>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-blue-600 capitalize">
                  {result.completionDetails.completionType.replace(/_/g, " ")}
                </div>
                <p className="text-xs md:text-sm text-gray-800">Completion Type</p>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-blue-600">
                  {result.score.attempted}/{result.score.totalQuestions}
                </div>
                <p className="text-xs md:text-sm text-gray-800">Questions Attempted</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            onClick={handleReviewQuestions}
            size="lg"
            className="flex items-center gap-2 w-full sm:w-auto"
          >
            <FileText className="h-5 w-5" />
            Review Questions
          </Button>
          <Button
            onClick={handleGoHome}
            variant="outline"
            size="lg"
            className="flex items-center gap-2 w-full sm:w-auto sm:hidden"
          >
            <Home className="h-5 w-5" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExamResults;