// src/pages/CategoriesPage.tsx

import React, { useState } from "react";
import CategoryCard from "@/components/CategoriesCard";
import Layout from "@/components/Layout";
import { JSX } from "react";
import { categories } from "../data/categories";

// const categories = [
//   {
//     id: "Engineering",
//     title: "Engineering Entrance",
//     description: "Exams like JEE Main & Advanced for B.Tech admissions in IITs, NITs, IIITs.",
//     image: "/placeholder.svg",
//     color: "bg-blue-200",
//     icon: <span>🛠️</span>,
//     testCount: 6
//   },
//   {
//     id: "Medical",
//     title: "Medical Exams",
//     description: "Exams like NEET UG/PG for MBBS, BDS, AYUSH & medical PG courses.",
//     image: "/placeholder.svg",
//     color: "bg-pink-200",
//     icon: <span>🩺</span>,
//     testCount: 8
//   },
//   {
//     id: "Civil",
//     title: "Civil Services",
//     description: "UPSC CSE for IAS, IPS, IFS and other central govt administrative roles.",
//     image: "/placeholder.svg",
//     color: "bg-yellow-200",
//     icon: <span>🏛️</span>,
//     testCount: 4
//   },
//   {
//     id: "Railways",
//     title: "Railways",
//     description: "RRB NTPC, Group D, JE exams for various technical & non-tech railway jobs.",
//     image: "/placeholder.svg",
//     color: "bg-red-200",
//     icon: <span>🚆</span>,
//     testCount: 5
//   },
//   {
//     id: "Banking",
//     title: "Banking",
//     description: "IBPS, SBI PO/Clerk & RBI Grade B exams for bank & finance sector jobs.",
//     image: "/placeholder.svg",
//     color: "bg-green-200",
//     icon: <span>💰</span>,
//     testCount: 7
//   },
//   {
//     id: "Computer",
//     title: "Computer & Research",
//     description: "GATE, UGC-NET, CSIR-NET for tech PG, research & PSU jobs.",
//     image: "/placeholder.svg",
//     color: "bg-indigo-200",
//     icon: <span>🧠</span>,
//     testCount: 3
//   },
//   {
//     id: "Olympiads",
//     title: "Olympiads & Scholarships",
//     description: "NTSE, KVPY, Science/Math Olympiads for school students.",
//     image: "/placeholder.svg",
//     color: "bg-purple-200",
//     icon: <span>🏅</span>,
//     testCount: 9
//   },
//   {
//     id: "Defence",
//     title: "Defence Exams",
//     description: "NDA, CDS, AFCAT for Indian Army, Navy, Air Force recruitment.",
//     image: "/placeholder.svg",
//     color: "bg-gray-200",
//     icon: <span>🪖</span>,
//     testCount: 10
//   },
//   {
//     id: "Law",
//     title: "Law Entrance",
//     description: "CLAT, AILET, LSAT for admission to top law colleges like NLUs.",
//     image: "/placeholder.svg",
//     color: "bg-orange-200",
//     icon: <span>⚖️</span>,
//     testCount: 5
//   },
//   {
//     id: "Private",
//     title: "Private & University Exams",
//     description: "VITEEE, BITSAT, SRMJEEE, CUET, etc. for private/central universities.",
//     image: "/placeholder.svg",
//     color: "bg-teal-200",
//     icon: <span>🏫</span>,
//     testCount: 2
//   }
// ];

const CategoriesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStartTest = (categoryId: string) => {
    console.log("Start test clicked for:", categoryId);
    // TODO: Add navigation logic here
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
