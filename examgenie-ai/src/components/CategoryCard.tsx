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
  _id: string;
  name: string;
  description: string;
  icon?: string;
  color?: string;
  totalExams?: number;
}

interface Props {
  category: Category;
  handleExams: (id: string) => void;
}

const CategoryCard: React.FC<Props> = ({ category, handleExams }) => {
  return (
    <Card className="h-full flex flex-col justify-between group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-4 mb-2">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm`}
          >
            {category.icon ? (
              typeof category.icon === 'string' && category.icon.startsWith('<') ? (
                <div
                  className="w-6 h-6 text-current"
                  dangerouslySetInnerHTML={{ __html: category.icon }}
                />
              ) : (
                <span className="text-2xl">{category.icon}</span>
              )
            ) : (
              <span>📘</span>
            )}
          </div>
          <CardTitle className="text-lg sm:text-xl font-bold text-foreground line-clamp-2">
            {category.name}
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
            className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
            size="sm"
            onClick={() => handleExams(category._id)}
          >
            Explore Exams
          </Button>

          {category.totalExams !== undefined && (
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              {category.totalExams} Exams Available
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CategoryCard;