// import React from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { exams } from "@/data/exams";
// import { Button } from "@/components/ui/button";

// const ExamDetails = () => {
//   // const { examId } = useParams();
//   // const navigate = useNavigate();
//   // const exam = exams.find((e) => e._id === examId);

//   // if (!exam) {
//   //   return (
//   //     <div className="min-h-screen flex items-center justify-center bg-white text-black">
//   //       Exam not found.
//   //     </div>
//   //   );
//   // }

//   // const relatedExams = exams
//   //   .filter((e) => e.category === exam.category && e._id !== exam._id)
//   //   .slice(0, 3);

//   const exam = {
//     "_id": "f5dffec1-9f67-4271-ad62-fd2df912900f",
//     "name": "Civil Services Examination (CSE)",
//     "description": "The UPSC Civil Services Examination (CSE) is a highly competitive examination conducted by the Union Public Service Commission (UPSC) in India. It is the gateway to various prestigious Civil Services of the Government of India, including the Indian Administrative Service (IAS), Indian Police Service (IPS), Indian Foreign Service (IFS), and other Group 'A' and Group 'B' services. The exam assesses a candidate's knowledge across a wide range of subjects, aptitude, and personality for administrative roles.",
//     "durationMinutes": 120,
//     "totalQuestions": 100,
//     "difficulty": "Hard",
//     "participants": 500000,
//     "category": "Civil Services",
//     "level": "Professional",
//     "type": "Mixed",
//     "attempts": "Limited",
//     "instructions": [
//       "Total time for Paper-I (General Studies) is 2 hours (120 minutes).",
//       "Total time for Paper-II (Aptitude Test) is 2 hours (120 minutes).",
//       "Each paper carries 200 marks.",
//       "Candidates must attempt all questions.",
//       "Negative marking is applicable for incorrect answers in Paper-I and Paper-II.",
//       "Candidates are advised to write their answers in their own language. However, the answers will be accepted in Hindi or English, except for the optional language papers.",
//       "Candidates must bring their UPSC Admission Certificate (e-Admit Card) and proof of identity for entry to the Examination Hall.",
//       "Use of mobile phones, calculators, or any electronic devices is strictly prohibited.",
//       "Do not fold or mutilate the Answer Sheet. Ensure proper handling of OMR sheets if applicable.",
//       "Adhere to all instructions given by the Invigilator."
//     ],
//     "relatedExams": [
//       {
//         "name": "Indian Engineering Services Examination (IES/ESE)",
//         "totalQuestions": 150,
//         "durationMinutes": 120
//       },
//       {
//         "name": "Combined Defence Services Examination (CDS)",
//         "totalQuestions": 100,
//         "durationMinutes": 120
//       },
//       {
//         "name": "Central Armed Police Forces (CAPF) Examination",
//         "totalQuestions": 100,
//         "durationMinutes": 120
//       }
//     ],
//     "isActive": true,
//     "createdAt": {
//       "$date": "2025-07-30T17:58:44.132Z"
//     },
//     "updatedAt": {
//       "$date": "2025-07-30T17:58:44.132Z"
//     }
//   }

//   return (
//     <div className="min-h-screen bg-white text-black p-6">
//       <div className="max-w-6xl mx-auto">

//         {/* 🔙 Back Button */}
//         <Button
//           variant="outline"
//           className="mb-6 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
//           // onClick={() => navigate(-1)}
//         >
//           ← Back to Categories
//         </Button>

//         {/* ✅ Title + Description */}
//         <h1 className="text-4xl font-bold mb-2">{exam.name}</h1>
//         <p className="text-sm text-gray-700 mb-6">{exam.description}</p>

//         {/* 📊 Exam Info + Start Section */}
//         <div className="grid md:grid-cols-4 gap-6">
//           {/* Overview */}
//           <div className="bg-white border border-blue-600 rounded-lg p-4 col-span-2">
//             <h2 className="text-lg font-semibold mb-4 text-blue-700">📊 Exam Overview</h2>

//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               {/* Individual Stat Box */}
//               <div className="border border-blue-600 rounded-md p-4 text-center">
//                 <p className="text-2xl font-bold">{exam.durationMinutes}</p>
//                 <p className="text-xs text-gray-600 mt-1">Minutes</p>
//               </div>

