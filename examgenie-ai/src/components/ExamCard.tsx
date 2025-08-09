import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, BookOpen, Star, Calendar } from "lucide-react";
import { Exam } from "@/utils/api";

const ExamCard = ({
  exam,
  onStartExam,
  getDifficultyColor,
}: {
  exam: Exam;
  onStartExam: (id: string) => void;
  getDifficultyColor: (difficulty: string) => string;
}) => {
  const getExamName = (name: any) =>
    typeof name === "string" ? name : name?.name || "Unnamed Exam";

  const formatParticipants = (value: number | string) =>
    typeof value === "number" ? value.toLocaleString() : value || "N/A";

  return (
    <Card className="group hover:shadow-card-hover transition-all duration-300 bg-white border-border/50">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl group-hover:text-primary transition-colors">
              {getExamName(exam.name)}
            </CardTitle>
            <CardDescription className="mt-2 text-base">
              {exam.description}
            </CardDescription>
          </div>
          <div className="flex items-center gap-1 ml-4">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="text-sm font-medium">4.5</span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{exam.durationMinutes} mins</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{formatParticipants(exam.participants)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Active</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={`text-xs ${getDifficultyColor(exam.difficulty)}`}>
              {exam.difficulty}
            </Badge>
          </div>
        </div>

        <div className="mb-4 p-3 bg-secondary/30 rounded-lg">
          <div className="flex items-center gap-2 text-sm">
            <BookOpen className="h-4 w-4 text-primary" />
            <span className="font-medium">Exam Pattern:</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {exam.type} - {exam.totalQuestions || "N/A"} Questions
          </p>
        </div>

        <Button className="w-full" onClick={() => onStartExam(exam._id)}>
          Start Preparation
        </Button>
      </CardContent>
    </Card>
  );
};

export default ExamCard;
