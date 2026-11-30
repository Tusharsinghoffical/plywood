"use client";

import React from "react";

export interface LayerDividerProps {
  className?: string;
  flip?: boolean;
}

// Motif 1: Thin stacked 2–4px bands (Deep Teal / Champagne Gold) mimicking a precision-cut plywood edge
export default function LayerDivider({ className = "", flip = false }: LayerDividerProps) {
  return (
    <div className={`w-full overflow-hidden flex flex-col ${className}`} role="presentation" aria-hidden="true">
      {flip ? (
        <>
          <div className="w-full h-[3px] bg-[#024552]" />
          <div className="w-full h-[2px] bg-[#DFB47A]" />
          <div className="w-full h-[3px] bg-[#EAD0A8]" />
          <div className="w-full h-[2px] bg-[#C49658]" />
          <div className="w-full h-[3px] bg-[#035B6B]" />
        </>
      ) : (
        <>
          <div className="w-full h-[3px] bg-[#035B6B]" />
          <div className="w-full h-[2px] bg-[#C49658]" />
          <div className="w-full h-[3px] bg-[#EAD0A8]" />
          <div className="w-full h-[2px] bg-[#DFB47A]" />
          <div className="w-full h-[3px] bg-[#024552]" />
        </>
      )}
    </div>
  );
}
