import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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

const Dashboard = () => {
  const stats = [
    {
      title: "Tests Completed",
      value: "24",
      change: "+12%",
      trend: "up",
      icon: Trophy
    },
    {
      title: "Average Score",
      value: "87%",
      change: "+5%",
      trend: "up", 
      icon: Target
    },
    {
      title: "Study Time",
      value: "42h",
      change: "+8h",
      trend: "up",
      icon: Clock
    },
    {
      title: "Subjects Covered",
      value: "12",
      change: "+3",
      trend: "up",
      icon: BookOpen
    }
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
      status: "completed"
    },
    {
      id: 2,
      subject: "Science",
      category: "Physics",
      score: 78,
      totalQuestions: 30,
      timeSpent: "52 min",
      date: "2024-01-14",
      status: "completed"
    },
    {
      id: 3,
      subject: "English",
      category: "Literature",
      score: 95,
      totalQuestions: 20,
      timeSpent: "38 min",
      date: "2024-01-13",
      status: "completed"
    }
  ];

  const upcomingTests = [
    {
      id: 1,
      subject: "Chemistry",
      category: "Organic Chemistry",
      scheduledDate: "2024-01-18",
      difficulty: "Advanced",
      questions: 40
    },
    {
      id: 2,
      subject: "History",
      category: "World War II", 
      scheduledDate: "2024-01-20",
      difficulty: "Intermediate",
      questions: 25
    }
  ];

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-secondary p-6 pt-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Track your learning progress and performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-elevated transition-all duration-300">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Tests */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Recent Tests
              </CardTitle>
              <CardDescription>Your latest test results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTests.map((test) => (
                  <div key={test.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-foreground">{test.subject}</h4>
                        <Badge variant="outline" className="text-xs">{test.category}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{test.score}% ({test.score * test.totalQuestions / 100}/{test.totalQuestions})</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {test.timeSpent}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {test.date}
                        </span>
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
                <Button variant="outline" className="w-full">
                  View All Tests
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Tests */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Upcoming Tests
              </CardTitle>
              <CardDescription>Scheduled assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingTests.map((test) => (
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
                        <Play className="w-3 h-3 mr-1" />
                        Start
                      </Button>
                    </div>
                  </div>
                ))}
                
                <Button variant="gradient" className="w-full">
                  Generate New Test
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
    </>
  );
};

export default Dashboard;