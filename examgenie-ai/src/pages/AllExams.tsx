import { useState, useMemo, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import ExamCard from "@/components/AllExamCard";
import { CategoryFilter } from "@/components/AllExamPageFilter";
import { SearchBar } from "@/components/AllExamPageSearch";
import { fetchDepartmentsWithExams, DepartmentWithExams, Exam as ApiExam } from "@/utils/api";
import { Exam, Category, mockExams, mockCategories } from "@/data/mockExams";
import { BookOpen } from "lucide-react";
import Navigation from "@/components/Navigation";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const AllExams = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [departmentsWithExams, setDepartmentsWithExams] = useState<DepartmentWithExams[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingMockData, setUsingMockData] = useState(false);
  const examsRef = useRef<HTMLDivElement>(null);

  const transformApiExamToMockExam = (apiExam: ApiExam, departmentName: string): Exam => {
    const getExamName = (exam: ApiExam) => {
      if (typeof exam.name === 'string') {
        return exam.name;
      }
      return exam.name?.name || 'Unnamed Exam';
    };

    const mapDifficulty = (difficulty: string): "Beginner" | "Intermediate" | "Advanced" => {
      switch (difficulty.toLowerCase()) {
        case "easy": return "Beginner";
        case "medium": return "Intermediate";
        case "hard": return "Advanced";
        default: return "Intermediate";
      }
    };

    return {
      id: apiExam._id,
      title: getExamName(apiExam),
      description: apiExam.description,
      category: departmentName.toLowerCase(),
      duration: apiExam.durationMinutes,
      questions: apiExam.totalQuestions || 0,
      difficulty: mapDifficulty(apiExam.difficulty),
      enrolled: parseInt(apiExam.participants?.toString() || "0"),
      rating: 4.5 // Default rating since not available in API
    };
  };

  const allExams = useMemo(() => {
    if (!Array.isArray(departmentsWithExams)) {
      return [];
    }
    return departmentsWithExams.flatMap(dept => 
      dept.exams.map(exam => transformApiExamToMockExam(exam, dept.name))
    );
  }, [departmentsWithExams]);

  const categories = useMemo((): Category[] => {
    if (usingMockData) {
      return mockCategories;
    } else if (departmentsWithExams.length > 0) {
      // Create categories directly from departments data
      return departmentsWithExams.map(dept => ({
        id: dept.name.toLowerCase(),
        name: dept.name,
        count: dept.exams.length
      }));
    } else {
      return [];
    }
  }, [departmentsWithExams, usingMockData]);

  useEffect(() => {
    const loadDepartmentsWithExams = async () => {
      try {
        setLoading(true);
        const data = await fetchDepartmentsWithExams();
        console.log('API Response:', data); // Debug log
        
        if (Array.isArray(data)) {
          console.log('Departments received:', data.map(d => d.name));
          setDepartmentsWithExams(data);
        } else {
          console.error('API response is not an array:', data);
          setError('Invalid data format received from server');
        }
      } catch (err) {
        console.error('Error loading departments with exams:', err);
        console.log('Falling back to mock data');
        // Fallback to mock data if API fails
        setUsingMockData(true);
        setDepartmentsWithExams([]);
        setError('Using offline data. Some features may be limited.');
      } finally {
        setLoading(false);
      }
    };

    loadDepartmentsWithExams();
  }, []);

  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    if (categoryFromUrl) {
      setSelectedCategories([categoryFromUrl]);
    }
  }, [searchParams]);

  const filteredExams = useMemo(() => {
    // Use API data if available, otherwise fall back to mock data
    const examsToFilter = allExams.length > 0 ? allExams : mockExams;
    
    return examsToFilter.filter((exam) => {
      const matchesSearch =
        exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exam.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(exam.category);

      return matchesSearch && matchesCategory;
    });
  }, [allExams, searchQuery, selectedCategories]);

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    setSelectedCategories((prev) =>
      checked ? [...prev, categoryId] : prev.filter((id) => id !== categoryId)
    );
    
    // Auto-scroll to exams section on mobile after filter selection
    setTimeout(() => {
      if (examsRef.current && window.innerWidth < 1024) {
        examsRef.current.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }, 100);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading exams...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />

      {/* Header */}
      <div className="bg-gradient-hero shadow-elegant py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <BookOpen className="h-8 w-8 text-white" />
              <h1 className="text-4xl font-bold text-white">ExamPrep</h1>
            </div>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Master your skills with our comprehensive exam preparation platform.
              Choose from hundreds of practice tests and start your learning journey.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onClear={handleClearSearch}
          />
        </div>

        {/* Responsive Layout */}
        <div className="flex flex-col lg:flex-row gap-8 w-full">
          {/* Left - Filters */}
          <div className="w-full lg:w-80">
            <div className="lg:sticky lg:top-4">
              <CategoryFilter
                categories={categories}
                selectedCategories={selectedCategories}
                onCategoryChange={handleCategoryChange}
              />
            </div>
          </div>

          {/* Right - Exams */}
          <div className="flex-1 min-w-0" ref={examsRef}>
            <div className="mb-6 text-center lg:text-left">
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Available Exams
              </h2>
              <p className="text-muted-foreground">
                {filteredExams.length} exam{filteredExams.length !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
              {filteredExams.map((exam) => (
                <ExamCard key={exam.id} {...exam} />
              ))}
            </div>

            {filteredExams.length === 0 && !loading && (
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No exams found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <ScrollToTopButton />
    </div>
  );
};

export default AllExams;
