import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import TestCategories from "@/components/TestCategories";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Categories from "@/components/CategoriesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <TestCategories />
      <Features />
      <Pricing />
      <Categories />
      <Footer />
    </div>
  );
};

export default Index;
