"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, MessageCircle, ExternalLink, ShieldCheck, PhoneCall, ChevronDown, Sparkles, Layers, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import LayerDivider from "@/components/LayerDivider";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";
import { BRANDS, CENTURYPLY_PRODUCTS, CENTURYPLY_FAQS } from "@/data/brands";
import { BUSINESS } from "@/data/business";
import { Locale } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

export default function BrandsPage() {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const openEnquiry = (brandName: string) => {
    saveEnquiryDraft({ interestedIn: `${brandName} Plywood & Panels` });
    setActivePanel("enquiry");
  };

  const brandsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
            name: "Authorised Distributor Brands",
            item: `${BUSINESS.canonicalUrl}/brands`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: CENTURYPLY_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#0B2B33] flex flex-col font-sans selection:bg-[#DFB47A] selection:text-[#023842]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brandsJsonLd) }}
      />
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openEnquiry("Authorised Brands")}
      />

      <main className="flex-1 overflow-x-clip">
        {/* Header */}
        <section className="bg-gradient-to-b from-[#F5EFE6] to-[#FAF8F5] text-[#0B2B33] py-14 lg:py-20 border-b border-[#035B6B]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#035B6B] uppercase bg-white px-3 py-1 rounded-full border border-[#DFB47A]/55 shadow-xs">
                  DIRECT WHOLESALE DISTRIBUTION
                </span>
                <span className="text-xs font-mono text-[#4A6269] hidden sm:inline-block">
                  PUNE DEPOT
                </span>
              </div>
              <PlydotcomWatermark variant="hero-badge" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#0B2B33] leading-tight">
              Authorised Distributor Brands
            </h1>
            <p className="text-sm sm:text-base text-[#3D555C] max-w-2xl leading-relaxed">
              PLYDOTCOM lists CenturyPly, ArchidPly, Greenply, Royale Touche, and Recold Ply as its authorised distributor brands. Direct wholesale supply ensures 100% genuine core veneers, manufacturer warranty coverage, and verified factory batch codes.
            </p>
          </div>
        </section>

        <LayerDivider />

        {/* Official Distributor Network Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="rounded-3xl overflow-hidden border-2 border-[#DFB47A]/55 bg-white shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 relative aspect-[5/3] w-full bg-[#FAF8F5]">
                <Image
                  src="/assets/aistudio/IMG-20261116-WA0097_0e21773d.jpg"
                  alt="PLYDOTCOM Official Authorised Distributor Banner — CenturyPly, ArchidPly, Greenply, Royale Touche, Luminass Ply & Recold Ply"
                  fill
                  className="object-contain p-2"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8 space-y-3 text-[#0B2B33]">
                <span className="text-[11px] font-mono font-bold text-[#035B6B] uppercase bg-[#F5EFE6] px-3 py-1 rounded-full border border-[#DFB47A]/50 inline-block">
                  VERIFIED BRAND NETWORK
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B2B33]">
                  Factory-Direct Wholesale Across Leading Timber &amp; Laminate Brands
                </h2>
                <p className="text-xs sm:text-sm text-[#3D555C] leading-relaxed">
                  Direct distribution across CenturyPly, ArchidPly, Greenply, Royale Touche, Luminass Ply, and Recold Ply — backed by manufacturer warranties and Sus Gaon depot dispatch.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Brand Summary Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          {BRANDS.map((brand) => (
            <div
              key={brand.id}
              id={brand.id}
              className="p-5 sm:p-8 lg:p-10 rounded-3xl bg-white border border-[#035B6B]/18 shadow-md grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center"
            >
              {/* Brand Logo in original box with object-contain */}
              <div className="md:col-span-4 flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] border border-[#035B6B]/12 min-h-[11rem]">
                <div
                  className={`w-full max-w-[13rem] h-24 flex items-center justify-center rounded-xl px-4 py-2 ${
                    brand.darkLogoBg ? "bg-[#024552]" : "bg-white border border-[#035B6B]/12"
                  }`}
                >
                  <div className="relative w-40 sm:w-44 h-16">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} Official Logo`}
                      fill
                      className="object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <span className="mt-3 text-[11px] font-mono font-bold text-[#035B6B] uppercase bg-[#F5EFE6] border border-[#DFB47A]/50 px-3 py-0.5 rounded-full">
                  {brand.badge}
                </span>
              </div>

              {/* Brand Details */}
              <div className="md:col-span-8 space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl font-serif font-bold text-[#0B2B33]">
                      {brand.name}
                    </h2>
                    <span className="text-xs font-mono text-[#8F6832] font-semibold italic">
                      &ldquo;{brand.tagline}&rdquo;
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#035B6B]/85">
                    Status: {brand.authorizedStatus}
                  </p>
                </div>

                <p className="text-sm text-[#3D555C] leading-relaxed">
                  {brand.description}
                </p>

                {/* Specialties */}
                <div className="space-y-1.5">
                  <span className="text-xs font-mono font-bold text-[#035B6B] uppercase">
                    Key Product Lines Available:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#0B2B33]">
                    {brand.specialties.map((spec, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#035B6B] shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 flex flex-wrap gap-3">
                  <button
                    onClick={() => openEnquiry(brand.name)}
                    className="px-5 py-2.5 rounded-xl bg-[#035B6B] text-[#DFB47A] hover:bg-[#024552] hover:text-white font-mono text-xs font-bold transition-colors shadow-md"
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

              {/* Featured Product Showcase for Each Brand */}
              {brand.featuredProducts && brand.featuredProducts.length > 0 && (
                <div className="md:col-span-12 pt-6 border-t border-[#035B6B]/12 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#035B6B] uppercase tracking-wider">
                      FEATURED {brand.name.toUpperCase()} &amp; ASSOCIATED PRODUCT LINES:
                    </span>
                    <Link
                      href="/products"
                      className="text-xs font-mono font-bold text-[#8F6832] hover:underline"
                    >
                      View in Catalog →
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {brand.featuredProducts.map((fp, fpIdx) => (
                      <div
                        key={fpIdx}
                        onClick={() => openEnquiry(`${brand.name} — ${fp.name}`)}
                        className="rounded-2xl bg-[#FAF8F5] border border-[#035B6B]/15 overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-[#035B6B] hover:shadow-md transition-all"
                      >
                        <div className="relative aspect-[4/3] w-full bg-white overflow-hidden">
                          <Image
                            src={fp.image}
                            alt={fp.name}
                            fill
                            className="object-contain p-1.5 group-hover:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                          <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1" />
                        </div>
                        <div className="p-2.5 text-center border-t border-[#035B6B]/10">
                          <h4 className="text-xs font-bold text-[#0B2B33] group-hover:text-[#035B6B] leading-snug">
                            {fp.name}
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

        {/* ======================================================== */}
        {/* DEEP DIVE: CENTURYPLY AUTHORISED PRODUCT RANGE & KNOWLEDGE */}
        {/* ======================================================== */}
        <section className="bg-[#F5EFE6] text-[#0B2B33] py-16 lg:py-20 border-y border-[#035B6B]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Century Header Banner */}
            <div className="p-8 rounded-3xl bg-white border-2 border-[#DFB47A]/55 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#035B6B] uppercase">
                  CENTURY PLYBOARDS (INDIA) LIMITED • AUTHORISED DISTRIBUTOR
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B2B33]">
                  CenturyPly Premium Plywood Portfolio in Pune
                </h2>
                <p className="text-xs sm:text-sm text-[#3D555C] max-w-2xl leading-relaxed">
                  CenturyPly is renowned across India for groundbreaking technologies including ViroKill and Firewall. Available in direct pallet and sheet wholesale at our Sus Gaon depot.
                </p>
              </div>

              {/* Customer Care Verification Badge */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#DFB47A]/55 text-center shrink-0 space-y-1">
                <span className="text-[10px] font-mono text-[#035B6B] font-bold block uppercase">
                  Century Customer Care Helpline
                </span>
                <a
                  href="tel:18005722122"
                  className="text-lg font-mono font-bold text-[#0B2B33] hover:text-[#035B6B] transition-colors flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-[#035B6B]" />
                  <span>1800-5722-122</span>
                </a>
                <span className="text-[10px] text-[#4A6269] block">
                  Verify CenturyPromise Digital Warranty
                </span>
              </div>
            </div>

            {/* Product Cards with True Oriented Thumbnails */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {CENTURYPLY_PRODUCTS.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-3xl bg-white text-[#0B2B33] border-2 border-[#035B6B]/18 overflow-hidden shadow-md flex flex-col justify-between group hover:border-[#DFB47A] transition-all"
                >
                  <div>
                    {/* Media Container - Native Aspect Ratio Alignment */}
                    <div className="relative aspect-[4/3] w-full bg-[#FAF8F5] overflow-hidden flex items-center justify-center border-b border-[#035B6B]/12">
                      {prod.image && (
                        <Image
                          src={prod.image}
                          alt={prod.name}
                          fill
                          className="object-contain p-2 group-hover:scale-[1.02] transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#DFB47A] text-[#023842]">
                          {prod.tier}
                        </span>
                        {prod.waterproof && (
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#035B6B] text-white">
                            WATERPROOF BWP
                          </span>
                        )}
                      </div>
                      {/* Branded Watermark Stamp */}
                      <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-2" />
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-xl font-bold font-serif text-[#0B2B33]">
                          {prod.name}
                        </h3>
                        <p className="text-xs font-mono font-bold text-[#035B6B] mt-0.5">
                          {prod.warranty}
                        </p>
                        {prod.mrpNote && (
                          <p className="text-[11px] font-mono text-[#3D555C] mt-1 bg-[#F5EFE6] p-2 rounded border border-[#DFB47A]/50">
                            {prod.mrpNote}
                          </p>
                        )}
                      </div>

                      <p className="text-xs text-[#3D555C] leading-relaxed">
                        {prod.description}
                      </p>

                      {/* Tech Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {prod.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono bg-[#FAF8F5] text-[#035B6B] border border-[#035B6B]/20 px-2.5 py-0.5 rounded-md"
                          >
                            ✓ {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-4 border-t border-[#035B6B]/10 flex items-center justify-between mt-4">
                    <button
                      onClick={() => openEnquiry(`CenturyPly ${prod.name}`)}
                      className="px-4 py-2 rounded-xl bg-[#035B6B] hover:bg-[#024552] text-[#DFB47A] text-xs font-mono font-bold transition-colors"
                    >
                      Enquire Rate →
                    </button>
                    <span className="text-[11px] font-mono text-[#4A6269]">
                      Wholesale Dispatch Pune
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CenturyPly Frequently Asked Questions Accordion */}
            <div className="pt-6 space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#035B6B] uppercase">
                  FREQUENTLY ASKED QUESTIONS
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#0B2B33]">
                  CenturyPly Buyer FAQs &amp; Warranty Verification
                </h3>
                <p className="text-xs sm:text-sm text-[#3D555C]">
                  Common contractor, architect, and homeowner questions regarding waterproof testing, Total Cover Warranty, and care.
                </p>
              </div>

              <div className="max-w-4xl mx-auto space-y-3">
                {CENTURYPLY_FAQS.map((faq, idx) => {
                  const isOpen = expandedFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl bg-white border border-[#035B6B]/18 overflow-hidden transition-all shadow-sm"
                    >
                      <button
                        onClick={() => setExpandedFaq(isOpen ? null : idx)}
                        className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                      >
                        <span className="text-sm font-bold text-[#0B2B33]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#035B6B] shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-[#3D555C] leading-relaxed border-t border-[#035B6B]/12 bg-[#FAF8F5]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Disclaimer Note */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="p-4 rounded-xl bg-white border border-[#035B6B]/18 text-center text-xs font-mono text-[#4A6269] shadow-xs">
            Note: All brand names, trademarks, certifications and logos (CenturyPly, ArchidPly, Greenply, Royale Touche, Recold Ply) are property of their respective owners. PLYDOTCOM is an authorised distributor partner in Pune.
          </div>
        </section>
      </main>

      <Footer />
      <SupportWidgets externalOpenPanel={activePanel} onPanelChange={setActivePanel} />
      <BackToTop />
    </div>
  );
}
