import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Clock, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";

const Hero = () => {
  const isMobile = useIsMobile();
  
  return (
    <section className={`relative ${isMobile ? 'min-h-[120vh] pt-20 pb-20' : 'min-h-screen'} flex items-center justify-center bg-gradient-hero overflow-hidden`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-white/10 rounded-full animate-bounce"></div>
      <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-white/10 rounded-full animate-pulse"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full border border-white/20 ${
            isMobile ? 'mb-6' : 'mb-6 mt-6'
          }`}>
            <Brain className="w-4 h-4" />
            <span className="text-sm font-medium">AI-Powered Assessment Platform</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Generate & Take
            <span className="block bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Smart Tests
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Create personalized question papers with AI, take tests online, and get instant performance analytics for better learning outcomes.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/exams">
              <Button size="lg" variant="secondary" className="px-8 py-4 text-lg font-semibold hover:scale-105 transition-transform duration-300">
                Explore Exams
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg font-semibold bg-white/10 border-white/20 text-white hover:bg-white/20">
                View Dashboard
              </Button>
            </Link>
          </div>
          
          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-white/90">
              <Brain className="w-6 h-6 text-blue-200" />
              <span className="font-medium">AI-Generated Questions</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white/90">
              <Clock className="w-6 h-6 text-blue-200" />
              <span className="font-medium">Instant Results</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white/90">
              <Trophy className="w-6 h-6 text-blue-200" />
              <span className="font-medium">Performance Analytics</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-20 text-background" fill="currentColor" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,50 C300,20 600,80 1200,50 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;