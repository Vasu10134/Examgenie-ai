import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, Target, TrendingUp, BookOpen, Award, Zap, Users, BarChart3 } from "lucide-react";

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
    default: "bg-blue-50 border-blue-200 text-blue-700",
    success: "bg-green-50 border-green-200 text-green-700",
    warning: "bg-orange-50 border-orange-200 text-orange-700",
    info: "bg-purple-50 border-purple-200 text-purple-700"
  };

  return (
    <div className={`flex flex-col items-center justify-center p-4 rounded-lg border ${variantStyles[variant]} transition-all duration-300 hover:scale-105`}>
      <div className="text-2xl mb-2">{icon}</div>
      <span className="text-sm text-muted-foreground font-medium">{label}</span>
      <span className="font-bold text-lg">{value}</span>
      {trend && (
        <div className={`flex items-center gap-1 text-xs mt-1 ${
          trendDirection === "up" ? "text-green-600" : "text-red-600"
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
    math: "bg-blue-500",
    english: "bg-green-500", 
    reasoning: "bg-purple-500",
    default: "bg-primary"
  };

  return (
    <div className="space-y-2">
      <Progress 
        value={value} 
        className="h-3 bg-gray-200"
      />
      {showPercentage && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium">{value}%</span>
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
    warning: "text-orange-600",
    danger: "text-red-600"
  };

  return (
    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
      <div className="flex items-center gap-4">
        <div className="text-sm text-muted-foreground min-w-[60px]">{date}</div>
        <div className="flex flex-col">
          <span className="font-medium">{title}</span>
          <span className={`text-sm font-medium ${scoreStyles[scoreColor]}`}>
            → {score}
          </span>
        </div>
      </div>
      <Button 
        variant="outline" 
        size="sm" 
        onClick={onAction}
        className="hover:bg-primary hover:text-primary-foreground transition-colors"
      >
        {action}
      </Button>
    </div>
  );
};

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const handleAction = (action: string) => {
    console.log(`Action clicked: ${action}`);
    // Add your action handlers here
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="min-h-screen p-4 md:p-6 lg:p-8 pt-24">
        <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-full rounded-lg p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Welcome Header with improved gradient */}
          <Card className="border-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white shadow-xl overflow-hidden relative z-10">
            <CardContent className="p-8 relative">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-3xl animate-bounce">👋</div>
                      <h1 className="text-3xl font-bold">Welcome back, Vasu!</h1>
                      <Badge className="bg-orange-500 hover:bg-orange-600 border-0 ml-3 px-3 py-1 text-sm font-medium animate-pulse">
                        🔥 3 Day Streak
                      </Badge>
                    </div>
                    <p className="text-xl opacity-90 mb-4">
                      📊 You've completed <span className="font-bold">42%</span> of your learning roadmap
                    </p>
                    <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                      <div className="bg-white h-2 rounded-full transition-all duration-1000" style={{ width: '42%' }}></div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      variant="secondary" 
                      size="lg" 
                      className="font-medium bg-white text-blue-600 hover:bg-gray-100 transition-all duration-300 hover:scale-105"
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      Continue Learning
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="bg-white/10 border-white/30 text-white hover:bg-white/20 transition-all duration-300 hover:scale-105"
                    >
                      <Target className="w-4 h-4 mr-2" />
                      Take Mock Test
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs for different views */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="performance" className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="activity" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Activity
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Strengths vs Areas to Improve */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-700">
                      <Award className="w-5 h-5" />
                      Your Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-100 rounded-lg">
                      <span className="flex items-center gap-2 font-medium">
                        <span className="text-green-600">✅</span>
                        Algebra
                      </span>
                      <span className="font-bold text-green-700 text-lg">92%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-100 rounded-lg">
                      <span className="flex items-center gap-2 font-medium">
                        <span className="text-green-600">✅</span>
                        Grammar
                      </span>
                      <span className="font-bold text-green-700 text-lg">88%</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-red-50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-orange-700">
                      <Target className="w-5 h-5" />
                      Areas to Improve
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-orange-100 rounded-lg">
                      <span className="flex items-center gap-2 font-medium">
                        <span className="text-red-600">❌</span>
                        Geometry
                      </span>
                      <span className="font-bold text-red-700 text-lg">53%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-100 rounded-lg">
                      <span className="flex items-center gap-2 font-medium">
                        <span className="text-red-600">❌</span>
                        Time & Work
                      </span>
                      <span className="font-bold text-red-700 text-lg">59%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Subject-wise Performance with Progress Bars */}
              <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Subject-Wise Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-blue-700">MATHEMATICS</span>
                      <span className="text-sm text-muted-foreground font-medium">81%</span>
                    </div>
                    <CustomProgressBar value={81} color="math" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-green-700">ENGLISH</span>
                      <span className="text-sm text-muted-foreground font-medium">76%</span>
                    </div>
                    <CustomProgressBar value={76} color="english" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-purple-700">REASONING</span>
                      <span className="text-sm text-muted-foreground font-medium">90%</span>
                    </div>
                    <CustomProgressBar value={90} color="reasoning" />
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats with improved design */}
              <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Quick Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard
                      icon={<Clock className="w-6 h-6" />}
                      label="Time Spent"
                      value="23h"
                      variant="info"
                      trend="+12%"
                      trendDirection="up"
                    />
                    <StatCard
                      icon={<Target className="w-6 h-6" />}
                      label="Questions Solved"
                      value="1,243"
                      variant="success"
                      trend="+8%"
                      trendDirection="up"
                    />
                    <StatCard
                      icon={<Award className="w-6 h-6" />}
                      label="Avg Accuracy"
                      value="78%"
                      variant="warning"
                      trend="+5%"
                      trendDirection="up"
                    />
                    <StatCard
                      icon={<BookOpen className="w-6 h-6" />}
                      label="Mock Tests"
                      value="8"
                      variant="default"
                      trend="+2"
                      trendDirection="up"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              {/* Performance Analytics */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-blue-50 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600 mb-2">78%</div>
                      <div className="text-sm text-muted-foreground">Overall Score</div>
                    </div>
                    <div className="text-center p-6 bg-green-50 rounded-lg">
                      <div className="text-3xl font-bold text-green-600 mb-2">1.2m</div>
                      <div className="text-sm text-muted-foreground">Avg Time/Question</div>
                    </div>
                    <div className="text-center p-6 bg-purple-50 rounded-lg">
                      <div className="text-3xl font-bold text-purple-600 mb-2">92%</div>
                      <div className="text-sm text-muted-foreground">Completion Rate</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity" className="space-y-6">
              {/* Recent Activity with improved design */}
              <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <ActivityItem
                      date="01 Aug"
                      title="SSC Mock Test 3"
                      score="82%"
                      scoreColor="success"
                      action="Retake"
                      onAction={() => handleAction("retake-ssc-mock-3")}
                    />
                    
                    <ActivityItem
                      date="28 Jul"
                      title="Algebra Practice Quiz"
                      score="91%"
                      scoreColor="success"
                      action="Review"
                      onAction={() => handleAction("review-algebra-quiz")}
                    />
                    
                    <ActivityItem
                      date="25 Jul"
                      title="Full Practice Test"
                      score="69%"
                      scoreColor="warning"
                      action="Review"
                      onAction={() => handleAction("review-full-test")}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Suggestions & Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <Target className="w-5 h-5" />
                  Smart Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-blue-100 rounded-lg">
                  <span className="text-blue-600">📍</span>
                  <span className="font-medium">Focus on "Time & Work" problems</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-100 rounded-lg">
                  <span className="text-blue-600">⚡</span>
                  <span className="font-medium">Try Speed Mode to improve timing</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-100 rounded-lg">
                  <span className="text-blue-600">🎯</span>
                  <span className="font-medium">Practice Geometry concepts daily</span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300"
                    onClick={() => handleAction("resume-practice")}
                  >
                    <BookOpen className="w-5 h-5" />
                    <span className="text-sm font-medium">Resume Practice</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-green-50 hover:border-green-300 transition-all duration-300"
                    onClick={() => handleAction("new-test")}
                  >
                    <Target className="w-5 h-5" />
                    <span className="text-sm font-medium">New Test</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300 transition-all duration-300"
                    onClick={() => handleAction("bookmarked")}
                  >
                    <Award className="w-5 h-5" />
                    <span className="text-sm font-medium">Bookmarked</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-orange-50 hover:border-orange-300 transition-all duration-300"
                    onClick={() => handleAction("analytics")}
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
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard;
