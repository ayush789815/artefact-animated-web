"use client";
import { useRef, useEffect, ReactNode } from "react";

interface ParallaxScrollProps {
  children: ReactNode;
  offset?: number;
  speed?: number;
  className?: string;
}

export default function ParallaxScroll({
  children,
  offset = 50,
  speed = 0.5,
  className = "",
}: ParallaxScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const elementTop = ref.current.getBoundingClientRect().top;
      const scrolled = window.scrollY;
      const elementOffset = ref.current.offsetTop;
      
      if (elementTop < window.innerHeight && elementTop > -window.innerHeight) {
        const yPos = (scrolled - elementOffset + window.innerHeight) * speed;
        ref.current.style.transform = `translate3d(0, ${yPos}px, 0)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ transform: "translate3d(0, 0, 0)" }}
    >
      {children}
    </div>
  );
}
