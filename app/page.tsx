"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  MessageCircle,
  ExternalLink,
  Eye,
  MapPin,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { BRANDS } from "@/data/brands";
import { SERVICES } from "@/data/services";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import ImageLightbox from "@/components/ImageLightbox";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import BlurUpProductImage from "@/components/BlurUpProductImage";
import FloatingWhatsAppQuoteButton from "@/components/FloatingWhatsAppQuoteButton";
import { getCategoryBlurDataUrl } from "@/lib/imagePlaceholders";
import { Locale, getTranslations } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

type CategoryGroupFilter = "all" | "boards" | "surfaces" | "hardware-timber";

const CATEGORY_FILTER_TABS: Array<{ id: CategoryGroupFilter; label: string }> = [
  { id: "all", label: "All Lines" },
  { id: "boards", label: "Plywood & Boards" },
  { id: "surfaces", label: "Laminates & Panels" },
  { id: "hardware-timber", label: "Hardware, Doors & Timber" },
];

const CATEGORY_GROUP_MAP: Record<string, CategoryGroupFilter> = {
  "plywood-blockboards": "boards",
  "particle-hdhmr": "boards",
  "laminates-veneers": "surfaces",
  "mdf-pvc-decorative": "surfaces",
  hardware: "hardware-timber",
  doors: "hardware-timber",
  timber: "hardware-timber",
  "wood-btc": "hardware-timber",
};

const CURATED_GALLERY_IDS = [
  "gal-wh-wpmdf-01",
  "gal-wh-flexy-01",
  "gal-wh-decolam-03",
  "gal-prod-04",
  "gal-prod-05",
  "gal-wh-raw-01",
];

