"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, ClipboardList, Phone } from "lucide-react";

interface MobileBottomNavProps {
  enquiryCount: number;
  isEnquiryOpen: boolean;
  onOpenEnquiryList: () => void;
}

export default function MobileBottomNav({
  enquiryCount,
  isEnquiryOpen,
  onOpenEnquiryList,
}: MobileBottomNavProps) {
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isProducts = pathname.startsWith("/products");
  const isContact = pathname.startsWith("/contact");

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#181411]/95 backdrop-blur-md border-t border-[#D49B4B]/30 shadow-[0_-6px_24px_rgba(0,0,0,0.28)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
            isHome && !isEnquiryOpen
              ? "text-[#E6C38E] font-bold"
              : "text-[#C4B8AA] hover:text-[#FAF8F5]"
          }`}
        >
          <span
            className={`p-1.5 rounded-full transition-colors ${
              isHome && !isEnquiryOpen ? "bg-[#2D251E] text-[#E6C38E]" : ""
            }`}
          >
            <Home className="w-4 h-4" />
          </span>
          <span>Home</span>
        </Link>

        <Link
          href="/products"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
            isProducts && !isEnquiryOpen
              ? "text-[#E6C38E] font-bold"
              : "text-[#C4B8AA] hover:text-[#FAF8F5]"
          }`}
        >
          <span
            className={`p-1.5 rounded-full transition-colors ${
              isProducts && !isEnquiryOpen ? "bg-[#2D251E] text-[#E6C38E]" : ""
            }`}
          >
            <Package className="w-4 h-4" />
          </span>
          <span>Products</span>
        </Link>

        <button
          type="button"
          onClick={onOpenEnquiryList}
          aria-label={`Open Enquiry List (${enquiryCount} items)`}
          className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
            isEnquiryOpen
              ? "text-[#E6C38E] font-bold"
              : "text-[#C4B8AA] hover:text-[#FAF8F5]"
          }`}
        >
          <span
            className={`relative p-1.5 rounded-full transition-colors ${
              isEnquiryOpen ? "bg-[#2D251E] text-[#E6C38E]" : ""
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            {enquiryCount > 0 && (
              <span className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D49B4B] text-[#181411] text-[10px] font-mono font-extrabold flex items-center justify-center shadow-xs border border-[#181411]">
                {enquiryCount > 99 ? "99+" : enquiryCount}
              </span>
            )}
          </span>
          <span>Enquiry List</span>
        </button>

        <Link
          href="/contact"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
            isContact && !isEnquiryOpen
              ? "text-[#E6C38E] font-bold"
              : "text-[#C4B8AA] hover:text-[#FAF8F5]"
          }`}
        >
          <span
            className={`p-1.5 rounded-full transition-colors ${
              isContact && !isEnquiryOpen ? "bg-[#2D251E] text-[#E6C38E]" : ""
            }`}
          >
            <Phone className="w-4 h-4" />
          </span>
          <span>Contact</span>
        </Link>
      </div>
    </nav>
  );
}
