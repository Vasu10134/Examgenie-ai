import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import React from "react";

interface Exam {
  _id: string;
  name: string;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
}

interface Props {
  exam: Exam;
  onStart?: (examId: string) => void;
}

const ExamCard: React.FC<Props> = ({ exam, onStart }) => {
  return (
    <Card
      className="h-full flex flex-col justify-between group hover:shadow-elevated 
                 transition-all duration-300 hover:-translate-y-1 
                 border border-blue-500 bg-card/80 backdrop-blur-sm"
    >
      <CardHeader className="pb-4">
        <CardTitle className="text-lg sm:text-xl font-bold text-foreground line-clamp-2">
          {exam.name}
        </CardTitle>
        <CardDescription className="text-muted-foreground text-sm sm:text-base line-clamp-3">
          {exam.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0 mt-auto">
        <div className="flex justify-between items-center">
          <Button onClick={() => onStart?.(exam._id)}>Start</Button>
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {exam.totalQuestions} Questions • {exam.durationMinutes} min
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExamCard;
