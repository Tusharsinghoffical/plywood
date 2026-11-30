"use client";

import React, { useState } from "react";
import {
  HelpCircle,
  ChevronDown,
  Tag,
  Truck,
  ShieldCheck,
  Building2,
  MessageCircle,
  Phone,
  Search,
  X,
  Sparkles,
} from "lucide-react";
import { BUSINESS } from "@/data/business";

export interface FaqItem {
  id: string;
  category: "pricing" | "delivery" | "warranty" | "depot";
  categoryLabel: string;
  question: string;
  answer: string;
  highlight?: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    id: "faq-pricing-calc",
    category: "pricing",
    categoryLabel: "Wholesale Pricing",
    question: "How does PLYDOTCOM calculate wholesale plywood pricing?",
    answer:
      "As an enquiry-based wholesale distributor in Sus Gaon, Pune, we supply genuine trade rates determined by board thickness (e.g., 6mm, 12mm, 16mm, 18mm, 19mm, 25mm), core composition (Commercial MR, BWR, BWP 710 Marine), brand specifications, and project sheet volume. Rather than inflating rates with arbitrary retail markups, we issue consolidated wholesale rate cards and tailored project estimates based directly on your cut-list.",
    highlight: "Transparent volume-based wholesale rate cards for trade partners & homeowners.",
  },
  {
    id: "faq-homeowner-pricing",
    category: "pricing",
    categoryLabel: "Wholesale Pricing",
    question: "Can homeowners purchase at wholesale rates, or is it strictly trade-only?",
    answer:
      "Homeowners outfitting their apartments, bungalows, or individual rooms can purchase directly from PLYDOTCOM at genuine wholesale rates. We help you review your carpenter's cut-list and schedule bulk deliveries so you benefit from the same direct distributor pricing as commercial contractors.",
    highlight: "Homeowners receive the same direct depot wholesale pricing.",
  },
  {
    id: "faq-bulk-delivery",
    category: "delivery",
    categoryLabel: "Bulk Delivery",
    question: "Do you offer bulk delivery directly to project sites across Pune?",
    answer:
      "Yes. We operate direct site dispatches from our Sus Gaon depot across Sus, Pashan, Baner, Wakad, Hinjewadi, Aundh, Kothrud, Bavdhan, and greater Pune. Transport logistics, edge protection during transit, and unloading coordination are scheduled directly with your site supervisor, contractor, or carpenter.",
    highlight: "Direct site delivery across Sus Gaon, Pashan, Baner, Wakad, Hinjewadi & Pune.",
  },
  {
    id: "faq-delivery-timelines",
    category: "delivery",
    categoryLabel: "Bulk Delivery",
    question: "What are the standard delivery lead times for bulk sheet orders?",
    answer:
      "In-stock core materials (such as CenturyPly Sainik 710, Greenply Marine, standard BWR boards, and Royale Touche 1.25mm laminates) are typically prepared for same-day or next-day site delivery from our Sus Gaon warehouse. Specialized veneer finishes, architectural doors, or large-volume sawn timber cuts are scheduled in alignment with your project timeline.",
    highlight: "Same-day or next-day dispatch for common in-stock specifications.",
  },
  {
    id: "faq-brand-warranties",
    category: "warranty",
    categoryLabel: "Brand Warranties",
    question: "What warranty terms apply to authorized brand purchases?",
    answer:
      "PLYDOTCOM is an authorized distributor of CenturyPly, ArchidPly, Greenply, and Royale Touche. Every sheet is 100% manufacturer-backed and supplied with official factory batch codes, ISI standard markings (IS:710 Marine, IS:303 Commercial/BWR), and applicable manufacturer warranty terms (including CenturyPly ViroKill / Club Prime protections and Greenply Virashield coverage). Official tax invoices and warranty documentation are provided with every wholesale dispatch.",
    highlight: "100% manufacturer warranty backed with official GST invoices.",
  },
  {
    id: "faq-authenticity-check",
    category: "warranty",
    categoryLabel: "Brand Warranties",
    question: "How can I verify that the plywood and laminates are genuine original products?",
    answer:
      "All boards supplied through our depot feature authentic manufacturer edge branding, batch serial numbers, and tamper-evident QR verification codes. Customers and architects are always encouraged to inspect the calibrated core veneers, phenolic resin lines, and official stamps in person at our Sus Gaon counter.",
    highlight: "Edge-stamped factory serials & tamper-evident manufacturer QR codes.",
  },
  {
    id: "faq-depot-visit",
    category: "depot",
    categoryLabel: "Depot Visit & Samples",
    question: "Can I visit the Sus Gaon depot to inspect physical laminate and veneer swatches?",
    answer:
      "Yes, you are warmly invited to visit our trade depot counter at No. 48/11/2, Shop No. 1/2 Tapkir Wasti, Near Shetty Garage, Sus-Pashan Road, Sus Gaon, Pune. We maintain comprehensive physical catalogs, including Royale Touche 1.25mm luxury laminate folders, natural wood veneer samples, HDHMR green-core cutaways, and working soft-close hardware displays.",
    highlight: "Working hardware displays & full 1.25mm laminate swatch folders on site.",
  },
  {
    id: "faq-cutlist-assistance",
    category: "depot",
    categoryLabel: "Depot Visit & Samples",
    question: "Can PLYDOTCOM review my architectural drawings or carpenter cut-list for estimates?",
    answer:
      "Yes. You can share your furniture cut-lists or architectural drawings with us directly over WhatsApp or in person at the depot. Our team will assist in estimating the required sheet count, recommending suitable board thicknesses for structural spans, and consolidating your hardware and adhesive requirements.",
    highlight: "Expert cut-list review and sheet count optimization assistance.",
  },
];

