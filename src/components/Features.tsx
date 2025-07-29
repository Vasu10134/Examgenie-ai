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
    <section id="features" className="relative py-12 sm:py-16 lg:py-20 bg-background overflow-hidden">
      {/* Geometric Pattern Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,hsl(var(--muted))_1px,transparent_1px),linear-gradient(-45deg,hsl(var(--muted))_1px,transparent_1px)] bg-[size:20px_20px] opacity-30"></div>
      </div>
      <div className="absolute top-1/4 -left-20 w-40 h-40 bg-primary/20 rotate-45 blur-2xl"></div>
      <div className="absolute bottom-1/4 -right-20 w-40 h-40 bg-accent/20 rotate-45 blur-2xl"></div>
      <div className="absolute top-3/4 left-1/3 w-32 h-32 bg-secondary/15 rounded-full blur-xl"></div>
      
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
                  className="group hover:shadow-card transition-all duration-300 border-2 border-transparent hover:border-primary/20 bg-card backdrop-blur-none hover:bg-card/90"
                >
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-300 border border-primary/20">
                    <Icon className="w-6 h-6 text-primary" />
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