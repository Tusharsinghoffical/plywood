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
  Eye,
  MapPin,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { BRANDS } from "@/data/brands";
import { SERVICES } from "@/data/services";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import LayerDivider from "@/components/LayerDivider";
import ImageLightbox from "@/components/ImageLightbox";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import BlurUpProductImage from "@/components/BlurUpProductImage";
import FloatingWhatsAppQuoteButton from "@/components/FloatingWhatsAppQuoteButton";
import { getCategoryBlurDataUrl } from "@/lib/imagePlaceholders";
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
        {/* 1. HERO SECTION */}
        {/* ======================================================== */}
        <section className="relative bg-gradient-to-b from-[#F4EEE5] to-[#FAF8F5] text-[#27211C] overflow-hidden py-10 sm:py-14 lg:py-20 border-b border-[#D49B4B]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Headlines & Call to Actions */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <PlydotcomWatermark variant="hero-badge" />
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D49B4B]/40 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-[#D49B4B]" />
                    <span className="text-[11px] font-mono font-bold tracking-widest text-[#8C5E30] uppercase">
                      {t.hero.badge}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-[#27211C] leading-tight">
                    {t.hero.title}
                  </h1>
                  <p className="text-lg sm:text-xl font-serif font-semibold text-[#8C5E30]">
                    {t.hero.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-gray-700 max-w-xl leading-relaxed">
                  {t.hero.description}
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/products"
                    className="px-5 py-3 rounded-xl bg-[#D49B4B] text-[#27211C] text-sm font-bold tracking-wide hover:bg-[#E6C38E] transition-all shadow-md active:scale-95 flex items-center gap-2 group"
                  >
                    <span>{t.hero.ctaExplore}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <button
                    onClick={() => openQuickEnquiry()}
                    className="px-5 py-3 rounded-xl bg-white text-[#27211C] border border-[#D49B4B]/50 text-sm font-bold hover:bg-[#EFE6D8] transition-all shadow-sm active:scale-95"
                  >
                    {t.hero.ctaEnquiry}
                  </button>
                </div>

                {/* Local Trust Badges */}
                <div className="pt-4 border-t border-[#D49B4B]/25 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono text-[#27211C]/85">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8C5E30] shrink-0" />
                    <span>Sus Gaon, Pune Depot</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8C5E30] shrink-0" />
                    <span>Wholesale Trade Supply</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                    <CheckCircle2 className="w-4 h-4 text-[#8C5E30] shrink-0" />
                    <span>Carpentry &amp; Design</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Founder Portrait */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#D49B4B]/50 shadow-xl bg-[#F4EEE5]">
                  <Image
                    src="/assets/aistudio/DSC_5382_52a98927.JPG"
                    alt="Rakesh Patil, Founder of PLYDOTCOM Wholesale Plywood Pune"
                    fill
                    className="object-cover object-top"
                    priority
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#27211C]/50 via-transparent to-transparent opacity-60" />
                  <PlydotcomWatermark variant="watermark" size="sm" position="top-right" className="m-3" />

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3 rounded-xl bg-white/95 border border-[#D49B4B]/45 backdrop-blur-xs shadow-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-sm font-bold text-[#27211C] tracking-wide">
                          {BUSINESS.founder.name}
                        </h2>
                        <p className="text-[11px] font-mono text-[#8C5E30] font-semibold">
                          {BUSINESS.founder.designation} • {BUSINESS.name}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono font-bold bg-[#F4EEE5] text-[#8C5E30] px-2 py-0.5 rounded border border-[#D49B4B]/30">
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
        {/* 2. FOUR CORE HIGHLIGHTS */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-[#D49B4B]/40 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#27211C] text-[#D49B4B] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#27211C]">
                {t.highlights.quality}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {t.highlights.qualityDesc}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#D49B4B]/40 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#27211C] text-[#D49B4B] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#27211C]">
                {t.highlights.brands}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {t.highlights.brandsDesc}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#D49B4B]/40 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#27211C] text-[#D49B4B] flex items-center justify-center">
                <Hammer className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#27211C]">
                {t.highlights.carpentry}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {t.highlights.carpentryDesc}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#D49B4B]/40 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#27211C] text-[#D49B4B] flex items-center justify-center">
                <HomeIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#27211C]">
                {t.highlights.interiors}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {t.highlights.interiorsDesc}
              </p>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 3. PRODUCT CATEGORIES (Clean 8-Category Grid) */}
        {/* ======================================================== */}
        <section className="bg-[#F4EEE5] text-[#27211C] py-14 lg:py-20 border-y border-[#D49B4B]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-mono font-bold tracking-widest text-[#8C5E30] uppercase">
                  TRADE &amp; RETAIL SUPPLIES
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                  {t.categoriesSection.title}
                </h2>
                <p className="text-xs sm:text-sm text-gray-700 max-w-xl">
                  {t.categoriesSection.subtitle}
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D49B4B] text-[#27211C] text-xs font-mono font-bold hover:bg-[#E6C38E] transition-colors shadow-xs self-start md:self-auto"
              >
                <span>{t.categoriesSection.viewAll}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PRODUCT_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl bg-white border border-[#D49B4B]/35 shadow-sm overflow-hidden flex flex-col justify-between group hover:border-[#8C5E30] hover:shadow-md transition-all"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-[#FAF8F5] overflow-hidden border-b border-[#D49B4B]/20">
                      <BlurUpProductImage
                        src={cat.image}
                        alt={cat.name}
                        blurDataUrl={getCategoryBlurDataUrl(cat.id)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-2.5 group-hover:scale-105"
                      />
                      <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1.5" />
                    </div>

                    <div className="p-4 space-y-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-[#27211C] group-hover:text-[#8C5E30] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                        {cat.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-[#D49B4B]/15">
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className="text-xs font-mono font-bold text-[#8C5E30] hover:underline"
                    >
                      Explore →
                    </Link>
                    <button
                      onClick={() => openQuickEnquiry(cat.name)}
                      className="px-3 py-1 rounded-lg bg-[#F4EEE5] hover:bg-[#D49B4B] text-[#27211C] text-xs font-semibold transition-colors border border-[#D49B4B]/35"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 4. AUTHORISED DISTRIBUTOR BRANDS (5 Official Brands) */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
                GENUINE WHOLESALE CHANNELS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                {t.brandsSection.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 max-w-xl">
                {t.brandsSection.subtitle}
              </p>
            </div>
            <Link
              href="/brands"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#27211C] text-[#D49B4B] text-xs font-mono font-bold hover:bg-[#181411] transition-colors self-start md:self-auto"
            >
              <span>Explore Brand Specs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {BRANDS.map((brand) => (
              <Link
                key={brand.id}
                href={`/brands#${brand.id}`}
                className="p-5 rounded-2xl bg-white border border-[#D49B4B]/40 shadow-sm hover:shadow-md hover:border-[#8C5E30] transition-all flex flex-col items-center text-center space-y-3 group"
              >
                <div
                  className={`w-full h-16 flex items-center justify-center rounded-xl px-3 py-2 ${
                    brand.darkLogoBg ? "bg-[#27211C]" : "bg-[#FAF8F5] border border-[#D49B4B]/20"
                  }`}
                >
                  <div className="relative w-full h-12">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} Authorised Distributor Logo`}
                      fill
                      className="object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#8C5E30] bg-[#F4EEE5] border border-[#D49B4B]/25 px-2.5 py-0.5 rounded-full">
                  {brand.badge}
                </span>
                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {brand.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* ======================================================== */}
        {/* 5. WOODWORKING & INTERIOR SERVICES (3 Services) */}
        {/* ======================================================== */}
        <section className="bg-[#F4EEE5] text-[#27211C] py-14 lg:py-20 border-y border-[#D49B4B]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-mono font-bold tracking-widest text-[#8C5E30] uppercase">
                  EXPERT WOODWORKING
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                  {t.servicesSection.title}
                </h2>
                <p className="text-xs sm:text-sm text-gray-700 max-w-xl">
                  {t.servicesSection.subtitle}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#27211C] border border-[#D49B4B]/45 text-xs font-mono font-bold hover:bg-[#D49B4B] transition-colors shadow-xs self-start md:self-auto"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES.map((srv, idx) => (
                <div
                  key={srv.id}
                  className="rounded-2xl bg-white border border-[#D49B4B]/35 shadow-sm overflow-hidden flex flex-col justify-between hover:border-[#8C5E30] hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-[#FAF8F5] overflow-hidden border-b border-[#D49B4B]/20">
                      <Image
                        src={srv.heroImage}
                        alt={srv.title}
                        fill
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[10px] font-mono font-bold text-[#27211C] bg-[#D49B4B] px-2 py-0.5 rounded">
                        SERVICE 0{idx + 1}
                      </span>
                      <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1.5" />
                    </div>
                    <div className="p-5 space-y-2">
                      <h3 className="text-base sm:text-lg font-bold text-[#27211C] group-hover:text-[#8C5E30] transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                        {srv.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#D49B4B]/20 flex items-center justify-between">
                    <Link
                      href={`/services#${srv.id}`}
                      className="text-xs font-mono font-bold text-[#8C5E30] hover:underline"
                    >
                      Learn More →
                    </Link>
                    <button
                      onClick={() => openQuickEnquiry(srv.enquiryPrefill)}
                      className="px-3 py-1.5 rounded-lg bg-[#D49B4B] text-[#27211C] text-xs font-bold hover:bg-[#E6C38E] transition-colors"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 6. ABOUT & DEPOT OVERVIEW */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-white rounded-3xl border border-[#D49B4B]/40 p-6 sm:p-8 lg:p-10 shadow-sm">
            {/* Storefront Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[2/1] rounded-2xl overflow-hidden border border-[#D49B4B]/40 bg-[#FAF8F5]">
                <Image
                  src="/assets/aistudio/IMG-20261102-WA0034_68b39730.jpg"
                  alt="PLYDOTCOM Physical Wholesale Depot Storefront at Sus Gaon, Pune"
                  fill
                  className="object-contain p-1"
                  referrerPolicy="no-referrer"
                />
                <PlydotcomWatermark variant="watermark" size="sm" position="bottom-right" className="m-2" />
              </div>
            </div>

            {/* About Summary */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
                ABOUT PLYDOTCOM • SUS GAON, PUNE
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C] leading-snug">
                {t.aboutTeaser.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {t.aboutTeaser.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="px-5 py-2.5 rounded-xl bg-[#27211C] text-[#D49B4B] hover:bg-[#181411] text-xs sm:text-sm font-bold transition-colors flex items-center gap-2"
                >
                  <span>{t.aboutTeaser.exploreMore}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/gallery"
                  className="px-5 py-2.5 rounded-xl border border-[#27211C]/30 text-[#27211C] hover:bg-[#27211C]/10 text-xs sm:text-sm font-medium transition-colors"
                >
                  View Depot Gallery
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 7. CURATED GALLERY PREVIEW (6 Items) */}
        {/* ======================================================== */}
        <section className="bg-[#F4EEE5] text-[#27211C] py-14 lg:py-20 border-t border-[#D49B4B]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold tracking-widest text-[#8C5E30] uppercase">
                  SHOWROOM &amp; MATERIALS
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                  Depot &amp; Product Gallery
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#8C5E30] hover:underline"
              >
                <span>View Full Gallery →</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {GALLERY_ITEMS.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedGalleryItem(item)}
                  className="rounded-xl overflow-hidden bg-white border border-[#D49B4B]/35 shadow-xs cursor-pointer group hover:border-[#8C5E30] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#FAF8F5] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#27211C]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Eye className="w-4 h-4 text-white drop-shadow" />
                    </div>
                  </div>
                  <div className="p-2.5 border-t border-[#D49B4B]/20">
                    <h4 className="text-[11px] font-bold text-[#27211C] group-hover:text-[#8C5E30] truncate">
                      {item.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* 8. CONTACT & LOCATION MAP */}
        {/* ======================================================== */}
        <section className="bg-white py-14 lg:py-20 border-t border-[#D49B4B]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-mono font-bold tracking-widest text-[#27211C] uppercase bg-[#E6C38E]/40 px-3 py-1 rounded-full">
                  VISIT US IN SUS GAON, PUNE
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#27211C]">
                  {t.ctaBanner.title}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {t.ctaBanner.subtitle}
                </p>

                <div className="space-y-2 text-xs sm:text-sm text-gray-700 pt-1">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#27211C] shrink-0 mt-0.5" />
                    <span>{BUSINESS.address.full}</span>
                  </p>
                  <p className="font-mono text-xs text-gray-600 pl-6">
                    Phones: {BUSINESS.phones.primary.display} • {BUSINESS.phones.alternative.display}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={BUSINESS.phones.primary.link}
                    className="px-4 py-2.5 rounded-xl bg-[#27211C] text-[#D49B4B] font-bold text-xs flex items-center gap-1.5 hover:bg-[#181411] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t.ctaBanner.callNow}</span>
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS.phones.primary.clean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-[#128C7E] text-white font-bold text-xs flex items-center gap-1.5 hover:bg-[#0E6D62] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>{t.ctaBanner.whatsappUs}</span>
                  </a>
                  <a
                    href={BUSINESS.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl border border-[#27211C]/30 text-[#27211C] font-mono font-semibold text-xs flex items-center gap-1.5 hover:bg-gray-50 transition-colors"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 h-64 sm:h-80 rounded-2xl overflow-hidden border border-[#D49B4B]/50 shadow-md">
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