export default function ContactFaq() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-pricing-calc");

  const categories = [
    { id: "all", label: "All Questions", count: FAQ_DATA.length },
    { id: "pricing", label: "Wholesale Pricing", icon: Tag, count: FAQ_DATA.filter((f) => f.category === "pricing").length },
    { id: "delivery", label: "Bulk Delivery", icon: Truck, count: FAQ_DATA.filter((f) => f.category === "delivery").length },
    { id: "warranty", label: "Warranty & Authenticity", icon: ShieldCheck, count: FAQ_DATA.filter((f) => f.category === "warranty").length },
    { id: "depot", label: "Depot Visit & Samples", icon: Building2, count: FAQ_DATA.filter((f) => f.category === "depot").length },
  ];

  const cleanQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!cleanQuery) return true;
    return (
      faq.question.toLowerCase().includes(cleanQuery) ||
      faq.answer.toLowerCase().includes(cleanQuery) ||
      faq.categoryLabel.toLowerCase().includes(cleanQuery) ||
      (faq.highlight && faq.highlight.toLowerCase().includes(cleanQuery))
    );
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-labelledby="faq-heading">
      <div className="space-y-4 max-w-3xl mb-8">
        <span className="text-xs font-mono font-bold tracking-widest text-[#DFB47A] uppercase bg-[#035B6B] px-3.5 py-1 rounded-full border border-[#DFB47A]/35 inline-flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-[#DFB47A]" />
          TRADE KNOWLEDGE BASE
        </span>
        <h2 id="faq-heading" className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-[#0B2B33]">
          Frequently Asked Questions
        </h2>
        <p className="text-sm sm:text-base text-[#3D555C] leading-relaxed">
          Clear answers to common questions about wholesale plywood pricing, site delivery schedules in Pune, authorized brand warranties, and depot visits.
        </p>
      </div>

      {/* Interactive FAQ Search Bar */}
      <div className="max-w-2xl mb-8">
        <div className="relative flex items-center">
          <div className="absolute left-4 text-[#035B6B] pointer-events-none">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              // If searching, auto open first match
              if (e.target.value.trim() && filteredFaqs.length > 0) {
                setOpenFaqId(filteredFaqs[0].id);
              }
            }}
            placeholder="Search answers (e.g., pricing, site delivery, Wakad, BWP marine, warranty, cut-list)..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white border-2 border-[#035B6B]/25 text-base sm:text-sm text-[#0B2B33] placeholder:text-[#4A6269]/60 focus:outline-none focus:border-[#035B6B] focus:ring-2 focus:ring-[#035B6B]/15 shadow-sm transition-all"
            aria-label="Search frequently asked questions"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              aria-label="Clear search query"
              className="absolute right-3.5 p-1 rounded-full text-[#4A6269] hover:text-[#035B6B] hover:bg-[#F5EFE6] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {searchQuery && (
          <div className="flex items-center justify-between text-xs font-mono text-[#4A6269] mt-2 px-1">
            <span>
              Found <strong>{filteredFaqs.length}</strong> result{filteredFaqs.length === 1 ? "" : "s"} for &ldquo;{searchQuery}&rdquo;
            </span>
            <button
              onClick={clearSearch}
              className="text-[#035B6B] hover:text-[#8F6832] hover:underline font-bold"
            >
              Reset Search
            </button>
          </div>
        )}
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all flex items-center gap-1.5 border ${
                isSelected
                  ? "bg-[#035B6B] text-[#DFB47A] border-[#035B6B] shadow-sm"
                  : "bg-white text-[#3D555C] border-[#035B6B]/20 hover:bg-[#F5EFE6] hover:text-[#035B6B]"
              }`}
            >
              {cat.icon && <cat.icon className="w-3.5 h-3.5 shrink-0" />}
              <span>{cat.label}</span>
              <span
                className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] ${
                  isSelected ? "bg-[#024552] text-[#DFB47A]" : "bg-[#F5EFE6] text-[#4A6269]"
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty State when Search has no matches */}
      {filteredFaqs.length === 0 && (
        <div className="max-w-2xl p-8 rounded-3xl bg-white border border-[#035B6B]/25 text-center space-y-4 shadow-sm mb-8">
          <div className="w-12 h-12 rounded-2xl bg-[#035B6B]/10 text-[#035B6B] flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[#0B2B33]">
              No questions found for &ldquo;{searchQuery}&rdquo;
            </h3>
            <p className="text-xs text-[#4A6269] max-w-md mx-auto leading-relaxed">
              We couldn&apos;t find matching answers in this category. You can reset your search query or connect directly with our trade desk on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="px-4 py-2 rounded-xl bg-[#035B6B] text-[#DFB47A] text-xs font-mono font-bold hover:bg-[#024552] hover:text-white transition-colors"
            >
              Clear Search &amp; Show All
            </button>
            <a
              href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(
                `Hello PLYDOTCOM, I have a specific question: ${searchQuery}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#128C7E] text-white text-xs font-mono font-bold hover:bg-[#0E6D62] transition-colors inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>Ask Trade Desk</span>
            </a>
          </div>
        </div>
      )}

      {/* Accordion List */}
      <div className="space-y-3.5 max-w-4xl">
        {filteredFaqs.map((faq) => {
          const isOpen = openFaqId === faq.id;
          return (
            <div
              key={faq.id}
              className={`rounded-2xl transition-all border ${
                isOpen
                  ? "bg-white border-[#035B6B] shadow-md ring-1 ring-[#035B6B]/15"
                  : "bg-white/95 border-[#035B6B]/18 hover:border-[#DFB47A] hover:bg-white"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${faq.id}`}
                className="w-full text-left px-5 sm:px-6 py-4.5 flex items-start justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#035B6B] rounded-2xl"
              >
                <div className="space-y-1 pr-2">
                  <span className="inline-block text-[11px] font-mono font-bold text-[#035B6B] bg-[#DFB47A]/25 px-2 py-0.5 rounded border border-[#DFB47A]/45">
                    {faq.categoryLabel}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#0B2B33] leading-snug">
                    {faq.question}
                  </h3>
                </div>
                <div
                  className={`mt-1 p-1.5 rounded-full border transition-transform shrink-0 ${
                    isOpen
                      ? "bg-[#035B6B] text-[#DFB47A] border-[#035B6B] rotate-180"
                      : "bg-[#FAF8F5] text-[#4A6269] border-[#035B6B]/20"
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div
                  id={`faq-answer-${faq.id}`}
                  className="px-5 sm:px-6 pb-5 pt-1 space-y-3 text-sm text-[#3D555C] leading-relaxed border-t border-[#035B6B]/10"
                >
                  <p>{faq.answer}</p>
                  {faq.highlight && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-[#FAF8F5] border border-[#035B6B]/18 text-xs font-mono text-[#0B2B33]">
                      <span className="font-bold text-[#DFB47A] bg-[#035B6B] px-1.5 py-0.5 rounded text-[10px]">
                        KEY TAKEAWAY
                      </span>
                      <span>{faq.highlight}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Direct Contact Banner */}
      <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-[#F5EFE6] border-2 border-[#035B6B]/20 text-[#0B2B33] max-w-4xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 max-w-xl">
          <h3 className="text-lg sm:text-xl font-serif font-bold text-[#0B2B33]">
            Have a specific project cut-list or custom specification?
          </h3>
          <p className="text-xs sm:text-sm text-[#3D555C] leading-relaxed">
            Our trade desk at Sus Gaon is ready to review your requirements and provide itemized wholesale quotations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(
              "Hello PLYDOTCOM, I have a query regarding wholesale plywood pricing and site delivery."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#128C7E] hover:bg-[#0E6D62] text-white text-xs font-mono font-bold transition-all shadow-md active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp Us</span>
          </a>
          <a
            href={`tel:${BUSINESS.phones.primary.clean}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#035B6B] hover:bg-[#F2EAE0] border border-[#035B6B]/25 text-xs font-mono font-bold transition-all shadow-xs"
          >
            <Phone className="w-4 h-4 text-[#8F6832]" />
            <span>Call Trade Desk</span>
          </a>
        </div>
      </div>
    </section>
  );
}
