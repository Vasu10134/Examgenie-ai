import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const allPapers = [
  {
    title: "Basic Concepts",
    difficulty: "Easy",
    questions: 15,
    duration: "30 mins",
    attempts: 3,
    color: "green",
  },
  {
    title: "Intermediate Problems",
    difficulty: "Medium",
    questions: 20,
    duration: "45 mins",
    attempts: 2,
    color: "yellow",
  },
  {
    title: "Advanced Applications",
    difficulty: "Hard",
    questions: 15,
    duration: "45 mins",
    attempts: 1,
    color: "red",
  },
  {
    title: "Mock Test 1",
    difficulty: "Medium",
    questions: 25,
    duration: "60 mins",
    attempts: 2,
    color: "yellow",
  },
  {
    title: "Final Assessment",
    difficulty: "Hard",
    questions: 30,
    duration: "90 mins",
    attempts: 1,
    color: "red",
  },
  {
    title: "Practice Set",
    difficulty: "Easy",
    questions: 10,
    duration: "20 mins",
    attempts: 5,
    color: "green",
  },
  {
    title: "Special Set A",
    difficulty: "Medium",
    questions: 22,
    duration: "50 mins",
    attempts: 2,
    color: "yellow",
  },
  {
    title: "Challenger Quiz",
    difficulty: "Hard",
    questions: 28,
    duration: "80 mins",
    attempts: 1,
    color: "red",
  },
  {
    title: "Concept Drill",
    difficulty: "Easy",
    questions: 12,
    duration: "25 mins",
    attempts: 4,
    color: "green",
  },
  {
    title: "Maths Mega Test",
    difficulty: "Hard",
    questions: 40,
    duration: "120 mins",
    attempts: 1,
    color: "red",
  },
];

const ExamDetails = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPapers = allPapers.filter((paper) =>
    paper.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group papers by difficulty
  const groupedPapers = {
    Easy: filteredPapers.filter(paper => paper.difficulty === "Easy"),
    Medium: filteredPapers.filter(paper => paper.difficulty === "Medium"),
    Hard: filteredPapers.filter(paper => paper.difficulty === "Hard")
  };


  return (
    <div className="bg-white text-black min-h-screen flex flex-col">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16 flex-grow">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </button>
        </div>

        {/* Title + Search */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-600 mb-2">
              Advanced Mathematics Certification
            </h1>
            <p className="text-gray-700">
              Comprehensive mathematics exam covering algebra, calculus, and statistics
            </p>
          </div>
          {/* <div className="w-full md:w-72">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search papers..."
              onSubmit={() => {
                console.log("Searching:", searchQuery);
              }}
            />
          </div> */}
        </div>

        {/* Grid: Questions, Duration, Papers */}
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

        {/* Easy Papers */}
        {groupedPapers.Easy.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-green-600">
              Easy ({groupedPapers.Easy.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {groupedPapers.Easy.map((paper, index) => (
                <div
                  key={index}
                  className="border border-green-500 rounded-lg p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold">{paper.title}</h3>
                      <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-700">
                        {paper.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">Questions: {paper.questions}</p>
                    <p className="text-sm text-gray-700">Duration: {paper.duration}</p>
                    <p className="text-sm text-gray-700">Attempts: {paper.attempts}</p>
                  </div>
                  <button className="mt-4 bg-green-600 hover:bg-green-700 text-white py-2 rounded-full text-sm font-medium transition duration-200">
                    ▶ Start Exam
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Medium Papers */}
        {groupedPapers.Medium.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-yellow-600">
              Medium ({groupedPapers.Medium.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {groupedPapers.Medium.map((paper, index) => (
                <div
                  key={index}
                  className="border border-yellow-500 rounded-lg p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold">{paper.title}</h3>
                      <span className="text-xs font-bold px-2 py-1 rounded-full bg-yellow-100 text-yellow-700">
                        {paper.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">Questions: {paper.questions}</p>
                    <p className="text-sm text-gray-700">Duration: {paper.duration}</p>
                    <p className="text-sm text-gray-700">Attempts: {paper.attempts}</p>
                  </div>
                  <button className="mt-4 bg-yellow-600 hover:bg-yellow-700 text-white py-2 rounded-full text-sm font-medium transition duration-200">
                    ▶ Start Exam
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hard Papers */}
        {groupedPapers.Hard.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-red-600">
              Hard ({groupedPapers.Hard.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {groupedPapers.Hard.map((paper, index) => (
                <div
                  key={index}
                  className="border border-red-500 rounded-lg p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold">{paper.title}</h3>
                      <span className="text-xs font-bold px-2 py-1 rounded-full bg-red-100 text-red-700">
                        {paper.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">Questions: {paper.questions}</p>
                    <p className="text-sm text-gray-700">Duration: {paper.duration}</p>
                    <p className="text-sm text-gray-700">Attempts: {paper.attempts}</p>
                  </div>
                  <button className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 rounded-full text-sm font-medium transition duration-200">
                    ▶ Start Exam
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ExamDetails;