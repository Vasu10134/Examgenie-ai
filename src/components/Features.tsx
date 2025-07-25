import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Brain, 
  Zap, 
  BarChart3, 
  Shield, 
  Clock, 
  Trophy,
  Users,
  Smartphone,
  Download
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Question Generation",
      description: "Advanced GPT models create unique, contextual questions tailored to your learning needs",
      color: "text-blue-600"
    },
    {
      icon: Zap,
      title: "Instant Results & Feedback",
      description: "Get immediate scoring and detailed explanations for every answer",
      color: "text-purple-600"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Track your progress with detailed performance insights and topic-wise breakdowns",
      color: "text-green-600"
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security ensures your data and test results are protected",
      color: "text-red-600"
    },
    {
      icon: Clock,
      title: "Adaptive Time Management",
      description: "Smart timing algorithms that adapt to your pace and optimize test duration",
      color: "text-orange-600"
    },
    {
      icon: Trophy,
      title: "Gamified Learning",
      description: "Achievement badges, leaderboards, and progress rewards to keep you motivated",
      color: "text-yellow-600"
    },
    {
      icon: Users,
      title: "Collaborative Platform",
      description: "Share tests, compete with peers, and learn together in study groups",
      color: "text-indigo-600"
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Take tests seamlessly across all devices with responsive design",
      color: "text-pink-600"
    },
    {
      icon: Download,
      title: "Export & Share Results",
      description: "Download detailed reports and share achievements with educators or employers",
      color: "text-teal-600"
    }
  ];

  return (
    <section id="features" className="relative py-12 sm:py-16 lg:py-20 bg-gradient-subtle overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            Powerful Features for Smart Learning
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform combines cutting-edge AI technology with intuitive design to deliver 
            the most comprehensive testing and assessment experience
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm"
              >
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Feature Highlight Section */}
        <div className="mt-16 sm:mt-20">
          <Card className="max-w-4xl mx-auto bg-gradient-secondary border-primary/20 shadow-hero">
            <CardContent className="p-6 sm:p-8 lg:p-12 text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                <Brain className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                AI that Understands Your Learning Style
              </h3>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Our advanced algorithms analyze your performance patterns to create personalized 
                learning paths and generate questions that challenge you at just the right level.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-8">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">95%</div>
                  <div className="text-sm sm:text-base text-muted-foreground">Accuracy Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">2M+</div>
                  <div className="text-sm sm:text-base text-muted-foreground">Questions Generated</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">50K+</div>
                  <div className="text-sm sm:text-base text-muted-foreground">Active Users</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Features;