import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  BarChart3,
  Clock,
  Trophy,
  Target,
  TrendingUp,
  Calendar,
  Play,
  BookOpen,
  Brain,
  Zap,
  Star,
  Award,
  Users,
  Activity,
  ChevronRight,
  Plus,
  Filter,
  Download,
  Share2,
  Bell,
  Settings,
  Eye,
  BarChart,
  PieChart,
  LineChart,
  Target as TargetIcon,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Lightbulb,
  Timer,
  Bookmark,
  Repeat,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Sparkles,
} from "lucide-react";

import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Line,
  Bar,
  Pie,
  Cell,
} from "recharts";

import {
  LineChart as RechartsLineChart,
  BarChart as RechartsBarChart,
  PieChart as RechartsPieChart,
} from "recharts";

// ✅ Wrap charts using this to fix useChart error
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";

// Enhanced Stats Section
const stats = [
  { 
    title: "Tests Completed", 
    value: "24", 
    change: "+12%", 
    trend: "up", 
    icon: Trophy,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    description: "This month"
  },
  { 
    title: "Average Score", 
    value: "87%", 
    change: "+5%", 
    trend: "up", 
    icon: Target,
    color: "text-green-600",
    bgColor: "bg-green-50",
    description: "Last 30 days"
  },
  { 
    title: "Study Time", 
    value: "42h", 
    change: "+8h", 
    trend: "up", 
    icon: Clock,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    description: "This week"
  },
  { 
    title: "Streak Days", 
    value: "7", 
    change: "+2", 
    trend: "up", 
    icon: Zap,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    description: "Current streak"
  }
];

// Performance Chart Data
const performanceData = [
  { day: "Mon", score: 72, questions: 25 },
  { day: "Tue", score: 68, questions: 30 },
  { day: "Wed", score: 75, questions: 28 },
  { day: "Thu", score: 82, questions: 35 },
  { day: "Fri", score: 78, questions: 32 },
  { day: "Sat", score: 85, questions: 40 },
  { day: "Sun", score: 76, questions: 22 }
];

// Subject Performance Data
const subjectData = [
  { name: "Mathematics", value: 35, color: "#3B82F6" },
  { name: "Science", value: 25, color: "#10B981" },
  { name: "English", value: 20, color: "#8B5CF6" },
  { name: "History", value: 15, color: "#F59E0B" },
  { name: "Geography", value: 5, color: "#EF4444" }
];

// Enhanced Section Data
const strengthsData = [
  { name: "Algebra", accuracy: 92, questions: 45, trend: "+8%" },
  { name: "Grammar", accuracy: 88, questions: 38, trend: "+5%" },
  { name: "Physics", accuracy: 85, questions: 32, trend: "+12%" }
];

const improvementData = [
  { name: "Geometry", accuracy: 53, questions: 28, trend: "-3%" },
  { name: "Time & Work", accuracy: 59, questions: 22, trend: "+2%" },
  { name: "Chemistry", accuracy: 67, questions: 35, trend: "-1%" }
];

const recentActivity = [
  { 
    date: "01 Aug", 
    title: "SSC Mock 3", 
    score: 82, 
    action: "Retake",
    subject: "Mathematics",
    duration: "45m",
    questions: 30
  },
  { 
    date: "28 Jul", 
    title: "Algebra Quiz", 
    score: 91, 
    action: "Review",
    subject: "Mathematics",
    duration: "25m",
    questions: 20
  },
  { 
    date: "25 Jul", 
    title: "Full Test", 
    score: 69, 
    action: "Review",
    subject: "Mixed",
    duration: "90m",
    questions: 50
  }
];

const suggestions = [
  { icon: "📍", text: "Practice more \"Time & Work\"", priority: "high" },
  { icon: "🧠", text: "Avg time/Q: 1m 15s (Too slow)", priority: "medium" },
  { icon: "🎯", text: "Try 'Timed Mode' this week", priority: "low" },
  { icon: "📚", text: "Review Geometry concepts", priority: "high" }
];

const quickActions = [
  { icon: "📚", text: "Resume Last Practice", color: "bg-blue-500" },
  { icon: "📝", text: "Take New Test", color: "bg-green-500" },
  { icon: "📌", text: "Review Bookmarked", color: "bg-purple-500" },
  { icon: "📊", text: "View Full Analytics", color: "bg-orange-500" }
];

