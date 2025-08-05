import { useState, useEffect, useRef, useCallback } from "react";
import { fetchDepartmentsWithExams, DepartmentWithExams } from "../utils/api";

const PAGE_SIZE = 9;

interface Category {
  _id: string;
  name: string;
  description: string;
  totalExams?: number;
  totalCategory?: number;
  exams?: string[];
  category?: string[];
  icon?: string;
}

export const useCategories = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [visibleCategories, setVisibleCategories] = useState<Category[]>([]);
  const [hasMore, setHasMore] = useState(false);

  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        setIsLoading(true);
        const departmentsWithExams = await fetchDepartmentsWithExams();
        
        const transformedCategories: Category[] = departmentsWithExams.map((dept: DepartmentWithExams) => ({
          _id: dept._id,
          name: dept.name,
          description: dept.description,
          totalExams: dept.exams.length, // Use actual exam count instead of category count
          totalCategory: dept.exams.length,
          category: [],
          icon: "<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='currentColor' viewBox='0 0 24 24'><path d='M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm1 15h-2v-4H7v-2h4V7h2v4h4v2h-4z'/></svg>"
        }));
        
        console.log('Categories with correct exam counts:', transformedCategories.map(c => ({
          name: c.name,
          examCount: c.totalExams
        })));
        
        setAllCategories(transformedCategories);
        setVisibleCategories(transformedCategories.slice(0, PAGE_SIZE));
        setHasMore(transformedCategories.length > PAGE_SIZE);
      } catch (error) {
        console.error('Failed to load departments:', error);
        setAllCategories([]);
        setVisibleCategories([]);
        setHasMore(false);
      } finally {
        setIsLoading(false);
      }
    };

    loadDepartments();
  }, []);

  const loadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      const nextPage = page + 1;
      const newItems = allCategories.slice(0, nextPage * PAGE_SIZE);
      setVisibleCategories(newItems);
      setPage(nextPage);
      setHasMore(newItems.length < allCategories.length);
      setIsLoading(false);
    }, 500);
  };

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

  const filteredCategories = visibleCategories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return {
    searchQuery,
    setSearchQuery,
    filteredCategories,
    lastItemRef,
    isLoading,
    hasMore,
    loadMore,
  };
};