export default function HomePage() {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<CategoryGroupFilter>("all");

  const t = getTranslations(currentLocale);

  const openQuickEnquiry = (categoryPrefill?: string) => {
    if (categoryPrefill) {
      saveEnquiryDraft({ interestedIn: categoryPrefill });
    }
    setActivePanel("enquiry");
  };

  const filteredCategories = useMemo(() => {
    if (categoryFilter === "all") return PRODUCT_CATEGORIES;
    return PRODUCT_CATEGORIES.filter(
      (cat) => CATEGORY_GROUP_MAP[cat.id] === categoryFilter
    );
  }, [categoryFilter]);

  const curatedGallery = useMemo(() => {
    const picked = CURATED_GALLERY_IDS.map((id) =>
      GALLERY_ITEMS.find((item) => item.id === id)
    ).filter((item): item is GalleryItem => Boolean(item));
    return picked.length === 6 ? picked : GALLERY_ITEMS.slice(0, 6);
  }, []);

  const valuePillars = [
    {
      index: "01",
      title: t.highlights.quality,
      desc: t.highlights.qualityDesc,
    },
    {
      index: "02",
      title: t.highlights.brands,
      desc: t.highlights.brandsDesc,
    },
    {
      index: "03",
      title: t.highlights.carpentry,
      desc: t.highlights.carpentryDesc,
    },
    {
      index: "04",
      title: t.highlights.interiors,
      desc: t.highlights.interiorsDesc,
    },
  ];

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#1C1714] flex flex-col font-sans selection:bg-[#D49B4B] selection:text-[#181411]">
      {/* Dark Espresso Global Navigation */}
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openQuickEnquiry()}
      />

      <main className="flex-1 overflow-x-clip">
        {/* ======================================================== */}
        {/* 1. EDITORIAL ARCHITECTURAL HERO */}
        {/* ======================================================== */}
        <section className="bg-[#FAF8F5] border-b border-[#1C1714]/10 py-10 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Editorial Headline & Primary Action */}
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-mono tracking-[0.14em] text-[#8C5E30] font-semibold">
                  Sus Gaon, Pune · {t.hero.badge}
                </p>

                <div className="space-y-3">
                  <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-serif font-bold tracking-tight text-[#1C1714] leading-[1.08] [text-wrap:balance]">
                    {t.hero.title}
                  </h1>
                  <p className="text-base sm:text-lg font-medium text-[#7A542B] leading-snug">
                    {t.hero.subtitle}
                  </p>
                </div>

                <p className="text-[15px] sm:text-base text-[#52483F] max-w-xl leading-relaxed">
                  {t.hero.description}
                </p>

                {/* Primary & Secondary Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#1C1714] text-[#FAF8F5] text-sm font-semibold tracking-wide hover:bg-[#322923] transition-all duration-200 shadow-sm active:scale-[0.98] group whitespace-nowrap"
                  >
                    <span>{t.hero.ctaExplore}</span>
                    <ArrowRight className="w-4 h-4 text-[#D49B4B] group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => openQuickEnquiry()}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#1C1714] border border-[#1C1714]/20 text-sm font-semibold hover:border-[#8C5E30] hover:bg-[#F3EDE4] transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
                  >
                    {t.hero.ctaEnquiry}
                  </button>
                </div>

                {/* Clean Unboxed Metadata Strip */}
                <div className="pt-5 border-t border-[#1C1714]/10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#61564C]">
                  <span>Sus Gaon Depot</span>
                  <span aria-hidden="true" className="text-[#C89242]">·</span>
                  <span>Wholesale Trade Supply</span>
                  <span aria-hidden="true" className="text-[#C89242]">·</span>
                  <span>Carpentry &amp; Architectural Design</span>
                </div>
              </div>

              {/* Right Column: Founder Showcase Frame */}
              <div className="lg:col-span-6">
                <div className="w-full rounded-2xl overflow-hidden bg-white border border-[#1C1714]/12 shadow-[0_22px_50px_-26px_rgba(24,20,17,0.28)]">
                  <div className="relative w-full aspect-[1280/764] bg-[#1F3A38] overflow-hidden">
                    <Image
                      src="/assets/aistudio/WhatsApp_Image_2026-11-21_at_7.16.30_AM_ffcea62b.jpeg"
                      alt="Rakesh Patil, Founder of PLYDOTCOM Wholesale Plywood Pune"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                      priority
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="px-5 py-3.5 bg-white border-t border-[#1C1714]/10 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-bold text-[#1C1714] truncate">
                        {BUSINESS.founder.name}
                      </h2>
                      <p className="text-xs text-[#61564C] truncate">
                        {BUSINESS.founder.designation}, {BUSINESS.name}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-[#8C5E30] font-medium whitespace-nowrap shrink-0">
                      Sus Gaon, Pune
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 2. FOUR ARCHITECTURAL PILLARS (Clean Hairline Strip) */}
        {/* ======================================================== */}
        <section className="bg-white border-b border-[#1C1714]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1C1714]/10">
              {valuePillars.map((pillar) => (
                <div key={pillar.index} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-2">
                  <span className="block text-xs font-mono tabular-nums font-semibold text-[#A67432]">
                    {pillar.index}
                  </span>
                  <h3 className="text-base font-semibold text-[#1C1714]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#61564C] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 3. EXPLORE PRODUCT RANGE (Interactive Filter + Blur-Up) */}
        {/* ======================================================== */}
        <section className="bg-[#FAF8F5] py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header + Interactive Filter Controls */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono tracking-[0.14em] text-[#8C5E30] font-semibold">
                  Trade &amp; Retail Supplies
                </p>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1714] tracking-tight [text-wrap:balance]">
                  {t.categoriesSection.title}
                </h2>
                <p className="text-sm text-[#52483F] leading-relaxed">
                  {t.categoriesSection.subtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div
                  role="tablist"
                  aria-label="Filter product categories"
                  className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE9DF] border border-[#1C1714]/8"
                >
                  {CATEGORY_FILTER_TABS.map((tab) => {
                    const active = categoryFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCategoryFilter(tab.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                          active
                            ? "bg-white text-[#1C1714] font-semibold shadow-xs"
                            : "text-[#5C5046] hover:text-[#1C1714]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#1C1714] hover:text-[#8C5E30] transition-colors whitespace-nowrap self-start sm:self-center px-1"
                >
                  <span>{t.categoriesSection.viewAll}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Clean Specimen Cards with Lazy Blur-Up Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredCategories.map((cat) => (
                <article
                  key={cat.id}
                  className="rounded-xl bg-white border border-[#1C1714]/10 overflow-hidden flex flex-col justify-between group transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C89242]/70 hover:shadow-[0_14px_34px_-18px_rgba(24,20,17,0.2)]"
                >
                  <div>
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className="block relative aspect-[4/3] w-full bg-[#F5F0E8]/75 overflow-hidden border-b border-[#1C1714]/8"
                    >
                      <BlurUpProductImage
                        src={cat.image}
                        alt={cat.name}
                        blurDataUrl={getCategoryBlurDataUrl(cat.id)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-3 group-hover:scale-[1.04]"
                      />
                    </Link>

                    <div className="p-5 space-y-2">
                      <h3 className="text-[15px] font-semibold text-[#1C1714] group-hover:text-[#8C5E30] transition-colors leading-snug">
                        <Link href={`/products?category=${cat.slug}`}>
                          {cat.name}
                        </Link>
                      </h3>
                      <p className="text-xs text-[#61564C] leading-relaxed line-clamp-2">
                        {cat.shortDescription}
                      </p>
                      {cat.highlightPoints[0] && (
                        <p className="text-[11px] font-mono text-[#8C5E30] pt-1 truncate">
                          {cat.highlightPoints[0]}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#1C1714]/8 flex items-center justify-between gap-3 bg-[#FCFBF9]">
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1C1714] hover:text-[#8C5E30] transition-colors whitespace-nowrap"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openQuickEnquiry(cat.name)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1C1714] bg-[#F3EDE4] hover:bg-[#D49B4B] transition-colors whitespace-nowrap"
                    >
                      Enquire
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 4. AUTHORISED DISTRIBUTOR BRANDS (Architectural Matrix) */}
        {/* ======================================================== */}
        <section className="bg-white py-16 lg:py-24 border-y border-[#1C1714]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono tracking-[0.14em] text-[#8C5E30] font-semibold">
                  Genuine Wholesale Channels
                </p>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1714] tracking-tight [text-wrap:balance]">
                  {t.brandsSection.title}
                </h2>
                <p className="text-sm text-[#52483F] leading-relaxed">
                  {t.brandsSection.subtitle}
                </p>
              </div>
              <Link
                href="/brands"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#1C1714] hover:text-[#8C5E30] transition-colors whitespace-nowrap self-start md:self-auto"
              >
                <span>Explore Brand Specs</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 rounded-2xl border border-[#1C1714]/12 overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#1C1714]/10 bg-white">
              {BRANDS.map((brand) => (
                <Link
                  key={brand.id}
                  href={`/brands#${brand.id}`}
                  className="p-6 flex flex-col justify-between gap-4 hover:bg-[#FAF8F5] transition-colors group"
                >
                  <div className="space-y-4">
                    <div
                      className={`w-full h-18 rounded-xl flex items-center justify-center px-3.5 py-2.5 ${
                        brand.darkLogoBg
                          ? "bg-[#1C1714]"
                          : "bg-[#FAF8F5] border border-[#1C1714]/8"
                      }`}
                    >
                      <div className="relative w-full h-12">
                        <Image
                          src={brand.logo}
                          alt={`${brand.name} Authorised Distributor Logo`}
                          fill
                          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 18vw"
                          className="object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[11px] font-mono text-[#8C5E30] font-medium">
                        {brand.badge}
                      </p>
                      <p className="text-xs text-[#52483F] leading-relaxed line-clamp-3">
                        {brand.description}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1C1714] group-hover:text-[#8C5E30] transition-colors">
                    <span>View Specs</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 5. SERVICES (Editorial Numbered 3-Column Showcase) */}
        {/* ======================================================== */}
        <section className="bg-[#F3EDE4] py-16 lg:py-24 border-b border-[#1C1714]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono tracking-[0.14em] text-[#8C5E30] font-semibold">
                  Expert Woodworking
                </p>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1714] tracking-tight [text-wrap:balance]">
                  {t.servicesSection.title}
                </h2>
                <p className="text-sm text-[#52483F] leading-relaxed">
                  {t.servicesSection.subtitle}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#1C1714] hover:text-[#8C5E30] transition-colors whitespace-nowrap self-start md:self-auto"
              >
                <span>View All Services</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {SERVICES.map((srv, idx) => (
                <article
                  key={srv.id}
                  className="rounded-xl bg-white border border-[#1C1714]/10 overflow-hidden flex flex-col justify-between group transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-18px_rgba(24,20,17,0.2)]"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-[#FAF8F5] overflow-hidden border-b border-[#1C1714]/8">
                      <Image
                        src={srv.heroImage}
                        alt={srv.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <h3 className="text-base sm:text-lg font-semibold text-[#1C1714] group-hover:text-[#8C5E30] transition-colors leading-snug">
                        <span className="font-mono tabular-nums text-xs text-[#A67432] mr-2">
                          0{idx + 1}.
                        </span>
                        {srv.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#61564C] leading-relaxed line-clamp-3">
                        {srv.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#1C1714]/8 flex items-center justify-between gap-3 bg-[#FCFBF9]">
                    <Link
                      href={`/services#${srv.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1C1714] hover:text-[#8C5E30] transition-colors whitespace-nowrap"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openQuickEnquiry(srv.enquiryPrefill)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#1C1714] text-[#FAF8F5] hover:bg-[#322923] text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      Enquire
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 6. ABOUT & SUS GAON DEPOT (Clean Split — No Box-in-Box) */}
        {/* ======================================================== */}
        <section className="bg-white py-16 lg:py-24 border-b border-[#1C1714]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Storefront Photography */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[2/1] w-full rounded-2xl overflow-hidden border border-[#1C1714]/12 bg-[#FAF8F5] shadow-[0_18px_40px_-24px_rgba(24,20,17,0.22)]">
                  <Image
                    src="/assets/aistudio/IMG-20261102-WA0034_68b39730.jpg"
                    alt="PLYDOTCOM Physical Wholesale Depot Storefront at Sus Gaon, Pune"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Editorial Story & Key Facts */}
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-mono tracking-[0.14em] text-[#8C5E30] font-semibold">
                  About PLYDOTCOM · Sus Gaon, Pune
                </p>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1714] leading-tight [text-wrap:balance]">
                  {t.aboutTeaser.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#52483F] leading-relaxed">
                  {t.aboutTeaser.description}
                </p>

                {/* Unboxed Key Figures */}
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#1C1714]/10">
                  <div>
                    <div className="text-xl sm:text-2xl font-serif font-bold tabular-nums text-[#1C1714]">
                      5+
                    </div>
                    <div className="text-xs text-[#61564C]">Authorised Brands</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-serif font-bold tabular-nums text-[#1C1714]">
                      8
                    </div>
                    <div className="text-xs text-[#61564C]">Material Categories</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-serif font-bold text-[#1C1714]">
                      Pune
                    </div>
                    <div className="text-xs text-[#61564C]">Direct Yard Supply</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1C1714] text-[#FAF8F5] hover:bg-[#322923] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>{t.aboutTeaser.exploreMore}</span>
                    <ArrowRight className="w-4 h-4 text-[#D49B4B]" />
                  </Link>
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#1C1714]/20 text-[#1C1714] hover:bg-[#FAF8F5] hover:border-[#8C5E30] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    View Depot Gallery
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 7. CURATED DEPOT & MATERIAL GALLERY (Diverse 6-Tile Grid) */}
        {/* ======================================================== */}
        <section className="bg-[#FAF8F5] py-16 lg:py-24 border-b border-[#1C1714]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-1.5">
                <p className="text-xs font-mono tracking-[0.14em] text-[#8C5E30] font-semibold">
                  Showroom &amp; Materials
                </p>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1714] tracking-tight">
                  Depot &amp; Product Gallery
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#1C1714] hover:text-[#8C5E30] transition-colors whitespace-nowrap"
              >
                <span>View Full Gallery</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {curatedGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedGalleryItem(item)}
                  className="text-left rounded-xl overflow-hidden bg-white border border-[#1C1714]/10 cursor-pointer group hover:border-[#C89242]/70 hover:shadow-[0_12px_30px_-18px_rgba(24,20,17,0.22)] transition-all flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B]"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#F5F0E8]/70 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#1C1714]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="w-9 h-9 rounded-full bg-white/95 text-[#1C1714] flex items-center justify-center shadow-md">
                        <Eye className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-[#1C1714]/8 flex items-center justify-between gap-2 w-full">
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-[#8C5E30] truncate">
                        {item.category}
                      </p>
                      <h3 className="text-xs sm:text-sm font-semibold text-[#1C1714] group-hover:text-[#8C5E30] transition-colors truncate">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 8. VISIT US & LOCATION MAP */}
        {/* ======================================================== */}
        <section className="bg-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-mono tracking-[0.14em] text-[#8C5E30] font-semibold">
                  Visit Us in Sus Gaon, Pune
                </p>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1714] leading-tight [text-wrap:balance]">
                  {t.ctaBanner.title}
                </h2>
                <p className="text-sm text-[#52483F] leading-relaxed">
                  {t.ctaBanner.subtitle}
                </p>

                <div className="space-y-3 pt-2 border-t border-[#1C1714]/10 text-sm text-[#3A312A]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#8C5E30] shrink-0 mt-1" />
                    <span>{BUSINESS.address.full}</span>
                  </p>
                  <p className="font-mono tabular-nums text-xs text-[#61564C] pl-6.5">
                    {BUSINESS.phones.primary.display} · {BUSINESS.phones.alternative.display}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={BUSINESS.phones.primary.link}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C1714] text-[#FAF8F5] font-semibold text-xs hover:bg-[#322923] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D49B4B]" />
                    <span>{t.ctaBanner.callNow}</span>
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS.phones.primary.clean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#128C7E] text-white font-semibold text-xs hover:bg-[#0E6D62] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>{t.ctaBanner.whatsappUs}</span>
                  </a>
                  <a
                    href={BUSINESS.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1C1714]/20 text-[#1C1714] font-medium text-xs hover:bg-[#FAF8F5] hover:border-[#8C5E30] transition-colors whitespace-nowrap"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 h-72 sm:h-96 rounded-2xl overflow-hidden border border-[#1C1714]/12 shadow-sm">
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

      {/* Dark Espresso Global Footer */}
      <Footer />

      {/* Lightbox for Gallery Preview */}
      <ImageLightbox
        item={selectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
      />

      {/* Support Widgets System, Dedicated Floating WhatsApp Quote CTA & Back to top */}
      <SupportWidgets
        externalOpenPanel={activePanel}
        onPanelChange={setActivePanel}
        hideWhatsAppButton
      />
      <FloatingWhatsAppQuoteButton />
      <BackToTop />
    </div>
  );
}
