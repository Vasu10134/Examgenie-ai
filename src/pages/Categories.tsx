import React from "react";
import CategoryCard from "@/pages/CategoryCard"; // ✅ adjust if path is different
import Layout from "@/components/Layout";

const categories = [
  {
    id: "ssc",
    title: "SSC Exams",
    description: "Staff Selection Commission exams for various posts",
    image: "/placeholder.svg",
    color: "bg-yellow-200",
    icon: () => <span>📘</span>,
    testCount: 10,
    subjects: ["Math", "Reasoning", "GK"],
    difficulty: "Easy",
  },
  {
    id: "banking",
    title: "Banking Exams",
    description: "IBPS, SBI, and RBI exams for banking sector and others...",
    image: "/placeholder.svg",
    color: "bg-blue-200",
    icon: () => <span>🏦</span>,
    testCount: 8,
    subjects: ["Quant", "English", "Banking Awareness"],
    difficulty: "Moderate",
  },
];

// ✅ This is the required prop you were missing
const handleStartTest = (categoryId: string) => {
  console.log("Start test clicked for:", categoryId);
  // Add navigation logic here (like router.push(`/test/${categoryId}`)) if needed
};

const CategoriesPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-center">All Categories</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              handleStartTest={handleStartTest} // ✅ Pass the prop here
            />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CategoriesPage;
