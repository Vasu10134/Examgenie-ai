import React, { useState, useEffect, useRef, useCallback } from 'react';
import CategoryCard from '@/components/categoryCard'; // ✅ adjust path if needed

type Category = {
  _id: string;
  name: string;
  description: string;
  icon?: string;
  color?: string;
  totalExams?: number;
};

const PAGE_SIZE = 10;

const Scroll: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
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
      const newItems: Category[] = Array.from({ length: PAGE_SIZE }, (_, i) => {
        const id = (page - 1) * PAGE_SIZE + i + 1;
        return {
          _id: `${id}`,
          name: `Category ${id}`,
          description: `This is the description for category ${id}`,
          icon: '',
          totalExams: Math.floor(Math.random() * 30) + 1,
        };
      });

      setCategories((prev) => [...prev, ...newItems]);
      setPage((prev) => prev + 1);
      setHasMore(newItems.length === PAGE_SIZE);
      setIsLoading(false);
    }, 1000);
  };

  useEffect(() => {
    loadMore(); // initial load
  }, []);

  const handleExams = (id: string) => {
    console.log('Explore exams for category ID:', id);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Categories</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category, index) => {
          const isLast = index === categories.length - 1;
          return (
            <div key={category._id} ref={isLast ? lastItemRef : null}>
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
  );
};

export default Scroll;
