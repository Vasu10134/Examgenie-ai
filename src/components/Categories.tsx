import React from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, TrendingUp } from "lucide-react";

/**
 * Categories component
 *
 * Props:
 * - categories?: string[] | Category[]  (optional) - if not provided, fallback list is used
 * - isLoading?: boolean                (optional) - controls whether "Loading..." is shown
 *
 * Usage:
 * <Categories isLoading={true} />
 * or
 * <Categories isLoading={false} categories={fetchedCategories} />
 */

type CategoryItem = {
  name: string;
  description: string;
  count?: number;
};

type Props = {
  categories?: CategoryItem[];
  isLoading?: boolean;
};

const fallbackCategories: CategoryItem[] = [
  {
    name: "Banking & Finance",
    description: "Comprehensive banking exams for various financial institutions",
    count: 21,
  },
  {
    name: "Engineering",
    description: "Technical exams for various engineering disciplines",
    count: 21,
  },
  {
    name: "SSC (Staff Selection Commission)",
    description: "Government job exams conducted by Staff Selection Commission",
    count: 21,
  },
];

const Categories: React.FC<Props> = ({ categories = fallbackCategories, isLoading = false }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Info Icons */}
      <section className="max-w-6xl mx-auto py-12 px-4 grid md:grid-cols-3 gap-6 text-center border-b border-gray-700">
        <div>
          <BookOpen className="mx-auto mb-2 h-6 w-6 text-purple-500" />
          <h3 className="font-semibold text-lg">Comprehensive Coverage</h3>
          <p className="text-sm text-gray-400">Practice with 63+ exams across 3 major categories</p>
        </div>

        <div>
          <Users className="mx-auto mb-2 h-6 w-6 text-purple-500" />
          <h3 className="font-semibold text-lg">Community Driven</h3>
          <p className="text-sm text-gray-400">Join thousands of students preparing for their dream careers</p>
        </div>

        <div>
          <TrendingUp className="mx-auto mb-2 h-6 w-6 text-purple-500" />
          <h3 className="font-semibold text-lg">Track Progress</h3>
          <p className="text-sm text-gray-400">Monitor your performance and improve with detailed analytics</p>
        </div>
      </section>

      {/* Explore Categories Heading */}
      <section className="text-center py-12">
        <h2 className="text-3xl font-bold text-white mb-2">Explore Categories</h2>
        <p className="text-sm text-gray-400 mb-6">
          Choose from our wide range of exam categories and start your preparation journey
        </p>
        <Button className="bg-purple-600 hover:bg-purple-700 text-white">Explore Categories</Button>
      </section>

      {/* Categories Cards */}
      <section className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 pb-12">
        {categories.map((category, index) => (
          <div key={index} className="bg-black/30 border border-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-1 text-purple-400">{category.name}</h3>
            <p className="text-sm text-gray-400 mb-4">{category.description}</p>
            <p className="text-sm text-gray-400 mb-4">{category.count ?? 21} exams available</p>
            <Button className="bg-purple-600 hover:bg-purple-700 w-full">Explore Exams</Button>
          </div>
        ))}
      </section>

      {/* Status message area: ONLY show "Loading..." when isLoading === true */}
      {isLoading && (
        <div className="max-w-6xl mx-auto px-4 text-center py-6 text-gray-400" aria-live="polite">
          Loading...
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-700 text-sm text-gray-500">
        © 2024 ExamMaster. Empowering students to achieve their goals.
      </footer>
    </div>
  );
};

export default Categories;
