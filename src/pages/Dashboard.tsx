import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Clock,
  Trophy,
  Target,
  TrendingUp,
  Calendar,
  Play,
  BookOpen
} from "lucide-react";

// Stats Section
const stats = [
  { title: "Tests Completed", value: "24", change: "+12%", trend: "up", icon: Trophy },
  { title: "Average Score", value: "87%", change: "+5%", trend: "up", icon: Target },
  { title: "Study Time", value: "42h", change: "+8h", trend: "up", icon: Clock },
  { title: "Subjects Covered", value: "12", change: "+3", trend: "up", icon: BookOpen }
];

// Section Data
const strengthsData = [
  { name: "Algebra", accuracy: 92 },
  { name: "Grammar", accuracy: 88 }
];

const improvementData = [
  { name: "Geometry", accuracy: 53 },
  { name: "Time & Work", accuracy: 59 }
];

const recentActivity = [
  { date: "01 Aug", title: "SSC Mock 3", score: 82, action: "Retake" },
  { date: "28 Jul", title: "Algebra Quiz", score: 91, action: "Review" },
  { date: "25 Jul", title: "Full Test", score: 69, action: "Review" }
];

const suggestions = [
  { icon: "📍", text: "Practice more \"Time & Work\"" },
  { icon: "🧠", text: "Avg time/Q: 1m 15s (Too slow)" },
  { icon: "🎯", text: "Try 'Timed Mode' this week" }
];

const quickActions = [
  { icon: "📚", text: "Resume Last Practice" },
  { icon: "📝", text: "Take New Test" },
  { icon: "📌", text: "Review Bookmarked" },
  { icon: "📊", text: "View Full Analytics" }
];

const recentTests = [
  { id: 1, subject: "Mathematics", category: "Algebra", score: 92, totalQuestions: 25, timeSpent: "45 min", date: "2024-01-15" },
  { id: 2, subject: "Science", category: "Physics", score: 78, totalQuestions: 30, timeSpent: "52 min", date: "2024-01-14" },
  { id: 3, subject: "English", category: "Literature", score: 95, totalQuestions: 20, timeSpent: "38 min", date: "2024-01-13" }
];

const upcomingTests = [
  { id: 1, subject: "Chemistry", category: "Organic Chemistry", scheduledDate: "2024-01-18", difficulty: "Advanced", questions: 40 },
  { id: 2, subject: "History", category: "World War II", scheduledDate: "2024-01-20", difficulty: "Intermediate", questions: 25 }
];

const Dashboard = () => {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background pt-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Welcome Banner */}
          <Card className="border border-blue-500 bg-gradient-primary text-primary-foreground shadow-medium rounded-lg">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">👋</span>
                    <h1 className="text-2xl font-bold">Welcome, Vasu</h1>
                    <Badge className="bg-white/20 text-white border-white/30 ml-2">🔥 STREAK: 3 Days</Badge>
                  </div>
                  <p className="text-lg opacity-90">📊 You've completed 42% of your roadmap</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="secondary" size="lg" className="font-medium shadow-soft">👉 Continue Practicing</Button>
                  <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">📝 Take Mock Test</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="border border-blue-500 hover:shadow-elevated transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3 text-success" />
                          <span className="text-xs text-success">{stat.change}</span>
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Strengths + Weaknesses */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border border-blue-500 bg-success-light shadow-soft rounded-lg">
              <CardHeader><CardTitle className="flex items-center gap-2 text-success">📍 Your Strengths</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {strengthsData.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><span className="text-success">✅</span>{item.name}</span>
                    <span className="font-semibold text-success">{item.accuracy}%</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border border-blue-500 bg-warning-light shadow-soft rounded-lg">
              <CardHeader><CardTitle className="flex items-center gap-2 text-warning">⚠️ Areas to Improve</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {improvementData.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><span className="text-danger">❌</span>{item.name}</span>
                    <span className="font-semibold text-danger">{item.accuracy}%</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Recent Tests + Upcoming Tests */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Tests */}
            <Card className="border border-blue-500 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 className="w-5 h-5 text-primary" />Recent Tests</CardTitle>
                <CardDescription>Your latest test results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTests.map(test => (
                    <div key={test.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-foreground">{test.subject}</h4>
                          <Badge variant="outline" className="text-xs">{test.category}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{test.score}% ({test.score * test.totalQuestions / 100}/{test.totalQuestions})</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{test.timeSpent}</span>
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{test.date}</span>
                        </div>
                      </div>
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center text-sm font-semibold ${
                        test.score >= 90 ? 'bg-success/10 text-success' : 
                        test.score >= 80 ? 'bg-warning/10 text-warning' : 
                        'bg-destructive/10 text-destructive'
                      }`}>
                        {test.score}%
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">View All Tests</Button>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Tests */}
            <Card className="border border-blue-500 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5 text-primary" />Upcoming Tests</CardTitle>
                <CardDescription>Scheduled assessments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingTests.map(test => (
                    <div key={test.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-foreground">{test.subject}</h4>
                        <Badge variant="secondary">{test.difficulty}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{test.category}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{test.questions} questions</span>
                          <span>{test.scheduledDate}</span>
                        </div>
                        <Button size="sm" variant="outline">
                          <Play className="w-3 h-3 mr-1" />Start
                        </Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="gradient" className="w-full">Generate New Test</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="border border-blue-500 shadow-medium rounded-lg">
            <CardHeader><CardTitle className="flex items-center gap-2">📅 Recent Activity</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border/30">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground min-w-[4rem]">{activity.date}</span>
                      <span className="font-medium">{activity.title}</span>
                      <span className={`font-medium ${activity.score >= 80 ? 'text-success' : activity.score >= 70 ? 'text-warning' : 'text-danger'}`}>→ {activity.score}%</span>
                    </div>
                    <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground transition-colors">{activity.action}</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Suggestions + Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border border-blue-500 bg-info-light shadow-soft rounded-lg">
              <CardHeader><CardTitle className="flex items-center gap-2 text-info">📌 Suggestions to Improve</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span>{suggestion.icon}</span>
                    <span className="text-sm">{suggestion.text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border border-blue-500 shadow-medium rounded-lg">
              <CardHeader><CardTitle className="flex items-center gap-2">🔗 Quick Actions</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:shadow-soft"
                    >
                      <span className="text-lg">{action.icon}</span>
                      <span className="text-xs text-center leading-tight">{action.text}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Dashboard;
