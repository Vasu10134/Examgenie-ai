import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "0",
      period: "forever",
      description: "Perfect for trying out our platform",
      popular: false,
      features: [
        "5 tests per month",
        "Basic question types",
        "Simple analytics",
        "Mobile access",
        "Community support"
      ],
      limitations: [
        "Limited test categories",
        "Basic reporting only"
      ]
    },
    {
      name: "Pro",
      price: "19",
      period: "month",
      description: "Best for students and professionals",
      popular: true,
      features: [
        "Unlimited tests",
        "All question types",
        "Advanced analytics", 
        "Custom test generation",
        "Priority support",
        "Export results",
        "Performance tracking"
      ],
      limitations: []
    },
    {
      name: "Enterprise",
      price: "99",
      period: "month",
      description: "For institutions and organizations",
      popular: false,
      features: [
        "Everything in Pro",
        "Multi-user management",
        "Custom branding",
        "API access",
        "Advanced integrations",
        "Dedicated support",
        "Custom question banks",
        "White-label solution"
      ],
      limitations: []
    }
  ];

  const handleSubscribe = (planName: string) => {
    console.log(`Subscribing to ${planName} plan`);
    // API integration point for payment processing
  };

  return (
    <section id="pricing" className="relative py-12 sm:py-16 lg:py-20 bg-gradient-primary overflow-hidden">
      {/* Radial Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.1),transparent_50%),radial-gradient(circle_at_70%_80%,hsl(var(--secondary)/0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent,hsl(var(--accent)/0.1),transparent)] opacity-50"></div>
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-muted/20 rounded-full blur-2xl"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            Choose Your Perfect Plan
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Start free and upgrade as you grow. All plans include our core AI-powered features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`relative hover:shadow-hero transition-all duration-500 hover:scale-[1.02] bg-card/95 backdrop-blur-md border-2 ${
                plan.popular 
                  ? 'border-primary/50 shadow-glow ring-2 ring-primary/20 lg:scale-105' 
                  : 'border-muted/30 hover:border-primary/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <Badge className="bg-gradient-primary text-primary-foreground px-3 sm:px-4 py-1 shadow-card text-xs sm:text-sm">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-6 sm:pb-8">
                <CardTitle className="text-xl sm:text-2xl font-bold text-foreground">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-muted-foreground text-sm sm:text-base">
                  {plan.description}
                </CardDescription>
                <div className="mt-4 sm:mt-6">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                    ${plan.price}
                  </span>
                  <span className="text-muted-foreground ml-2 text-sm sm:text-base">
                    /{plan.period}
                  </span>
                </div>
              </CardHeader>
              
              <CardContent className="px-4 sm:px-6">
                <div className="space-y-4 sm:space-y-6">
                  {/* Features */}
                  <ul className="space-y-2 sm:space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-success-foreground" />
                        </div>
                        <span className="text-foreground text-sm sm:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* Limitations */}
                  {plan.limitations.length > 0 && (
                    <div className="pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground mb-2">Limitations:</p>
                      <ul className="space-y-1">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li key={limitIndex} className="text-sm text-muted-foreground">
                            • {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {/* CTA Button */}
                  <Button 
                    className={`w-full mt-6 sm:mt-8 ${
                      plan.popular 
                        ? 'bg-gradient-primary hover:opacity-90 shadow-hero' 
                        : ''
                    }`}
                    variant={plan.popular ? "gradient" : "default"}
                    size="lg"
                    onClick={() => handleSubscribe(plan.name)}
                  >
                    {plan.name === "Free" ? "Get Started Free" : `Subscribe to ${plan.name}`}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-8 sm:mt-12">
          <p className="text-muted-foreground text-sm sm:text-base">
            All paid plans come with a 30-day money-back guarantee. 
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            Cancel anytime, no questions asked.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;