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
      title="Back to top"
      className="fixed bottom-[80px] right-4 md:bottom-6 md:right-6 z-30 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/95 backdrop-blur-md border border-[#D49B4B]/50 text-[#8C5E30] hover:bg-[#F4EEE5] hover:text-[#27211C] hover:border-[#D49B4B] shadow-[0_8px_24px_rgba(39,33,28,0.14)] hover:shadow-[0_12px_28px_rgba(39,33,28,0.22)] hover:scale-105 hover:-translate-y-0.5 transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B] flex items-center justify-center group"
    >
      <ArrowUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
}
