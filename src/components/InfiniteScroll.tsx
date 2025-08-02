import React, { useEffect, useRef } from "react";

type Props = {
  isLoading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  children: React.ReactNode;
};

const InfiniteScrollWrapper: React.FC<Props> = ({
  isLoading,
  hasMore,
  onLoadMore,
  children,
}) => {
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isLoading) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        onLoadMore();
      }
    });

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [isLoading, hasMore, onLoadMore]);

  return (
    <>
      {children}
      <div ref={loaderRef} className="h-10 mt-4 text-center text-sm text-gray-500">
        {isLoading && <span>Loading...</span>}
        {!hasMore && <span>No more items</span>}
      </div>
    </>
  );
};

export default InfiniteScrollWrapper;
