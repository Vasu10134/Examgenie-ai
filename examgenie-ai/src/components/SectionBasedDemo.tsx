import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, BookOpen, Users } from "lucide-react";

const SectionBasedDemo = () => {
  const navigate = useNavigate();

  const startSectionBasedTest = () => {
    navigate('/test/f5dffec1-9f67-4271-ad62-fd2df912900f', {
      state: { 
        examId: 'f5dffec1-9f67-4271-ad62-fd2df912900f', 
        mode: 'section-based' 
      }
    });
  };

  const startOverallTest = () => {
    navigate('/test/f5dffec1-9f67-4271-ad62-fd2df912900f', {
      state: { 
        examId: 'f5dffec1-9f67-4271-ad62-fd2df912900f', 
        mode: 'overall' 
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-secondary p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Test Interface Modes
          </h1>
          <p className="text-muted-foreground text-lg">
            Experience our new section-based test interface designed for exams like CAT
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Section-Based Test Card */}
          <Card className="shadow-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Section-Based Test
              </CardTitle>
              <CardDescription>
                CAT-style exam with individual section timers and navigation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Clock className="w-4 h-4 text-primary" />
                  <div>
                    <div className="font-medium text-sm">Individual Section Timers</div>
                    <div className="text-xs text-muted-foreground">40 minutes per section</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium">Sections:</div>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• Quantitative Aptitude</li>
                    <li>• Data Interpretation & Logical Reasoning</li>
                    <li>• Verbal Ability & Reading Comprehension</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium">Features:</div>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• Section-wise question navigation</li>
                    <li>• Individual section timers</li>
                    <li>• Section switching capability</li>
                    <li>• Auto-advance on section timeout</li>
                  </ul>
                </div>
              </div>
              
              <Button 
                onClick={startSectionBasedTest}
                className="w-full"
                size="lg"
              >
                Start Section-Based Test
              </Button>
            </CardContent>
          </Card>

          {/* Overall Test Card */}
          <Card className="shadow-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Overall Test
              </CardTitle>
              <CardDescription>
                Traditional test format with one timer for entire paper
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Clock className="w-4 h-4 text-primary" />
                  <div>
                    <div className="font-medium text-sm">Single Timer</div>
                    <div className="text-xs text-muted-foreground">2 hours for entire test</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium">Format:</div>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• All questions in one continuous flow</li>
                    <li>• No section restrictions</li>
                    <li>• Complete flexibility in navigation</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium">Features:</div>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• Navigate to any question</li>
                    <li>• One overall timer</li>
                    <li>• Traditional test experience</li>
                    <li>• Simple question progression</li>
                  </ul>
                </div>
              </div>
              
              <Button 
                onClick={startOverallTest}
                variant="outline"
                className="w-full"
                size="lg"
              >
                Start Overall Test
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/dashboard')}
          >
            ← Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SectionBasedDemo;