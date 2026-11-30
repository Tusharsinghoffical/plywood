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
    <div className="min-h-screen bg-[#FAF8F5] text-[#0B2B33] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-3xl bg-white border-2 border-[#DFB47A]/60 text-[#0B2B33] shadow-xl">
        <div className="inline-flex p-3 rounded-2xl bg-[#F5EFE6] border border-[#DFB47A]/50 text-[#035B6B]">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-serif font-bold text-[#0B2B33]">Something went wrong</h1>
          <p className="text-sm text-[#3D555C] leading-relaxed">
            We encountered an unexpected error while preparing this view. You can retry or return to our homepage.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-xl bg-[#DFB47A] text-[#023842] font-bold text-xs font-mono hover:bg-[#EAD0A8] transition-colors shadow-md flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-[#035B6B] text-[#FAF8F5] font-mono text-xs font-bold hover:bg-[#024552] transition-colors flex items-center gap-2"
          >
            <Home className="w-4 h-4 text-[#DFB47A]" />
            <span>Return Home</span>
          </Link>
        </div>

        <p className="text-xs font-mono text-[#035B6B] pt-4 border-t border-[#035B6B]/15">
          Need immediate material rates? Call {BUSINESS.phones.primary.display}
        </p>
      </div>
    </div>
  );
}
