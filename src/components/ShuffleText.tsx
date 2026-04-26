"use client";
import { useRef, useEffect, useCallback, createElement } from "react";
import type { ElementType } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+-=:./";

interface ShuffleTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  triggerOnView?: boolean;
  as?: ElementType;
}

export default function ShuffleText({
  text,
  className = "",
  delay = 0,
  duration = 800,
  triggerOnView = true,
  as: Tag = "span",
}: ShuffleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  const shuffle = useCallback(() => {
    const element = ref.current;
    if (!element) return;

    const iterations = Math.ceil(duration / 30);
    let current = 0;

    const interval = setInterval(() => {
      element.textContent = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          if (i < current) return text[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      current += text.length / iterations;

      if (current >= text.length) {
        clearInterval(interval);
        element.textContent = text;
      }
    }, 30);
  }, [text, duration]);

  useEffect(() => {
    if (!triggerOnView) {
      setTimeout(shuffle, delay);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            setTimeout(shuffle, delay);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [shuffle, delay, triggerOnView]);

  return createElement(
    Tag,
    { ref: ref as React.Ref<HTMLElement>, className, "data-text": text },
    text
  );
}
