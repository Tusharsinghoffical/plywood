"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, MessageCircle, Hammer, Compass, Building, BotMessageSquare } from "lucide-react";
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
    if (id === "carpentry") return <Hammer className="w-6 h-6 text-[#035B6B]" />;
    if (id === "architectural-design") return <Compass className="w-6 h-6 text-[#035B6B]" />;
    return <Building className="w-6 h-6 text-[#035B6B]" />;
  };

  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BUSINESS.canonicalUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Carpentry & Interior Services",
        item: `${BUSINESS.canonicalUrl}/services`,
      },
    ],
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#0B2B33] flex flex-col font-sans selection:bg-[#DFB47A] selection:text-[#023842]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openEnquiry("Services")}
      />

      <main className="flex-1 overflow-x-clip">
        {/* Header with Blueprint Grid motif */}
        <section className="bg-gradient-to-b from-[#F5EFE6] to-[#FAF8F5] text-[#0B2B33] py-14 lg:py-20 border-b border-[#035B6B]/15 relative overflow-hidden">
          {/* Blueprint Grid background (Motif 4) */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(3, 91, 107, 0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(3, 91, 107, 0.16) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#035B6B] uppercase bg-white px-3 py-1 rounded-full border border-[#DFB47A]/55 shadow-xs self-start">
                CRAFTSMANSHIP &amp; SPATIAL PLANNING
              </span>
              <PlydotcomWatermark variant="hero-badge" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#0B2B33] leading-tight">
              Woodworking &amp; Interior Services
            </h1>
            <p className="text-sm sm:text-base text-[#3D555C] max-w-2xl leading-relaxed">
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
              className="p-5 sm:p-8 lg:p-10 rounded-3xl bg-white border border-[#035B6B]/18 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center relative overflow-hidden"
            >
              {/* Left Column: Visual representation */}
              <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div
                  className={`relative w-full mx-auto rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#035B6B]/15 shadow-sm ${
                    srv.aspectRatio === "2/3"
                      ? "max-w-[260px] sm:max-w-xs aspect-[2/3]"
                      : srv.aspectRatio === "16/9"
                      ? "aspect-[16/9]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={srv.heroImage}
                    alt={srv.title}
                    fill
                    className="object-contain p-2"
                    referrerPolicy="no-referrer"
                  />
                  <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-2" />
                  <div className="absolute top-3 left-3 p-2.5 rounded-xl bg-white/95 border border-[#DFB47A]/55 shadow-xs">
                    {getServiceIcon(srv.id)}
                  </div>
                </div>
              </div>

              {/* Right Column: Description, Scope & Deliverables */}
              <div className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-[#035B6B] uppercase tracking-wider">
                    SERVICE 0{idx + 1} • PUNE
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2B33]">
                    {srv.title}
                  </h2>
                  <p className="text-xs font-mono text-[#8F6832] font-semibold">
                    {srv.subtitle}
                  </p>
                </div>

                <p className="text-sm text-[#3D555C] leading-relaxed">
                  {srv.overview}
                </p>

                {/* Scope Points */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono font-bold text-[#035B6B] uppercase">
                    Core Capabilities:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#0B2B33]">
                    {srv.scopePoints.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#035B6B] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deliverables */}
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#035B6B]/15 space-y-1.5">
                  <span className="text-[11px] font-mono font-bold text-[#035B6B] uppercase">
                    Key Deliverables:
                  </span>
                  <ul className="text-xs text-[#3D555C] space-y-1">
                    {srv.deliverables.map((del, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="text-[#8F6832] font-bold">›</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Action */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => openEnquiry(srv.enquiryPrefill)}
                    className="px-6 py-2.5 rounded-xl bg-[#035B6B] text-[#DFB47A] hover:bg-[#024552] hover:text-[#FAF8F5] font-bold text-xs font-mono transition-colors shadow-md"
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

              {/* Full-Width Matched Wholesale Materials Used in This Service */}
              {srv.featuredMaterials && srv.featuredMaterials.length > 0 && (
                <div className="lg:col-span-12 lg:order-3 pt-6 border-t border-[#035B6B]/12 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[#035B6B] uppercase tracking-wider">
                      WHOLESALE PRODUCTS &amp; MATERIALS USED IN {srv.title.toUpperCase()}:
                    </span>
                    <Link
                      href="/products"
                      className="text-xs font-mono font-bold text-[#8F6832] hover:underline"
                    >
                      View All Specifications →
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {srv.featuredMaterials.map((mat, mIdx) => (
                      <div
                        key={mIdx}
                        onClick={() => openEnquiry(`${srv.title} — ${mat.name}`)}
                        className="rounded-2xl bg-[#FAF8F5] border border-[#035B6B]/15 overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-[#035B6B] hover:shadow-md transition-all"
                      >
                        <div className="relative aspect-[4/3] w-full bg-white overflow-hidden">
                          <Image
                            src={mat.image}
                            alt={mat.name}
                            fill
                            className="object-contain p-1.5 group-hover:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                          <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1" />
                        </div>
                        <div className="p-2.5 text-center border-t border-[#035B6B]/10">
                          <h4 className="text-xs font-bold text-[#0B2B33] group-hover:text-[#035B6B] leading-snug">
                            {mat.name}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Quick Help Desk Assistant Callout */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F5EFE6] border border-[#035B6B]/15 text-[#0B2B33] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2">
                <BotMessageSquare className="w-5 h-5 text-[#035B6B]" />
                <span className="text-xs font-mono font-bold text-[#035B6B] tracking-wider">
                  PLYDOTCOM Help Desk
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#0B2B33]">
                Need Quick Help with Materials, Services or Quotes?
              </h3>
              <p className="text-xs sm:text-sm text-[#3D555C] leading-relaxed">
                Open our PLYDOTCOM Assistant for instant product information, carpentry service details, Sus Gaon depot directions, or direct WhatsApp handoff.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePanel("chat")}
              className="px-6 py-3 rounded-xl bg-[#035B6B] text-[#FAF8F5] font-semibold text-xs hover:bg-[#024552] transition-colors shrink-0 whitespace-nowrap"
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
