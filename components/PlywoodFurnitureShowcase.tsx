"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, ArrowRight, Layers, Hammer, Sparkles, Phone, MessageCircle } from "lucide-react";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";
import { PLYWOOD_FURNITURE, PlywoodFurnitureItem } from "@/data/furniture";
import { BUSINESS } from "@/data/business";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

interface PlywoodFurnitureShowcaseProps {
  onOpenEnquiry?: (prefill: string) => void;
}

export default function PlywoodFurnitureShowcase({ onOpenEnquiry }: PlywoodFurnitureShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<PlywoodFurnitureItem>(PLYWOOD_FURNITURE[0]);

  const categories = ["All", "Kitchen", "Bedroom", "Living Room", "Commercial", "Doors & Framing"];

  const filteredItems =
    selectedCategory === "All"
      ? PLYWOOD_FURNITURE
      : PLYWOOD_FURNITURE.filter((item) => item.category === selectedCategory);

  const handleEnquire = (item: PlywoodFurnitureItem) => {
    saveEnquiryDraft({
      interestedIn: `Furniture Woodwork: ${item.name} (${item.recommendedPlywood})`,
    });
    if (onOpenEnquiry) {
      onOpenEnquiry(`Materials for ${item.name}`);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#003F40] uppercase bg-[#E2C7A3]/40 px-3 py-1 rounded-full">
              FINISHED WOODWORK &amp; JOINERY
            </span>
            <span className="text-xs font-mono font-bold text-[#D6B58C] bg-[#003F40] px-2.5 py-0.5 rounded-full hidden sm:inline-block">
              WHOLESALE BOARDS IN ACTION
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#003F40]">
            Plywood Furniture &amp; Interior Applications
          </h2>
          <p className="text-sm text-gray-600 max-w-2xl leading-relaxed">
            See how PLYDOTCOM wholesale boards, CenturyPly marine sheets, and decorative laminates transform into enduring modular kitchens, warp-free wardrobes, and architectural joinery.
          </p>
        </div>

        {/* Quick WhatsApp Assistance */}
        <a
          href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(
            "Hello PLYDOTCOM, I want guidance on plywood and laminate grades required for my furniture project."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#128C7E] text-white hover:bg-[#0E6D62] text-xs font-bold transition-all shadow-md shrink-0"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>Consult Woodworking Desk</span>
        </a>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              const firstInCat = cat === "All" ? PLYWOOD_FURNITURE[0] : PLYWOOD_FURNITURE.find((i) => i.category === cat);
              if (firstInCat) setActiveItem(firstInCat);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all whitespace-nowrap border ${
              selectedCategory === cat
                ? "bg-[#003F40] text-[#D6B58C] border-[#003F40] shadow-md"
                : "bg-white text-gray-700 border-[#D6B58C]/40 hover:border-[#003F40] hover:text-[#003F40]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Furniture Spotlight Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        {/* Active Application Detailed Card (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-[#D6B58C]/50 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6B58C]/20 pb-4">
            <div>
              <span className="text-[11px] font-mono text-[#003F40] uppercase font-bold bg-[#E2C7A3]/40 px-2.5 py-0.5 rounded-full">
                {activeItem.category} APPLICATION
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#003F40] mt-1.5">
                {activeItem.name}
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#D6B58C] bg-[#002F32] px-3 py-1 rounded-lg">
              {activeItem.warrantyCoverage}
            </span>
          </div>

          <p className="text-sm text-gray-700 leading-relaxed">
            {activeItem.description}
          </p>

          {/* Core Technical Specifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F8F5EF] border border-[#D6B58C]/30 text-xs">
            <div className="space-y-1">
              <span className="font-mono text-[11px] text-[#003F40] font-bold uppercase block">
                Recommended Plywood Grade:
              </span>
              <p className="font-semibold text-gray-900">{activeItem.recommendedPlywood}</p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[11px] text-[#003F40] font-bold uppercase block">
                Recommended Thickness:
              </span>
              <p className="font-semibold text-gray-900">{activeItem.recommendedThickness}</p>
            </div>
            <div className="space-y-1 sm:col-span-2 pt-1 border-t border-[#D6B58C]/20">
              <span className="font-mono text-[11px] text-[#003F40] font-bold uppercase block">
                Surface &amp; Laminate Pairing:
              </span>
              <p className="text-gray-800">{activeItem.recommendedLaminate}</p>
            </div>
            <div className="space-y-1 sm:col-span-2 pt-1 border-t border-[#D6B58C]/20">
              <span className="font-mono text-[11px] text-[#003F40] font-bold uppercase block">
                Fittings &amp; Joinery Hardware:
              </span>
              <p className="text-gray-800">{activeItem.hardwarePairing}</p>
            </div>
          </div>

          {/* Construction details bullet list */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold text-[#003F40] uppercase tracking-wider">
              Engineering &amp; Fabrication Features:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
              {activeItem.constructionDetails.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#003F40] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 flex flex-wrap items-center gap-3 border-t border-[#D6B58C]/20">
            <button
              onClick={() => handleEnquire(activeItem)}
              className="px-6 py-3 rounded-xl bg-[#003F40] text-[#D6B58C] hover:bg-[#002F32] hover:text-white font-mono text-xs font-bold transition-all shadow-md flex items-center gap-2"
            >
              <span>Get Wholesale Sheet Cut-List Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(
                `Hello PLYDOTCOM, I am interested in wholesale sheets for making ${activeItem.name}. Please share recommended board rates.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-xl border border-[#003F40]/30 text-[#003F40] hover:bg-[#003F40]/10 font-mono text-xs font-semibold transition-colors flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Direct Trade Call</span>
            </a>
          </div>
        </div>

        {/* Visual Showcase with strict native aspect ratio (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-3xl bg-[#001F22] border-2 border-[#D6B58C]/40 p-4 sm:p-5 shadow-xl text-white space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#D6B58C] font-bold uppercase tracking-wider">
                AUTHENTIC MATERIAL VISUAL
              </span>
              <span className="text-[10px] font-mono bg-[#003F40] text-gray-300 px-2 py-0.5 rounded border border-[#D6B58C]/20">
                PROPORTIONAL ORIENTATION
              </span>
            </div>

            {/* Container respecting item's natural aspect ratio */}
            <div
              className={`relative w-full rounded-2xl overflow-hidden bg-[#001416] border border-[#D6B58C]/30 ${
                activeItem.aspectRatio === "1/2"
                  ? "aspect-[1/2] max-h-[460px] mx-auto"
                  : activeItem.aspectRatio === "1/1"
                  ? "aspect-square"
                  : activeItem.aspectRatio === "16/9"
                  ? "aspect-[16/9]"
                  : "aspect-[2/3] max-h-[460px] mx-auto"
              }`}
            >
              <Image
                src={activeItem.image}
                alt={`${activeItem.name} Material Specification`}
                fill
                className="object-contain p-2"
                referrerPolicy="no-referrer"
              />
              {/* Branded Watermark Component */}
              <PlydotcomWatermark variant="watermark" size="sm" position="bottom-right" className="m-2" />
            </div>

            <div className="space-y-1 text-xs">
              <p className="font-bold text-white">{activeItem.recommendedPlywood}</p>
              <p className="text-[#E2C7A3] text-[11px] leading-relaxed">
                Stocked in Sus Gaon depot. Alternate cross-grain hardwood plies, calibrated uniform thickness, and zero internal voids guarantee lasting furniture joinery.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Cards Grid For All 6 Applications */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
              activeItem.id === item.id
                ? "bg-[#003F40] text-white border-[#D6B58C] shadow-lg ring-2 ring-[#D6B58C]/50"
                : "bg-white text-gray-800 border-[#D6B58C]/40 hover:border-[#003F40] hover:shadow-md"
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                    activeItem.id === item.id
                      ? "bg-[#001F22] text-[#D6B58C]"
                      : "bg-[#E2C7A3]/40 text-[#003F40]"
                  }`}
                >
                  {item.category}
                </span>
                <span
                  className={`text-[10px] font-mono ${
                    activeItem.id === item.id ? "text-[#E2C7A3]" : "text-gray-500"
                  }`}
                >
                  {item.warrantyCoverage}
                </span>
              </div>
              <h4 className="text-base font-bold font-serif leading-snug">
                {item.name}
              </h4>
              <p
                className={`text-xs line-clamp-2 leading-relaxed ${
                  activeItem.id === item.id ? "text-gray-200" : "text-gray-600"
                }`}
              >
                {item.shortDesc}
              </p>
            </div>

            <div
              className={`pt-3 border-t text-xs font-mono flex items-center justify-between ${
                activeItem.id === item.id
                  ? "border-[#D6B58C]/30 text-[#D6B58C]"
                  : "border-gray-200 text-[#003F40]"
              }`}
            >
              <span>{activeItem.id === item.id ? "Currently Selected" : "Inspect Specs"}</span>
              <span className="font-bold">→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
