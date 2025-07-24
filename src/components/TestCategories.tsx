import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Calculator, 
  Globe, 
  Microscope, 
  GraduationCap, 
  Trophy,
  Clock,
  Users
} from "lucide-react";

const TestCategories = () => {
  const navigate = useNavigate();
  
  const categories = [
    {
      id: "academic",
      title: "Academic Subjects",
      description: "Comprehensive tests for school and college subjects",
      icon: BookOpen,
      color: "bg-blue-100 text-blue-600",
      subjects: ["Mathematics", "Science", "English", "History"],
      testCount: 150,
      difficulty: "All Levels"
    },
    {
      id: "competitive",
      title: "Competitive Exams", 
      description: "Prepare for major competitive examinations",
      icon: Trophy,
      color: "bg-purple-100 text-purple-600",
      subjects: ["SAT", "GRE", "GMAT", "UPSC"],
      testCount: 85,
      difficulty: "Advanced"
    },
    {
      id: "professional",
      title: "Professional Skills",
      description: "Industry-specific skill assessments",
      icon: GraduationCap,
      color: "bg-green-100 text-green-600", 
      subjects: ["Programming", "Marketing", "Finance", "Design"],
      testCount: 120,
      difficulty: "Intermediate"
    },
    {
      id: "languages",
      title: "Language Proficiency",
      description: "Test your command over different languages",
      icon: Globe,
      color: "bg-orange-100 text-orange-600",
      subjects: ["English", "Spanish", "French", "German"],
      testCount: 95,
      difficulty: "All Levels"
    }
  ];

  const handleStartTest = (categoryId: string) => {
    console.log(`Starting test for category: ${categoryId}`);
    // Navigate to test interface
    navigate('/test');
  };

  return (
    <section className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Choose Your Test Category
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select from our comprehensive collection of AI-generated tests across various subjects and difficulty levels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.id}
                className="group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-border/50"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {category.testCount} Tests
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground">
                    {category.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    {/* Subject Tags */}
                    <div className="flex flex-wrap gap-2">
                      {category.subjects.map((subject) => (
                        <Badge key={subject} variant="outline" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{category.difficulty}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>Active Tests</span>
                      </div>
                    </div>
                    
                    {/* Action Button */}
                    <Button 
                      className="w-full group-hover:bg-primary-hover"
                      onClick={() => handleStartTest(category.id)}
                    >
                      Start Test
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Custom Test Generation */}
        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto border-primary/20 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-primary">
                <Microscope className="w-5 h-5" />
                Custom Test Generation
              </CardTitle>
              <CardDescription>
                Create personalized tests with AI based on your specific requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="gradient" size="lg" className="shadow-hero">
                Generate Custom Test
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TestCategories;