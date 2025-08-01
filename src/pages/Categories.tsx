import React from "react";
import { BookOpen, Users, TrendingUp, FolderOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import CategoryCard from "../components/CategoryCard";
import InfiniteScrollWrapper from "@/components/InfiniteScroll";
import SearchBar from "@/components/SearchBar";
import Navigation from "@/components/Navigation"; // 🧭 Top navbar
import Footer from "@/components/Footer"; // 👣 Bottom footer
import { useCategories } from "@/hooks/useCategories";

const CategoriesCard = () => {
  const navigate = useNavigate();

  const {
    searchQuery,
    setSearchQuery,
    filteredCategories,
    isLoading,
    hasMore,
    loadMore,
  } = useCategories();

  const handleExams = (id: string) => {
    navigate(`/exams?categoryId=${id}`);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* 🧭 Navbar */}
      <Navigation />

      {/* === Main Title Section === */}
      <section className="max-w-6xl mx-auto pt-20 px-4 text-center">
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
            Practice with 63+ exams across all categories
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

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search category..."
        />
      </section>

      {/* === Categories Cards with Infinite Scroll === */}
      <InfiniteScrollWrapper
        isLoading={isLoading}
        hasMore={hasMore}
        onLoadMore={loadMore}
      >
        <section className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-12">
          {filteredCategories.map((category) => (
            <div
              key={category._id}
              className="h-full border border-blue-500 rounded-lg p-1"
            >
              <CategoryCard category={category} handleExams={handleExams} />
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <p className="text-center text-gray-500 col-span-full">
              😕 No categories found.
            </p>
          )}
        </section>
      </InfiniteScrollWrapper>

      {/* 👣 Footer */}
      <Footer />
    </div>
  );
};

export default CategoriesCard;
