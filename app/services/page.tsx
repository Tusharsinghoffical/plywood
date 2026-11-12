"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, MessageCircle, Hammer, Compass, Building, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import LayerDivider from "@/components/LayerDivider";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";
import { SERVICES } from "@/data/services";
import { BUSINESS } from "@/data/business";
import { Locale } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

export default function ServicesPage() {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  const openEnquiry = (serviceTitle: string) => {
    saveEnquiryDraft({ interestedIn: serviceTitle });
    setActivePanel("enquiry");
  };

  const getServiceIcon = (id: string) => {
    if (id === "carpentry") return <Hammer className="w-6 h-6 text-[#D6B58C]" />;
    if (id === "architectural-design") return <Compass className="w-6 h-6 text-[#D6B58C]" />;
    return <Building className="w-6 h-6 text-[#D6B58C]" />;
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1E2525] flex flex-col font-sans selection:bg-[#D6B58C] selection:text-[#003F40]">
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openEnquiry("Services")}
      />

      <main className="flex-1">
        {/* Header with Blueprint Grid motif */}
        <section className="bg-[#002F32] text-[#F8F5EF] py-14 lg:py-20 border-b border-[#D6B58C]/25 relative overflow-hidden">
          {/* Blueprint Grid background (Motif 4) */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#3A86C8 1px, transparent 1px), linear-gradient(90deg, #3A86C8 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#D6B58C] uppercase bg-[#003F40] px-3 py-1 rounded-full border border-[#D6B58C]/30 self-start">
                CRAFTSMANSHIP &amp; SPATIAL PLANNING
              </span>
              <PlydotcomWatermark variant="hero-badge" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white leading-tight">
              Woodworking &amp; Interior Services
            </h1>
            <p className="text-sm sm:text-base text-[#E2C7A3] max-w-2xl leading-relaxed">
              Bridging direct wholesale plywood supply with on-site carpentry precision, architectural layout drawings, and complete residential &amp; commercial interior coordination in Pune.
            </p>
          </div>
        </section>

        <LayerDivider />

        {/* Detailed Services Sections */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          {SERVICES.map((srv, idx) => (
            <div
              key={srv.id}
              id={srv.id}
              className="p-8 sm:p-10 rounded-3xl bg-white border border-[#D6B58C]/40 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden"
            >
              {/* Left Column: Visual representation */}
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#002F32] border border-[#D6B58C]/40 shadow-md">
                  <Image
                    src={srv.heroImage}
                    alt={srv.title}
                    fill
                    className={
                      srv.heroImage.includes("DSC_") || srv.heroImage.includes("WA0030")
                        ? "object-contain p-2 bg-[#00181A]"
                        : "object-cover"
                    }
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001F22] via-transparent to-transparent opacity-60" />
                  <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-2" />
                  <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-[#002F32]/90 border border-[#D6B58C]/40">
                    {getServiceIcon(srv.id)}
                  </div>
                </div>
              </div>

              {/* Right Column: Description, Scope & Deliverables */}
              <div className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-[#003F40] uppercase tracking-wider">
                    SERVICE 0{idx + 1} • PUNE
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#003F40]">
                    {srv.title}
                  </h2>
                  <p className="text-xs font-mono text-[#D6B58C] font-semibold">
                    {srv.subtitle}
                  </p>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed">
                  {srv.overview}
                </p>

                {/* Scope Points */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono font-bold text-[#003F40] uppercase">
                    Core Capabilities:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                    {srv.scopePoints.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#003F40] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deliverables */}
                <div className="p-3.5 rounded-xl bg-[#F8F5EF] border border-[#D6B58C]/30 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold text-[#003F40] uppercase">
                    Key Deliverables:
                  </span>
                  <ul className="text-xs text-gray-700 space-y-1">
                    {srv.deliverables.map((del, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="text-[#D6B58C] font-bold">›</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Action */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => openEnquiry(srv.enquiryPrefill)}
                    className="px-6 py-2.5 rounded-xl bg-[#003F40] text-[#D6B58C] hover:bg-[#002F32] hover:text-[#F8F5EF] font-bold text-xs font-mono transition-colors shadow-md"
                  >
                    Enquire {srv.enquiryPrefill}
                  </button>

                  <a
                    href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(
                      `Hello PLYDOTCOM, I am interested in discussing your ${srv.title} for a project in Pune.`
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

        {/* AI High-Thinking Advisor Callout */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#002F32] border border-[#D6B58C]/40 text-[#F8F5EF] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D6B58C]" />
                <span className="text-xs font-mono font-bold text-[#D6B58C] uppercase tracking-wider">
                  AI Architectural Advisor
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Need Complex Sheet Estimation or Plywood Grade Calculations?
              </h3>
              <p className="text-xs text-[#E2C7A3] leading-relaxed">
                Open our PLYDOTCOM Assistant and toggle the AI Advisor to get instant structural wood recommendations and sheet count approximations.
              </p>
            </div>
            <button
              onClick={() => setActivePanel("chat")}
              className="px-6 py-3 rounded-xl bg-[#D6B58C] text-[#003F40] font-bold text-xs font-mono hover:bg-[#E2C7A3] transition-colors shrink-0"
            >
              Open Assistant
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <SupportWidgets externalOpenPanel={activePanel} onPanelChange={setActivePanel} />
      <BackToTop />
    </div>
  );
}
