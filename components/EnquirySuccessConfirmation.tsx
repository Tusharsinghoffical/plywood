"use client";

import React from "react";
import { MessageCircle, ExternalLink, RotateCcw, Check, Sparkles, Clock, ShieldCheck } from "lucide-react";

interface EnquirySuccessConfirmationProps {
  theme?: "light" | "dark";
  whatsappUrl?: string;
  fullName?: string;
  phone?: string;
  category?: string;
  onReset: () => void;
  onClose?: () => void;
}

export default function EnquirySuccessConfirmation({
  theme = "light",
  whatsappUrl,
  fullName,
  phone,
  category,
  onReset,
  onClose,
}: EnquirySuccessConfirmationProps) {
  const isDark = theme === "dark";

  return (
    <div className={`space-y-6 text-center py-6 px-4 animate-success-pop ${isDark ? "text-white" : "text-[#0B2B33]"}`}>
      {/* Animated Lottie-style SVG Checkmark */}
      <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
        {/* Pulsing ring background */}
        <div
          className={`absolute inset-0 rounded-full animate-pulse-ring ${
            isDark ? "bg-[#128C7E]/40" : "bg-[#128C7E]/20"
          }`}
        />

        {/* Vector SVG with stroke drawing animation */}
        <svg
          className="w-20 h-20 relative z-10 drop-shadow-md"
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background circle */}
          <circle
            cx="28"
            cy="28"
            r="26"
            className={`${isDark ? "stroke-[#DFB47A]/40" : "stroke-[#128C7E]/20"}`}
            strokeWidth="3"
          />
          {/* Animated active circle */}
          <circle
            cx="28"
            cy="28"
            r="26"
            className="animate-checkmark-circle stroke-[#128C7E]"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Animated checkmark path */}
          <path
            d="M17 29L24.5 36.5L39 19.5"
            className="animate-checkmark-check stroke-[#128C7E]"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Decorative sparkles */}
        <div className="absolute -top-1 -right-1 text-[#DFB47A] animate-pulse">
          <Sparkles className="w-5 h-5 fill-current" />
        </div>
      </div>

      {/* Main Headline */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-mono font-bold tracking-widest text-[#DFB47A] bg-[#035B6B] px-3 py-0.5 rounded-full uppercase inline-block">
          QUOTATION DISPATCH READY
        </span>
        <h4 className={`text-xl sm:text-2xl font-serif font-black ${isDark ? "text-white" : "text-[#0B2B33]"}`}>
          Enquiry Successfully Prepared!
        </h4>
        <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto ${isDark ? "text-[#EAD0A8]" : "text-[#3D555C]"}`}>
          Your material specification has been structured for direct review by our Sus Gaon trade counter.
        </p>
      </div>

      {/* Structured Summary Pill */}
      {(fullName || phone || category) && (
        <div
          className={`p-3.5 rounded-2xl max-w-md mx-auto text-left text-xs font-mono space-y-1.5 border ${
            isDark
              ? "bg-[#024552] border-[#DFB47A]/35 text-white/90"
              : "bg-[#FAF8F5] border-[#035B6B]/20 text-[#0B2B33]"
          }`}
        >
          <div className={`flex items-center justify-between border-b pb-1 border-current/10 text-[10px] uppercase font-bold ${isDark ? "text-[#DFB47A]" : "text-[#8F6832]"}`}>
            <span>Enquiry Overview</span>
            <span className="flex items-center gap-1 text-[#128C7E]">
              <ShieldCheck className="w-3 h-3" />
              Verified Spec
            </span>
          </div>
          {fullName && (
            <div className="flex justify-between">
              <span className={isDark ? "text-white/70" : "text-[#4A6269]"}>Contact:</span>
              <span className="font-bold text-current">{fullName} {phone ? `(${phone})` : ""}</span>
            </div>
          )}
          {category && (
            <div className="flex justify-between">
              <span className={isDark ? "text-white/70" : "text-[#4A6269]"}>Requirement:</span>
              <span className="font-bold text-current">{category}</span>
            </div>
          )}
        </div>
      )}

      {/* Direct WhatsApp Callout */}
      <div className="space-y-2 max-w-md mx-auto">
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#128C7E] hover:bg-[#0E6D62] text-white font-bold text-sm shadow-lg transition-all active:scale-95 group"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Open in WhatsApp &amp; Send</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        ) : null}

        <p className={`text-[11px] font-mono flex items-center justify-center gap-1.5 ${isDark ? "text-[#EAD0A8]/85" : "text-[#4A6269]"}`}>
          <Clock className={`w-3.5 h-3.5 ${isDark ? "text-[#DFB47A]" : "text-[#8F6832]"}`} />
          <span>Sus Gaon depot typical response: 15–30 mins during trade hours</span>
        </p>
      </div>

      {/* Action Buttons */}
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={onReset}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-colors border ${
            isDark
              ? "bg-[#024552] text-[#DFB47A] border-[#DFB47A]/40 hover:bg-[#023842]"
              : "bg-white text-[#035B6B] border-[#035B6B]/30 hover:bg-[#F5EFE6]"
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Submit Another Requirement</span>
        </button>

        {onClose && (
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#DFB47A] text-[#023842] text-xs font-bold font-mono hover:bg-[#EAD0A8] transition-colors"
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
}
