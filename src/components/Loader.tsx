"use client";
import { useState, useEffect } from "react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 15;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setHidden(true);
          setTimeout(onComplete, 600);
        }, 300);
      }
      setProgress(Math.floor(current));
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed top-0 left-0 w-screen h-screen bg-black z-loader flex items-center justify-center transition-all duration-[600ms] ${
        hidden ? "opacity-0 invisible pointer-events-none" : ""
      }`}
    >
      <span className="font-body text-[14px] text-white tracking-[2px] uppercase">
        {progress}%
      </span>
    </div>
  );
}
