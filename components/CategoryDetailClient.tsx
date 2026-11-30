"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MessageCircle, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import LayerDivider from "@/components/LayerDivider";
import { ProductCategory, ProductItem } from "@/data/products";
import { BUSINESS } from "@/data/business";
import { Locale } from "@/data/i18n";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

interface CategoryDetailClientProps {
  category: ProductCategory;
  categoryProducts: ProductItem[];
}

export default function CategoryDetailClient({
  category,
  categoryProducts,
}: CategoryDetailClientProps) {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  const openEnquiry = (prefill?: string) => {
    if (prefill) saveEnquiryDraft({ interestedIn: prefill });
    setActivePanel("enquiry");
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#0B2B33] flex flex-col font-sans selection:bg-[#DFB47A] selection:text-[#023842]">
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => openEnquiry(category.name)}
      />

      <main className="flex-1 overflow-x-clip">
        {/* Category Hero */}
        <section className="bg-gradient-to-b from-[#F5EFE6] to-[#FAF8F5] text-[#0B2B33] py-12 lg:py-16 border-b border-[#035B6B]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs font-mono text-[#4A6269]" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#035B6B]">Home</Link>
              <span>/</span>
              <Link href="/products" className="hover:text-[#035B6B]">Products</Link>
              <span>/</span>
              <span className="text-[#8F6832] font-semibold">{category.name}</span>
            </nav>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#035B6B] uppercase bg-white px-3 py-1 rounded-full border border-[#035B6B]/20 shadow-xs inline-block">
                  CATEGORY PROFILE
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#0B2B33]">
                  {category.name}
                </h1>
                <p className="text-sm sm:text-base text-[#3D555C] leading-relaxed max-w-2xl">
                  {category.shortDescription}
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-[#035B6B]">
                  {category.highlightPoints.map((pt, i) => (
                    <span key={i} className="px-2.5 py-1 rounded bg-white border border-[#035B6B]/20 shadow-xs">
                      ✓ {pt}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-4 flex justify-start md:justify-end">
                <button
                  onClick={() => openEnquiry(category.name)}
                  className="px-6 py-3 rounded-xl bg-[#035B6B] text-[#DFB47A] font-bold text-sm hover:bg-[#024552] hover:text-white transition-colors shadow-md"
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
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B2B33]">
              Available Specifications ({categoryProducts.length})
            </h2>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#035B6B] hover:text-[#8F6832] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Full Catalog</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryProducts.map((prod) => (
              <div
                key={prod.id}
                className="rounded-2xl bg-white border border-[#035B6B]/18 hover:border-[#DFB47A] shadow-sm overflow-hidden flex flex-col justify-between p-5 space-y-4 hover:shadow-xl transition-all"
              >
                <div className="space-y-3">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#035B6B]/15">
                    <Image
                      src={prod.images[0]}
                      alt={prod.name}
                      fill
                      className={
                        prod.images[0].endsWith(".svg") ? "object-cover" : "object-contain p-1.5"
                      }
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-base font-bold text-[#0B2B33]">{prod.name}</h3>
                  <p className="text-xs text-[#4A6269] leading-relaxed">{prod.shortDescription}</p>
                  <div className="space-y-1 pt-1">
                    {prod.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-[#3D555C]">
                        <Check className="w-3.5 h-3.5 text-[#035B6B] shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#035B6B]/10 flex gap-2">
                  <button
                    onClick={() => openEnquiry(prod.name)}
                    className="flex-1 py-2 rounded-xl bg-[#035B6B] text-[#DFB47A] hover:bg-[#024552] hover:text-white text-xs font-mono font-bold transition-colors"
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
