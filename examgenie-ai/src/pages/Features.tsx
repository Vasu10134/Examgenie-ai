import Navigation from "@/components/Navigation";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

const FeaturesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <Features />
      </main>
      <Footer />
    </div>
  );
};

export default FeaturesPage;