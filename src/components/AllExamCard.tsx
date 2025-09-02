import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, BookOpen, Trophy, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ExamCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: number;
  questions: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  enrolled: number;
  rating: number;
}

const difficultyColors = {
  Beginner: "bg-green-100 text-green-800 border-green-200",
  Intermediate: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Advanced: "bg-red-100 text-red-800 border-red-200"
};

const ExamCard = ({
  id,
  title,
  description,
  category,
  duration,
  questions,
  difficulty,
  enrolled,
  rating
}: ExamCardProps) => {
  const navigate = useNavigate();

  const handleStartExam = (examId: string) => {
    navigate(`/exam-details/${examId}`); // Navigate to exam details page
  };

  return (
    <Card className="group h-full bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </CardTitle>
          <Badge variant="secondary" className="shrink-0 text-xs">
            {category}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {description}
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge
            variant="outline"
            className={`${difficultyColors[difficulty]} border`}
          >
            {difficulty}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Trophy className="h-3 w-3" />
            <span>{rating}/5</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{duration}m</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <BookOpen className="h-3 w-3" />
            <span>{questions} Q</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Users className="h-3 w-3" />
            <span>{enrolled}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-2">
        <Button
          className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
          size="sm"
          onClick={() => handleStartExam(id)}
        >
          Start Preparation
        </Button>
      </CardFooter>
    </Card>
  );
}

export default ExamCard