import { useSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { categories } from "../data/categories";
import { exams } from "../data/examsInfo";
import Layout from "@/components/Layout";
import ExamCard from "@/components/ExamCard";
import SearchBar from "@/components/SearchBar";
import InfiniteScrollWrapper from "@/components/InfiniteScroll";
import { Button } from "@/components/ui/button";

type Exam = {
  _id: string;
  name: string;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
};

type Category = {
  _id: string;
  name: string;
  exams: string[];
};

const Exam = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const categoryId = searchParams.get("categoryId");
  const [allExams, setAllExams] = useState<Exam[]>([]);
  const [filteredExams, setFilteredExams] = useState<Exam[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const handleStartExam = (examId: string) => {
    navigate(`/exam-details/${examId}`);
  };

  useEffect(() => {
    if (!categoryId) return;

    const category: Category | undefined = categories.find(
      (cat) => cat._id === categoryId
    );

    if (!category) {
      console.warn("❌ Invalid categoryId:", categoryId);
      setAllExams([]);
      return;
    }

    const examsInCategory = exams.filter((exam) =>
      category.exams.includes(exam._id)
    );

    setAllExams(examsInCategory);
  }, [categoryId]);

  useEffect(() => {
    const filtered = allExams.filter((exam) =>
      exam.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredExams(filtered);
    setVisibleCount(6); // Reset scroll on new search
  }, [searchTerm, allExams]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const visibleExams = filteredExams.slice(0, visibleCount);
  const hasMore = visibleExams.length < filteredExams.length;

  const categoryName =
    categories.find((cat) => cat._id === categoryId)?.name || "Unknown Category";

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 pt-24 pb-10">
        {/* 🔙 Back to Categories */}
        <Button
        variant="outline"
        className="mb-6 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
        onClick={() => navigate(-1)}
      >
        ← Back to Categories
      </Button>

<h1 className="text-4xl font-extrabold mb-6 text-blue-700 text-center">
  Exams in {categoryName}
</h1>


        {/* 🔍 Search */}
        <div className="mb-6">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search exams..."
          />
        </div>

        {visibleExams.length === 0 ? (
          <p className="text-center text-muted-foreground">No exams found.</p>
        ) : (
          <InfiniteScrollWrapper
            hasMore={hasMore}
            isLoading={false}
            onLoadMore={handleLoadMore}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {visibleExams.map((exam) => (
                <ExamCard key={exam._id} exam={exam} onStart={handleStartExam} />
              ))}
            </div>
          </InfiniteScrollWrapper>
        )}
      </div>
    </Layout>
  );
};

export default Exam;