//               <div className="border border-blue-600 rounded-md p-4 text-center">
//                 <p className="text-2xl font-bold">{exam.totalQuestions}</p>
//                 <p className="text-xs text-gray-600 mt-1">Questions</p>
//               </div>

//               <div className="border border-blue-600 rounded-md p-4 text-center">
//                 <p className="text-2xl font-bold">{exam.participants || "N/A"}</p>
//                 <p className="text-xs text-gray-600 mt-1">Participants</p>
//               </div>

//               <div className="border border-blue-600 rounded-md p-4 text-center">
//                 <p className="text-2xl font-bold">{exam.difficulty || "Medium"}</p>
//                 <p className="text-xs text-gray-600 mt-1">Difficulty</p>
//               </div>
//             </div>
//           </div>

//           {/* Start Exam Card */}
//           <div className="bg-white border border-blue-600 rounded-lg p-4 col-span-2">
//             <h2 className="text-lg font-semibold mb-4 text-blue-700">✅ Ready to Start?</h2>
//             <p className="text-sm mb-4">Begin your <strong>{exam.name}</strong> examination now</p>
//             <Button className="w-full mb-3 bg-blue-600 hover:bg-blue-700 text-white">
//               Start Exam Now
//             </Button>
//             <Button
//               variant="outline"
//               className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
//             >
//               Practice Mode
//             </Button>
//           </div>
//         </div>

//         {/* 📝 Instructions */}
//         <div className="bg-white border border-blue-600 rounded-lg p-6 my-6">
//           <h2 className="text-lg font-semibold mb-4 text-blue-700">📝 Instructions</h2>
//           <ul className="list-disc list-inside text-sm text-black space-y-1">
//             <li>Total time allowed: {exam.durationMinutes} minutes</li>
//             <li>Total questions: {exam.totalQuestions}</li>
//             <li>Each question carries equal marks</li>
//             <li>No negative marking</li>
//             <li>You can review and change answers before submitting</li>
//             <li>Stable internet connection required</li>
//             <li>Do not refresh or close the browser</li>
//             <li>Submit before time expires</li>
//           </ul>
//         </div>

//         {/* Bottom Section */}
//         <div className="grid md:grid-cols-2 gap-6">
//           {/* Quick Facts */}
//           <div className="bg-white border border-blue-600 rounded-lg p-4">
//             <h2 className="text-lg font-semibold mb-4 text-blue-700">⚡ Quick Facts</h2>
//             <ul className="text-sm space-y-2">
//               <li><strong>Category:</strong> {exam.category}</li>
//               <li><strong>Level:</strong> {exam.difficulty || "Medium"}</li>
//               <li><strong>Type:</strong> Multiple Choice</li>
//               <li><strong>Attempts:</strong> Unlimited</li>
//             </ul>
//           </div>

//           {/* Related Exams */}
//           <div className="bg-white border border-blue-600 rounded-lg p-4">
//             <h2 className="text-lg font-semibold mb-4 text-blue-700">📚 Related Exams</h2>

//             {exam.relatedExams.length > 0 ? (
//               <div className="grid sm:grid-cols-2 gap-4">
//                 {exam.relatedExams.map((rel) => (
//                   <div
//                     // key={rel._id}
//                     className="border border-blue-600 rounded-md p-4"
//                   >
//                     <p className="text-base font-semibold text-black">{rel.name}</p>
//                     <p className="text-sm text-gray-700 mt-1">
//                       {rel.totalQuestions} questions • {rel.durationMinutes} mins
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <p className="text-gray-600 text-sm">No related exams found.</p>
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default ExamDetails;


// src/pages/Exams.tsx

import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import InfiniteScrollWrapper from "@/components/InfiniteScroll";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredPapers = allPapers.filter((paper) =>
    paper.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const visiblePapers = filteredPapers.slice(0, visibleCount);

  const loadMore = () => {
    setTimeout(() => {
      setVisibleCount((prev) => prev + 6);
    }, 500); // Simulated delay for UX
  };

  return (
    <div className="bg-white text-black min-h-screen flex flex-col">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 pt-24 pb-16 flex-grow">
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

        {/* Available Papers Grid */}
        <h2 className="text-xl font-semibold mb-4">Available Papers</h2>

        <InfiniteScrollWrapper
          onLoadMore={loadMore}
          hasMore={visiblePapers.length < filteredPapers.length} isLoading={false} >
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

export default ExamDetails;
