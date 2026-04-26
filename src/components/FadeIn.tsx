"use client";
import { useRef, useEffect, useState, ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  stagger?: boolean;
  triggerOnce?: boolean;
}

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 800,
  stagger = false,
  triggerOnce = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasTriggeredRef = useRef(false);

  const translateMap = {
    up: "translate-y-[40px]",
    down: "-translate-y-[40px]",
    left: "translate-x-[40px]",
    right: "-translate-x-[40px]",
    none: "",
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && (!triggerOnce || !hasTriggeredRef.current)) {
            hasTriggeredRef.current = true;
            setTimeout(() => setIsVisible(true), delay);
            if (triggerOnce) observer.unobserve(entry.target);
          } else if (!triggerOnce && !entry.isIntersecting) {
            setIsVisible(false);
            hasTriggeredRef.current = false;
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay, triggerOnce]);

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${
        isVisible
          ? "opacity-100 translate-x-0 translate-y-0"
          : `opacity-0 ${translateMap[direction]}`
      } ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: "cubic-bezier(0.23, 1, 0.320, 1)",
      }}
    >
      {children}
    </div>
  );
}
