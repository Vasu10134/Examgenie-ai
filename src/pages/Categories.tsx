import { useNavigate } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";
import InfiniteScrollWrapper from "@/components/InfiniteScroll";
import { SearchBar } from "@/components/AllExamPageSearch";
import Navigation from "@/components/Navigation"; // 🧭 Top navbar
import Footer from "@/components/Footer"; // 👣 Bottom footer
import ScrollToTopButton from "@/components/ScrollToTopButton";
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

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  const handleExams = (id: string) => {
    navigate(`/exams/${id}`);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col pt-30">
      {/* 🧭 Navbar */}
      <Navigation />

      {/* 🎯 Hero Banner */}
      <section className="bg-gradient-to-r from-[#6D5DFB] to-[#A160FB] text-white pt-24 pb-12 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center items-center gap-2 mb-3">
            <h1 className="text-4xl md:text-5xl font-bold">Explore Categories</h1>
          </div>
          <p className="text-lg md:text-xl text-white/90 font-medium leading-relaxed">
            Choose from our wide range of exam categories and start your preparation journey.
          </p>
        </div>
      </section>

      {/* 🔍 Search Bar */}
      <div className="max-w-4xl mx-auto mt-8 mb-8 px-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onClear={handleClearSearch}
          placeholder="Search categories..."
        />
      </div>

      {/* 📚 Category Cards */}
      {isLoading && filteredCategories.length === 0 ? (
        <div className="flex items-center justify-center min-h-[40vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6D5DFB] mx-auto mb-4"></div>
            <p className="text-gray-600">Loading categories...</p>
          </div>
        </div>
      ) : (
        <InfiniteScrollWrapper
          isLoading={isLoading}
          hasMore={hasMore}
          onLoadMore={loadMore}
        >
          <section className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredCategories.map((category) => (
              <div
                key={category._id}
                className="h-full border border-blue-500 rounded-lg p-1"
              >
                <CategoryCard category={category} handleExams={handleExams} />
              </div>
            ))}

            {filteredCategories.length === 0 && !isLoading && (
              <p className="text-center text-gray-500 col-span-full">
                😕 No categories found.
              </p>
            )}
          </section>
        </InfiniteScrollWrapper>
      )}

      {/* 👣 Footer */}
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default CategoriesCard;
