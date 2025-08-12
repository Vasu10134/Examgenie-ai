import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, Target, TrendingUp, BookOpen, Award, Zap, BarChart3 } from "lucide-react";
import { fetchDashboardActivity, type ExamActivityItem, type DashboardActivitySummary } from "@/utils/api";

// StatCard Component
interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  variant?: "default" | "success" | "warning" | "info";
  trend?: string;
  trendDirection?: "up" | "down";
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  label,
  value,
  variant = "default",
  trend,
  trendDirection
}) => {
  const variantStyles = {
    default: "bg-white border-gray-200 text-black",
    success: "bg-white border-gray-200 text-black",
    warning: "bg-white border-gray-200 text-black",
    info: "bg-white border-gray-200 text-black"
  };

  return (
    <div className={`flex flex-col items-center justify-center p-4 rounded-lg border ${variantStyles[variant]} transition-all duration-300 hover:shadow-md`}> {/* Unified card look */}
      <div className="text-2xl mb-2 text-blue-600">{icon}</div>
      <span className="text-sm text-gray-500 font-medium">{label}</span>
      <span className="font-bold text-lg text-black">{value}</span>
      {trend && (
        <div className={`flex items-center gap-1 text-xs mt-1 ${trendDirection === "up" ? "text-green-600" : "text-red-600"
          }`}>
          <TrendingUp className={`w-3 h-3 ${trendDirection === "down" ? "rotate-180" : ""}`} />
          {trend}
        </div>
      )}
    </div>
  );
};

// ProgressBar Component with custom colors
interface CustomProgressBarProps {
  value: number;
  color: "math" | "english" | "reasoning" | "default";
  showPercentage?: boolean;
}

const CustomProgressBar: React.FC<CustomProgressBarProps> = ({ value, color, showPercentage = false }) => {
  const colorClasses = {
    math: "bg-blue-600",
    english: "bg-blue-400",
    reasoning: "bg-blue-800",
    default: "bg-blue-600"
  };

  return (
    <div className="space-y-2">
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <div className={`${colorClasses[color]} h-3 rounded-full transition-all duration-700`} style={{ width: `${value}%` }}></div>
      </div>
      {showPercentage && (
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Progress</span>
          <span className="font-medium text-black">{value}%</span>
        </div>
      )}
    </div>
  );
};

// Activity Item Component
interface ActivityItemProps {
  date: string;
  title: string;
  score: string;
  scoreColor: "success" | "warning" | "danger";
  action: string;
  onAction: () => void;
}

const ActivityItem: React.FC<ActivityItemProps> = ({
  date,
  title,
  score,
  scoreColor,
  action,
  onAction
}) => {
  const scoreStyles = {
    success: "text-green-600",
    warning: "text-orange-500",
    danger: "text-red-600"
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-colors">
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-500 min-w-[60px]">{date}</div>
        <div className="flex flex-col">
          <span className="font-medium text-black">{title}</span>
          <span className={`text-sm font-medium ${scoreStyles[scoreColor]}`}>→ {score}</span>
        </div>
      </div>
      <Button
        variant="default"
        size="sm"
        onClick={onAction}
        className="bg-blue-600 text-white hover:bg-blue-700 border-0 transition-colors"
      >
        {action}
      </Button>
    </div>
  );
};

const getUserIdFromStorage = (): string | null => {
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

const getUserNameFromStorage = (): string => {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      return user.name || 'User';
    } catch {
      return 'User';
    }
  }
  return 'User';
};

const formatTimeSpent = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  if (minutes === 0) {
    return `${remainingSeconds}s`;
  } else if (remainingSeconds === 0) {
    return `${minutes}m`;
  } else {
    return `${minutes}m ${remainingSeconds}s`;
  }
};

