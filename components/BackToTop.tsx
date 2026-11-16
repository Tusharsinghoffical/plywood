"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 360) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Scroll back to top"
      className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-30 h-11 px-3.5 rounded-full bg-[#181411]/95 backdrop-blur-md border border-[#D49B4B]/45 text-[#E6C38E] hover:bg-[#27211C] hover:text-white hover:border-[#D49B4B] shadow-xl transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B] flex items-center gap-1.5 group"
    >
      <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
      <span className="hidden sm:inline text-xs font-mono font-semibold tracking-wide">
        Top
      </span>
    </button>
  );
}
