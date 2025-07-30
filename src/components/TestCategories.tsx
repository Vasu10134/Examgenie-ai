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
  Users,
  Sparkles
} from "lucide-react";
import CategoryCard from "./CategoriesCard";
import { categories } from "../data/categories";

const TestCategories = () => {
  const navigate = useNavigate();
  
  // const categories = [
  //   {
  //     id: "academic",
  //     title: "Academic Subjects",
  //     description: "Comprehensive tests for school and college subjects",
  //     icon: BookOpen,
  //     color: "bg-blue-100 text-blue-600",
  //     subjects: ["Mathematics", "Science", "English", "History"],
  //     testCount: 150,
  //     difficulty: "All Levels"
  //   },
  //   {
  //     id: "competitive",
  //     title: "Competitive Exams", 
  //     description: "Prepare for major competitive examinations",
  //     icon: Trophy,
  //     color: "bg-purple-100 text-purple-600",
  //     subjects: ["SAT", "GRE", "GMAT", "UPSC"],
  //     testCount: 85,
  //     difficulty: "Advanced"
  //   },
  //   {
  //     id: "professional",
  //     title: "Professional Skills",
  //     description: "Industry-specific skill assessments",
  //     icon: GraduationCap,
  //     color: "bg-green-100 text-green-600", 
  //     subjects: ["Programming", "Marketing", "Finance", "Design"],
  //     testCount: 120,
  //     difficulty: "Intermediate"
  //   },
  //   {
  //     id: "languages",
  //     title: "Language Proficiency",
  //     description: "Test your command over different languages",
  //     icon: Globe,
  //     color: "bg-orange-100 text-orange-600",
  //     subjects: ["English", "Spanish", "French", "German"],
  //     testCount: 95,
  //     difficulty: "All Levels"
  //   }
  // ];

  const handleStartTest = (categoryId: string) => {
    console.log(`Starting test for category: ${categoryId}`);
    // Navigate to test interface
    navigate('/test');
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-secondary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            Choose Your Test Category
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Select from our comprehensive collection of AI-generated tests across various subjects and difficulty levels
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {categories.slice(0,4).map((category) => {
            // const Icon = category.icon;
            return (
              // <Card 
              //   key={category.id}
              //   className="group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/80 backdrop-blur-sm"
              // >
              //   <CardHeader className="pb-4">
              //     <div className="flex items-center justify-between mb-4">
              //       <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
              //         <Icon className="w-6 h-6" />
              //       </div>
              //       <Badge variant="secondary" className="text-xs">
              //         {category.testCount} Tests
              //       </Badge>
              //     </div>
              //     <CardTitle className="text-lg sm:text-xl font-bold text-foreground">
              //       {category.title}
              //     </CardTitle>
              //     <CardDescription className="text-muted-foreground text-sm sm:text-base">
              //       {category.description}
              //     </CardDescription>
              //   </CardHeader>
                
              //   <CardContent className="pt-0">
              //     <div className="space-y-4">
              //       {/* Subject Tags */}
              //       <div className="flex flex-wrap gap-2">
              //         {category.subjects.map((subject) => (
              //           <Badge key={subject} variant="outline" className="text-xs">
              //             {subject}
              //           </Badge>
              //         ))}
              //       </div>
                    
              //       {/* Stats */}
              //       <div className="flex items-center gap-4 text-sm text-muted-foreground">
              //         <div className="flex items-center gap-1">
              //           <Clock className="w-4 h-4" />
              //           <span>{category.difficulty}</span>
              //         </div>
              //         <div className="flex items-center gap-1">
              //           <Users className="w-4 h-4" />
              //           <span>Active Tests</span>
              //         </div>
              //       </div>
                    
              //       {/* Action Button */}
              //       <Button 
              //         className="w-full group-hover:bg-primary-hover"
              //         onClick={() => handleStartTest(category.id)}
              //       >
              //         Start Test
              //       </Button>
              //     </div>
              //   </CardContent>
              // </Card>

              <CategoryCard
                category={category}
                handleStartTest={handleStartTest}
              />
            );
          })}
        </div>

        {/* Custom Test Generation */}
        <div className="mt-12 sm:mt-16">
          <Card className="max-w-2xl mx-auto text-center bg-gradient-primary border-primary/30 shadow-hero">
            <CardContent className="p-6 sm:p-8">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-foreground/10 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-xl sm:text-2xl font-bold text-primary-foreground mb-3 sm:mb-4">
                Custom Test Generation
              </CardTitle>
              <CardDescription className="text-primary-foreground/80 mb-4 sm:mb-6 text-sm sm:text-base">
                Can't find what you're looking for? Generate a custom test tailored to your specific needs using our AI.
              </CardDescription>
              <Button 
                variant="secondary" 
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 w-full sm:w-auto"
              >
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