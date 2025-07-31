import { useSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { categories } from "../data/categories";
import { exams } from "../data/examsInfo";
import Layout from "@/components/Layout";
import ExamCard from "@/components/ExamCard";

const ExamsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate(); 
  const categoryId = searchParams.get("categoryId");
  const [filteredExams, setFilteredExams] = useState([]);

  const handleStartExam = (examId: string) => {
    navigate(`/exam-details/${examId}`); // ✅ Navigate to details page
  };

  useEffect(() => {
    if (categoryId) {
      console.log("🚀 ~ :14 ~ ExamsPage ~ categoryId:", categoryId)

      const category = categories.find((cat) => cat._id === categoryId);

      console.log("🚀 ~ :16 ~ ExamsPage ~ category:", category)

      if (!category) return;

      const categoryExams = exams.filter((exam) =>
        category.exams.includes(exam._id)
      );

      console.log("🚀 ~ :26 ~ ExamsPage ~ categoryExams:", categoryExams)


      setFilteredExams(categoryExams);
    }
  }, [categoryId]);

  const categoryName =
    categories.find((cat) => cat._id === categoryId)?.name || "Unknown Category";

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 pt-24 pb-10">
        <h1 className="text-3xl font-bold mb-6 text-center">
          🧪 Exams in "{categoryName}"
        </h1>

        {filteredExams.length === 0 ? (
          <p className="text-center text-muted-foreground">No exams found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredExams.map((exam) => (
              <ExamCard key={exam._id} exam={exam} onStart={handleStartExam} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ExamsPage;