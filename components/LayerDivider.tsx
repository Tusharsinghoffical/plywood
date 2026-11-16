"use client";

import React from "react";

export interface LayerDividerProps {
  className?: string;
  flip?: boolean;
}

// Motif 1: Thin stacked 2–4px bands (beige / gold / teal) mimicking a precision-cut plywood edge
export default function LayerDivider({ className = "", flip = false }: LayerDividerProps) {
  return (
    <div className={`w-full overflow-hidden flex flex-col ${className}`} role="presentation" aria-hidden="true">
      {flip ? (
        <>
          <div className="w-full h-[3px] bg-[#27211C]" />
          <div className="w-full h-[2px] bg-[#D49B4B]" />
          <div className="w-full h-[3px] bg-[#E6C38E]" />
          <div className="w-full h-[2px] bg-[#B88644]" />
          <div className="w-full h-[3px] bg-[#8C5E30]" />
        </>
      ) : (
        <>
          <div className="w-full h-[3px] bg-[#8C5E30]" />
          <div className="w-full h-[2px] bg-[#B88644]" />
          <div className="w-full h-[3px] bg-[#E6C38E]" />
          <div className="w-full h-[2px] bg-[#D49B4B]" />
          <div className="w-full h-[3px] bg-[#27211C]" />
        </>
      )}
    </div>
  );
}
