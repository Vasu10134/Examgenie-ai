import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Test from "./pages/Categories";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import TestInterface from "./pages/TestInterface";
import Analytics from "./pages/Analytics";
import FeaturesPage from "./pages/Features";
import PricingPage from "./pages/Pricing";
import NotFound from "./pages/NotFound";
<<<<<<< HEAD
import ExamCard from "./pages/ExamDetails";
import Exams from "./pages/Exams";
import ScrollToTop from "./components/ScrollToTop";
=======
import CategoryExams from "./pages/CategoryExams";
import AllExams from "./pages/AllExams";
import ExamDetails from "./pages/ExamDetails";
>>>>>>> 70a5a3b9685fa83b2ef8b2efc6f9b4d7aa219edd

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        {/* ✅ Scroll reset component */}
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/test" element={<TestInterface />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/categories" element={<Test />} />
<<<<<<< HEAD
          <Route path="/exams" element={<Exam />} />
          <Route path="/ExamCard" element={<ExamCard />} />
          <Route path="/exam-details/:examId" element={<ExamCard />} />
=======
          <Route path="/exams/:category" element={<CategoryExams />} />
          <Route path="/exams" element={<AllExams />} />
          <Route path="/exam-details/:examId" element={<ExamDetails />} />
>>>>>>> 70a5a3b9685fa83b2ef8b2efc6f9b4d7aa219edd
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
