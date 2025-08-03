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

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await axios.get(
          "https://examgenie-backend.onrender.com/api/departments"
        );
        setDepartments(res.data);
      } catch (error) {
        console.error("Failed to fetch departments:", error);
      }
    };

    fetchDepartments();
  }, []);

  const handleExams = (departmentId: string) => {
    console.log("departmentId:", departmentId);
    navigate(`/exams/${departmentId}`);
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
            Select from our comprehensive collection of AI-generated tests
            across various subjects and difficulty levels
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {departments.slice(0, 4).map((department) => {
            return (
              <div
                key={department._id}
                className="h-full border-2 border-blue-500 rounded-lg p-1"
              >
                <CategoryCard category={department} handleExams={handleExams} />
              </div>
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
