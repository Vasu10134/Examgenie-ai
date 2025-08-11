import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GoogleOAuthProvider } from '@react-oauth/google';

import Categories from "./pages/Categories";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import TestInterface from "./pages/TestInterface";
import Analytics from "./pages/Analytics";
import FeaturesPage from "./pages/Features";
import PricingPage from "./pages/Pricing";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import CategoryExams from "./pages/CategoryExams";
import AllExams from "./pages/AllExams";
import ExamDetails from "./pages/ExamDetails";
import ExamResults from "./pages/ExamResults";
import QuestionReview from "./pages/QuestionReview";
import ProtectedRoute from "./components/ProtectedRoute";
import SectionBasedDemo from "./components/SectionBasedDemo";
import { DashboardDemo } from "./components/DashboardDemo";
import About from "./pages/About";


const queryClient = new QueryClient();

const App = () => (
  <GoogleOAuthProvider clientId="553736812233-0ecpgt6a0j8u13eagrg6q3aa4pbql47b.apps.googleusercontent.com">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename="/">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/test/:id" element={<ProtectedRoute><TestInterface /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/exams/:departmentId" element={<CategoryExams />} />
            <Route path="/exams" element={<AllExams />} />
            <Route path="/exam-details/:examId" element={<ExamDetails />} />
            <Route path="/exam-result/:resultId" element={<ProtectedRoute><ExamResults /></ProtectedRoute>} />
            <Route path="/question-review/:sessionId" element={<ProtectedRoute><QuestionReview /></ProtectedRoute>} />
            <Route path="/test-demo" element={<SectionBasedDemo />} />
            <Route path="/dashboard-demo" element={<DashboardDemo />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </GoogleOAuthProvider>
);

export default App;