const getExamTimeSpent = (item: ExamActivityItem): string => {
  // For completed exams, use totalTimeSpentSeconds if available
  if (item.status === 'submitted' && item.totalTimeSpentSeconds !== undefined && item.totalTimeSpentSeconds > 0) {
    return formatTimeSpent(item.totalTimeSpentSeconds);
  }
  
  // For paused exams, prefer totalTimeSpentSeconds if available
  if (item.status === 'paused') {
    if (item.totalTimeSpentSeconds !== undefined && item.totalTimeSpentSeconds > 0) {
      return formatTimeSpent(item.totalTimeSpentSeconds);
    }
    
    // Fallback to timeSpentSeconds
    if (item.timeSpentSeconds && item.timeSpentSeconds > 0) {
      return formatTimeSpent(item.timeSpentSeconds);
    }
    
    // Calculate from timestamps if available
    if (item.startedAt && item.pausedAt) {
      const startTime = new Date(item.startedAt).getTime();
      const pauseTime = new Date(item.pausedAt).getTime();
      const timeSpentMs = pauseTime - startTime;
      const timeSpentSeconds = Math.floor(timeSpentMs / 1000);
      // Subtract any previous paused time if available
      const actualTimeSpent = item.totalPausedSeconds ? 
        Math.max(0, timeSpentSeconds - item.totalPausedSeconds) : 
        timeSpentSeconds;
      return formatTimeSpent(actualTimeSpent);
    }
    
    // Show remaining time as fallback
    if (item.remainingSeconds !== undefined && item.remainingSeconds > 0) {
      return `${formatTimeSpent(item.remainingSeconds)} left`;
    }
  }
  
  // Final fallbacks for any status
  if (item.totalTimeSpentSeconds && item.totalTimeSpentSeconds > 0) {
    return formatTimeSpent(item.totalTimeSpentSeconds);
  }
  
  if (item.timeSpentSeconds && item.timeSpentSeconds > 0) {
    return formatTimeSpent(item.timeSpentSeconds);
  }
  
  // If we have start time but no proper time calculation, estimate
  if (item.startedAt) {
    const startTime = new Date(item.startedAt).getTime();
    const referenceTime = item.pausedAt || item.completedAt || item.lastActivityTime;
    if (referenceTime) {
      const endTime = new Date(referenceTime).getTime();
      const estimatedTimeMs = endTime - startTime;
      const estimatedTimeSeconds = Math.floor(estimatedTimeMs / 1000);
      return formatTimeSpent(Math.max(0, estimatedTimeSeconds));
    }
  }
  
  return '-';
};

const formatPercentage = (score?: number | null, maxScore?: number | null): string => {
  if (score === null || score === undefined || maxScore === null || maxScore === undefined || maxScore === 0 || isNaN(score) || isNaN(maxScore)) {
    return "-";
  }
  const percentage = (score / maxScore) * 100;
  if (isNaN(percentage)) {
    return "-";
  }
  return `${Math.round(percentage)}%`;
};

