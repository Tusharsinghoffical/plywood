"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, PackagePlus, Check, ArrowRight, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import LayerDivider from "@/components/LayerDivider";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { BUSINESS } from "@/data/business";
import { Locale } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

export default function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  if (!category) {
    notFound();
  }

  const categoryProducts = PRODUCTS.filter((p) => p.categoryId === category.id);

  const openEnquiry = (prefill?: string) => {
    if (prefill) saveEnquiryDraft({ interestedIn: prefill });
    setActivePanel("enquiry");
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1E2525] flex flex-col font-sans selection:bg-[#D6B58C] selection:text-[#003F40]">
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openEnquiry(category.name)}
      />

      <main className="flex-1">
        {/* Category Hero */}
        <section className="bg-[#002F32] text-[#F8F5EF] py-12 lg:py-16 border-b border-[#D6B58C]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs font-mono text-[#D6B58C]/80" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/products" className="hover:text-white">Products</Link>
              <span>/</span>
              <span className="text-[#D6B58C] font-semibold">{category.name}</span>
            </nav>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#D6B58C] uppercase bg-[#003F40] px-3 py-1 rounded-full border border-[#D6B58C]/30">
                  CATEGORY PROFILE
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white">
                  {category.name}
                </h1>
                <p className="text-sm sm:text-base text-[#E2C7A3] leading-relaxed max-w-2xl">
                  {category.shortDescription}
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-[#D6B58C]">
                  {category.highlightPoints.map((pt, i) => (
                    <span key={i} className="px-2.5 py-1 rounded bg-[#001F22] border border-[#D6B58C]/25">
                      ✓ {pt}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-4 flex justify-end">
                <button
                  onClick={() => openEnquiry(category.name)}
                  className="px-6 py-3 rounded-xl bg-[#D6B58C] text-[#003F40] font-bold text-sm hover:bg-[#E2C7A3] transition-colors shadow-lg"
                >
                  Request Category Rate Card
                </button>
              </div>
            </div>
          </div>
        </section>

        <LayerDivider />

        {/* Category Products Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#003F40]">
              Available Specifications ({categoryProducts.length})
            </h2>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#003F40] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Full Catalog</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryProducts.map((prod) => (
              <div
                key={prod.id}
                className="rounded-2xl bg-white border border-[#D6B58C]/40 shadow-sm overflow-hidden flex flex-col justify-between p-5 space-y-4 hover:shadow-xl transition-all"
              >
                <div className="space-y-3">
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#002F32]">
                    <Image
                      src={prod.images[0]}
                      alt={prod.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-base font-bold text-[#003F40]">{prod.name}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{prod.shortDescription}</p>
                  <div className="space-y-1 pt-1">
                    {prod.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-gray-700">
                        <Check className="w-3.5 h-3.5 text-[#003F40] shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex gap-2">
                  <button
                    onClick={() => openEnquiry(prod.name)}
                    className="flex-1 py-2 rounded-xl bg-[#003F40] text-[#D6B58C] hover:bg-[#002F32] text-xs font-mono font-bold"
                  >
                    Enquire Item
                  </button>
                  <a
                    href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(
                      `Hello PLYDOTCOM, I am inquiring about ${prod.name} from the ${category.name} section.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-[#128C7E] text-white hover:bg-[#0E6D62]"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <SupportWidgets externalOpenPanel={activePanel} onPanelChange={setActivePanel} />
      <BackToTop />
    </div>
  );
}
