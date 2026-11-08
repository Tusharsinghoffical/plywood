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
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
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

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1E2525] flex flex-col font-sans selection:bg-[#D6B58C] selection:text-[#003F40]">
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={openEnquiry}
      />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#002F32] text-[#F8F5EF] py-14 lg:py-20 border-b border-[#D6B58C]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#D6B58C] uppercase bg-[#003F40] px-3 py-1 rounded-full border border-[#D6B58C]/30">
              VISUAL REPOSITORY
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white leading-tight">
              Showroom, Products &amp; Creatives Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#E2C7A3] max-w-2xl leading-relaxed">
              Explore our Sus Gaon trade counter, official promotional posters, plywood core specimens, brand partnerships, and architectural joinery materials.
            </p>
          </div>
        </section>

        <LayerDivider />

        {/* Gallery Filter Chips */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Filter className="w-4 h-4 text-[#003F40] shrink-0 mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all whitespace-nowrap border ${
                  activeFilter === cat
                    ? "bg-[#003F40] text-[#D6B58C] border-[#003F40] font-bold shadow-sm"
                    : "bg-white text-gray-700 border-[#D6B58C]/40 hover:border-[#003F40]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group rounded-2xl bg-white border border-[#D6B58C]/40 shadow-sm overflow-hidden flex flex-col cursor-pointer hover:shadow-xl hover:border-[#003F40] transition-all"
              >
                {/* Media Container (Uncropped posters shown with object-contain) */}
                <div className="relative aspect-[4/3] w-full bg-[#002F32] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className={`transition-transform duration-300 group-hover:scale-102 ${
                      item.aspect === "portrait" ? "object-contain p-2" : "object-cover"
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#002F32]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-2.5 rounded-full bg-[#D6B58C] text-[#003F40] shadow-lg">
                      <Eye className="w-5 h-5" />
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 text-[10px] font-mono font-bold text-[#003F40] bg-[#D6B58C] px-2 py-0.5 rounded shadow-sm">
                    {item.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <h3 className="text-sm font-bold text-[#003F40] group-hover:underline">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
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
