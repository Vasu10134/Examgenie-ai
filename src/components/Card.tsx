import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users } from "lucide-react";
import React from "react";

interface Category {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  testCount: number;
  difficulty: string;
  subjects: string[];
}

interface Props {
  category: Category;
  handleStartTest: (id: string) => void;
}

const CategoryCard: React.FC<Props> = ({ category, handleStartTest }) => {
  const Icon = category.icon;

  return (
    <Card
      key={category.id}
      className="h-full flex flex-col justify-between group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/80 backdrop-blur-sm"
    >
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <Badge variant="secondary" className="text-xs">
            {category.testCount} Tests
          </Badge>
        </div>
        <CardTitle className="text-lg sm:text-xl font-bold text-foreground line-clamp-2">
          {category.title}
        </CardTitle>
        <CardDescription className="text-muted-foreground text-sm sm:text-base line-clamp-2">
          {category.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0 flex flex-col flex-grow space-y-4">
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
        <div className="mt-auto">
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
};

export default CategoryCard;
