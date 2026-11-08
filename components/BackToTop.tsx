"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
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
      className="fixed bottom-24 right-4 md:bottom-28 md:right-6 z-30 p-2.5 rounded-full bg-[#002F32] border border-[#D6B58C]/40 text-[#D6B58C] hover:bg-[#003F40] hover:text-[#F8F5EF] shadow-lg transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#D6B58C]"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
