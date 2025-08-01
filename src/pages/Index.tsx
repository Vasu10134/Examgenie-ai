import Navigation from "@/components/Navigation";
import Hero from "@/components/Home";
import TestCategories from "@/components/TestCategories";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Exam from "@/components/Exam";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <TestCategories />
      <Features />
      <Pricing />
      <Exam />
      <Footer />
    </div>
  );
};

export default Index;
