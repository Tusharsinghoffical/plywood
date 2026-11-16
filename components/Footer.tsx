"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ExternalLink, MessageSquare, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PRODUCT_CATEGORIES } from "@/data/products";
import LayerDivider from "./LayerDivider";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#14110F] text-[#FAF8F5] border-t border-[#D49B4B]/25 relative">
      <LayerDivider />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-24 md:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-8">
          {/* Col 1: Business Identity & Founder */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative w-44 sm:w-56 h-14 sm:h-16">
              <Image
                src="/assets/aistudio/file_00000000f38c82118b091ee25a335375_a48a552e.png"
                alt="PLYDOTCOM Wholesale Plywood Logo"
                fill
                className="object-contain object-left drop-shadow-md"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-sm text-[#E6C38E]/90 leading-relaxed max-w-md">
              {BUSINESS.tagline}. Based in Sus Gaon, Pune, PLYDOTCOM is your single destination for wholesale commercial &amp; marine grade plywood, decorative laminates, architectural hardware, doors and complete interior woodworking solutions.
            </p>
            <div className="pt-2 text-xs font-mono text-[#D49B4B]">
              <span>Founder: </span>
              <strong className="text-white font-semibold">{BUSINESS.founder.name}</strong> ({BUSINESS.founder.designation})
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {BUSINESS.brands.map((b) => (
                <span
                  key={b.id}
                  className="px-2.5 py-1 rounded bg-[#27211C] border border-[#D49B4B]/25 text-[11px] font-mono text-[#E6C38E]"
                >
                  {b.name}
                </span>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#D49B4B] uppercase">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About PLYDOTCOM" },
                { href: "/products", label: "Products Catalog" },
                { href: "/services", label: "Carpentry & Design" },
                { href: "/brands", label: "Authorised Brands" },
                { href: "/gallery", label: "Showroom Gallery" },
                { href: "/contact", label: "Contact & Directions" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-[#D49B4B] transition-colors flex items-center gap-1 group"
                  >
                    <span className="text-xs text-[#D49B4B]/60 group-hover:text-[#D49B4B]">›</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Product Categories */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#D49B4B] uppercase">
              Materials
            </h3>
            <ul className="space-y-2 text-sm">
              {PRODUCT_CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-gray-300 hover:text-[#D49B4B] transition-colors flex items-center gap-1 group"
                  >
                    <span className="text-xs text-[#D49B4B]/60 group-hover:text-[#D49B4B]">›</span>
                    <span className="truncate">{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="text-xs font-mono text-[#D49B4B] hover:underline font-semibold flex items-center gap-1">
                  <span>View All Categories</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Contact Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#D49B4B] uppercase">
              Sus Gaon Depot
            </h3>
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D49B4B] shrink-0 mt-0.5" />
                <address className="not-italic leading-tight text-[#E6C38E]">
                  {BUSINESS.address.full}
                </address>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D49B4B] shrink-0" />
                <div className="flex flex-col font-mono text-xs">
                  <a href={BUSINESS.phones.primary.link} className="hover:text-[#D49B4B] text-white">
                    {BUSINESS.phones.primary.display} (Primary)
                  </a>
                  <a href={BUSINESS.phones.alternative.link} className="hover:text-[#D49B4B] text-gray-300">
                    {BUSINESS.phones.alternative.display}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-4 h-4 text-[#D49B4B] shrink-0" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#D49B4B] text-gray-300 font-mono break-all sm:break-normal">
                  {BUSINESS.email}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={BUSINESS.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#27211C] text-[#D49B4B] hover:bg-[#181411] hover:text-[#FAF8F5] border border-[#D49B4B]/30 text-xs font-mono transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Trademark & Copyright notice */}
        <div className="mt-14 pt-8 border-t border-[#D49B4B]/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#E6C38E]/70 font-mono">
          <p>© {currentYear} {BUSINESS.name} — Wholesale Plywood &amp; Interior Solutions, Pune. All rights reserved.</p>
          <p className="text-center md:text-right">
            All brand names, trademarks and logos are property of their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
