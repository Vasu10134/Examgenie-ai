import React, { useState } from "react";
import CategoryCard from "@/components/Card.tsx";
import Layout from "@/components/Layout";

const categories = [
  {
    id: "upsc_cse",
    title: "UPSC Civil Services Exam",
    description: "Union Public Service Commission exam for IAS, IPS, IFS & other central services",
    image: "/placeholder.svg",
    color: "bg-blue-200",
    icon: () => <span>🗳️</span>,
    testCount: 5,
    subjects: ["GS", "Essay", "Aptitude"],
    difficulty: "Hard"
  },
  {
    id: "ssc_cgl",
    title: "SSC CGL",
    description: "Staff Selection Commission Combined Graduate Level for Group B/C posts",
    image: "/placeholder.svg",
    color: "bg-yellow-200",
    icon: () => <span>📘</span>,
    testCount: 10,
    subjects: ["Math", "Reasoning", "English"],
    difficulty: "Moderate"
  },
  {
    id: "ssc_mts",
    title: "SSC MTS",
    description: "SSC Multi‑Tasking Staff exam for non‑gazetted posts",
    image: "/placeholder.svg",
    color: "bg-green-200",
    icon: () => <span>👥</span>,
    testCount: 8,
    subjects: ["GK", "Math", "Reasoning"],
    difficulty: "Easy"
  },
  {
    id: "ibps_po",
    title: "IBPS PO",
    description: "IBPS Probationary Officer for public sector banking jobs",
    image: "/placeholder.svg",
    color: "bg-purple-200",
    icon: () => <span>🏦</span>,
    testCount: 8,
    subjects: ["Quant", "English", "Reasoning"],
    difficulty: "Moderate"
  },
  {
    id: "sbi_po",
    title: "SBI PO",
    description: "State Bank of India Probationary Officer recruitment exam",
    image: "/placeholder.svg",
    color: "bg-teal-200",
    icon: () => <span>💰</span>,
    testCount: 8,
    subjects: ["Quant", "English", "General Awareness"],
    difficulty: "Moderate"
  },
  {
    id: "rrb_ntpc",
    title: "RRB NTPC",
    description: "Railway Recruitment Board Non‑Technical Popular Categories exam",
    image: "/placeholder.svg",
    color: "bg-red-200",
    icon: () => <span>🚂</span>,
    testCount: 7,
    subjects: ["Math", "Reasoning", "GK"],
    difficulty: "Easy"
  },
  {
    id: "gate",
    title: "GATE",
    description: "Graduate Aptitude Test in Engineering for PG admissions & PSU jobs",
    image: "/placeholder.svg",
    color: "bg-indigo-200",
    icon: () => <span>⚙️</span>,
    testCount: 6,
    subjects: ["Technical", "Engineering Maths"],
    difficulty: "Hard"
  },
  {
    id: "jee_main",
    title: "JEE Main",
    description: "Joint Entrance Exam Main for admission to NITs, IIITs & others",
    image: "/placeholder.svg",
    color: "bg-orange-200",
    icon: () => <span>🔧</span>,
    testCount: 5,
    subjects: ["Physics", "Chemistry", "Maths"],
    difficulty: "Hard"
  },
  {
    id: "neet_ug",
    title: "NEET UG",
    description: "National Eligibility cum Entrance Test for medical college admissions",
    image: "/placeholder.svg",
    color: "bg-red-100",
    icon: () => <span>🩺</span>,
    testCount: 5,
    subjects: ["Physics", "Chemistry", "Biology"],
    difficulty: "Hard"
  },
  {
    id: "clat",
    title: "CLAT",
    description: "Common Law Admission Test for entry into NLUs across India",
    image: "/placeholder.svg",
    color: "bg-gray-200",
    icon: () => <span>⚖️</span>,
    testCount: 4,
    subjects: ["Legal Aptitude", "English", "GK", "Maths"],
    difficulty: "Moderate"
  }
];

const handleStartTest = (categoryId: string) => {
  console.log("Start test clicked for:", categoryId);
  // 🔁 Add navigation later if needed
};

const CategoriesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = categories.filter((category) =>
    category.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 pt-24 pb-8">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">
          📚 All Categories
        </h1>

        {/* 🔍 Search Input */}
        <div className="mb-6 flex justify-center">
          <input
            type="text"
            placeholder="Search categories..."
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* 🧱 Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div key={category.id} className="h-full">
              <CategoryCard
                category={category}
                handleStartTest={handleStartTest}
              />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CategoriesPage;