"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import { BUSINESS } from "@/data/business";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
    if (
      typeof window !== "undefined" &&
      (error?.name === "ChunkLoadError" || error?.message?.includes("ChunkLoadError"))
    ) {
      const reloadKey = "chunk_error_reload_" + (error.digest || "latest");
      if (!sessionStorage.getItem(reloadKey)) {
        sessionStorage.setItem(reloadKey, "true");
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#181411] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-3xl bg-white border-2 border-[#D49B4B]/45 text-[#27211C] shadow-xl">
        <div className="inline-flex p-3 rounded-2xl bg-[#F4EEE5] border border-[#D49B4B]/40 text-[#8C5E30]">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-serif font-bold text-[#27211C]">Something went wrong</h1>
          <p className="text-sm text-gray-600 leading-relaxed">
            We encountered an unexpected error while preparing this view. You can retry or return to our homepage.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-xl bg-[#D49B4B] text-[#27211C] font-bold text-xs font-mono hover:bg-[#E6C38E] transition-colors shadow-md flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-[#F4EEE5] text-[#27211C] border border-[#D49B4B]/40 font-mono text-xs font-bold hover:bg-[#EFE6D8] transition-colors flex items-center gap-2"
          >
            <Home className="w-4 h-4 text-[#8C5E30]" />
            <span>Return Home</span>
          </Link>
        </div>

        <p className="text-xs font-mono text-[#8C5E30] pt-4 border-t border-[#D49B4B]/20">
          Need immediate material rates? Call {BUSINESS.phones.primary.display}
        </p>
      </div>
    </div>
  );
}
