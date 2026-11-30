"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Eye, Filter, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import ImageLightbox from "@/components/ImageLightbox";
import LayerDivider from "@/components/LayerDivider";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import { BUSINESS } from "@/data/business";
import { Locale } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

type GalleryCategory =
  | "All"
  | "Business & Showroom"
  | "Founder & Promotional Creatives"
  | "Products"
  | "Brand Promotions"
  | "Plywood & Wood Materials";

export default function GalleryPage() {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories: GalleryCategory[] = [
    "All",
    "Business & Showroom",
    "Founder & Promotional Creatives",
    "Products",
    "Brand Promotions",
    "Plywood & Wood Materials",
  ];

  const filteredItems = activeFilter === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const currentIndex = selectedItem ? filteredItems.findIndex((it) => it.id === selectedItem.id) : -1;
  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedItem(filteredItems[currentIndex - 1]);
    } else {
      setSelectedItem(filteredItems[filteredItems.length - 1]);
    }
  };
  const handleNext = () => {
    if (currentIndex < filteredItems.length - 1) {
      setSelectedItem(filteredItems[currentIndex + 1]);
    } else {
      setSelectedItem(filteredItems[0]);
    }
  };

  const openEnquiry = () => {
    saveEnquiryDraft({ interestedIn: "Gallery / Showroom Materials" });
    setActivePanel("enquiry");
  };

  const galleryJsonLd = {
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
        name: "Depot Showroom Gallery",
        item: `${BUSINESS.canonicalUrl}/gallery`,
      },
    ],
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#0B2B33] flex flex-col font-sans selection:bg-[#DFB47A] selection:text-[#023842]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={openEnquiry}
      />

      <main className="flex-1 overflow-x-clip">
        {/* Header */}
        <section className="bg-gradient-to-b from-[#F5EFE6] to-[#FAF8F5] text-[#0B2B33] py-14 lg:py-20 border-b border-[#035B6B]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#035B6B] uppercase bg-white px-3 py-1 rounded-full border border-[#DFB47A]/55 shadow-xs self-start">
                VISUAL REPOSITORY
              </span>
              <PlydotcomWatermark variant="hero-badge" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#0B2B33] leading-tight">
              Showroom, Products &amp; Creatives Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#3D555C] max-w-2xl leading-relaxed">
              Explore our Sus Gaon trade counter, official promotional posters, plywood core specimens, brand partnerships, and architectural joinery materials.
            </p>
          </div>
        </section>

        <LayerDivider />

        {/* Gallery Filter Chips */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Filter className="w-4 h-4 text-[#035B6B] shrink-0 mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all whitespace-nowrap border ${
                  activeFilter === cat
                    ? "bg-[#035B6B] text-[#DFB47A] border-[#035B6B] font-bold shadow-sm"
                    : "bg-white text-[#3D555C] border-[#035B6B]/22 hover:border-[#035B6B]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Gallery Grid - Natural Aspect Ratio & Oriented Alignment */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item) => {
              // Exact container aspect ratio matching image native orientation
              const aspectClass =
                item.aspect === "tall"
                  ? "aspect-[1/2]"
                  : item.aspectRatio === "2/1"
                  ? "aspect-[2/1]"
                  : item.aspectRatio === "16/9"
                  ? "aspect-[16/9]"
                  : item.aspectRatio === "16/10"
                  ? "aspect-[16/10]"
                  : item.aspectRatio === "4/3"
                  ? "aspect-[4/3]"
                  : item.aspectRatio === "5/3"
                  ? "aspect-[5/3]"
                  : item.aspectRatio === "3/4"
                  ? "aspect-[3/4]"
                  : item.aspectRatio === "4/5"
                  ? "aspect-[4/5]"
                  : item.aspect === "portrait"
                  ? "aspect-[2/3]"
                  : item.aspect === "square"
                  ? "aspect-square"
                  : "aspect-[16/10]";

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="break-inside-avoid group rounded-2xl bg-white border border-[#035B6B]/15 shadow-sm overflow-hidden flex flex-col cursor-pointer hover:shadow-2xl hover:border-[#DFB47A] transition-all transform hover:-translate-y-1"
                >
                  {/* Media Container sized strictly to native orientation */}
                  <div className={`relative ${aspectClass} w-full bg-[#FAF8F5] overflow-hidden`}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className={`transition-transform duration-300 group-hover:scale-[1.02] ${
                        item.image.endsWith(".svg") ? "object-cover" : "object-contain p-1.5"
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#035B6B]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="p-3 rounded-full bg-[#DFB47A] text-[#023842] shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                        <Eye className="w-5 h-5" />
                      </span>
                    </div>

                    {/* Category & Orientation Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="text-[10px] font-mono font-bold text-[#023842] bg-[#DFB47A] px-2 py-0.5 rounded shadow-sm">
                        {item.category}
                      </span>
                      <span className="text-[9px] font-mono font-medium text-[#0B2B33] bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded border border-[#035B6B]/20 shadow-xs">
                        {item.orientationLabel || item.aspect}
                      </span>
                    </div>

                    {/* Branded Watermark Stamp */}
                    <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1" />
                  </div>

                  {/* Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2 border-t border-[#035B6B]/10">
                    <div>
                      <h3 className="text-sm font-bold text-[#0B2B33] group-hover:text-[#035B6B] group-hover:underline">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#4A6269] mt-1 line-clamp-3 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-[#8F6832] font-semibold">
                      <span>Click to enlarge</span>
                      <span className="text-[#035B6B]">PLYDOTCOM Trade Archive</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Accessible Lightbox */}
      <ImageLightbox
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={filteredItems.length > 1}
        hasNext={filteredItems.length > 1}
      />

      <Footer />
      <SupportWidgets externalOpenPanel={activePanel} onPanelChange={setActivePanel} />
      <BackToTop />
    </div>
  );
}
