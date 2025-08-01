import React, { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import InfiniteScrollWrapper from "@/components/InfiniteScroll";

const allPapers = [
  { title: "Basic Concepts", difficulty: "Easy", questions: 15, duration: "30 mins", attempts: 3, color: "green" },
  { title: "Intermediate Problems", difficulty: "Medium", questions: 20, duration: "45 mins", attempts: 2, color: "yellow" },
  { title: "Advanced Applications", difficulty: "Hard", questions: 15, duration: "45 mins", attempts: 1, color: "red" },
  { title: "Mock Test 1", difficulty: "Medium", questions: 25, duration: "60 mins", attempts: 2, color: "yellow" },
  { title: "Final Assessment", difficulty: "Hard", questions: 30, duration: "90 mins", attempts: 1, color: "red" },
  { title: "Practice Set", difficulty: "Easy", questions: 10, duration: "20 mins", attempts: 5, color: "green" },
  { title: "Special Set A", difficulty: "Medium", questions: 22, duration: "50 mins", attempts: 2, color: "yellow" },
  { title: "Challenger Quiz", difficulty: "Hard", questions: 28, duration: "80 mins", attempts: 1, color: "red" },
  { title: "Concept Drill", difficulty: "Easy", questions: 12, duration: "25 mins", attempts: 4, color: "green" },
  { title: "Maths Mega Test", difficulty: "Hard", questions: 40, duration: "120 mins", attempts: 1, color: "red" },
];

const Exams = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<"All" | "Easy" | "Medium" | "Hard">("All");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredPapers = allPapers
    .filter((paper) => (difficultyFilter === "All" ? true : paper.difficulty === difficultyFilter))
    .filter((paper) => paper.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const visiblePapers = filteredPapers.slice(0, visibleCount);

  const loadMore = () => {
    setTimeout(() => {
      setVisibleCount((prev) => prev + 6);
    }, 500);
  };

  // ✅ Delay count reset to avoid flicker
  useEffect(() => {
    const timeout = setTimeout(() => {
      setVisibleCount(6);
    }, 0);
    return () => clearTimeout(timeout);
  }, [searchQuery, difficultyFilter]);

  return (
    <div className="bg-white text-black min-h-screen flex flex-col">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16 flex-grow">
        {/* Title + Search */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-600 mb-2">Advanced Mathematics Certification</h1>
            <p className="text-gray-700">
              Comprehensive mathematics exam covering algebra, calculus, and statistics
            </p>
          </div>
          <div className="w-full md:w-72">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search papers..."
              onSubmit={() => {
                console.log("Searching:", searchQuery);
              }}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="border border-blue-500 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-500">Total Questions</p>
            <p className="text-2xl font-semibold">50</p>
          </div>
          <div className="border border-blue-500 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-500">Duration</p>
            <p className="text-2xl font-semibold">120 mins</p>
          </div>
          <div className="border border-blue-500 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-500">Papers Available</p>
            <p className="text-2xl font-semibold">{filteredPapers.length}</p>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white border border-gray-300 rounded-lg p-6 mb-10">
          <h2 className="text-xl font-semibold text-black mb-4">Instructions</h2>
          <ul className="list-disc ml-5 space-y-2 text-gray-700">
            <li>Read all questions carefully before answering</li>
            <li>You can navigate between questions freely</li>
            <li>Make sure to save your progress regularly</li>
            <li>Calculator is allowed for computation questions</li>
            <li>Submit before the time limit expires</li>
          </ul>
        </div>

        {/* Available Papers Heading + Filter Buttons */}
        <div className="flex flex-wrap justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Available Papers</h2>
          <div className="flex gap-2 mt-2 sm:mt-0">
            {["All", "Easy", "Medium", "Hard"].map((level) => {
              const isActive = difficultyFilter === level;
              return (
                <button
                  key={level}
                  onClick={() => setDifficultyFilter(level as any)}
                  className={`px-4 py-1 rounded-full border text-sm font-medium transition-colors duration-200 
                    border-gray-300
                    ${isActive ? "bg-blue-600 text-white" : "bg-white text-gray-700 hover:bg-gray-100"}`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        {/* Papers Grid with Infinite Scroll */}
        <InfiniteScrollWrapper
          onLoadMore={loadMore}
          hasMore={visiblePapers.length < filteredPapers.length}
          isLoading={false}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visiblePapers.map((paper, index) => (
              <div
                key={index}
                className="border border-blue-600 rounded-lg p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold">{paper.title}</h3>
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded-full ${
                        paper.color === "green"
                          ? "bg-green-100 text-green-700"
                          : paper.color === "yellow"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {paper.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">Questions: {paper.questions}</p>
                  <p className="text-sm text-gray-700">Duration: {paper.duration}</p>
                  <p className="text-sm text-gray-700">Attempts: {paper.attempts}</p>
                </div>
                <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-full text-sm font-medium transition duration-200">
                  ▶ Start Exam
                </button>
              </div>
            ))}
          </div>
        </InfiniteScrollWrapper>
      </div>

      <Footer />
    </div>
  );
};

export default Exams;
