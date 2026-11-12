"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Award, Sparkles } from "lucide-react";

export type WatermarkVariant =
  | "watermark"    // Compact floating glassmorphism pill for image corners
  | "stamp"        // Minimal corner seal for image thumbnails
  | "hero-badge"   // Premium header badge for hero sections
  | "banner"       // Authoritative banner for modals & material showcases
  | "overlay";     // Diagonal or bottom-docked translucent authenticity watermark

interface PlydotcomWatermarkProps {
  variant?: WatermarkVariant;
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left" | "center" | "inline";
  className?: string;
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  subtitleText?: string;
}

export default function PlydotcomWatermark({
  variant = "watermark",
  position = "bottom-right",
  className = "",
  size = "md",
  showSubtitle = true,
  subtitleText = "WHOLESALE PLYWOOD • PUNE",
}: PlydotcomWatermarkProps) {
  const logoSrc = "/assets/aistudio/file_00000000f38c82118b091ee25a335375_a48a552e.png";

  // Position classes when used inside relative image containers
  const positionClasses = {
    "bottom-right": "absolute bottom-3 right-3",
    "bottom-left": "absolute bottom-3 left-3",
    "top-right": "absolute top-3 right-3",
    "top-left": "absolute top-3 left-3",
    "center": "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    "inline": "relative",
  }[position];

  // 1. Minimal Corner Stamp (ideal for gallery cards & product thumbnails)
  if (variant === "stamp") {
    return (
      <div
        className={`${positionClasses} z-10 pointer-events-none flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#00181A]/85 backdrop-blur-md border border-[#D6B58C]/40 text-[#D6B58C] shadow-md ${className}`}
        title="PLYDOTCOM Verified Wholesale Material"
      >
        <div className="relative w-7 h-3.5 aspect-[2/1] shrink-0">
          <Image
            src={logoSrc}
            alt="PLYDOTCOM"
            fill
            className="object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-[#E2C7A3]">
          PLYDOTCOM
        </span>
      </div>
    );
  }

  // 2. Compact Floating Watermark (ideal for Lightbox, Hero carousels, Modal previews)
  if (variant === "watermark") {
    const sizeMap = {
      sm: { logoW: "w-8 h-4", text: "text-[9px]", sub: "text-[7px]", py: "py-0.5 px-2" },
      md: { logoW: "w-12 h-6", text: "text-[11px]", sub: "text-[8px]", py: "py-1 px-2.5" },
      lg: { logoW: "w-16 h-8", text: "text-xs", sub: "text-[9px]", py: "py-1.5 px-3.5" },
    }[size];

    return (
      <div
        className={`${positionClasses} z-20 pointer-events-none flex items-center gap-2 rounded-lg bg-[#001F22]/90 backdrop-blur-md border border-[#D6B58C]/50 shadow-xl ${sizeMap.py} ${className}`}
      >
        <div className={`relative ${sizeMap.logoW} aspect-[2/1] shrink-0`}>
          <Image
            src={logoSrc}
            alt="PLYDOTCOM Wholesale Plywood"
            fill
            className="object-contain drop-shadow"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col border-l border-[#D6B58C]/30 pl-2">
          <span className={`font-serif font-black tracking-wider text-white ${sizeMap.text} leading-none`}>
            PLYDOTCOM
          </span>
          {showSubtitle && (
            <span className={`font-mono text-[#D6B58C] uppercase tracking-widest font-semibold mt-0.5 leading-none ${sizeMap.sub}`}>
              {subtitleText}
            </span>
          )}
        </div>
      </div>
    );
  }

  // 3. Hero Badge (prominent, authoritative verification for page hero sections)
  if (variant === "hero-badge") {
    return (
      <div
        className={`inline-flex items-center gap-3.5 p-2 pr-4 rounded-2xl bg-[#00181A]/90 backdrop-blur-md border border-[#D6B58C]/40 shadow-xl text-left ${className}`}
      >
        <div className="relative w-16 sm:w-20 h-8 sm:h-10 aspect-[2/1] shrink-0 bg-[#002F32]/60 rounded-lg p-1 border border-[#D6B58C]/30">
          <Image
            src={logoSrc}
            alt="PLYDOTCOM Official Brand"
            fill
            className="object-contain"
            priority
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5">
            <span className="font-serif font-black tracking-wider text-white text-xs sm:text-sm">
              PLYDOTCOM
            </span>
            <span className="inline-flex items-center gap-0.5 text-[9px] font-mono font-bold text-[#003F40] bg-[#D6B58C] px-1.5 py-0.2 rounded-full">
              <ShieldCheck className="w-2.5 h-2.5 text-[#003F40]" />
              VERIFIED
            </span>
          </div>
          <span className="text-[10px] sm:text-[11px] font-mono text-[#E2C7A3] font-medium tracking-tight">
            Authorised Wholesale Depot • Sus Gaon, Pune
          </span>
        </div>
      </div>
    );
  }

  // 4. Authoritative Banner (for material showcases, detail drawers & rate cards)
  if (variant === "banner") {
    return (
      <div
        className={`flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-[#001F22] via-[#002F32] to-[#00181A] border border-[#D6B58C]/40 shadow-md ${className}`}
      >
        <div className="flex items-center gap-3">
          <div className="relative w-14 sm:w-16 h-7 sm:h-8 aspect-[2/1] shrink-0">
            <Image
              src={logoSrc}
              alt="PLYDOTCOM Logo"
              fill
              className="object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-serif font-black text-white">
                PLYDOTCOM WHOLESALE SPECIFICATION
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#D6B58C]" />
            </div>
            <p className="text-[11px] font-mono text-[#D6B58C]">
              Direct Factory Allocation • IS:710 Marine &amp; Calibrated Interior Panels
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="text-[10px] font-mono bg-[#003F40] text-[#E2C7A3] px-2.5 py-1 rounded border border-[#D6B58C]/30 whitespace-nowrap">
            Sus-Pashan Road Depot
          </span>
        </div>
      </div>
    );
  }

  // 5. Translucent Authenticity Overlay (subtle background/corner watermark)
  return (
    <div
      className={`${positionClasses} z-10 pointer-events-none select-none opacity-40 hover:opacity-80 transition-opacity ${className}`}
    >
      <div className="relative w-24 h-12 aspect-[2/1]">
        <Image
          src={logoSrc}
          alt="PLYDOTCOM Watermark"
          fill
          className="object-contain drop-shadow-md"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
