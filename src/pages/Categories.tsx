import React, { useState, useEffect, useRef, useCallback } from "react";
import CategoryCard from "../components/CategoryCard";
import Layout from "@/components/Layout";
import { categories as allCategories } from "../data/categories";
import { useNavigate } from "react-router-dom";

const PAGE_SIZE = 9;

const CategoriesPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const [visibleCategories, setVisibleCategories] = useState(allCategories.slice(0, PAGE_SIZE));
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(allCategories.length > PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(false);

  const observer = useRef<IntersectionObserver | null>(null);
  const lastItemRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isLoading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      });

      if (node) observer.current.observe(node);
    },
    [isLoading, hasMore]
  );

  const loadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      const nextPage = page + 1;
      const newItems = allCategories.slice(0, nextPage * PAGE_SIZE);
      setVisibleCategories(newItems);
      setPage(nextPage);
      setHasMore(newItems.length < allCategories.length);
      setIsLoading(false);
    }, 500); // simulate loading
  };

  const handleExams = (categoryId: string) => {
    console.log("categoryId:", categoryId);
    navigate(`/exams?categoryId=${categoryId}`);
  };

  const filteredCategories = visibleCategories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          {filteredCategories.map((category, index) => {
            const isLast = index === filteredCategories.length - 1;
            return (
              <div
                key={category._id}
                ref={isLast ? lastItemRef : null}
                className="h-full"
              >
                <CategoryCard category={category} handleExams={handleExams} />
              </div>
            );
          })}
        </div>

        {isLoading && (
          <p className="text-center text-muted-foreground mt-4">Loading more...</p>
        )}
        {!hasMore && (
          <p className="text-center text-muted-foreground mt-4">No more categories to load.</p>
        )}
      </div>
    </Layout>
  );
};

export default CategoriesPage;
