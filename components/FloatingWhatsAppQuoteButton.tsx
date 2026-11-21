"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { BUSINESS } from "@/data/business";

const WHOLESALE_QUOTE_MESSAGE = encodeURIComponent(
  "Hello PLYDOTCOM, I am visiting your website and would like to request a wholesale quote for plywood, laminates, and interior materials."
);

export default function FloatingWhatsAppQuoteButton() {
  const whatsappHref = `https://wa.me/${BUSINESS.phones.primary.clean}?text=${WHOLESALE_QUOTE_MESSAGE}`;

  return (
    <div className="fixed bottom-[136px] right-4 md:bottom-[84px] md:right-6 z-40">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp for wholesale quotes"
        title="Chat on WhatsApp for wholesale quotes"
        className="group inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:w-auto sm:px-4 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white border border-white/60 shadow-[0_10px_28px_rgba(18,140,126,0.38)] hover:shadow-[0_14px_32px_rgba(18,140,126,0.52)] hover:-translate-y-0.5 hover:scale-[1.03] active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-5 h-5 fill-current shrink-0 transition-transform duration-200 group-hover:scale-110" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
          Wholesale Quote
        </span>
      </a>
    </div>
  );
}
