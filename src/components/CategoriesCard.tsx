import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import React from "react";

interface Category {
  id: string;
  title: string;
  description: string;
  icon: JSX.Element;
  color: string;
  testCount?: number;
}

interface Props {
  category: Category;
  handleStartTest: (id: string) => void;
}

const CategoryCard: React.FC<Props> = ({ category, handleStartTest }) => {
  return (
    <Card className="h-full flex flex-col justify-between group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-4 mb-2">
          <div
            className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm`}
          >
            {category.icon}
          </div>
          <CardTitle className="text-lg sm:text-xl font-bold text-foreground line-clamp-2">
            {category.title}
          </CardTitle>
        </div>

        <CardDescription className="text-muted-foreground text-sm sm:text-base line-clamp-2">
          {category.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0 mt-auto">
        {/* 👇 Explore Exams left, Exam count right */}
        <div className="flex items-center justify-between w-full">
          <Button
            className="group-hover:bg-primary-hover"
            onClick={() => handleStartTest(category.id)}
          >
            Explore Exams
          </Button>

          {category.testCount !== undefined && (
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              {category.testCount} Exams Available
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CategoryCard;
