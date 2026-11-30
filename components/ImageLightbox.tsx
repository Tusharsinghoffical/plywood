"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryItem } from "@/data/gallery";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";

export interface ImageLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export default function ImageLightbox({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev = true,
  hasNext = true,
}: ImageLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#022930]/85 backdrop-blur-md p-3 sm:p-4 animate-in fade-in duration-200"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        aria-label="Close Lightbox"
        className="absolute top-3 right-3 sm:top-4 sm:right-4 z-50 p-2 sm:p-2.5 rounded-full bg-white/95 text-[#035B6B] border border-[#DFB47A]/50 hover:bg-[#F5EFE6] shadow-md transition-colors"
      >
        <X className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Prev Button */}
      {hasPrev && (
        <button
          onClick={onPrev}
          aria-label="Previous Image"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-50 p-2 sm:p-3 rounded-full bg-white/95 text-[#035B6B] border border-[#DFB47A]/50 hover:bg-[#F5EFE6] shadow-md transition-colors"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Next Button */}
      {hasNext && (
        <button
          onClick={onNext}
          aria-label="Next Image"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-50 p-2 sm:p-3 rounded-full bg-white/95 text-[#035B6B] border border-[#DFB47A]/50 hover:bg-[#F5EFE6] shadow-md transition-colors"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Image Container */}
      <div className="relative max-w-5xl max-h-[88dvh] w-full flex flex-col items-center bg-white rounded-2xl p-3 sm:p-4 border border-[#DFB47A]/45 shadow-2xl">
        <div className="relative w-full h-[52dvh] sm:h-[64dvh] lg:h-[68dvh] rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#035B6B]/15">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-contain"
            priority
            referrerPolicy="no-referrer"
          />
          {/* Branded Watermark Component */}
          <PlydotcomWatermark variant="watermark" size="md" position="bottom-right" className="m-2" />
        </div>

        {/* Caption */}
        <div className="mt-3 text-center max-w-2xl px-4 pb-1">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#8F6832] bg-[#F5EFE6] border border-[#DFB47A]/40 px-2.5 py-0.5 rounded-full font-bold">
            {item.category}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-[#0B2B33] mt-1.5">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#4A6269] mt-0.5 leading-relaxed">
            {item.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
