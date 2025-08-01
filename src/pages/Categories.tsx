import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpenIcon } from "@heroicons/react/24/solid"; // 📘 Icon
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

      {/* 🎯 Hero Banner */}
      <section className="bg-gradient-to-r from-[#6D5DFB] to-[#A160FB] text-white pt-24 pb-12 px-4 text-center">
        {/* ↑ pt-24 pushes content down below Navbar */}
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center items-center gap-2 mb-3">
            <h1 className="text-4xl md:text-5xl font-bold">Explore Categories</h1>
          </div>
          <p className="text-lg md:text-xl text-white/90 font-medium leading-relaxed">
            Choose from our wide range of exam categories and start your preparation journey.
          </p>
        </div>
      </section>

      {/* 🔍 Search Bar - now clearly outside the gradient */}
      <div className="max-w-md mx-auto mt-6 mb-4 w-full px-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search category..."
        />
      </div>

      {/* 📚 Category Cards with Infinite Scroll */}
      <InfiniteScrollWrapper
        isLoading={isLoading}
        hasMore={hasMore}
        onLoadMore={loadMore}
      >
        <section className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 py-12">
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
