"use client";
import { useCallback, useRef } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+-=:./";

export function useShuffleText() {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const shuffle = useCallback(
    (element: HTMLElement, finalText: string, duration = 800) => {
      if (intervalRef.current) clearInterval(intervalRef.current);

      const iterations = Math.ceil(duration / 30);
      let current = 0;

      intervalRef.current = setInterval(() => {
        element.textContent = finalText
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < current) return finalText[i];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");

        current += finalText.length / iterations;

        if (current >= finalText.length) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          element.textContent = finalText;
        }
      }, 30);
    },
    []
  );

  return shuffle;
}
