import { useState, useEffect, useRef, useCallback } from "react";
import { categories as allCategories } from "../data/categories";

const PAGE_SIZE = 9;

export const useCategories = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(allCategories.length > PAGE_SIZE);

  const [visibleCategories, setVisibleCategories] = useState(
    allCategories.slice(0, PAGE_SIZE)
  );

  const observer = useRef<IntersectionObserver | null>(null);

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
