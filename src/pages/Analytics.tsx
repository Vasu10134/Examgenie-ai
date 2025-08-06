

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
} from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@radix-ui/react-select";
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Line,
} from "recharts";

const Analytics = () => {
  const performanceData = {
    overall: {
      totalTests: 24,
      averageScore: 87,
      totalTime: "42h 30m",
      improvement: "+12%",
    },
    subjects: [
      {
        name: "Mathematics",
        testsCompleted: 8,
        averageScore: 92,
        timeSpent: "15h 20m",
        trend: "up",
        change: "+8%",
        color: "bg-blue-500",
      },
      {
        name: "Science",
        testsCompleted: 6,
        averageScore: 84,
        timeSpent: "12h 45m",
        trend: "up",
        change: "+5%",
        color: "bg-green-500",
      },
      {
        name: "English",
        testsCompleted: 5,
        averageScore: 89,
        timeSpent: "8h 30m",
        trend: "up",
        change: "+3%",
        color: "bg-purple-500",
      },
      {
        name: "History",
        testsCompleted: 3,
        averageScore: 78,
        timeSpent: "5h 15m",
        trend: "down",
        change: "-2%",
        color: "bg-orange-500",
      },
      {
        name: "Geography",
        testsCompleted: 2,
        averageScore: 82,
        timeSpent: "3h 40m",
        trend: "up",
        change: "+7%",
        color: "bg-teal-500",
      },
    ],
    weakAreas: [
      {
        topic: "Calculus - Integration",
        subject: "Mathematics",
        correctRate: 65,
        questionsAttempted: 23,
        lastAttempt: "2024-01-15",
      },
      {
        topic: "Organic Chemistry",
        subject: "Science",
        correctRate: 72,
        questionsAttempted: 18,
        lastAttempt: "2024-01-14",
      },
      {
        topic: "Essay Writing",
        subject: "English",
        correctRate: 78,
        questionsAttempted: 15,
        lastAttempt: "2024-01-12",
      },
    ],
    strengths: [
      {
        topic: "Algebra",
        subject: "Mathematics",
        correctRate: 96,
        questionsAttempted: 32,
      },
      {
        topic: "Grammar",
        subject: "English",
        correctRate: 94,
        questionsAttempted: 28,
      },
      {
        topic: "Physics - Mechanics",
        subject: "Science",
        correctRate: 91,
        questionsAttempted: 25,
      },
    ],
    recentActivity: [
      {
        date: "2024-01-15",
        test: "Advanced Calculus",
        score: 92,
        duration: "45m",
        improvement: "+8%",
      },
      {
        date: "2024-01-14",
        test: "Physics Fundamentals",
        score: 78,
        duration: "52m",
        improvement: "-3%",
      },
      {
        date: "2024-01-13",
        test: "English Literature",
        score: 95,
        duration: "38m",
        improvement: "+12%",
      },
    ],
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-secondary p-6 pt-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Performance Analytics
              </h1>
              <p className="text-muted-foreground">
                Detailed insights into your learning progress
              </p>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Total Tests
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {performanceData.overall.totalTests}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3 text-success" />
                      <span className="text-xs text-success">
                        {performanceData.overall.improvement}
                      </span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Average Score
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {performanceData.overall.averageScore}%
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3 text-success" />
                      <span className="text-xs text-success">+5%</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Study Time
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {performanceData.overall.totalTime}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3 text-success" />
                      <span className="text-xs text-success">+8h</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      AI Insights
                    </p>
                    <p className="text-2xl font-bold text-foreground">12</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Brain className="w-3 h-3 text-primary" />
                      <span className="text-xs text-primary">New</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Subject Performance */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Subject Performance
                </CardTitle>
                <CardDescription>
                  Your performance across different subjects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {performanceData.subjects.map((subject, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-3 h-3 rounded-full ${subject.color}`}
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
                                ? "text-success"
                                : "text-destructive"
                            }`}
                          >
                            {subject.trend === "up" ? (
                              <TrendingUp className="w-3 h-3" />
                            ) : (
                              <TrendingDown className="w-3 h-3" />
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

            {/* Weak Areas */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-destructive" />
                  Areas for Improvement
                </CardTitle>
                <CardDescription>
                  Topics that need more practice
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.weakAreas.map((area, index) => (
                    <div
                      key={index}
                      className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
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
                          <span
                            className={`font-medium ${
                              area.correctRate < 70
                                ? "text-destructive"
                                : area.correctRate < 85
                                ? "text-warning"
                                : "text-success"
                            }`}
                          >
                            {area.correctRate}%
                          </span>
                        </div>
                        <Progress value={area.correctRate} className="h-2" />
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>
                            {area.questionsAttempted} questions attempted
                          </span>
                          <span>Last: {area.lastAttempt}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    Generate Practice Test
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Strengths */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-success" />
                  Your Strengths
                </CardTitle>
                <CardDescription>Topics where you excel</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.strengths.map((strength, index) => (
                    <div
                      key={index}
                      className="p-4 border border-border rounded-lg bg-success/5"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-foreground">
                          {strength.topic}
                        </h4>
                        <Badge variant="secondary" className="text-xs">
                          {strength.subject}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Accuracy Rate
                          </span>
                          <span className="font-medium text-success">
                            {strength.correctRate}%
                          </span>
                        </div>
                        <Progress
                          value={strength.correctRate}
                          className="h-2"
                        />
                        <div className="text-xs text-muted-foreground">
                          {strength.questionsAttempted} questions attempted
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Your latest test results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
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
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-foreground">
                          {activity.score}%
                        </div>
                        <div
                          className={`text-xs flex items-center gap-1 ${
                            activity.improvement.startsWith("+")
                              ? "text-success"
                              : "text-destructive"
                          }`}
                        >
                          {activity.improvement.startsWith("+") ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          {activity.improvement}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

const performanceData = [
  { date: "Mon", score: 72 },
  { date: "Tue", score: 68 },
  { date: "Wed", score: 75 },
  { date: "Thu", score: 82 },
  { date: "Fri", score: 78 },
  { date: "Sat", score: 85 },
  { date: "Sun", score: 76 },
];

const subjectData = [
  {
    subject: "Mathematics",
    accuracy: 81,
    attempts: 345,
    time: "4h 22m",
    color: "hsl(var(--chart-1))",
  },
  {
    subject: "English",
    accuracy: 76,
    attempts: 210,
    time: "3h 10m",
    color: "hsl(var(--chart-2))",
  },
  {
    subject: "Reasoning",
    accuracy: 90,
    attempts: 189,
    time: "2h 55m",
    color: "hsl(var(--chart-3))",
  },
];

const topicData = [
  { topic: "Algebra", accuracy: 92, status: "strong" },
  { topic: "Geometry", accuracy: 61, status: "weak" },
  { topic: "Time & Work", accuracy: 53, status: "weak" },
  { topic: "Vocabulary", accuracy: 88, status: "strong" },
];

const difficultyData = [
  { level: "Easy", accuracy: 89, color: "hsl(var(--success))" },
  { level: "Medium", accuracy: 74, color: "hsl(var(--warning))" },
  { level: "Hard", accuracy: 55, color: "hsl(var(--destructive))" },
];

{
  <div className="min-h-screen bg-background p-6 space-y-6">
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          Analytics Dashboard
        </h1>
        <Select defaultValue="7days">
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">Last 7 Days</SelectItem>
            <SelectItem value="30days">Last 30 Days</SelectItem>
            <SelectItem value="90days">Last 90 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Subject Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Subject Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectData.map((subject) => (
                <div key={subject.subject} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{subject.subject}</span>
                    <Badge
                      variant={
                        subject.accuracy >= 80
                          ? "default"
                          : subject.accuracy >= 70
                          ? "secondary"
                          : "destructive"
                      }
                    >
                      {subject.accuracy}%
                    </Badge>
                  </div>
                  <Progress value={subject.accuracy} className="h-2" />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{subject.attempts} attempts</span>
                    <span>{subject.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Topic Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Topic-Level Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {topicData.map((topic) => (
                <div key={topic.topic} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{topic.topic}</span>
                    {topic.status === "strong" ? (
                      <CheckCircle className="h-4 w-4 text-success" />
                    ) : (
                      <XCircle className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={topic.accuracy} className="h-2 flex-1" />
                    <span
                      className={`text-sm font-medium ${
                        topic.status === "strong"
                          ? "text-success"
                          : "text-destructive"
                      }`}
                    >
                      {topic.accuracy}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Difficulty Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Difficulty Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {difficultyData.map((difficulty) => (
                <div key={difficulty.level} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{difficulty.level}</span>
                    <span className="font-bold">{difficulty.accuracy}%</span>
                  </div>
                  <Progress value={difficulty.accuracy} className="h-3" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Practice Behavior */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Practice Behavior
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">
                  Peak Hours
                </span>
                <span className="font-bold text-primary">7PM–9PM</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">
                  Avg Questions/Day
                </span>
                <span className="font-bold text-primary">41</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">
                  Longest Session
                </span>
                <span className="font-bold text-primary">2h</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Common Mistakes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Common Mistakes / Error Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border border-destructive/20 rounded-lg bg-destructive/5">
                <XCircle className="h-4 w-4 text-destructive" />
                <span className="text-sm">Often Wrong: Pipe & Cistern</span>
              </div>
              <div className="flex items-center gap-3 p-3 border border-warning/20 rounded-lg bg-warning/5">
                <Clock className="h-4 w-4 text-warning" />
                <span className="text-sm">Takes too long: Profit & Loss</span>
              </div>
              <div className="flex items-center gap-3 p-3 border border-primary/20 rounded-lg bg-primary/5">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="text-sm">Bookmark-heavy: Geometry</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Smart Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Smart Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <Brain className="h-5 w-5 text-primary mt-0.5" />
                  <p className="text-sm text-foreground">
                    "Focus 20 mins daily on weak areas"
                  </p>
                </div>
              </div>
              <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <BookOpen className="h-5 w-5 text-success mt-0.5" />
                  <p className="text-sm text-foreground">
                    "Repeat wrongly answered Qs every Sunday"
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Difficulty Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {difficultyData.map((difficulty) => (
                <div key={difficulty.level} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{difficulty.level}</span>
                    <span className="font-bold">{difficulty.accuracy}%</span>
                  </div>
                  <Progress value={difficulty.accuracy} className="h-3" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Common Mistakes / Error Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border border-destructive/20 rounded-lg bg-destructive/5">
                <XCircle className="h-4 w-4 text-destructive" />
                <span className="text-sm">Often Wrong: Pipe & Cistern</span>
              </div>
              <div className="flex items-center gap-3 p-3 border border-warning/20 rounded-lg bg-warning/5">
                <Clock className="h-4 w-4 text-warning" />
                <span className="text-sm">Takes too long: Profit & Loss</span>
              </div>
              <div className="flex items-center gap-3 p-3 border border-primary/20 rounded-lg bg-primary/5">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="text-sm">Bookmark-heavy: Geometry</span>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* 2️⃣ Difficulty Breakdown */}
        <Card className="border border-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Difficulty Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {difficultyData.map((difficulty) => (
                <div key={difficulty.level} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{difficulty.level}</span>
                    <span className="font-bold">{difficulty.accuracy}%</span>
                  </div>
                  <Progress value={difficulty.accuracy} className="h-3" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 3️⃣ Common Mistakes */}
        <Card className="border border-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Common Mistakes / Error Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border border-destructive/20 rounded-lg bg-destructive/5">
                <XCircle className="h-4 w-4 text-destructive" />
                <span className="text-sm">Often Wrong: Pipe & Cistern</span>
              </div>
              <div className="flex items-center gap-3 p-3 border border-warning/20 rounded-lg bg-warning/5">
                <Clock className="h-4 w-4 text-warning" />
                <span className="text-sm">Takes too long: Profit & Loss</span>
              </div>
              <div className="flex items-center gap-3 p-3 border border-primary/20 rounded-lg bg-primary/5">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="text-sm">Bookmark-heavy: Geometry</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 4️⃣ Smart Tips */}
        <Card className="border border-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Smart Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <Brain className="h-5 w-5 text-primary mt-0.5" />
                  <p className="text-sm text-foreground">
                    "Focus 20 mins daily on weak areas"
                  </p>
                </div>
              </div>
              <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <BookOpen className="h-5 w-5 text-success mt-0.5" />
                  <p className="text-sm text-foreground">
                    "Repeat wrongly answered Qs every Sunday"
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>;
}

export default Analytics;
