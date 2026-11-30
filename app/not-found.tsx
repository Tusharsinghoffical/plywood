"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Home, Search, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LayerDivider from "@/components/LayerDivider";
import { BUSINESS } from "@/data/business";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#0B2B33] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-xl w-full text-center space-y-6 p-8 sm:p-12 rounded-3xl bg-white border-2 border-[#DFB47A]/60 text-[#0B2B33] shadow-xl">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#035B6B] uppercase bg-[#F5EFE6] px-3.5 py-1 rounded-full border border-[#DFB47A]/50 inline-block">
              404 • PAGE NOT FOUND
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#0B2B33]">
              Dimension Out of Range
            </h1>
            <p className="text-sm text-[#3D555C] max-w-md mx-auto leading-relaxed">
              The page or material specification you are looking for does not exist or has been relocated within our catalog.
            </p>
          </div>

          <LayerDivider className="my-4" />

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="px-6 py-2.5 rounded-xl bg-[#DFB47A] text-[#023842] font-bold text-xs font-mono hover:bg-[#EAD0A8] transition-colors shadow-md flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/products"
              className="px-6 py-2.5 rounded-xl bg-[#035B6B] text-[#FAF8F5] font-mono text-xs font-bold hover:bg-[#024552] transition-colors"
            >
              Browse Products
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-xl text-[#035B6B] hover:text-[#8F6832] text-xs font-mono font-semibold transition-colors"
            >
              Contact Depot
            </Link>
          </div>

          <p className="text-xs font-mono text-[#035B6B] pt-4 border-t border-[#035B6B]/15">
            Direct Trade Assistance: {BUSINESS.phones.primary.display} • Sus Gaon, Pune
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
