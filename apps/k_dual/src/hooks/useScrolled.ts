import { useEffect, useState } from "react";

/** 페이지를 `threshold`(px)보다 많이 스크롤했으면 true를 반환해요. */
export const useScrolled = (threshold = 4) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
};
