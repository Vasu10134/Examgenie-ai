import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, TrendingUp, FolderOpen, Search } from "lucide-react";

const categoriesData = [
  {
    title: "Banking & Finance",
    description: "Comprehensive banking exams for various financial institutions",
    exams: 21,
  },
  {
    title: "Engineering",
    description: "Technical exams for various engineering disciplines",
    exams: 21,
  },
  {
    title: "SSC (Staff Selection Commission)",
    description: "Government job exams conducted by Staff Selection Commission",
    exams: 21,
  },
];

const CategoriesCard = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = categoriesData.filter((cat) =>
    cat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* === Main Title Section === */}
      <section className="max-w-6xl mx-auto pt-12 px-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <FolderOpen className="h-10 w-10 text-blue-600 bg-white rounded-full p-1" />
          <h1 className="text-4xl font-bold">Explore Exams by Categories</h1>
        </div>
        <p className="text-sm text-gray-600">
          Choose your desired category and unlock exam-specific preparation journeys.
        </p>
      </section>

      {/* === Header Info Icons === */}
      <section className="max-w-6xl mx-auto py-12 px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center border-b border-gray-300">
        <div className="flex flex-col items-center">
          <BookOpen className="mb-2 h-6 w-6 text-white bg-blue-500 rounded-full p-1" />
          <h3 className="font-semibold text-lg">Comprehensive Coverage</h3>
          <p className="text-sm text-gray-600">
            Practice with 63+ exams across 3 major categories
          </p>
        </div>
        <div className="flex flex-col items-center">
          <Users className="mb-2 h-6 w-6 text-white bg-blue-500 rounded-full p-1" />
          <h3 className="font-semibold text-lg">Community Driven</h3>
          <p className="text-sm text-gray-600">
            Join thousands of students preparing for their dream careers
          </p>
        </div>
        <div className="flex flex-col items-center">
          <TrendingUp className="mb-2 h-6 w-6 text-white bg-blue-500 rounded-full p-1" />
          <h3 className="font-semibold text-lg">Track Progress</h3>
          <p className="text-sm text-gray-600">
            Monitor your performance and improve with detailed analytics
          </p>
        </div>
      </section>

      {/* === Explore Categories Heading + Search === */}
      <section className="text-center py-12 px-4">
        <h2 className="text-3xl font-bold mb-2">Explore Categories</h2>
        <p className="text-sm text-gray-600 mb-6">
          Choose from our wide range of exam categories and start your preparation journey
        </p>

        {/* Search Box */}
        <div className="flex justify-center max-w-md mx-auto mb-8">
          <input
            type="text"
            placeholder="Search category..."
            className="w-full px-4 py-2 rounded-l-md border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-r-md">
            <Search className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* === Categories Cards === */}
      <section className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-12">
        {filteredCategories.map((category, index) => (
          <div key={index} className="bg-gray-100 border border-gray-300 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-1 text-blue-700">{category.title}</h3>
            <p className="text-sm text-gray-700 mb-4">{category.description}</p>
            <p className="text-sm text-gray-700 mb-4">{category.exams} exams available</p>
            <Button className="bg-blue-600 hover:bg-blue-700 w-full">Explore Exams</Button>
          </div>
        ))}
        {filteredCategories.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">😕 No categories found.</p>
        )}
      </section>

      {/* === Footer === */}
      <footer className="text-center py-6 border-t border-gray-300 text-sm text-gray-500">
        © 2024 ExamMaster. Empowering students to achieve their goals.
      </footer>
    </div>
  );
};

export default CategoriesCard;
