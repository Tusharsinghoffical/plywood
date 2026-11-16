"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Phone,
  MessageCircle,
  ShieldCheck,
  Award,
  Hammer,
  Home as HomeIcon,
  CheckCircle2,
  ExternalLink,
  Layers,
  ChevronRight,
  Eye,
  MapPin,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PRODUCT_CATEGORIES, SIGNATURE_NAMED_PRODUCTS } from "@/data/products";
import { BRANDS } from "@/data/brands";
import { SERVICES } from "@/data/services";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import LayerDivider from "@/components/LayerDivider";
import ImageLightbox from "@/components/ImageLightbox";
import PlywoodFurnitureShowcase from "@/components/PlywoodFurnitureShowcase";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import { Locale, getTranslations } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

export default function HomePage() {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);

  const t = getTranslations(currentLocale);

  const openQuickEnquiry = (categoryPrefill?: string) => {
    if (categoryPrefill) {
      saveEnquiryDraft({ interestedIn: categoryPrefill });
    }
    setActivePanel("enquiry");
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#181411] flex flex-col font-sans selection:bg-[#D49B4B] selection:text-[#27211C]">
      {/* Global Navigation */}
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openQuickEnquiry()}
      />

      <main className="flex-1 overflow-x-clip">
        {/* ======================================================== */}
        {/* 1. HERO SECTION (Dark Teal per Mockup) */}
        {/* ======================================================== */}
        <section className="relative bg-[#181411] text-[#FAF8F5] overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#D49B4B]/20">
          {/* Subtle wood-grain motif background (Motif 2) */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none bg-repeat"
            style={{
              backgroundImage:
                "radial-gradient(#D49B4B 1px, transparent 1px), radial-gradient(#D49B4B 1px, #181411 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Column: Headlines & Call to Actions */}
              <div className="lg:col-span-7 space-y-6">
                {/* Positioning Label Badge with Official 3D Gold Logo */}
                <div className="flex flex-wrap items-center gap-3">
                  <PlydotcomWatermark variant="hero-badge" />
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#27211C] border border-[#D49B4B]/40 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#D49B4B]" />
                    <span className="text-xs font-mono font-bold tracking-widest text-[#D49B4B] uppercase">
                      {t.hero.badge}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-white leading-tight">
                    {t.hero.title}
                  </h1>
                  <p className="text-xl sm:text-2xl font-serif font-medium text-[#D49B4B]">
                    {t.hero.subtitle}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-[#E6C38E] max-w-2xl leading-relaxed">
                  {t.hero.description}
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/products"
                    className="px-6 py-3.5 rounded-xl bg-[#D49B4B] text-[#27211C] text-sm font-bold tracking-wide hover:bg-[#E6C38E] transition-all shadow-lg active:scale-95 flex items-center gap-2 group"
                  >
                    <span>{t.hero.ctaExplore}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <button
                    onClick={() => openQuickEnquiry()}
                    className="px-6 py-3.5 rounded-xl bg-[#27211C] text-[#D49B4B] border border-[#D49B4B]/40 text-sm font-bold hover:bg-[#14110F] hover:text-[#FAF8F5] transition-all shadow-md active:scale-95 flex items-center gap-2"
                  >
                    <span>{t.hero.ctaEnquiry}</span>
                  </button>

                  <Link
                    href="/contact"
                    className="px-5 py-3.5 rounded-xl text-gray-300 hover:text-white text-sm font-medium transition-colors"
                  >
                    {t.hero.ctaContact} →
                  </Link>
                </div>

                {/* Local Trust Badges */}
                <div className="pt-4 border-t border-[#D49B4B]/15 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono text-[#E6C38E]/90">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D49B4B] shrink-0" />
                    <span>Sus Gaon, Pune Depot</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D49B4B] shrink-0" />
                    <span>Wholesale Trade Supply</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                    <CheckCircle2 className="w-4 h-4 text-[#D49B4B] shrink-0" />
                    <span>Carpentry &amp; Design</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Founder Photography & Verified Brand Anchor */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-md aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#D49B4B]/40 shadow-2xl bg-[#14110F]">
                  <Image
                    src="/assets/aistudio/DSC_5382_52a98927.JPG"
                    alt="Rakesh Patil, Founder of PLYDOTCOM Wholesale Plywood Pune"
                    fill
                    className="object-cover object-top"
                    priority
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Dark Teal Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14110F] via-transparent to-transparent opacity-80" />

                  {/* Branded Watermark Stamp */}
                  <PlydotcomWatermark variant="watermark" size="sm" position="top-right" className="m-3" />

                  {/* Founder Caption Pill */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#181411]/90 border border-[#D49B4B]/35 backdrop-blur-xs">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-sm font-bold text-white tracking-wide">
                          {BUSINESS.founder.name}
                        </h2>
                        <p className="text-[11px] font-mono text-[#D49B4B]">
                          {BUSINESS.founder.designation} • {BUSINESS.name}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono bg-[#27211C] text-[#E6C38E] px-2 py-0.5 rounded border border-[#D49B4B]/20">
                        PUNE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <LayerDivider />

        {/* ======================================================== */}
        {/* 2. FOUR HIGHLIGHT CARDS (No Invented Numbers) */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Quality Materials */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D49B4B]/50 shadow-xl space-y-2 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 rounded-xl bg-[#27211C] text-[#D49B4B] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#27211C]">
                {t.highlights.quality}
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                {t.highlights.qualityDesc}
              </p>
            </div>

            {/* Card 2: Trusted Brands */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D49B4B]/50 shadow-xl space-y-2 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 rounded-xl bg-[#27211C] text-[#D49B4B] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#27211C]">
                {t.highlights.brands}
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                {t.highlights.brandsDesc}
              </p>
            </div>

            {/* Card 3: Professional Carpentry */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D49B4B]/50 shadow-xl space-y-2 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 rounded-xl bg-[#27211C] text-[#D49B4B] flex items-center justify-center">
                <Hammer className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#27211C]">
                {t.highlights.carpentry}
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                {t.highlights.carpentryDesc}
              </p>
            </div>

            {/* Card 4: Interior Solutions */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#D49B4B]/50 shadow-xl space-y-2 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 rounded-xl bg-[#27211C] text-[#D49B4B] flex items-center justify-center">
                <HomeIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#27211C]">
                {t.highlights.interiors}
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                {t.highlights.interiorsDesc}
              </p>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 3. WHO WE SERVE */}
        {/* ======================================================== */}
        <section className="bg-[#E6C38E]/25 py-16 border-y border-[#D49B4B]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                {t.whoWeServe.title}
              </h2>
              <p className="text-sm text-gray-600">
                {t.whoWeServe.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {BUSINESS.buyerTypes.map((buyer) => (
                <Link
                  key={buyer.id}
                  href={`/contact?type=${encodeURIComponent(buyer.label)}`}
                  className="p-5 rounded-2xl bg-white border border-[#D49B4B]/40 shadow-sm hover:shadow-md hover:border-[#27211C] transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono text-[#D49B4B] font-semibold">PARTNER</span>
                    <h3 className="text-base font-bold text-[#27211C] group-hover:text-[#181411]">
                      {buyer.label}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {buyer.description}
                    </p>
                  </div>
                  <div className="pt-4 text-xs font-mono font-bold text-[#27211C] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Enquire Rates</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 5. ABOUT TEASER */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[2/1] rounded-2xl overflow-hidden border-2 border-[#D49B4B]/40 shadow-xl bg-[#100E0C]">
                <Image
                  src="/assets/aistudio/IMG-20261102-WA0034_68b39730.jpg"
                  alt="PLYDOTCOM Physical Wholesale Depot Storefront at Sus Gaon, Pune"
                  fill
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-3 right-2 sm:-bottom-3 sm:right-3 p-3 sm:p-4 rounded-xl bg-[#27211C] text-[#D49B4B] border border-[#D49B4B]/40 shadow-lg hidden sm:block">
                <span className="block text-xs font-mono uppercase tracking-wider">DEPOT LOCATION</span>
                <span className="text-sm font-bold text-white">Sus Gaon, Pune</span>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
                ABOUT PLYDOTCOM
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#27211C] leading-snug">
                {t.aboutTeaser.title}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {t.aboutTeaser.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="px-6 py-3 rounded-xl bg-[#27211C] text-[#D49B4B] hover:bg-[#181411] hover:text-[#FAF8F5] text-sm font-bold tracking-wide transition-colors shadow-md flex items-center gap-2"
                >
                  <span>{t.aboutTeaser.exploreMore}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-xl border border-[#27211C]/30 text-[#27211C] hover:bg-[#27211C]/10 text-sm font-medium transition-colors"
                >
                  Visit Sus Gaon Depot
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 6. PRODUCT CATEGORIES (8 Featured) */}
        {/* ======================================================== */}
        <section className="bg-[#181411] text-[#FAF8F5] py-16 lg:py-24 border-y border-[#D49B4B]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#D49B4B] uppercase">
                  TRADE &amp; RETAIL SUPPLIES
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white">
                  {t.categoriesSection.title}
                </h2>
                <p className="text-sm text-[#E6C38E] max-w-xl">
                  {t.categoriesSection.subtitle}
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#27211C] text-[#D49B4B] border border-[#D49B4B]/40 text-xs font-mono font-bold hover:bg-[#D49B4B] hover:text-[#27211C] transition-colors"
              >
                <span>{t.categoriesSection.viewAll}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PRODUCT_CATEGORIES.map((cat, idx) => (
                <div
                  key={cat.id}
                  className="rounded-2xl bg-[#14110F] border border-[#D49B4B]/30 overflow-hidden flex flex-col group hover:border-[#D49B4B] transition-all hover:shadow-2xl"
                >
                  {/* Category Image */}
                  <div className="relative aspect-[4/3] w-full bg-[#100E0C] overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className={`transition-transform duration-300 group-hover:scale-105 ${
                        cat.image.endsWith(".svg") ? "object-cover" : "object-contain p-1.5"
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14110F] via-transparent to-transparent opacity-60 pointer-events-none" />
                    <span className="absolute top-3 left-3 text-[10px] font-mono font-bold text-[#27211C] bg-[#D49B4B] px-2 py-0.5 rounded">
                      CAT 0{idx + 1}
                    </span>
                  </div>

                  {/* Category Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-white group-hover:text-[#D49B4B] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-[#E6C38E]/90 leading-relaxed line-clamp-3">
                        {cat.shortDescription}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#D49B4B]/20 flex items-center justify-between">
                      <Link
                        href={`/products?category=${cat.slug}`}
                        className="text-xs font-mono font-bold text-[#D49B4B] hover:underline"
                      >
                        Explore →
                      </Link>
                      <button
                        onClick={() => openQuickEnquiry(cat.name)}
                        className="px-3 py-1.5 rounded-lg bg-[#27211C] hover:bg-[#D49B4B] text-[#E6C38E] hover:text-[#27211C] text-xs font-medium transition-colors border border-[#D49B4B]/30"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Complete 15 Signature Products Showcase in Home Product Section */}
            <div className="mt-16 pt-12 border-t border-[#D49B4B]/25">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#D49B4B] uppercase">
                    FEATURED WHOLESALE INVENTORY (15 PRODUCTS)
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    Signature Plywood, Laminates, Veneers, Hardware &amp; Timber Range
                  </h3>
                  <p className="text-xs sm:text-sm text-[#E6C38E] max-w-2xl">
                    Direct wholesale stock available at our Sus Gaon, Pune depot. Every product below is matched with its authentic material specification and ready for trade dispatch.
                  </p>
                </div>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D49B4B] text-[#27211C] text-xs font-mono font-bold hover:bg-[#E6C38E] transition-colors shrink-0"
                >
                  <span>Open Full Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {SIGNATURE_NAMED_PRODUCTS.map((prod, idx) => (
                  <div
                    key={prod.id}
                    className="rounded-2xl bg-[#14110F] border border-[#D49B4B]/30 overflow-hidden flex flex-col justify-between group hover:border-[#D49B4B] transition-all hover:shadow-xl"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full bg-[#100E0C] overflow-hidden border-b border-[#D49B4B]/20">
                        <Image
                          src={prod.images[0]}
                          alt={prod.name}
                          fill
                          className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2 left-2 text-[9px] font-mono font-bold text-[#27211C] bg-[#D49B4B] px-1.5 py-0.5 rounded shadow">
                          #{String(idx + 1).padStart(2, "0")}
                        </span>
                        <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1" />
                      </div>
                      <div className="p-3.5 space-y-1.5">
                        <span className="text-[10px] font-mono text-[#D49B4B] block truncate">
                          {prod.categoryName}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#D49B4B] transition-colors leading-snug">
                          {prod.name}
                        </h4>
                        <p className="text-[11px] text-[#E6C38E]/80 line-clamp-2 leading-relaxed">
                          {prod.shortDescription}
                        </p>
                      </div>
                    </div>
                    <div className="p-3.5 pt-0 flex items-center justify-between gap-2">
                      <Link
                        href={`/products?category=${prod.categoryId}`}
                        className="text-[11px] font-mono font-bold text-[#D49B4B] hover:underline"
                      >
                        Specs →
                      </Link>
                      <button
                        onClick={() => openQuickEnquiry(prod.name)}
                        className="px-2.5 py-1 rounded-lg bg-[#27211C] hover:bg-[#D49B4B] text-[#E6C38E] hover:text-[#27211C] text-[11px] font-mono font-semibold transition-colors border border-[#D49B4B]/30"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 7. AUTHORISED DISTRIBUTOR OF LEADING BRANDS */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
              GENUINE WHOLESALE CHANNELS
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
              {t.brandsSection.title}
            </h2>
            <p className="text-sm text-gray-600">
              {t.brandsSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRANDS.map((brand) => (
              <div
                key={brand.id}
                className="p-6 rounded-2xl bg-white border border-[#D49B4B]/40 shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center space-y-4"
              >
                <div className="relative w-44 h-16">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} Authorised Distributor Logo`}
                    fill
                    className="object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold text-[#27211C] bg-[#E6C38E]/40 px-2.5 py-0.5 rounded-full">
                    {brand.badge}
                  </span>
                  <p className="text-xs text-gray-600 pt-2 leading-relaxed">
                    {brand.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Official Authorised Distributor Creative Banner */}
          <div className="mt-10 rounded-3xl overflow-hidden border-2 border-[#D49B4B]/40 bg-[#181411] shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 relative aspect-[16/9] w-full bg-[#14110F]">
                <Image
                  src="/assets/aistudio/IMG-20261102-WA0031_ffcea62b.jpg"
                  alt="Official Authorised Distributor Banner — CenturyPly, ArchidPly, Greenply, Royale Touche"
                  fill
                  className="object-contain p-2"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8 space-y-4 text-white">
                <span className="text-xs font-mono font-bold text-[#D49B4B] uppercase tracking-wider bg-[#27211C] px-3 py-1 rounded-full border border-[#D49B4B]/30">
                  VERIFIED TRADE PARTNERSHIP
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5]">
                  Direct Factory Channels &amp; 100% Genuine Manufacturer Guarantee
                </h3>
                <p className="text-xs sm:text-sm text-[#E6C38E] leading-relaxed">
                  Every board supplied through our Sus Gaon depot carries authentic QR codes, manufacturer batch stamps, and brand warranties across CenturyPly, ArchidPly, Greenply, and Royale Touche.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/brands"
                    className="px-4 py-2.5 rounded-xl bg-[#D49B4B] text-[#27211C] text-xs font-bold font-mono hover:bg-[#E6C38E] transition-colors shadow-sm"
                  >
                    View All 4 Brands →
                  </Link>
                  <a
                    href={BUSINESS.phones.primary.waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl border border-[#D49B4B]/40 text-[#E6C38E] hover:text-white text-xs font-mono transition-colors"
                  >
                    WhatsApp Trade Desk
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#27211C] hover:underline"
            >
              <span>Explore Brand Specifications &amp; Authorised Status</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 8. COMPLETE SOLUTIONS FOR YOUR SPACES (3 Services) */}
        {/* ======================================================== */}
        <section className="bg-[#181411] text-[#FAF8F5] py-16 lg:py-24 border-t border-[#D49B4B]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#D49B4B] uppercase">
                EXPERT WOODWORKING
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white">
                {t.servicesSection.title}
              </h2>
              <p className="text-sm text-[#E6C38E]">
                {t.servicesSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {SERVICES.map((srv, idx) => (
                <div
                  key={srv.id}
                  className="rounded-2xl bg-[#14110F] border border-[#D49B4B]/30 p-5 sm:p-6 flex flex-col justify-between space-y-5 hover:border-[#D49B4B] transition-all hover:shadow-xl group"
                >
                  <div className="space-y-4">
                    <div className="relative aspect-[4/5] max-w-xs md:max-w-none mx-auto w-full rounded-xl overflow-hidden bg-[#100E0C] border border-[#D49B4B]/20">
                      <Image
                        src={srv.heroImage}
                        alt={srv.title}
                        fill
                        className="object-contain p-2 group-hover:scale-[1.02] transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1.5" />
                    </div>
                    <span className="text-[11px] font-mono text-[#D49B4B] font-semibold">
                      SERVICE 0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#D49B4B] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-[#E6C38E]/90 leading-relaxed">
                      {srv.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D49B4B]/20 flex items-center justify-between">
                    <Link
                      href="/services"
                      className="text-xs font-mono font-bold text-[#D49B4B] hover:underline"
                    >
                      Learn More →
                    </Link>
                    <button
                      onClick={() => openQuickEnquiry(srv.enquiryPrefill)}
                      className="px-3 py-1.5 rounded-lg bg-[#D49B4B] text-[#27211C] text-xs font-bold hover:bg-[#E6C38E] transition-colors shadow-sm"
                    >
                      Enquire Service
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 8.5 PLYWOOD FURNITURE & INTERIOR APPLICATIONS SHOWCASE */}
        {/* ======================================================== */}
        <PlywoodFurnitureShowcase onOpenEnquiry={(prefill) => openQuickEnquiry(prefill)} />

        <LayerDivider />

        {/* ======================================================== */}
        {/* 9. WHY PLYDOTCOM (6 Verified Trade Points) */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
              PUNE TRADE TRUST
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
              {t.whyChoose.title}
            </h2>
            <p className="text-sm text-gray-600">
              {t.whyChoose.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.whyChoose.points.map((pt, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-[#D49B4B]/40 shadow-sm flex items-start gap-3.5 hover:shadow-md transition-shadow"
              >
                <div className="w-8 h-8 rounded-full bg-[#27211C] text-[#D49B4B] flex items-center justify-center shrink-0 font-mono text-xs font-bold">
                  {idx + 1}
                </div>
                <p className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed pt-1">
                  {pt}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================== */}
        {/* 10. GALLERY PREVIEW (6–8 Curated Images with Lightbox) */}
        {/* ======================================================== */}
        <section className="bg-[#14110F] text-[#FAF8F5] py-16 lg:py-24 border-y border-[#D49B4B]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#D49B4B] uppercase">
                  SHOWROOM &amp; MATERIALS
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Depot &amp; Product Gallery
                </h2>
                <p className="text-sm text-[#E6C38E]">
                  Real representations of our Sus Gaon showroom counter, promotional creatives, and stock.
                </p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#D49B4B] hover:underline"
              >
                <span>View Full Gallery (5 Categories) →</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {GALLERY_ITEMS.slice(0, 15).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedGalleryItem(item)}
                  className="rounded-xl overflow-hidden bg-[#181411] border border-[#D49B4B]/30 cursor-pointer group hover:border-[#D49B4B] transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#100E0C] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                        item.image.endsWith(".svg") ? "object-cover" : "object-contain p-1.5"
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#181411]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-3 text-center">
                      <span className="text-xs font-bold text-white flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </span>
                    </div>
                    {/* Subtle Orientation pill */}
                    <span className="absolute top-2 left-2 text-[9px] font-mono text-white/90 bg-black/70 px-1.5 py-0.5 rounded border border-white/20">
                      {item.orientationLabel ? item.orientationLabel.split(" ")[0] : item.aspect}
                    </span>

                    {/* Branded Watermark Stamp */}
                    <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1" />
                  </div>
                  <div className="p-2.5 border-t border-[#D49B4B]/20">
                    <h4 className="text-xs font-bold text-white group-hover:text-[#D49B4B] truncate">
                      {item.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 11. CTA BANNER ("Planning Your Next Project?") */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-3xl bg-gradient-to-r from-[#181411] via-[#27211C] to-[#14110F] border-2 border-[#D49B4B]/40 p-8 sm:p-12 text-[#FAF8F5] shadow-2xl relative overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#D49B4B] uppercase">
                DIRECT TRADE PRICING IN PUNE
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight">
                {t.ctaBanner.title}
              </h2>
              <p className="text-sm sm:text-base text-[#E6C38E] leading-relaxed">
                {t.ctaBanner.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href={BUSINESS.phones.primary.link}
                  className="px-6 py-3 rounded-xl bg-[#D49B4B] text-[#27211C] font-bold text-sm hover:bg-[#E6C38E] transition-all shadow-md active:scale-95 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.ctaBanner.callNow}</span>
                </a>

                <a
                  href={`https://wa.me/${BUSINESS.phones.primary.clean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-[#128C7E] text-white font-bold text-sm hover:bg-[#0E6D62] transition-all shadow-md active:scale-95 flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{t.ctaBanner.whatsappUs}</span>
                </a>

                <button
                  onClick={() => openQuickEnquiry()}
                  className="px-6 py-3 rounded-xl bg-[#14110F] text-[#D49B4B] border border-[#D49B4B]/40 font-bold text-sm hover:bg-black transition-all shadow-md active:scale-95"
                >
                  {t.ctaBanner.sendEnquiry}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 12. CONTACT PREVIEW & GOOGLE MAPS EMBED */}
        {/* ======================================================== */}
        <section className="bg-white py-16 border-t border-[#D49B4B]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Contact summary */}
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
                  VISIT US IN SUS GAON
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                  Depot Location &amp; Trade Counter
                </h2>
                <div className="space-y-3 text-sm text-gray-700">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-[#27211C] shrink-0 mt-0.5" />
                    <span>{BUSINESS.address.full}</span>
                  </p>
                  <p className="font-mono text-xs text-gray-600 pl-7">
                    Phones: {BUSINESS.phones.primary.display} • {BUSINESS.phones.alternative.display}
                  </p>
                  <p className="font-mono text-xs text-gray-600 pl-7">
                    Email: {BUSINESS.email}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#27211C] text-[#D49B4B] text-xs font-mono font-bold hover:bg-[#181411] transition-colors"
                  >
                    <span>Get Driving Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#27211C]/30 text-[#27211C] text-xs font-mono font-semibold hover:bg-gray-100 transition-colors"
                  >
                    View Contact Page
                  </Link>
                </div>
              </div>

              {/* Map embed */}
              <div className="lg:col-span-7 h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden border border-[#D49B4B]/50 shadow-md">
                <iframe
                  title="PLYDOTCOM Sus Gaon Pune Depot Map"
                  src={BUSINESS.address.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Lightbox for Gallery Preview */}
      <ImageLightbox
        item={selectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
      />

      {/* Support Widgets System & Back to top */}
      <SupportWidgets
        externalOpenPanel={activePanel}
        onPanelChange={setActivePanel}
      />
      <BackToTop />
    </div>
  );
}
