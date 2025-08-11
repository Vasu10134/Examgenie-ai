import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import InfiniteScrollWrapper from "@/components/InfiniteScroll";
import { Button } from "@/components/ui/button";
import { fetchDepartmentsWithExams, DepartmentWithExams, Exam } from "@/utils/api";

const Exams = () => {
  const navigate = useNavigate();
  const [departmentsWithExams, setDepartmentsWithExams] = useState<DepartmentWithExams[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");
  const [difficultyFilter, setDifficultyFilter] = useState<"All" | "Easy" | "Medium" | "Hard">("All");
  const [visibleCount, setVisibleCount] = useState(6);

  const allExams = departmentsWithExams.flatMap(dept => dept.exams);
  
  const filteredExams = allExams
    .filter((exam) => {
      if (selectedDepartment === "All") return true;
      return departmentsWithExams.some(dept => 
        dept._id === selectedDepartment && dept.exams.some(e => e._id === exam._id)
      );
    })
    .filter((exam) => (difficultyFilter === "All" ? true : exam.difficulty === difficultyFilter));

  const visibleExams = filteredExams.slice(0, visibleCount);

  const loadMore = () => {
    setTimeout(() => {
      setVisibleCount((prev) => prev + 6);
    }, 500);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy": return "green";
      case "medium": return "yellow";
      case "hard": return "red";
      default: return "gray";
    }
  };

  const getExamName = (exam: Exam) => {
    if (typeof exam.name === 'string') {
      return exam.name;
    }
    return exam.name?.name || 'Unnamed Exam';
  };

  useEffect(() => {
    const loadDepartmentsWithExams = async () => {
      try {
        setLoading(true);
        const data = await fetchDepartmentsWithExams();
        setDepartmentsWithExams(data);
      } catch (err) {
        setError('Failed to load departments and exams');
        console.error('Error loading departments with exams:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDepartmentsWithExams();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setVisibleCount(6);
    }, 0);
    return () => clearTimeout(timeout);
  }, [selectedDepartment, difficultyFilter]);

  if (loading) {
    return (
      <div className="bg-white text-black min-h-screen flex flex-col">
        <Navigation />
        <div className="max-w-6xl mx-auto px-4 pt-24 pb-16 flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading exams...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white text-black min-h-screen flex flex-col">
        <Navigation />
        <div className="max-w-6xl mx-auto px-4 pt-24 pb-16 flex-grow flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <Button
              onClick={() => window.location.reload()}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Try Again
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-white text-black min-h-screen flex flex-col">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16 flex-grow">
        {/* 🔙 Back + Title */}
        <div className="mb-8">
          <Button
            variant="outline"
            className="mb-6 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
            onClick={() => navigate("/categories")}
          >
            ← Back to Categories
          </Button>

          <h1 className="text-3xl font-bold text-blue-600 mb-2">
            All Available Exams
          </h1>
          <p className="text-gray-700">
            Browse and take exams from different departments
          </p>
        </div>

        {/* 📊 Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="border border-blue-500 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-500">Total Departments</p>
            <p className="text-2xl font-semibold">{departmentsWithExams.length}</p>
          </div>
          <div className="border border-blue-500 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-500">Total Exams</p>
            <p className="text-2xl font-semibold">{allExams.length}</p>
          </div>
          <div className="border border-blue-500 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-500">Available Now</p>
            <p className="text-2xl font-semibold">{filteredExams.length}</p>
          </div>
        </div>

        {/* 🎛️ Filters */}
        <div className="mb-6">
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Filter by Department</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedDepartment("All")}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors duration-200 
                    border-gray-300
                    ${selectedDepartment === "All" ? "bg-blue-600 text-white" : "bg-white text-gray-700 hover:bg-gray-100"}`}
                >
                  All Departments
                </button>
                {departmentsWithExams.map((dept) => (
                  <button
                    key={dept._id}
                    onClick={() => setSelectedDepartment(dept._id)}
                    className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors duration-200 
                      border-gray-300
                      ${selectedDepartment === dept._id ? "bg-blue-600 text-white" : "bg-white text-gray-700 hover:bg-gray-100"}`}
                  >
                    {dept.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Filter by Difficulty</h3>
              <div className="flex gap-2">
                {["All", "Easy", "Medium", "Hard"].map((level) => {
                  const isActive = difficultyFilter === level;
                  return (
                    <button
                      key={level}
                      onClick={() => setDifficultyFilter(level as any)}
                      className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors duration-200 
                        border-gray-300
                        ${isActive ? "bg-blue-600 text-white" : "bg-white text-gray-700 hover:bg-gray-100"}`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 📜 Infinite Scroll Cards */}
        <InfiniteScrollWrapper
          onLoadMore={loadMore}
          hasMore={visibleExams.length < filteredExams.length}
          isLoading={false}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleExams.map((exam) => {
              const difficultyColor = getDifficultyColor(exam.difficulty);
              return (
                <div
                  key={exam._id}
                  className="border border-blue-600 rounded-lg p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold">{getExamName(exam)}</h3>
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded-full ${
                          difficultyColor === "green"
                            ? "bg-green-100 text-green-700"
                            : difficultyColor === "yellow"
                            ? "bg-yellow-100 text-yellow-700"
                            : difficultyColor === "red"
                            ? "bg-red-100 text-red-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {exam.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{exam.description}</p>
                    <p className="text-sm text-gray-700">Questions: {exam.totalQuestions || 'N/A'}</p>
                    <p className="text-sm text-gray-700">Duration: {exam.durationMinutes} mins</p>
                    <p className="text-sm text-gray-700">Category: {exam.category}</p>
                    <p className="text-sm text-gray-700">Level: {exam.level}</p>
                  </div>
                  <button 
                    onClick={() => navigate(`/exam/${exam._id}`)}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-full text-sm font-medium transition duration-200"
                  >
                    ▶ Start Exam
                  </button>
                </div>
              );
            })}
          </div>
        </InfiniteScrollWrapper>

        {filteredExams.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No exams found matching your filters.</p>
            <p className="text-gray-400 text-sm mt-2">Try changing your department or difficulty filter.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Exams;
