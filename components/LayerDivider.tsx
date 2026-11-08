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
          <div className="w-full h-[3px] bg-[#003F40]" />
          <div className="w-full h-[2px] bg-[#D6B58C]" />
          <div className="w-full h-[3px] bg-[#E2C7A3]" />
          <div className="w-full h-[2px] bg-[#C9A57A]" />
          <div className="w-full h-[3px] bg-[#A67C52]" />
        </>
      ) : (
        <>
          <div className="w-full h-[3px] bg-[#A67C52]" />
          <div className="w-full h-[2px] bg-[#C9A57A]" />
          <div className="w-full h-[3px] bg-[#E2C7A3]" />
          <div className="w-full h-[2px] bg-[#D6B58C]" />
          <div className="w-full h-[3px] bg-[#003F40]" />
        </>
      )}
    </div>
  );
}