const recentTests = [
  { 
    id: 1, 
    subject: "Mathematics", 
    category: "Algebra", 
    score: 92, 
    totalQuestions: 25, 
    timeSpent: "45 min", 
    date: "2024-01-15",
    difficulty: "Medium",
    accuracy: 92
  },
  { 
    id: 2, 
    subject: "Science", 
    category: "Physics", 
    score: 78, 
    totalQuestions: 30, 
    timeSpent: "52 min", 
    date: "2024-01-14",
    difficulty: "Hard",
    accuracy: 78
  },
  { 
    id: 3, 
    subject: "English", 
    category: "Literature", 
    score: 95, 
    totalQuestions: 20, 
    timeSpent: "38 min", 
    date: "2024-01-13",
    difficulty: "Easy",
    accuracy: 95
  }
];

const upcomingTests = [
  { 
    id: 1, 
    subject: "Chemistry", 
    category: "Organic Chemistry", 
    scheduledDate: "2024-01-18", 
    difficulty: "Advanced", 
    questions: 40,
    estimatedTime: "60 min",
    topics: ["Alkanes", "Alkenes", "Alcohols"]
  },
  { 
    id: 2, 
    subject: "History", 
    category: "World War II", 
    scheduledDate: "2024-01-20", 
    difficulty: "Intermediate", 
    questions: 25,
    estimatedTime: "45 min",
    topics: ["Causes", "Major Events", "Aftermath"]
  }
];

const achievements = [
  { icon: "🏆", title: "Perfect Score", description: "Scored 100% in Algebra", date: "2 days ago" },
  { icon: "🔥", title: "7-Day Streak", description: "Consistent practice", date: "1 week ago" },
  { icon: "⚡", title: "Speed Demon", description: "Completed 50 questions in 30 min", date: "3 days ago" }
];

