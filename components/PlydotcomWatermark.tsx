"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Sparkles } from "lucide-react";

export type WatermarkVariant =
  | "watermark"
  | "stamp"
  | "hero-badge"
  | "banner"
  | "overlay";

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

  const positionClasses = {
    "bottom-right": "absolute bottom-3 right-3",
    "bottom-left": "absolute bottom-3 left-3",
    "top-right": "absolute top-3 right-3",
    "top-left": "absolute top-3 left-3",
    "center": "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    "inline": "relative",
  }[position];

  // 1. Minimal Corner Stamp
  if (variant === "stamp") {
    return (
      <div
        className={`${positionClasses} z-10 pointer-events-none flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/92 backdrop-blur-md border border-[#DFB47A]/50 text-[#0B2B33] shadow-sm ${className}`}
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
        <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-[#035B6B]">
          PLYDOTCOM
        </span>
      </div>
    );
  }

  // 2. Compact Floating Watermark
  if (variant === "watermark") {
    const sizeMap = {
      sm: { logoW: "w-8 h-4", text: "text-[9px]", sub: "text-[7px]", py: "py-0.5 px-2" },
      md: { logoW: "w-12 h-6", text: "text-[11px]", sub: "text-[8px]", py: "py-1 px-2.5" },
      lg: { logoW: "w-16 h-8", text: "text-xs", sub: "text-[9px]", py: "py-1.5 px-3.5" },
    }[size];

    return (
      <div
        className={`${positionClasses} z-20 pointer-events-none flex items-center gap-2 rounded-lg bg-white/92 backdrop-blur-md border border-[#DFB47A]/55 shadow-md ${sizeMap.py} ${className}`}
      >
        <div className={`relative ${sizeMap.logoW} aspect-[2/1] shrink-0`}>
          <Image
            src={logoSrc}
            alt="PLYDOTCOM Wholesale Plywood"
            fill
            className="object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col border-l border-[#035B6B]/20 pl-2">
          <span className={`font-serif font-black tracking-wider text-[#035B6B] ${sizeMap.text} leading-none`}>
            PLYDOTCOM
          </span>
          {showSubtitle && (
            <span className={`font-mono text-[#8F6832] uppercase tracking-widest font-semibold mt-0.5 leading-none ${sizeMap.sub}`}>
              {subtitleText}
            </span>
          )}
        </div>
      </div>
    );
  }

  // 3. Hero Badge (light architectural badge)
  if (variant === "hero-badge") {
    return (
      <div
        className={`inline-flex items-center gap-3 p-2 pr-4 rounded-2xl bg-white border border-[#035B6B]/20 shadow-sm text-left ${className}`}
      >
        <div className="relative w-16 sm:w-20 h-8 sm:h-10 aspect-[2/1] shrink-0 bg-[#FAF8F5] rounded-lg p-1 border border-[#DFB47A]/35">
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
            <span className="font-serif font-black tracking-wider text-[#035B6B] text-xs sm:text-sm">
              PLYDOTCOM
            </span>
            <span className="inline-flex items-center gap-0.5 text-[9px] font-mono font-bold text-[#035B6B] bg-[#DFB47A]/30 border border-[#DFB47A]/55 px-1.5 py-0.5 rounded-full">
              <ShieldCheck className="w-2.5 h-2.5 text-[#035B6B]" />
              VERIFIED
            </span>
          </div>
          <span className="text-[10px] sm:text-[11px] font-mono text-[#3D555C] font-medium tracking-tight">
            Authorised Wholesale Depot • Sus Gaon, Pune
          </span>
        </div>
      </div>
    );
  }

  // 4. Authoritative Banner
  if (variant === "banner") {
    return (
      <div
        className={`flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#035B6B]/20 shadow-sm ${className}`}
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
              <span className="text-xs sm:text-sm font-serif font-black text-[#0B2B33]">
                PLYDOTCOM WHOLESALE SPECIFICATION
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#8F6832]" />
            </div>
            <p className="text-[11px] font-mono text-[#8F6832]">
              Direct Factory Allocation • IS:710 Marine &amp; Calibrated Interior Panels
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="text-[10px] font-mono bg-[#F5EFE6] text-[#035B6B] font-semibold px-2.5 py-1 rounded border border-[#DFB47A]/45 whitespace-nowrap">
            Sus-Pashan Road Depot
          </span>
        </div>
      </div>
    );
  }

  // 5. Translucent Authenticity Overlay
  return (
    <div
      className={`${positionClasses} z-10 pointer-events-none select-none opacity-45 hover:opacity-80 transition-opacity ${className}`}
    >
      <div className="relative w-24 h-12 aspect-[2/1]">
        <Image
          src={logoSrc}
          alt="PLYDOTCOM Watermark"
          fill
          className="object-contain drop-shadow-sm"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
