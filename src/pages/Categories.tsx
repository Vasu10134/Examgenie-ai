const categories = [
  {
    id: "ssc",
    title: "SSC Exams",
    description: "Staff Selection Commission exams for various posts",
    image: "/placeholder.svg",
  },
  {
    id: "banking",
    title: "Banking Exams",
    description: "IBPS, SBI, and RBI exams for banking sector",
    image: "/placeholder.svg",
  },
];

import React from "react"
import categoryData from "@/data/categories.json";
import { Card, CardContent } from "@/components/ui/card";
const Categories = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">All Categories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white border border-grey-200 rounded-xl p-5 
            shadow-sm hover:shadow-md transition-all duration-300"
          >
            <img
              src={category.image}
              alt={category.title}
              className="w-16 h-16 mb-4"
            />
            <h2 className="text-xl font-semibold">{category.title}</h2>
            <p className="text-muted-foreground">{category.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