const Dashboard = () => {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Enhanced Welcome Banner */}
          <Card className="border-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white shadow-xl rounded-2xl overflow-hidden">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="h-12 w-12 border-2 border-white/20">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-white/20 text-white">VS</AvatarFallback>
                    </Avatar>
                    <div>
                      <h1 className="text-3xl font-bold">Welcome back, Vasu! 👋</h1>
                      <p className="text-blue-100 text-lg">Ready to ace your next exam?</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                    <Badge className="bg-white/20 text-white border-white/30 px-3 py-1">
                      🔥 STREAK: 7 Days
                    </Badge>
                    <Badge className="bg-white/20 text-white border-white/30 px-3 py-1">
                      📊 42% Roadmap Complete
                    </Badge>
                    <Badge className="bg-white/20 text-white border-white/30 px-3 py-1">
                      🎯 87% Average Score
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="secondary" size="lg" className="font-medium shadow-lg bg-white text-blue-600 hover:bg-gray-100">
                    <Play className="w-4 h-4 mr-2" />
                    Continue Practice
                  </Button>
                  <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                    <Plus className="w-4 h-4 mr-2" />
                    New Test
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                      <div className={`flex items-center gap-1 text-sm font-medium ${
                        stat.trend === "up" ? "text-green-600" : "text-red-600"
                      }`}>
                        {stat.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                        {stat.change}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Performance Overview with Charts */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Performance Trend Chart */}
            <Card className="lg:col-span-2 border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <LineChart className="w-5 h-5 text-blue-600" />
                      Performance Trend
                    </CardTitle>
                    <CardDescription>Your daily performance over the last week</CardDescription>
                  </div>
                  <Select defaultValue="7days">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">7 Days</SelectItem>
                      <SelectItem value="30days">30 Days</SelectItem>
                      <SelectItem value="90days">90 Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsLineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="day" className="text-xs" />
                      <YAxis className="text-xs" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#3B82F6" 
                        strokeWidth={3}
                        dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: "#3B82F6", strokeWidth: 2 }}
                      />
                    </RechartsLineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Subject Distribution */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-purple-600" />
                  Subject Focus
                </CardTitle>
                <CardDescription>Time spent by subject</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={subjectData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {subjectData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2">
                  {subjectData.map((subject, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: subject.color }}></div>
                        <span>{subject.name}</span>
                      </div>
                      <span className="font-medium">{subject.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Strengths & Weaknesses with Enhanced UI */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  Your Strengths
                </CardTitle>
                <CardDescription>Topics where you excel</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {strengthsData.map((item, index) => (
                  <div key={index} className="p-4 bg-white rounded-xl border border-green-200 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-green-800">{item.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-green-600 font-medium">{item.accuracy}%</span>
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                          {item.trend}
                        </Badge>
                      </div>
                    </div>
                    <Progress value={item.accuracy} className="h-2 bg-green-100" />
                    <div className="flex items-center justify-between mt-2 text-xs text-green-600">
                      <span>{item.questions} questions</span>
                      <span>High accuracy</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50 to-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <AlertTriangle className="w-5 h-5" />
                  Areas to Improve
                </CardTitle>
                <CardDescription>Topics that need more practice</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {improvementData.map((item, index) => (
                  <div key={index} className="p-4 bg-white rounded-xl border border-red-200 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-red-800">{item.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-red-600 font-medium">{item.accuracy}%</span>
                        <Badge variant="secondary" className="text-xs bg-red-100 text-red-700">
                          {item.trend}
                        </Badge>
                      </div>
                    </div>
                    <Progress value={item.accuracy} className="h-2 bg-red-100" />
                    <div className="flex items-center justify-between mt-2 text-xs text-red-600">
                      <span>{item.questions} questions</span>
                      <span>Needs practice</span>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full border-red-200 text-red-700 hover:bg-red-50">
                  <Target className="w-4 h-4 mr-2" />
                  Generate Practice Test
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Tests & Upcoming Tests with Enhanced UI */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      Recent Tests
                    </CardTitle>
                    <CardDescription>Your latest test results</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTests.map(test => (
                    <div key={test.id} className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-foreground">{test.subject}</h4>
                            <Badge variant="outline" className="text-xs">{test.category}</Badge>
                            <Badge variant="secondary" className="text-xs">{test.difficulty}</Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {test.timeSpent}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {test.date}
                            </span>
                            <span>{test.totalQuestions} questions</span>
                          </div>
                        </div>
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-sm font-semibold ${
                          test.score >= 90 ? 'bg-green-100 text-green-700' : 
                          test.score >= 80 ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-red-100 text-red-700'
                        }`}>
                          {test.score}%
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Repeat className="w-3 h-3 mr-1" />
                          Retake
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <BookOpen className="w-3 h-3 mr-1" />
                          Review
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-purple-600" />
                      Upcoming Tests
                    </CardTitle>
                    <CardDescription>Scheduled assessments</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Schedule
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingTests.map(test => (
                    <div key={test.id} className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground mb-1">{test.subject}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{test.category}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{test.questions} questions</span>
                            <span>{test.estimatedTime}</span>
                            <Badge variant="secondary" className="text-xs">{test.difficulty}</Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{test.scheduledDate}</p>
                          <p className="text-xs text-muted-foreground">Scheduled</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {test.topics.map((topic, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" className="flex-1">
                          <Play className="w-3 h-3 mr-1" />
                          Start Now
                        </Button>
                        <Button variant="outline" size="sm">
                          <Bell className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Generate New Test
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievements & Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-yellow-50 to-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-yellow-700">
                  <Award className="w-5 h-5" />
                  Recent Achievements
                </CardTitle>
                <CardDescription>Your latest accomplishments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-yellow-200">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-yellow-800">{achievement.title}</h4>
                        <p className="text-sm text-yellow-600">{achievement.description}</p>
                        <p className="text-xs text-yellow-500">{achievement.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Quick Actions
                </CardTitle>
                <CardDescription>Get started quickly</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-center gap-2 hover:shadow-md transition-all duration-200 border-gray-200"
                    >
                      <div className={`w-8 h-8 ${action.color} rounded-lg flex items-center justify-center text-white`}>
                        <span className="text-lg">{action.icon}</span>
                      </div>
                      <span className="text-xs text-center leading-tight font-medium">{action.text}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Suggestions */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <Brain className="w-5 h-5" />
                AI-Powered Suggestions
              </CardTitle>
              <CardDescription>Personalized recommendations to improve your performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className={`p-4 bg-white rounded-xl border ${
                    suggestion.priority === 'high' ? 'border-red-200 bg-red-50' :
                    suggestion.priority === 'medium' ? 'border-yellow-200 bg-yellow-50' :
                    'border-blue-200 bg-blue-50'
                  }`}>
                    <div className="flex items-start gap-3">
                      <span className="text-xl">{suggestion.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{suggestion.text}</p>
                        <Badge variant="secondary" className="mt-2 text-xs">
                          {suggestion.priority} priority
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Dashboard;