export function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [activityFilter, setActivityFilter] = useState<"all" | "submitted" | "paused">("all");
  const [examActivities, setExamActivities] = useState<ExamActivityItem[]>([]);
  const [activitySummary, setActivitySummary] = useState<DashboardActivitySummary>({
    totalExams: 0,
    totalPausedExams: 0,
    totalCompletedExams: 0,
  });
  const [loading, setLoading] = useState(true);
  const userName = getUserNameFromStorage();

  useEffect(() => {
    const loadDashboardActivity = async () => {
      try {
        const userId = getUserIdFromStorage();
        if (!userId) {
          console.error('No user ID found');
          setLoading(false);
          return;
        }

        const response = await fetchDashboardActivity(userId);
        setExamActivities(response.data.allExams);
        setActivitySummary(response.data.summary);
      } catch (error) {
        console.error('Failed to load dashboard activity:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardActivity();
  }, []);

  const handleAction = (sessionId: string, action: "Resume" | "Review", resultId?: string) => {
    console.log(`${action} clicked for session:`, sessionId);
    if (action === "Resume") {
      // Find the exam activity item to get necessary data
      const examActivity = examActivities.find(item => item.sessionId === sessionId);
      if (!examActivity) {
        console.error("Exam activity not found for session:", sessionId);
        return;
      }

      // Get userId from localStorage
      const getUserIdFromStorage = (): string | null => {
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

      const userId = getUserIdFromStorage();
      if (!userId) {
        console.error("User ID not found in localStorage");
        return;
      }

      // Navigate to TestInterface with proper state for resuming
      navigate(`/test/${sessionId}`, {
        state: {
          examId: sessionId,
          examDetailsId: examActivity.examDetailsId, 
          examPaperId: examActivity.examPaperId,
          userId: userId,
          examData: {
            _id: sessionId,
            name: examActivity.examTitle,
            description: examActivity.examDescription,
            durationMinutes: Math.ceil((examActivity.remainingSeconds || 3600) / 60), // Convert remaining seconds to minutes
            totalQuestions: examActivity.totalQuestions,
            difficulty: "medium", // Default, will be overridden by backend
            category: examActivity.category
          },
          isResuming: true // Flag to indicate this is a resume operation
        }
      });
      
      console.log("Navigating to resume exam with sessionId:", sessionId);
    } else {
      // Handle review logic
      if (resultId) {
        navigate(`/exam-result/${resultId}`);
      } else {
        console.error("No resultId found for review");
      }
    }
  };

  const handleQuickAction = (actionType: string) => {
    console.log(`Quick action clicked:`, actionType);
    switch (actionType) {
      case "resume-practice":
        // Find the most recent paused exam
        const pausedExam = examActivities.find(item => item.status === "paused");
        if (pausedExam) {
          handleAction(pausedExam.sessionId, "Resume");
        } else {
          console.log("No paused exams found");
          // Optionally navigate to exams page or show a message
          navigate('/exams');
        }
        break;
      case "new-test":
        navigate('/exams');
        break;
      case "bookmarked":
        console.log("Bookmarked clicked");
        break;
      case "analytics":
        console.log("Analytics clicked");
        break;
      default:
        console.log("Unknown action:", actionType);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      <div className="min-h-screen p-4 md:p-6 lg:p-8 mt-16 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Welcome Header */}
          <Card className="border border-gray-200 bg-white text-black shadow-md overflow-hidden">
            <CardContent className="p-8 relative">
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-3xl">👋</div>
                      <h1 className="text-3xl font-bold text-black">Welcome back, {userName}!</h1>
                      <Badge className="bg-blue-600 text-white border-0 ml-3 px-3 py-1 text-sm font-medium animate-pulse">🔥 3 Day Streak</Badge>
                    </div>
                    <p className="text-xl opacity-90 mb-4 text-black">
                      📊 You've completed <span className="font-bold text-blue-600">42%</span> of your learning roadmap
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                      <div className="bg-blue-600 h-2 rounded-full transition-all duration-1000" style={{ width: '42%' }}></div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      variant="default"
                      size="lg"
                      className="font-medium bg-blue-600 text-white hover:bg-blue-700 transition-all duration-300"
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      Continue Learning
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="bg-white border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-700 transition-all duration-300"
                    >
                      <Target className="w-4 h-4 mr-2" />
                      Take Mock Test
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Exams Activity (row list) */}
          <Card className="border border-gray-200 bg-white shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <Calendar className="w-5 h-5" />
                Exam Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 mb-4">
                <Button
                  variant={activityFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActivityFilter('all')}
                  className="px-3"
                >
                  All
                </Button>
                <Button
                  variant={activityFilter === 'submitted' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActivityFilter('submitted')}
                  className="px-3"
                >
                  Submitted
                </Button>
                <Button
                  variant={activityFilter === 'paused' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActivityFilter('paused')}
                  className="px-3"
                >
                  Paused
                </Button>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="text-gray-500">Loading exam activities...</div>
                </div>
              ) : (
                <div className="space-y-3">
                  {examActivities
                    .filter(item => activityFilter === 'all' ? true : item.status === activityFilter)
                    .map((item) => (
                      <div
                        key={item.sessionId}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`text-xs px-2 py-1 rounded border whitespace-nowrap ${item.status === 'submitted'
                                ? 'bg-green-50 text-green-700 border-green-200'
                                : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                              }`}
                          >
                            {item.status === 'submitted' ? 'Submitted' : 'Paused'}
                          </span>
                          <div className="font-medium text-black truncate">{item.examTitle}</div>
                        </div>

                        <div className="flex items-center gap-6 shrink-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">Time</span>
                            <span className="text-sm font-medium text-black">
                              {getExamTimeSpent(item)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">Score</span>
                            <span className="text-sm font-medium text-black">
                              {item.percentage !== null && item.percentage !== undefined ? `${item.percentage}%` : 
                               formatPercentage(item.score, item.maxScore)}
                            </span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleAction(item.sessionId, item.action as "Resume" | "Review", item.resultId)}
                          >
                            {item.action}
                          </Button>
                        </div>
                      </div>
                    ))}
                  
                  {!loading && examActivities.length === 0 && (
                    <div className="flex items-center justify-center py-8">
                      <div className="text-gray-500">No exam activities found</div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tabs for different views */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6 bg-gray-100 border border-gray-200">
              <TabsTrigger value="overview" className="flex items-center gap-2 text-black data-[state=active]:bg-white data-[state=active]:text-blue-600">
                <BarChart3 className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="performance" className="flex items-center gap-2 text-black data-[state=active]:bg-white data-[state=active]:text-blue-600">
                <TrendingUp className="w-4 h-4" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="activity" className="flex items-center gap-2 text-black data-[state=active]:bg-white data-[state=active]:text-blue-600">
                <Clock className="w-4 h-4" />
                Activity
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Strengths vs Areas to Improve */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border border-gray-200 bg-white shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-blue-700">
                      <Award className="w-5 h-5" />
                      Your Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                      <span className="flex items-center gap-2 font-medium text-black">
                        <span className="text-green-600">✅</span>
                        Algebra
                      </span>
                      <span className="font-bold text-green-600 text-lg">92%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                      <span className="flex items-center gap-2 font-medium text-black">
                        <span className="text-green-600">✅</span>
                        Grammar
                      </span>
                      <span className="font-bold text-green-600 text-lg">88%</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-gray-200 bg-white shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-blue-700">
                      <Target className="w-5 h-5" />
                      Areas to Improve
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                      <span className="flex items-center gap-2 font-medium text-black">
                        <span className="text-red-600">❌</span>
                        Geometry
                      </span>
                      <span className="font-bold text-red-600 text-lg">53%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                      <span className="flex items-center gap-2 font-medium text-black">
                        <span className="text-red-600">❌</span>
                        Time & Work
                      </span>
                      <span className="font-bold text-red-600 text-lg">59%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Subject-wise Performance with Progress Bars */}
              <Card className="border border-gray-200 bg-white shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <TrendingUp className="w-5 h-5" />
                    Subject-Wise Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-black">MATHEMATICS</span>
                      <span className="text-sm text-gray-500 font-medium">81%</span>
                    </div>
                    <CustomProgressBar value={81} color="math" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-black">ENGLISH</span>
                      <span className="text-sm text-gray-500 font-medium">76%</span>
                    </div>
                    <CustomProgressBar value={76} color="english" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-black">REASONING</span>
                      <span className="text-sm text-gray-500 font-medium">90%</span>
                    </div>
                    <CustomProgressBar value={90} color="reasoning" />
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="border border-gray-200 bg-white shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <Zap className="w-5 h-5" />
                    Quick Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard
                      icon={<BookOpen className="w-6 h-6 text-blue-600" />}
                      label="Total Exams"
                      value={activitySummary.totalExams.toString()}
                      variant="info"
                    />
                    <StatCard
                      icon={<Award className="w-6 h-6 text-blue-600" />}
                      label="Completed"
                      value={activitySummary.totalCompletedExams.toString()}
                      variant="success"
                    />
                    <StatCard
                      icon={<Clock className="w-6 h-6 text-blue-600" />}
                      label="Paused"
                      value={activitySummary.totalPausedExams.toString()}
                      variant="warning"
                    />
                    <StatCard
                      icon={<Target className="w-6 h-6 text-blue-600" />}
                      label="Completion Rate"
                      value={activitySummary.totalExams > 0 
                        ? `${Math.round((activitySummary.totalCompletedExams / activitySummary.totalExams) * 100)}%`
                        : "0%"}
                      variant="default"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              {/* Performance Analytics */}
              <Card className="border border-gray-200 bg-white shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <BarChart3 className="w-5 h-5" />
                    Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-gray-100 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600 mb-2">78%</div>
                      <div className="text-sm text-gray-500">Overall Score</div>
                    </div>
                    <div className="text-center p-6 bg-gray-100 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600 mb-2">1.2m</div>
                      <div className="text-sm text-gray-500">Avg Time/Question</div>
                    </div>
                    <div className="text-center p-6 bg-gray-100 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600 mb-2">92%</div>
                      <div className="text-sm text-gray-500">Completion Rate</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity" className="space-y-6">
              {/* Recent Activity */}
              <Card className="border border-gray-200 bg-white shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <Calendar className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="text-gray-500">Loading activities...</div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {examActivities.slice(0, 5).map((item) => {
                        const date = item.completedAt 
                          ? new Date(item.completedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                          : item.pausedAt 
                            ? new Date(item.pausedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                            : new Date(item.startedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                        
                        const score = item.percentage !== null && item.percentage !== undefined ? `${item.percentage}%` : formatPercentage(item.score, item.maxScore);
                        const numericScore = score === "-" ? 0 : parseInt(score.replace('%', ''));
                        const scoreColor: "success" | "warning" | "danger" = 
                          score === "-" ? "warning" :
                          !isNaN(numericScore) && numericScore >= 80 ? "success" :
                          !isNaN(numericScore) && numericScore >= 60 ? "warning" : "danger";

                        return (
                          <ActivityItem
                            key={item.sessionId}
                            date={date}
                            title={item.examTitle}
                            score={score}
                            scoreColor={scoreColor}
                            action={item.action}
                            onAction={() => handleAction(item.sessionId, item.action as "Resume" | "Review", item.resultId)}
                          />
                        );
                      })}
                      
                      {!loading && examActivities.length === 0 && (
                        <div className="flex items-center justify-center py-8">
                          <div className="text-gray-500">No recent activities found</div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Suggestions & Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border border-gray-200 bg-white shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <Target className="w-5 h-5" />
                  Smart Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg">
                  <span className="text-blue-600">📍</span>
                  <span className="font-medium text-black">Focus on "Time & Work" problems</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg">
                  <span className="text-blue-600">⚡</span>
                  <span className="font-medium text-black">Try Speed Mode to improve timing</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg">
                  <span className="text-blue-600">🎯</span>
                  <span className="font-medium text-black">Practice Geometry concepts daily</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 bg-white shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <Zap className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="default"
                    className="h-auto p-4 flex flex-col items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 border-0 transition-all"
                    onClick={() => handleQuickAction("resume-practice")}
                  >
                    <BookOpen className="w-5 h-5" />
                    <span className="text-sm font-medium">Resume Practice</span>
                  </Button>
                  <Button
                    variant="default"
                    className="h-auto p-4 flex flex-col items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 border-0 transition-all"
                    onClick={() => handleQuickAction("new-test")}
                  >
                    <Target className="w-5 h-5" />
                    <span className="text-sm font-medium">New Test</span>
                  </Button>
                  <Button
                    variant="default"
                    className="h-auto p-4 flex flex-col items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 border-0 transition-all"
                    onClick={() => handleQuickAction("bookmarked")}
                  >
                    <Award className="w-5 h-5" />
                    <span className="text-sm font-medium">Bookmarked</span>
                  </Button>
                  <Button
                    variant="default"
                    className="h-auto p-4 flex flex-col items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 border-0 transition-all"
                    onClick={() => handleQuickAction("analytics")}
                  >
                    <BarChart3 className="w-5 h-5" />
                    <span className="text-sm font-medium">Analytics</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard;