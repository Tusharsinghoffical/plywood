"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Award, MapPin, Phone, Mail, ArrowRight, CheckCircle2, UserCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import LayerDivider from "@/components/LayerDivider";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";
import { BUSINESS } from "@/data/business";
import { BRANDS } from "@/data/brands";
import { SIGNATURE_NAMED_PRODUCTS } from "@/data/products";
import { Locale } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

export default function AboutPage() {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  const openEnquiry = (prefill?: string) => {
    if (prefill) saveEnquiryDraft({ interestedIn: prefill });
    setActivePanel("enquiry");
  };

  const aboutJsonLd = {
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
        name: "About PLYDOTCOM & Founder",
        item: `${BUSINESS.canonicalUrl}/about`,
      },
    ],
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#181411] flex flex-col font-sans selection:bg-[#D49B4B] selection:text-[#27211C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openEnquiry()}
      />

      <main className="flex-1 overflow-x-clip">
        {/* Hero Header */}
        <section className="bg-gradient-to-b from-[#F4EEE5] to-[#FAF8F5] text-[#27211C] py-14 lg:py-20 border-b border-[#D49B4B]/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#8C5E30] uppercase bg-white px-3 py-1 rounded-full border border-[#D49B4B]/35 shadow-xs self-start">
                WHOLESALE BUSINESS PROFILE
              </span>
              <PlydotcomWatermark variant="hero-badge" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#27211C] leading-tight">
              About PLYDOTCOM
            </h1>
            <p className="text-lg sm:text-xl font-serif text-[#8C5E30] font-semibold">
              Your Partner in Quality Plywood &amp; Interior Solutions
            </p>
          </div>
        </section>

        <LayerDivider />

        {/* Founder & Business Identity Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Founder Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#D49B4B]/45 shadow-xl bg-[#F4EEE5]">
                <Image
                  src="/assets/aistudio/DSC_5382_52a98927.JPG"
                  alt="Rakesh Patil, Founder of PLYDOTCOM"
                  fill
                  className="object-cover object-top"
                  priority
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#27211C]/45 via-transparent to-transparent opacity-60" />
                <PlydotcomWatermark variant="watermark" size="sm" position="top-right" className="m-3" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 border border-[#D49B4B]/40 shadow-md">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-[#8C5E30]" />
                    <div>
                      <h3 className="text-base font-bold text-[#27211C]">{BUSINESS.founder.name}</h3>
                      <p className="text-xs font-mono text-[#8C5E30] font-semibold">{BUSINESS.founder.designation} • PLYDOTCOM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Narrative & Scope */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
                FOUNDER &amp; LEADERSHIP
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C] leading-snug">
                Built on Trade Integrity, Brand Authenticity &amp; Responsive Local Supply
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>
                  PLYDOTCOM is a wholesale plywood and interior solutions establishment operating from Tapkir Wasti, Sus Gaon, Pune. Founded and directed by Rakesh Patil, the firm specializes in supplying direct wholesale volumes to contractors, carpenters, interior architects, and homeowners across western Pune and surrounding regions.
                </p>
                <p>
                  Recognizing the challenges of counterfeit plywood and inconsistent core densities in the market, PLYDOTCOM partners directly with accredited manufacturers as an authorised distributor. Our inventory encompasses boiling water proof (BWP IS:710) marine plywood, calibrated commercial BWR boards, solid batten block boards, 1.25mm luxury architectural laminates, high-density HDHMR green core substrates, and specialized hardware.
                </p>
                <p>
                  Beyond board distribution, PLYDOTCOM maintains dedicated in-house execution capabilities, offering professional on-site carpentry services and architectural spatial planning drawings to ensure seamless woodwork transitions from raw sheet to finished room.
                </p>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-[#27211C]">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#D49B4B]/40">
                  <CheckCircle2 className="w-4 h-4 text-[#27211C]" />
                  <span>Wholesale Depot in Sus Gaon</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#D49B4B]/40">
                  <CheckCircle2 className="w-4 h-4 text-[#27211C]" />
                  <span>5 Leading Authorised Brands</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#D49B4B]/40">
                  <CheckCircle2 className="w-4 h-4 text-[#27211C]" />
                  <span>Carpentry &amp; Millwork Teams</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#D49B4B]/40">
                  <CheckCircle2 className="w-4 h-4 text-[#27211C]" />
                  <span>Direct Site Deliveries in Pune</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Authorised Brand Relationships */}
        <section className="bg-[#F4EEE5] text-[#27211C] py-16 border-y border-[#D49B4B]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#8C5E30] uppercase">
                DISTRIBUTION CHANNELS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                Our Authorised Distributor Brands
              </h2>
              <p className="text-xs sm:text-sm text-gray-700">
                PLYDOTCOM is an authorised distributor for leading manufacturers, ensuring full product warranty and genuine core veneers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {BRANDS.map((brand) => (
                <div
                  key={brand.id}
                  className="p-5 rounded-2xl bg-white border border-[#D49B4B]/35 shadow-sm flex flex-col items-center text-center space-y-3"
                >
                  <div
                    className={`w-full h-16 flex items-center justify-center rounded-xl px-3 py-2 ${
                      brand.darkLogoBg ? "bg-[#27211C]" : "bg-[#FAF8F5] border border-[#D49B4B]/20"
                    }`}
                  >
                    <div className="relative w-full h-12">
                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        fill
                        className="object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-[#8C5E30] font-semibold bg-[#F4EEE5] border border-[#D49B4B]/25 px-2.5 py-0.5 rounded-full">
                    {brand.badge}
                  </span>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {brand.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Depot & Trade Counter Details */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-white border border-[#D49B4B]/50 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
                LOCATION &amp; CONTACT
              </span>
              <h2 className="text-2xl font-serif font-bold text-[#27211C]">
                Visit Our Trade Counter at Sus Gaon, Pune
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                Contractors, interior designers and homeowners are welcome to visit our depot to inspect physical board cutaways, flip through laminate catalogs, and discuss project cut-lists.
              </p>
              <div className="space-y-2 text-xs font-mono text-gray-800">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#27211C] shrink-0 mt-0.5" />
                  <span>{BUSINESS.address.full}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#27211C] shrink-0" />
                  <span>Phones: {BUSINESS.phones.primary.display} / {BUSINESS.phones.alternative.display}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#27211C] shrink-0" />
                  <span>Email: {BUSINESS.email}</span>
                </p>
              </div>
            </div>

            <div className="relative aspect-[2/1] rounded-2xl overflow-hidden border border-[#D49B4B]/40 bg-[#FAF8F5]">
              <Image
                src="/assets/aistudio/IMG-20261102-WA0034_68b39730.jpg"
                alt="PLYDOTCOM Physical Depot Storefront at Sus Gaon, Pune"
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
              <PlydotcomWatermark variant="watermark" size="md" position="bottom-right" className="m-3" />
            </div>
          </div>
        </section>

        {/* Complete 15-Product Wholesale Inventory Showcase on About Page */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
                  OUR COMPLETE WHOLESALE PRODUCT PORTFOLIO
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                  15 Core Product Lines Stocked at PLYDOTCOM
                </h2>
                <p className="text-sm text-gray-600 max-w-2xl">
                  From BWR Commercial Plywood and Solid Wood Block Boards to Decorative Laminates, Hydraulic Hinges, Flush Doors, and Burma Teak Wood — inspect our complete material line-up.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#27211C] text-[#D49B4B] text-xs font-mono font-bold hover:bg-[#181411] transition-colors self-start md:self-auto"
              >
                <span>Explore Full Product Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {SIGNATURE_NAMED_PRODUCTS.map((prod, idx) => (
                <div
                  key={prod.id}
                  className="rounded-2xl bg-white border border-[#D49B4B]/40 shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-xl hover:border-[#27211C] transition-all"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-[#FAF8F5] overflow-hidden border-b border-[#D49B4B]/20">
                      <Image
                        src={prod.images[0]}
                        alt={prod.name}
                        fill
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2 left-2 text-[9px] font-mono font-bold text-[#27211C] bg-[#D49B4B] px-1.5 py-0.5 rounded">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                      <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1" />
                    </div>
                    <div className="p-3.5 space-y-1">
                      <span className="text-[10px] font-mono text-[#D49B4B] font-semibold block truncate">
                        {prod.categoryName}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-[#27211C] leading-snug">
                        {prod.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-3.5 pt-0 flex items-center justify-between">
                    <Link
                      href={`/products?category=${prod.categoryId}`}
                      className="text-[11px] font-mono font-bold text-[#27211C] hover:underline"
                    >
                      Details →
                    </Link>
                    <button
                      onClick={() => openEnquiry(prod.name)}
                      className="px-2.5 py-1 rounded-lg bg-[#27211C] text-[#D49B4B] hover:bg-[#181411] text-[10px] font-mono font-bold transition-colors"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Official Brand Campaign & Trade Credentials */}
        <section className="bg-[#F4EEE5] text-[#27211C] py-16 border-t border-[#D49B4B]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#8C5E30] uppercase">
                BRAND CAMPAIGN &amp; TRADE CARDS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                Authentic Brand Collateral &amp; Regional Identity
              </h2>
              <p className="text-xs sm:text-sm text-gray-700">
                Verified official marketing posters, regional Marathi campaigns, and trade desk credentials directly from our management.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Marathi campaign */}
              <div className="rounded-2xl bg-white border border-[#D49B4B]/35 overflow-hidden shadow-sm flex flex-col">
                <div className="relative aspect-[2/3] w-full bg-[#FAF8F5] border-b border-[#D49B4B]/20">
                  <Image
                    src="/assets/aistudio/IMG-20261102-WA0032_080ab9b1.jpg"
                    alt="दर्जेदार प्लायवूड म्हणजे प्लाय डॉट कॉम — Official Marathi Campaign"
                    fill
                    className="object-contain p-2"
                    referrerPolicy="no-referrer"
                  />
                  <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-2" />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-bold text-[#27211C]">दर्जेदार प्लायवूड म्हणजे प्लाय डॉट कॉम</h3>
                  <p className="text-xs text-gray-600">Regional Marathi brand campaign emphasizing certified wholesale plywood and carpentry solutions.</p>
                </div>
              </div>

              {/* Card 2: Build Better Spaces Poster */}
              <div className="rounded-2xl bg-white border border-[#D49B4B]/35 overflow-hidden shadow-sm flex flex-col">
                <div className="relative aspect-[2/3] w-full bg-[#FAF8F5] border-b border-[#D49B4B]/20">
                  <Image
                    src="/assets/aistudio/IMG-20261102-WA0030_a5d5e7ac.jpg"
                    alt="Build Better Spaces with Trusted Plywood Solutions — Official Poster"
                    fill
                    className="object-contain p-2"
                    referrerPolicy="no-referrer"
                  />
                  <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-2" />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-bold text-[#27211C]">Build Better Spaces</h3>
                  <p className="text-xs text-gray-600">Brand ambassador poster with Founder Rakesh Patil highlighting complete wood &amp; hardware supplies.</p>
                </div>
              </div>

              {/* Card 3: Official Luxury Visiting Card */}
              <div className="rounded-2xl bg-white border border-[#D49B4B]/35 overflow-hidden shadow-sm flex flex-col">
                <div className="relative aspect-[16/9] w-full bg-[#FAF8F5] my-auto border-b border-[#D49B4B]/20">
                  <Image
                    src="/assets/aistudio/IMG-20261116-WA0098_2023a1bc.jpg"
                    alt="Official Trade Desk Business Card — Rakesh Desale Patil, PLYDOTCOM"
                    fill
                    className="object-contain p-2"
                    referrerPolicy="no-referrer"
                  />
                  <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-2" />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-bold text-[#27211C]">Trade Desk Business Card</h3>
                  <p className="text-xs text-gray-600">Official digital business card verifying Founder Rakesh Desale Patil, Susgaon depot address, and direct WhatsApp QR.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <SupportWidgets externalOpenPanel={activePanel} onPanelChange={setActivePanel} />
      <BackToTop />
    </div>
  );
}
