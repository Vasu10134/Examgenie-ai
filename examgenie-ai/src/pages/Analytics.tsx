import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  Brain,
  BookOpen,
  Trophy,
  BarChart3,
  Users,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Star,
  Award,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Timer,
  Bookmark,
  Lightbulb,
  Target as TargetIcon,
  BarChart,
  PieChart,
  LineChart
} from "lucide-react";

const Analytics = () => {
  // Dashboard Data
  const dashboardData = {
    stats: {
      totalExams: 156,
      completedTests: 89,
      averageScore: 87,
      studyHours: 124,
      currentStreak: 12,
      accuracy: 92
    },
    recentPerformance: [
      { subject: "Mathematics", score: 94, trend: "+8%", color: "#3B82F6" },
      { subject: "Physics", score: 88, trend: "+5%", color: "#10B981" },
      { subject: "Chemistry", score: 82, trend: "-2%", color: "#F59E0B" },
      { subject: "English", score: 91, trend: "+12%", color: "#8B5CF6" }
    ],
    upcomingExams: [
      { name: "JEE Advanced Mock", date: "2024-01-20", time: "3:00 PM", subject: "Physics" },
      { name: "NEET Practice", date: "2024-01-22", time: "2:00 PM", subject: "Biology" },
      { name: "CAT Quant", date: "2024-01-25", time: "4:00 PM", subject: "Mathematics" }
    ],
    weakAreas: [
      { topic: "Organic Chemistry", subject: "Chemistry", accuracy: 65, priority: "High" },
      { topic: "Calculus Integration", subject: "Mathematics", accuracy: 72, priority: "Medium" },
      { topic: "Essay Writing", subject: "English", accuracy: 78, priority: "Low" }
    ],
    achievements: [
      { title: "Perfect Score", description: "Scored 100% in Algebra", icon: "🏆", date: "2024-01-15" },
      { title: "Study Streak", description: "12 days of consistent study", icon: "🔥", date: "2024-01-14" },
      { title: "Speed Master", description: "Completed test in 45 minutes", icon: "⚡", date: "2024-01-12" }
    ],
    weeklyProgress: [
      { day: "Mon", score: 85, questions: 30 },
      { day: "Tue", score: 78, questions: 25 },
      { day: "Wed", score: 92, questions: 35 },
      { day: "Thu", score: 88, questions: 28 },
      { day: "Fri", score: 95, questions: 40 },
      { day: "Sat", score: 82, questions: 32 },
      { day: "Sun", score: 89, questions: 38 }
    ]
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="min-h-screen bg-white p-6 pt-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              ExamGenie Dashboard
            </h1>
            <p className="text-gray-600 text-lg">
              Your AI-powered exam preparation companion
            </p>
          </div>

          {/* Section 1: Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white border border-gray-200 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <ArrowUpRight className="w-4 h-4" />
                    +15%
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Exams</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{dashboardData.stats.totalExams}</p>
                  <p className="text-xs text-gray-500">Available</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border border-gray-200 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <ArrowUpRight className="w-4 h-4" />
                    +8%
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Average Score</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{dashboardData.stats.averageScore}%</p>
                  <p className="text-xs text-gray-500">This month</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border border-gray-200 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <ArrowUpRight className="w-4 h-4" />
                    +12h
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Study Hours</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{dashboardData.stats.studyHours}h</p>
                  <p className="text-xs text-gray-500">This week</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border border-gray-200 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Brain className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-purple-600">
                    <Zap className="w-4 h-4" />
                    AI
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Accuracy</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{dashboardData.stats.accuracy}%</p>
                  <p className="text-xs text-gray-500">Overall</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Section 2: Performance Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="bg-white border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Subject Performance
                </CardTitle>
                <CardDescription className="text-gray-600">Your scores across subjects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardData.recentPerformance.map((subject, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: subject.color }}
                          ></div>
                          <span className="font-medium text-gray-900">
                            {subject.subject}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-gray-900">
                            {subject.score}%
                          </span>
                          <div
                            className={`flex items-center gap-1 ${
                              subject.trend.startsWith("+")
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {subject.trend.startsWith("+") ? (
                              <ArrowUpRight className="w-3 h-3" />
                            ) : (
                              <ArrowDownRight className="w-3 h-3" />
                            )}
                            <span className="text-xs">{subject.trend}</span>
                          </div>
                        </div>
                      </div>
                      <Progress value={subject.score} className="h-2 bg-gray-200" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Upcoming Exams
                </CardTitle>
                <CardDescription className="text-gray-600">Your scheduled tests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardData.upcomingExams.map((exam, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">
                          {exam.name}
                        </h4>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{exam.date}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {exam.time}
                          </span>
                          <Badge variant="outline" className="text-xs border-blue-300 text-blue-700">
                            {exam.subject}
                          </Badge>
                        </div>
                      </div>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        Start
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Section 3: Weak Areas & Achievements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="bg-white border border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Areas for Improvement
                </CardTitle>
                <CardDescription className="text-gray-600">Focus on these topics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardData.weakAreas.map((area, index) => (
                    <div
                      key={index}
                      className="p-4 bg-red-50 rounded-xl border border-red-200"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">
                          {area.topic}
                        </h4>
                        <Badge variant="outline" className="text-xs border-red-300 text-red-700">
                          {area.subject}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Accuracy</span>
                          <span className="font-medium text-red-600">
                            {area.accuracy}%
                          </span>
                        </div>
                        <Progress value={area.accuracy} className="h-2 bg-red-200" />
                        <Badge variant="secondary" className="text-xs bg-red-100 text-red-700">
                          {area.priority} Priority
                        </Badge>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full border-red-300 text-red-700 hover:bg-red-50">
                    <Target className="w-4 h-4 mr-2" />
                    Generate Practice Test
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900">
                  <Award className="w-5 h-5 text-green-600" />
                  Recent Achievements
                </CardTitle>
                <CardDescription className="text-gray-600">Your accomplishments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardData.achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="p-4 bg-green-50 rounded-xl border border-green-200"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{achievement.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">{achievement.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                          <span className="text-xs text-gray-500">{achievement.date}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Section 4: Weekly Progress */}
          <Card className="bg-white border border-gray-200 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <LineChart className="w-5 h-5 text-blue-600" />
                Weekly Progress
              </CardTitle>
              <CardDescription className="text-gray-600">Your daily performance this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-4">
                {dashboardData.weeklyProgress.map((day, index) => (
                  <div key={index} className="text-center">
                    <div className="text-sm text-gray-600 mb-2">{day.day}</div>
                    <div className="w-full bg-blue-50 rounded-lg p-3 mb-2">
                      <div className="text-lg font-bold text-gray-900 mb-1">{day.score}%</div>
                      <div className="text-xs text-gray-500">{day.questions} Q</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Quick Actions */}
          <Card className="bg-white border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <Zap className="w-5 h-5 text-blue-600" />
                Quick Actions
              </CardTitle>
              <CardDescription className="text-gray-600">Start your study session</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-20 bg-blue-600 hover:bg-blue-700 text-white flex flex-col items-center justify-center gap-2">
                  <BookOpen className="w-6 h-6" />
                  <span>Start Practice Test</span>
                </Button>
                <Button className="h-20 bg-green-600 hover:bg-green-700 text-white flex flex-col items-center justify-center gap-2">
                  <Target className="w-6 h-6" />
                  <span>Weak Areas Focus</span>
                </Button>
                <Button className="h-20 bg-purple-600 hover:bg-purple-700 text-white flex flex-col items-center justify-center gap-2">
                  <Brain className="w-6 h-6" />
                  <span>AI Recommendations</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Analytics;
