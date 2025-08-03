import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import CategoryCard from "./CategoryCard";
import { categories } from "../data/categories";
import axios from "axios";

const TestCategories = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "https://examgenie-backend.onrender.com/api/departments"
        );
        console.log("Departments loaded:", res.data);
        // Transform backend data to match CategoryCard interface
        const getIconForDepartment = (name: string) => {
          const lowerName = name.toLowerCase();
          if (lowerName.includes('bank') || lowerName.includes('finance')) return "🏦";
          if (lowerName.includes('ssc') || lowerName.includes('government')) return "🏛️";
          if (lowerName.includes('railway') || lowerName.includes('train')) return "🚂";
          if (lowerName.includes('defense') || lowerName.includes('army') || lowerName.includes('military')) return "🛡️";
          if (lowerName.includes('engineering') || lowerName.includes('tech')) return "⚙️";
          if (lowerName.includes('medical') || lowerName.includes('health')) return "🏥";
          if (lowerName.includes('law') || lowerName.includes('legal')) return "⚖️";
          if (lowerName.includes('teaching') || lowerName.includes('education')) return "📚";
          return "📚"; // Default icon
        };

        const transformedDepartments = res.data.map((dept: any) => ({
          _id: dept._id,
          name: dept.name,
          description: dept.description,
          totalExams: dept.totalCategory || 0,
          icon: getIconForDepartment(dept.name)
        }));
        setDepartments(transformedDepartments);
      } catch (error) {
        console.error("Failed to fetch departments:", error);
        // Fallback to local categories data
        console.log("Using fallback categories data");
        // Use specific popular categories as fallback
        const fallbackCategories = [
          {
            _id: "banking",
            name: "Banking",
            description: "The Banking sector in India offers numerous job opportunities through various recruitment exams conducted by public and private sector banks.",
            totalExams: 5,
            icon: "🏦"
          },
          {
            _id: "ssc",
            name: "SSC",
            description: "The Staff Selection Commission (SSC) is an organization under the Government of India to recruit staff for various posts in the various Ministries and Departments of the Government of India.",
            totalExams: 4,
            icon: "🏛️"
          },
          {
            _id: "railway",
            name: "Railway",
            description: "Indian Railways conducts various recruitment exams for different posts including Group D, NTPC, and other technical positions.",
            totalExams: 3,
            icon: "🚂"
          },
          {
            _id: "defense",
            name: "Defense",
            description: "Defense services recruitment exams including Army, Navy, Air Force, and other defense-related positions.",
            totalExams: 4,
            icon: "🛡️"
          }
        ];
        setDepartments(fallbackCategories);
      } finally {
        setLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  const handleExams = (departmentId: string) => {
    console.log("departmentId:", departmentId);
    
    // Check if this is a fallback category (banking, ssc, railway, defense)
    const fallbackCategories = ['banking', 'ssc', 'railway', 'defense'];
    
    if (fallbackCategories.includes(departmentId)) {
      // For fallback categories, navigate to the exams page with category filter
      navigate(`/exams?category=${departmentId}`);
    } else {
      // For backend departments, navigate to the department-specific exams page
      navigate(`/exams/${departmentId}`);
    }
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
            Select from our AI-generated tests
            across various subjects and difficulty levels
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {loading ? (
            <div className="col-span-2 text-center py-8">
              <p className="text-muted-foreground">Loading categories...</p>
            </div>
          ) : departments.length > 0 ? (
            departments.slice(0, 4).map((department) => {
              return (
                <div
                  key={department._id}
                  className="h-full"
                >
                  <CategoryCard category={department} handleExams={handleExams} />
                </div>
              );
            })
          ) : (
            <div className="col-span-2 text-center py-8">
              <p className="text-muted-foreground">No categories available</p>
            </div>
          )}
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
                Can't find what you're looking for? Generate a custom test
                tailored to your specific needs using our AI.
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
