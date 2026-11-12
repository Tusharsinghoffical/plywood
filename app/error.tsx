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
    <div className="min-h-screen bg-[#F8F5EF] text-[#1E2525] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-3xl bg-[#002F32] border-2 border-[#D6B58C]/40 text-[#F8F5EF] shadow-2xl">
        <div className="inline-flex p-3 rounded-2xl bg-[#003F40] border border-[#D6B58C]/30 text-[#D6B58C]">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-serif font-bold text-white">Something went wrong</h1>
          <p className="text-sm text-[#E2C7A3] leading-relaxed">
            We encountered an unexpected error while preparing this view. You can retry or return to our homepage.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-xl bg-[#D6B58C] text-[#003F40] font-bold text-xs font-mono hover:bg-[#E2C7A3] transition-colors shadow-md flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-[#003F40] text-[#D6B58C] border border-[#D6B58C]/40 font-mono text-xs font-bold hover:bg-[#001F22] transition-colors flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
        </div>

        <p className="text-xs font-mono text-[#D6B58C]/80 pt-4 border-t border-[#D6B58C]/20">
          Need immediate material rates? Call {BUSINESS.phones.primary.display}
        </p>
      </div>
    </div>
  );
}
