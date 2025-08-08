import Navigation from "@/components/Navigation";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  Brain,
  BookOpen,
  Trophy,
  BarChart3,
  PieChart,
  Calendar,
  Download,
  AlertTriangle,
  CheckCircle,
  LineChart,
  XCircle,
  Filter,
  Eye,
  Share2,
  Settings,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Star,
  Award,
  Users,
  Activity,
  ChevronRight,
  Plus,
  Timer,
  Bookmark,
  Repeat,
  Minus,
  Sparkles,
  Lightbulb
} from "lucide-react";
import { ResponsiveContainer, CartesianGrid, XAxis, YAxis, Line, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart } from "recharts";

const Analytics = () => {
  // Enhanced Performance Data
  const performanceData = {
    overall: {
      totalTests: 24,
      averageScore: 87,
      totalTime: "42h 30m",
      improvement: "+12%",
      streak: 7,
      accuracy: 89,
      questionsAttempted: 1250,
      timePerQuestion: "2.1m"
    },
    subjects: [
      {
        name: "Mathematics",
        testsCompleted: 8,
        averageScore: 92,
        timeSpent: "15h 20m",
        trend: "up",
        change: "+8%",
        color: "#3B82F6",
        questions: 320,
        accuracy: 92,
        weakTopics: ["Geometry", "Calculus"],
        strongTopics: ["Algebra", "Trigonometry"]
      },
      {
        name: "Science",
        testsCompleted: 6,
        averageScore: 84,
        timeSpent: "12h 45m",
        trend: "up",
        change: "+5%",
        color: "#10B981",
        questions: 240,
        accuracy: 84,
        weakTopics: ["Organic Chemistry"],
        strongTopics: ["Physics", "Biology"]
      },
      {
        name: "English",
        testsCompleted: 5,
        averageScore: 89,
        timeSpent: "8h 30m",
        trend: "up",
        change: "+3%",
        color: "#8B5CF6",
        questions: 200,
        accuracy: 89,
        weakTopics: ["Essay Writing"],
        strongTopics: ["Grammar", "Vocabulary"]
      },
      {
        name: "History",
        testsCompleted: 3,
        averageScore: 78,
        timeSpent: "5h 15m",
        trend: "down",
        change: "-2%",
        color: "#F59E0B",
        questions: 120,
        accuracy: 78,
        weakTopics: ["World War II", "Ancient History"],
        strongTopics: ["Modern History"]
      },
      {
        name: "Geography",
        testsCompleted: 2,
        averageScore: 82,
        timeSpent: "3h 40m",
        trend: "up",
        change: "+7%",
        color: "#06B6D4",
        questions: 80,
        accuracy: 82,
        weakTopics: ["Physical Geography"],
        strongTopics: ["Political Geography"]
      },
    ],
    weakAreas: [
      {
        topic: "Calculus - Integration",
        subject: "Mathematics",
        correctRate: 65,
        questionsAttempted: 23,
        lastAttempt: "2024-01-15",
        timeSpent: "45m",
        difficulty: "Hard",
        improvement: "-5%"
      },
      {
        topic: "Organic Chemistry",
        subject: "Science",
        correctRate: 72,
        questionsAttempted: 18,
        lastAttempt: "2024-01-14",
        timeSpent: "38m",
        difficulty: "Hard",
        improvement: "+2%"
      },
      {
        topic: "Essay Writing",
        subject: "English",
        correctRate: 78,
        questionsAttempted: 15,
        lastAttempt: "2024-01-12",
        timeSpent: "52m",
        difficulty: "Medium",
        improvement: "+8%"
      },
    ],
    strengths: [
      {
        topic: "Algebra",
        subject: "Mathematics",
        correctRate: 96,
        questionsAttempted: 32,
        timeSpent: "28m",
        difficulty: "Medium",
        improvement: "+12%"
      },
      {
        topic: "Grammar",
        subject: "English",
        correctRate: 94,
        questionsAttempted: 28,
        timeSpent: "22m",
        difficulty: "Easy",
        improvement: "+6%"
      },
      {
        topic: "Physics - Mechanics",
        subject: "Science",
        correctRate: 91,
        questionsAttempted: 25,
        timeSpent: "35m",
        difficulty: "Medium",
        improvement: "+9%"
      },
    ],
    recentActivity: [
      {
        date: "2024-01-15",
        test: "Advanced Calculus",
        score: 92,
        duration: "45m",
        improvement: "+8%",
        subject: "Mathematics",
        questions: 30,
        accuracy: 92
      },
      {
        date: "2024-01-14",
        test: "Physics Fundamentals",
        score: 78,
        duration: "52m",
        improvement: "-3%",
        subject: "Science",
        questions: 35,
        accuracy: 78
      },
      {
        date: "2024-01-13",
        test: "English Literature",
        score: 95,
        duration: "38m",
        improvement: "+12%",
        subject: "English",
        questions: 25,
        accuracy: 95
      },
    ],
    weeklyTrend: [
      { day: "Mon", score: 72, questions: 25, time: "45m" },
      { day: "Tue", score: 68, questions: 30, time: "52m" },
      { day: "Wed", score: 75, questions: 28, time: "48m" },
      { day: "Thu", score: 82, questions: 35, time: "55m" },
      { day: "Fri", score: 78, questions: 32, time: "50m" },
      { day: "Sat", score: 85, questions: 40, time: "60m" },
      { day: "Sun", score: 76, questions: 22, time: "42m" }
    ],
    difficultyBreakdown: [
      { level: "Easy", accuracy: 89, questions: 450, color: "#10B981" },
      { level: "Medium", accuracy: 74, questions: 600, color: "#F59E0B" },
      { level: "Hard", accuracy: 55, questions: 200, color: "#EF4444" }
    ],
    timeAnalysis: [
      { hour: "6AM", activity: 5 },
      { hour: "9AM", activity: 15 },
      { hour: "12PM", activity: 25 },
      { hour: "3PM", activity: 35 },
      { hour: "6PM", activity: 45 },
      { hour: "9PM", activity: 30 },
      { hour: "12AM", activity: 10 }
    ],
    aiInsights: [
      {
        type: "improvement",
        title: "Focus on Geometry",
        description: "Your Geometry scores are 15% below average. Consider spending 20 minutes daily on this topic.",
        priority: "high",
        icon: "🎯"
      },
      {
        type: "strength",
        title: "Algebra Excellence",
        description: "You're performing exceptionally well in Algebra. Consider helping others or taking advanced topics.",
        priority: "medium",
        icon: "🏆"
      },
      {
        type: "timing",
        title: "Peak Performance Time",
        description: "You perform best between 7-9 PM. Schedule important tests during this window.",
        priority: "low",
        icon: "⏰"
      }
    ]
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6 pt-24">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">
                Performance Analytics
              </h1>
              <p className="text-muted-foreground text-lg">
                Detailed insights into your learning progress and AI-powered recommendations
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Select defaultValue="30days">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 Days</SelectItem>
                  <SelectItem value="30days">Last 30 Days</SelectItem>
                  <SelectItem value="90days">Last 90 Days</SelectItem>
                  <SelectItem value="1year">Last Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Enhanced Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <ArrowUpRight className="w-4 h-4" />
                    {performanceData.overall.improvement}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Tests</p>
                  <p className="text-3xl font-bold text-foreground mb-1">{performanceData.overall.totalTests}</p>
                  <p className="text-xs text-muted-foreground">This month</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <ArrowUpRight className="w-4 h-4" />
                    +5%
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Average Score</p>
                  <p className="text-3xl font-bold text-foreground mb-1">{performanceData.overall.averageScore}%</p>
                  <p className="text-xs text-muted-foreground">Last 30 days</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                    <ArrowUpRight className="w-4 h-4" />
                    +8h
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Study Time</p>
                  <p className="text-3xl font-bold text-foreground mb-1">{performanceData.overall.totalTime}</p>
                  <p className="text-xs text-muted-foreground">This week</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                    <Brain className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-purple-600">
                    <Sparkles className="w-4 h-4" />
                    New
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">AI Insights</p>
                  <p className="text-3xl font-bold text-foreground mb-1">12</p>
                  <p className="text-xs text-muted-foreground">Available</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Analytics Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="subjects">Subjects</TabsTrigger>
              <TabsTrigger value="topics">Topics</TabsTrigger>
              <TabsTrigger value="timing">Timing</TabsTrigger>
              <TabsTrigger value="insights">AI Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Performance Trend Chart */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <LineChart className="w-5 h-5 text-blue-600" />
                      Weekly Performance Trend
                    </CardTitle>
                    <CardDescription>Your daily performance over the last week</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={performanceData.weeklyTrend}>
                          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                          <XAxis dataKey="day" className="text-xs" />
                          <YAxis className="text-xs" />
                          <Line 
                            type="monotone" 
                            dataKey="score" 
                            stroke="#3B82F6" 
                            strokeWidth={3}
                            dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, stroke: "#3B82F6", strokeWidth: 2 }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="score" 
                            fill="#3B82F6" 
                            fillOpacity={0.1}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Subject Performance */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChart className="w-5 h-5 text-purple-600" />
                      Subject Performance
                    </CardTitle>
                    <CardDescription>Your performance across different subjects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {performanceData.subjects.map((subject, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: subject.color }}
                              ></div>
                              <span className="font-medium text-foreground">
                                {subject.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-foreground">
                                {subject.averageScore}%
                              </span>
                              <div
                                className={`flex items-center gap-1 ${
                                  subject.trend === "up"
                                    ? "text-green-600"
                                    : "text-red-600"
                                }`}
                              >
                                {subject.trend === "up" ? (
                                  <ArrowUpRight className="w-3 h-3" />
                                ) : (
                                  <ArrowDownRight className="w-3 h-3" />
                                )}
                                <span className="text-xs">{subject.change}</span>
                              </div>
                            </div>
                          </div>
                          <Progress value={subject.averageScore} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{subject.testsCompleted} tests completed</span>
                            <span>{subject.timeSpent} total time</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity & AI Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-green-600" />
                      Recent Activity
                    </CardTitle>
                    <CardDescription>Your latest test results</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {performanceData.recentActivity.map((activity, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground mb-1">
                              {activity.test}
                            </h4>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>{activity.date}</span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {activity.duration}
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {activity.subject}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-foreground">
                              {activity.score}%
                            </div>
                            <div
                              className={`text-xs flex items-center gap-1 ${
                                activity.improvement.startsWith("+")
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {activity.improvement.startsWith("+") ? (
                                <ArrowUpRight className="w-3 h-3" />
                              ) : (
                                <ArrowDownRight className="w-3 h-3" />
                              )}
                              {activity.improvement}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-blue-700">
                      <Brain className="w-5 h-5" />
                      AI Insights
                    </CardTitle>
                    <CardDescription>Personalized recommendations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {performanceData.aiInsights.map((insight, index) => (
                        <div key={index} className="p-4 bg-white rounded-xl border border-blue-200">
                          <div className="flex items-start gap-3">
                            <span className="text-2xl">{insight.icon}</span>
                            <div className="flex-1">
                              <h4 className="font-semibold text-blue-800 mb-1">{insight.title}</h4>
                              <p className="text-sm text-blue-600 mb-2">{insight.description}</p>
                              <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                                {insight.priority} priority
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="subjects" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Subject Radar Chart */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-600" />
                      Subject Proficiency Radar
                    </CardTitle>
                    <CardDescription>Your proficiency across all subjects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={performanceData.subjects}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="name" />
                          <PolarRadiusAxis />
                          <Radar
                            name="Score"
                            dataKey="averageScore"
                            stroke="#3B82F6"
                            fill="#3B82F6"
                            fillOpacity={0.3}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Subject Details */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-green-600" />
                      Subject Details
                    </CardTitle>
                    <CardDescription>Detailed breakdown by subject</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {performanceData.subjects.map((subject, index) => (
                        <div key={index} className="p-4 border border-gray-200 rounded-xl">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-semibold text-foreground">{subject.name}</h4>
                            <Badge variant="outline">{subject.testsCompleted} tests</Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 mb-3">
                            <div>
                              <p className="text-sm text-muted-foreground">Average Score</p>
                              <p className="text-lg font-bold text-foreground">{subject.averageScore}%</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Questions</p>
                              <p className="text-lg font-bold text-foreground">{subject.questions}</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Strong Topics</p>
                              <div className="flex flex-wrap gap-1">
                                {subject.strongTopics.map((topic, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs bg-green-100 text-green-700">
                                    {topic}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Weak Topics</p>
                              <div className="flex flex-wrap gap-1">
                                {subject.weakTopics.map((topic, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs bg-red-100 text-red-700">
                                    {topic}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="topics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Weak Areas */}
                <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50 to-orange-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-700">
                      <AlertTriangle className="w-5 h-5" />
                      Areas for Improvement
                    </CardTitle>
                    <CardDescription>Topics that need more practice</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {performanceData.weakAreas.map((area, index) => (
                        <div
                          key={index}
                          className="p-4 bg-white rounded-xl border border-red-200 shadow-sm"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-foreground">
                              {area.topic}
                            </h4>
                            <Badge variant="outline" className="text-xs">
                              {area.subject}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">
                                Accuracy Rate
                              </span>
                              <span className="font-medium text-red-600">
                                {area.correctRate}%
                              </span>
                            </div>
                            <Progress value={area.correctRate} className="h-2 bg-red-100" />
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>
                                {area.questionsAttempted} questions attempted
                              </span>
                              <span>Last: {area.lastAttempt}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">Time spent: {area.timeSpent}</span>
                              <Badge variant="secondary" className="text-xs">{area.difficulty}</Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                      <Button variant="outline" className="w-full border-red-200 text-red-700 hover:bg-red-50">
                        <Target className="w-4 h-4 mr-2" />
                        Generate Practice Test
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Strengths */}
                <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-700">
                      <Trophy className="w-5 h-5" />
                      Your Strengths
                    </CardTitle>
                    <CardDescription>Topics where you excel</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {performanceData.strengths.map((strength, index) => (
                        <div
                          key={index}
                          className="p-4 bg-white rounded-xl border border-green-200 shadow-sm"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-foreground">
                              {strength.topic}
                            </h4>
                            <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                              {strength.subject}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">
                                Accuracy Rate
                              </span>
                              <span className="font-medium text-green-600">
                                {strength.correctRate}%
                              </span>
                            </div>
                            <Progress value={strength.correctRate} className="h-2 bg-green-100" />
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>
                                {strength.questionsAttempted} questions attempted
                              </span>
                              <span>Time: {strength.timeSpent}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">Difficulty: {strength.difficulty}</span>
                              <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                                {strength.improvement}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="timing" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Time Analysis */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-blue-600" />
                      Daily Activity Pattern
                    </CardTitle>
                    <CardDescription>When you're most active</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={performanceData.timeAnalysis}>
                          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                          <XAxis dataKey="hour" className="text-xs" />
                          <YAxis className="text-xs" />
                          <Bar dataKey="activity" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Difficulty Breakdown */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-purple-600" />
                      Difficulty Breakdown
                    </CardTitle>
                    <CardDescription>Performance by difficulty level</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {performanceData.difficultyBreakdown.map((difficulty, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">{difficulty.level}</span>
                            <span className="font-bold">{difficulty.accuracy}%</span>
                          </div>
                          <Progress value={difficulty.accuracy} className="h-3" />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{difficulty.questions} questions</span>
                            <span>Accuracy</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* AI Recommendations */}
                <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-indigo-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-purple-700">
                      <Brain className="w-5 h-5" />
                      AI Recommendations
                    </CardTitle>
                    <CardDescription>Personalized study suggestions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {performanceData.aiInsights.map((insight, index) => (
                        <div key={index} className="p-4 bg-white rounded-xl border border-purple-200">
                          <div className="flex items-start gap-3">
                            <span className="text-2xl">{insight.icon}</span>
                            <div className="flex-1">
                              <h4 className="font-semibold text-purple-800 mb-1">{insight.title}</h4>
                              <p className="text-sm text-purple-600 mb-2">{insight.description}</p>
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                                  {insight.priority} priority
                                </Badge>
                                <Button variant="outline" size="sm" className="text-xs">
                                  <Lightbulb className="w-3 h-3 mr-1" />
                                  Learn More
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Study Tips */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-yellow-600" />
                      Study Tips
                    </CardTitle>
                    <CardDescription>Optimize your learning</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                        <h4 className="font-semibold text-yellow-800 mb-2">🎯 Focus on Weak Areas</h4>
                        <p className="text-sm text-yellow-700">Spend 20 minutes daily on Geometry and Calculus topics.</p>
                      </div>
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                        <h4 className="font-semibold text-blue-800 mb-2">⏰ Optimal Study Time</h4>
                        <p className="text-sm text-blue-700">Your peak performance is between 7-9 PM. Schedule important tests then.</p>
                      </div>
                      <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                        <h4 className="font-semibold text-green-800 mb-2">📚 Review Strategy</h4>
                        <p className="text-sm text-green-700">Review wrong answers every Sunday to reinforce learning.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default Analytics;
