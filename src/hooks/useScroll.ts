import { useEffect, useState, useRef, useCallback } from "react";

interface ScrollPosition {
  y: number;
  x: number;
  direction: "up" | "down" | "none";
  velocity: number;
}

export function useScroll() {
  const [scroll, setScroll] = useState<ScrollPosition>({
    y: 0,
    x: 0,
    direction: "none",
    velocity: 0,
  });

  const lastScrollRef = useRef(0);
  const rafRef = useRef<number>();

  const handleScroll = useCallback(() => {
    const currentScroll = window.scrollY;
    const velocity = Math.abs(currentScroll - lastScrollRef.current);
    const direction = currentScroll > lastScrollRef.current ? "down" : "up";

    setScroll({
      y: currentScroll,
      x: window.scrollX,
      direction: velocity > 0 ? direction : "none",
      velocity,
    });

    lastScrollRef.current = currentScroll;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  return scroll;
}

export function useScrollIntoView(
  options: { threshold?: number; triggerOnce?: boolean } = {}
) {
  const { threshold = 0.3, triggerOnce = true } = options;
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (triggerOnce && !hasTriggeredRef.current) {
              hasTriggeredRef.current = true;
              if (triggerOnce) observer.unobserve(entry.target);
            }
          } else if (!triggerOnce) {
            setIsVisible(false);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -100px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, triggerOnce]);

  return { ref, isVisible };
}
