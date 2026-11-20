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
    <div className="min-h-screen bg-[#FAF8F5] text-[#181411] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-xl w-full text-center space-y-6 p-8 sm:p-12 rounded-3xl bg-white border-2 border-[#D49B4B]/45 text-[#27211C] shadow-xl">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#8C5E30] uppercase bg-[#F4EEE5] px-3.5 py-1 rounded-full border border-[#D49B4B]/35 inline-block">
              404 • PAGE NOT FOUND
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#27211C]">
              Dimension Out of Range
            </h1>
            <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
              The page or material specification you are looking for does not exist or has been relocated within our catalog.
            </p>
          </div>

          <LayerDivider className="my-4" />

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="px-6 py-2.5 rounded-xl bg-[#D49B4B] text-[#27211C] font-bold text-xs font-mono hover:bg-[#E6C38E] transition-colors shadow-md flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/products"
              className="px-6 py-2.5 rounded-xl bg-[#F4EEE5] text-[#27211C] border border-[#D49B4B]/40 font-mono text-xs font-bold hover:bg-[#EFE6D8] transition-colors"
            >
              Browse Products
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-xl text-gray-600 hover:text-[#27211C] text-xs font-mono transition-colors"
            >
              Contact Depot
            </Link>
          </div>

          <p className="text-xs font-mono text-[#8C5E30] pt-4 border-t border-[#D49B4B]/20">
            Direct Trade Assistance: {BUSINESS.phones.primary.display} • Sus Gaon, Pune
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
