import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ExamCard from "@/components/AllExamCard";
import { CategoryFilter } from "@/components/AllExamPageFilter";
import { SearchBar } from "@/components/AllExamPageSearch";
import { mockExams, mockCategories } from "@/data/mockExams";
import { BookOpen } from "lucide-react";
import Navigation from "@/components/Navigation";

const AllExams = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    if (categoryFromUrl) {
      setSelectedCategories([categoryFromUrl]);
    }
  }, [searchParams]);

  const filteredExams = useMemo(() => {
    return mockExams.filter((exam) => {
      const matchesSearch =
        exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exam.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(exam.category);

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategories]);

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    setSelectedCategories((prev) =>
      checked ? [...prev, categoryId] : prev.filter((id) => id !== categoryId)
    );
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-background">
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onClear={handleClearSearch}
          />
        </div>

        {/* Responsive Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left - Filters */}
          <div className="w-full lg:w-80">
            <CategoryFilter
              categories={mockCategories}
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
            />
          </div>

          {/* Right - Exams */}
          <div className="flex-1">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Available Exams
              </h2>
              <p className="text-muted-foreground">
                {filteredExams.length} exam{filteredExams.length !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExams.map((exam) => (
                <ExamCard key={exam.id} {...exam} />
              ))}
            </div>

            {filteredExams.length === 0 && (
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
    </div>
  );
};

export default AllExams;
