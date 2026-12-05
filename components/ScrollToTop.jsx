"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react"; // একটু বোল্ড অ্যারো ব্যবহার করছি

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      setIsVisible(scrolled > 300);

      if (maxHeight > 0) {
        setProgress((scrolled / maxHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`fixed right-5 bottom-[84px] sm:bottom-[92px] z-40 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-4 scale-90 pointer-events-none"
      }`}
    >
      <button
        onClick={scrollToTop}
        className="group relative w-12 h-12 sm:w-[52px] sm:h-[52px] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
        aria-label="Scroll to top"
      >
        <div className="absolute inset-0 bg-white/95 backdrop-blur-md rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-stone-200/80 group-hover:border-orange-200 group-hover:shadow-[0_10px_28px_rgba(249,115,22,0.18)] transition-all duration-300" />

        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 56 56">
          <circle cx="28" cy="28" r={radius} stroke="rgba(249, 115, 22, 0.12)" strokeWidth="2" fill="none" />
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke="#ea580c"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-300 ease-out"
          />
        </svg>

        <ArrowUp
          className="relative z-10 w-5 h-5 text-orange-600 transition-transform duration-300 group-hover:-translate-y-0.5"
          strokeWidth={2.5}
        />
      </button>
    </div>
  );
};

export default ScrollToTop;