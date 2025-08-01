// src/components/ScrollToTop.tsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, search } = useLocation(); // 👈 includes query string too

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // or "auto" if smooth is buggy
    });
  }, [pathname, search]); // 👈 trigger on both path and query

  return null;
};

export default ScrollToTop;
