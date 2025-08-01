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
import Exam from "./pages/Exam";
import NotFound from "./pages/NotFound";
import ExamCard from "./pages/ExamDetails";
import ScrollToTop from "./components/ScrollToTop";

import { GoogleOAuthProvider } from '@react-oauth/google';
import Exams from "./pages/Exams";

const queryClient = new QueryClient();

const App = () => (
  <GoogleOAuthProvider clientId="553736812233-0ecpgt6a0j8u13eagrg6q3aa4pbql47b.apps.googleusercontent.com">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/test" element={<TestInterface />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/categories" element={<Test />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/ExamCard" element={<ExamCard />} />
            <Route path="/exam-details/:examId" element={<ExamCard />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </GoogleOAuthProvider>
);

export default App;
