"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import {
  Search,
  Filter,
  PackagePlus,
  MessageCircle,
  ExternalLink,
  X,
  Check,
  Layers,
  ArrowRight,
  Eye,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import dynamic from "next/dynamic";
import EnquiryDrawer from "@/components/EnquiryDrawer";
import LayerDivider from "@/components/LayerDivider";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";

const PlywoodVisualizer3D = dynamic(
  () => import("@/components/3d/PlywoodVisualizer3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[460px] rounded-2xl bg-[#001F22] flex flex-col items-center justify-center p-8 text-center text-[#D6B58C]/70">
        <div className="w-8 h-8 border-2 border-[#D6B58C] border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-xs font-mono">Initializing 3D Joinery Studio...</p>
      </div>
    ),
  }
);
import { PRODUCTS, PRODUCT_CATEGORIES, ProductItem } from "@/data/products";
import { BUSINESS } from "@/data/business";
import { Locale } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

export default function ProductsPage() {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [modalImageIndex, setModalImageIndex] = useState<number>(0);

  // Enquiry list state (persisted in localStorage with try/catch)
  const [enquiryItems, setEnquiryItems] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("plydotcom_enquiry_list");
        if (stored) return JSON.parse(stored);
      } catch {
        // ignore
      }
    }
    return [];
  });
  const [enquiryDrawerOpen, setEnquiryDrawerOpen] = useState(false);
  const [show3dLab, setShow3dLab] = useState(false);

  // Sync category from URL query param if present
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      if (catParam) {
        const timer = setTimeout(() => {
          setSelectedCategory(catParam);
        }, 0);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  // Save enquiry items to localStorage
  const saveItems = (items: string[]) => {
    setEnquiryItems(items);
    try {
      localStorage.setItem("plydotcom_enquiry_list", JSON.stringify(items));
    } catch {
      // ignore
    }
  };

  const handleAddItem = (productName: string) => {
    if (!enquiryItems.includes(productName)) {
      const updated = [...enquiryItems, productName];
      saveItems(updated);
      setEnquiryDrawerOpen(true);
    } else {
      setEnquiryDrawerOpen(true);
    }
  };

  const handleRemoveItem = (productName: string) => {
    const updated = enquiryItems.filter((i) => i !== productName);
    saveItems(updated);
  };

  const handleClearItems = () => {
    saveItems([]);
  };

  const openEnquiryModal = (productName?: string) => {
    if (productName) {
      saveEnquiryDraft({ interestedIn: productName });
    }
    setActivePanel("enquiry");
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.categoryId === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1E2525] flex flex-col font-sans selection:bg-[#D6B58C] selection:text-[#003F40]">
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openEnquiryModal()}
      />

      <main className="flex-1">
        {/* Page Hero Header */}
        <section className="bg-[#002F32] text-[#F8F5EF] py-12 lg:py-16 border-b border-[#D6B58C]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <PlydotcomWatermark variant="hero-badge" />
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white mt-3">
                  Products &amp; Material Catalog
                </h1>
                <p className="text-sm sm:text-base text-[#E2C7A3] max-w-2xl mt-1">
                  Enquiry-based wholesale catalog. Add multiple items to your Enquiry List to receive a consolidated wholesale rate card.
                </p>
              </div>

              {/* Toggle 3D Studio Lab Button */}
              <button
                onClick={() => setShow3dLab(!show3dLab)}
                className={`px-4 py-2.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-2 transition-all shadow-md ${
                  show3dLab
                    ? "bg-[#D6B58C] text-[#003F40] border-[#D6B58C]"
                    : "bg-[#003F40] text-[#D6B58C] border-[#D6B58C]/40 hover:bg-[#001F22]"
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>{show3dLab ? "Close 3D Lab" : "Open 3D Joinery Studio"}</span>
              </button>
            </div>
          </div>
        </section>

        <LayerDivider />

        {/* Optional 3D Visualizer Drawer in Products */}
        {show3dLab && (
          <section className="bg-[#001F22] py-8 border-b border-[#D6B58C]/30 animate-in fade-in duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#D6B58C] font-semibold">
                  3D Plywood Core &amp; Hardware Assembly Viewer
                </span>
                <button
                  onClick={() => setShow3dLab(false)}
                  className="text-xs font-mono text-gray-400 hover:text-white"
                >
                  ✕ Close Viewer
                </button>
              </div>
              <PlywoodVisualizer3D />
            </div>
          </section>
        )}

        {/* Authentic Wholesale Pricing Guarantee Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="rounded-3xl overflow-hidden border-2 border-[#D6B58C]/40 bg-gradient-to-r from-[#8B1E1E] via-[#002F32] to-[#001F22] shadow-xl text-white">
            <div className="grid grid-cols-1 md:grid-cols-12 items-center">
              <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:h-64 w-full bg-[#1A0505]">
                <Image
                  src="/assets/aistudio/IMG-20261102-WA0033_fa127fe5.jpg"
                  alt="Wholesale Plywood Starting at ₹52/sft Guaranteed Low Price Banner"
                  fill
                  className="object-contain p-2"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="md:col-span-7 p-6 sm:p-8 space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider bg-[#FFDE59] text-[#8B1E1E] px-3 py-1 rounded-full">
                  GUARANTEED LOW WHOLESALE PRICE
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Plywood Starting at ₹52 Per Sft. (incl. GST)
                </h2>
                <p className="text-xs sm:text-sm text-[#F8F5EF]/90 leading-relaxed">
                  2X Refund if you find it cheaper elsewhere on verified like-for-like brand quotes. Direct volume rates on Plynerr, Greenply, and CenturyPly from our Sus Gaon, Pune depot.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://wa.me/918087962121?text=Hello%20PLYDOTCOM%2C%20I%20want%20to%20enquire%20about%20the%20Rs%2052%2Fsft%20wholesale%20plywood%20offer."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#FFDE59] text-[#8B1E1E] font-bold text-xs font-mono hover:bg-yellow-300 transition-colors shadow-md"
                  >
                    Claim ₹52/sft Wholesale Rate →
                  </a>
                  <span className="text-[11px] font-mono text-gray-300">
                    *T&amp;C Apply • Valid on bulk orders
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Main Body */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Desktop Left Sidebar: Category Filter */}
            <aside className="hidden lg:block lg:col-span-3 bg-white border border-[#D6B58C]/40 rounded-2xl p-4 shadow-sm sticky top-24 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#D6B58C]/20">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#003F40] uppercase tracking-wider">
                  <Filter className="w-4 h-4 text-[#003F40]" />
                  <span>Categories</span>
                </div>
                {selectedCategory !== "all" && (
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className="text-[11px] font-mono text-[#D6B58C] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                    selectedCategory === "all"
                      ? "bg-[#003F40] text-[#D6B58C] font-bold"
                      : "text-gray-700 hover:bg-[#F8F5EF]"
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-[10px] font-mono opacity-60">{PRODUCTS.length}</span>
                </button>

                {PRODUCT_CATEGORIES.map((cat) => {
                  const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                        selectedCategory === cat.id
                          ? "bg-[#003F40] text-[#D6B58C] font-bold"
                          : "text-gray-700 hover:bg-[#F8F5EF]"
                      }`}
                    >
                      <span className="truncate">{cat.name}</span>
                      <span className="text-[10px] font-mono opacity-60 ml-2">{count}</span>
                    </button>
                  );
                })}
              </div>

              {/* Enquiry list quick widget in sidebar */}
              <div className="pt-4 border-t border-[#D6B58C]/20 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-gray-700">
                  <span>Enquiry List:</span>
                  <strong className="text-[#003F40]">{enquiryItems.length} items</strong>
                </div>
                <button
                  onClick={() => setEnquiryDrawerOpen(true)}
                  className="w-full py-2 px-3 rounded-xl bg-[#003F40] hover:bg-[#002F32] text-[#D6B58C] text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <PackagePlus className="w-3.5 h-3.5" />
                  <span>View Enquiry Drawer</span>
                </button>
              </div>
            </aside>

            {/* Right Main Grid */}
            <div className="lg:col-span-9 space-y-6">
              {/* Search & Mobile Filter Bar */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search plywood, marine 710, laminates, hardware..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#D6B58C]/40 text-sm focus:outline-none focus:ring-1 focus:ring-[#003F40]"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Mobile Category Select */}
                <div className="lg:hidden">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-white border border-[#D6B58C]/40 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#003F40]"
                  >
                    <option value="all">All Categories ({PRODUCTS.length})</option>
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Floating Enquiry List Counter Button */}
              {enquiryItems.length > 0 && (
                <div className="p-3 rounded-xl bg-[#003F40] text-[#D6B58C] border border-[#D6B58C]/40 flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <PackagePlus className="w-4 h-4 text-[#D6B58C]" />
                    <span>
                      {enquiryItems.length} products selected for combined wholesale quote
                    </span>
                  </div>
                  <button
                    onClick={() => setEnquiryDrawerOpen(true)}
                    className="px-3 py-1 rounded-lg bg-[#D6B58C] text-[#003F40] font-bold text-xs hover:bg-[#E2C7A3] transition-colors"
                  >
                    Review List →
                  </button>
                </div>
              )}

              {/* Products Cards Grid */}
              {filteredProducts.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-white border border-[#D6B58C]/30 space-y-3">
                  <Search className="w-10 h-10 mx-auto text-gray-300" />
                  <h3 className="text-base font-bold text-gray-800">No matching products found</h3>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    Try adjusting your search query or reset the category filter to view our full wholesale inventory.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                    }}
                    className="px-4 py-2 rounded-xl bg-[#003F40] text-[#D6B58C] text-xs font-mono font-bold"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((prod) => {
                    const isAdded = enquiryItems.includes(prod.name);
                    return (
                      <div
                        key={prod.id}
                        className="rounded-2xl bg-white border border-[#D6B58C]/40 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all group"
                      >
                        {/* Image Preview */}
                        <div
                          onClick={() => {
                            setSelectedProduct(prod);
                            setModalImageIndex(0);
                          }}
                          className="relative aspect-[4/3] w-full bg-[#00181A] overflow-hidden cursor-pointer"
                        >
                          <Image
                            src={prod.images[0]}
                            alt={prod.name}
                            fill
                            className={`transition-transform duration-300 group-hover:scale-105 ${
                              prod.images[0].includes("Architect_Ply") || prod.images[0].includes("10-mm") || prod.images[0].includes("WA0030") || prod.images[0].includes("WA0032") || prod.images[0].includes("DSC_")
                                ? "object-contain p-2 bg-[#001416]"
                                : "object-cover"
                            }`}
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#001F22] via-transparent to-transparent opacity-60" />
                          <span className="absolute top-2.5 left-2.5 text-[10px] font-mono font-bold text-[#003F40] bg-[#D6B58C] px-2 py-0.5 rounded shadow">
                            {prod.categoryName}
                          </span>
                          <span className="absolute top-2.5 right-2.5 text-[9px] font-mono text-white/90 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded border border-white/10">
                            {prod.images[0].includes("e85f023a4f") ? "1:2 Sheet" : prod.images[0].includes("c93e4e06dd") || prod.images[0].includes("10-mm") ? "1:1 Macro" : "Proportional"}
                          </span>

                          {/* Branded Watermark Stamp */}
                          <PlydotcomWatermark variant="stamp" position="bottom-right" className="m-1" />
                        </div>

                        {/* Content */}
                        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                          <div className="space-y-1.5">
                            <h3
                              onClick={() => setSelectedProduct(prod)}
                              className="text-sm font-bold text-[#003F40] hover:underline cursor-pointer leading-snug"
                            >
                              {prod.name}
                            </h3>
                            <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                              {prod.shortDescription}
                            </p>
                          </div>

                          {/* Action Buttons */}
                          <div className="pt-2 border-t border-[#D6B58C]/20 flex flex-col gap-2">
                            <button
                              onClick={() => handleAddItem(prod.name)}
                              className={`w-full py-1.5 px-3 rounded-lg text-xs font-mono font-medium flex items-center justify-center gap-1.5 transition-colors border ${
                                isAdded
                                  ? "bg-green-50 text-green-700 border-green-300"
                                  : "bg-[#F8F5EF] text-[#003F40] border-[#D6B58C]/40 hover:bg-[#E2C7A3]/30"
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-green-600" />
                                  <span>Added to Enquiry List</span>
                                </>
                              ) : (
                                <>
                                  <PackagePlus className="w-3.5 h-3.5" />
                                  <span>+ Add to Enquiry List</span>
                                </>
                              )}
                            </button>

                            <div className="flex gap-2">
                              <button
                                onClick={() => openEnquiryModal(prod.name)}
                                className="flex-1 py-1.5 px-2 rounded-lg bg-[#003F40] text-[#D6B58C] hover:bg-[#002F32] hover:text-[#F8F5EF] text-xs font-mono font-bold transition-colors"
                              >
                                Enquire Now
                              </button>
                              <a
                                href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(
                                  `Hello PLYDOTCOM, I am enquiring about ${prod.name}. Please share wholesale rate card and sheet availability.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 px-2 rounded-lg bg-[#128C7E] text-white hover:bg-[#0E6D62] text-xs flex items-center justify-center"
                                aria-label={`Enquire about ${prod.name} on WhatsApp`}
                              >
                                <MessageCircle className="w-4 h-4 fill-current" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 animate-in fade-in duration-150"
        >
          <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#D6B58C]/50 flex flex-col max-h-[90vh]">
            <div className="relative aspect-[16/10] w-full bg-[#00181A]">
              <Image
                src={selectedProduct.images[modalImageIndex] || selectedProduct.images[0]}
                alt={selectedProduct.name}
                fill
                className="object-contain p-3"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                aria-label="Close detail modal"
                className="absolute top-3 right-3 p-1.5 rounded-full bg-black/70 text-white hover:bg-black transition-colors z-20"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-3 flex items-center gap-2 z-10">
                <span className="text-xs font-mono font-bold bg-[#D6B58C] text-[#003F40] px-2.5 py-1 rounded">
                  {selectedProduct.categoryName}
                </span>
                <span className="text-[10px] font-mono bg-black/60 text-white px-2 py-0.5 rounded">
                  View {modalImageIndex + 1} of {selectedProduct.images.length}
                </span>
              </div>
              {/* Branded Watermark Component */}
              <PlydotcomWatermark variant="watermark" size="md" position="bottom-right" className="m-2" />
            </div>

            {/* Thumbnail switcher if multiple images available */}
            {selectedProduct.images.length > 1 && (
              <div className="px-6 pt-3 flex items-center gap-2 border-b border-gray-100 bg-gray-50 pb-2 overflow-x-auto">
                <span className="text-[11px] font-mono text-gray-500 mr-1 shrink-0">Available Views:</span>
                {selectedProduct.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setModalImageIndex(i)}
                    className={`relative w-12 h-12 rounded-lg overflow-hidden border shrink-0 transition-all ${
                      modalImageIndex === i
                        ? "border-[#003F40] ring-2 ring-[#003F40] bg-black scale-105"
                        : "border-[#D6B58C]/50 bg-black/80 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`View ${i + 1}`}
                      fill
                      className="object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="p-6 overflow-y-auto space-y-4">
              <div>
                <h2 id="product-modal-title" className="text-xl font-bold text-[#003F40]">
                  {selectedProduct.name}
                </h2>
                <p className="text-xs font-mono text-[#D6B58C] uppercase tracking-wider mt-0.5">
                  Wholesale Enquiry Only • No Retail Surcharges
                </p>
              </div>

              <p className="text-sm text-gray-700 leading-relaxed">
                {selectedProduct.shortDescription}
              </p>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-[#003F40] uppercase">
                  Technical Highlights
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-800">
                  {selectedProduct.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 bg-[#F8F5EF] p-2 rounded-lg">
                      <Check className="w-3.5 h-3.5 text-[#003F40] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => {
                    handleAddItem(selectedProduct.name);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#003F40] text-[#D6B58C] hover:bg-[#002F32] font-mono text-xs font-bold flex items-center justify-center gap-2"
                >
                  <PackagePlus className="w-4 h-4" />
                  <span>Add to Enquiry List</span>
                </button>
                <a
                  href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(
                    `Hello PLYDOTCOM, I am interested in ${selectedProduct.name}. Please share wholesale quote and thickness details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-[#128C7E] hover:bg-[#0E6D62] text-white font-bold text-xs flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Multi-item Enquiry Drawer */}
      <EnquiryDrawer
        isOpen={enquiryDrawerOpen}
        onClose={() => setEnquiryDrawerOpen(false)}
        items={enquiryItems}
        onRemoveItem={handleRemoveItem}
        onClearItems={handleClearItems}
        onOpenQuickEnquiry={() => openEnquiryModal()}
      />

      <Footer />
      <SupportWidgets externalOpenPanel={activePanel} onPanelChange={setActivePanel} />
      <BackToTop />
    </div>
  );
}
