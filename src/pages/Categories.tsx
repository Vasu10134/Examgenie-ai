// src/pages/CategoriesPage.tsx

import { useState } from "react";
import CategoryCard from "../components/categoryCard";
import Layout from "@/components/Layout";
import { categories } from "../data/categories";
import { useNavigate } from "react-router-dom";

const CategoriesPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExams = (categoryId: string) => {
    console.log("categoryId:", categoryId);
    navigate(`/exams?categoryId=${categoryId}`);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 pt-24 pb-8">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">
          📚 Explore Categories
        </h1>

        <div className="mb-6 flex justify-center">
          <input
            type="text"
            placeholder="Search categories..."
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div key={category._id} className="h-full">
              <CategoryCard
                category={category}
                handleExams={handleExams}
              />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CategoriesPage;
