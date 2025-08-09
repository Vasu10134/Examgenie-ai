import Navigation from "@/components/Navigation";
import Hero from "@/components/Home";
import TestCategories from "@/components/TestCategories";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <TestCategories />
      <Features />
      <Pricing />
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default Index;
