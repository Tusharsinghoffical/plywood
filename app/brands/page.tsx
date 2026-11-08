"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, MessageCircle, ExternalLink, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import LayerDivider from "@/components/LayerDivider";
import { BRANDS } from "@/data/brands";
import { BUSINESS } from "@/data/business";
import { Locale } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

export default function BrandsPage() {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  const openEnquiry = (brandName: string) => {
    saveEnquiryDraft({ interestedIn: `${brandName} Plywood & Panels` });
    setActivePanel("enquiry");
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1E2525] flex flex-col font-sans selection:bg-[#D6B58C] selection:text-[#003F40]">
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openEnquiry("Authorised Brands")}
      />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#002F32] text-[#F8F5EF] py-14 lg:py-20 border-b border-[#D6B58C]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#D6B58C] uppercase bg-[#003F40] px-3 py-1 rounded-full border border-[#D6B58C]/30">
              DIRECT WHOLESALE DISTRIBUTION
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white leading-tight">
              Authorised Distributor Brands
            </h1>
            <p className="text-sm sm:text-base text-[#E2C7A3] max-w-2xl leading-relaxed">
              PLYDOTCOM lists these as its authorised distributor brands. Direct wholesale supply ensures 100% genuine core veneers, manufacturer warranty coverage, and consistent density standards.
            </p>
          </div>
        </section>

        <LayerDivider />

        {/* Brands Detail Showcase */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          {BRANDS.map((brand, idx) => (
            <div
              key={brand.id}
              className="p-8 sm:p-10 rounded-3xl bg-white border border-[#D6B58C]/40 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              {/* Brand Logo in original box with object-contain */}
              <div className="md:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#F8F5EF] border border-[#D6B58C]/30 h-44">
                <div className="relative w-48 h-20">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} Official Logo`}
                    fill
                    className="object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="mt-3 text-[11px] font-mono font-bold text-[#003F40] uppercase bg-[#D6B58C]/40 px-3 py-0.5 rounded-full">
                  {brand.badge}
                </span>
              </div>

              {/* Brand Details */}
              <div className="md:col-span-8 space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-serif font-bold text-[#003F40]">
                      {brand.name}
                    </h2>
                    <span className="text-xs font-mono text-[#D6B58C] font-semibold italic">
                      &ldquo;{brand.tagline}&rdquo;
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#003F40]/80">
                    Status: {brand.authorizedStatus}
                  </p>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed">
                  {brand.description}
                </p>

                {/* Specialties */}
                <div className="space-y-1.5">
                  <span className="text-xs font-mono font-bold text-[#003F40] uppercase">
                    Key Product Lines Available:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-800">
                    {brand.specialties.map((spec, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#003F40] shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 flex gap-3">
                  <button
                    onClick={() => openEnquiry(brand.name)}
                    className="px-5 py-2.5 rounded-xl bg-[#003F40] text-[#D6B58C] hover:bg-[#002F32] hover:text-white font-mono text-xs font-bold transition-colors shadow-md"
                  >
                    Request {brand.name} Rate Card
                  </button>
                  <a
                    href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(
                      `Hello PLYDOTCOM, I am enquiring about wholesale bulk rates for ${brand.name} products in Pune.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-[#128C7E] text-white hover:bg-[#0E6D62] text-xs font-medium flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Disclaimer Note */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="p-4 rounded-xl bg-[#002F32]/10 border border-[#002F32]/20 text-center text-xs font-mono text-gray-600">
            Note: All brand names, trademarks, certifications and logos (CenturyPly, ArchidPly, Greenply, Royale Touche) are property of their respective owners. PLYDOTCOM is an authorised distributor partner in Pune.
          </div>
        </section>
      </main>

      <Footer />
      <SupportWidgets externalOpenPanel={activePanel} onPanelChange={setActivePanel} />
      <BackToTop />
    </div>
  );
}
