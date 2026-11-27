"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ExternalLink, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PRODUCT_CATEGORIES } from "@/data/products";
import LayerDivider from "./LayerDivider";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#181411] text-[#FAF8F5] border-t border-[#D49B4B]/30 relative">
      <LayerDivider />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-32 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-8">
          {/* Col 1: Business Identity & Founder */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative w-44 sm:w-56 h-14 sm:h-16">
              <Image
                src="/assets/aistudio/file_00000000f38c82118b091ee25a335375_a48a552e.png"
                alt="PLYDOTCOM Wholesale Plywood Logo"
                fill
                className="object-contain object-left"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-sm text-[#CFC5B9] leading-relaxed max-w-md">
              {BUSINESS.tagline}. Based in Sus Gaon, Pune, PLYDOTCOM is your single destination for wholesale commercial &amp; marine grade plywood, decorative laminates, architectural hardware, doors and complete interior woodworking solutions.
            </p>
            <div className="pt-2 text-xs font-mono text-[#D49B4B]">
              <span>Founder: </span>
              <strong className="text-[#FAF8F5] font-bold">{BUSINESS.founder.name}</strong> ({BUSINESS.founder.designation})
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {BUSINESS.brands.map((b) => (
                <span
                  key={b.id}
                  className="px-2.5 py-1 rounded bg-[#231D18] border border-[#D49B4B]/30 text-[11px] font-mono text-[#ECE5DC] font-medium"
                >
                  {b.name}
                </span>
              ))}
              <span className="px-2.5 py-1 rounded bg-[#231D18] border border-[#D49B4B]/30 text-[11px] font-mono text-[#ECE5DC] font-medium">
                Recold Ply
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#E6C38E] uppercase">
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
                    className="text-[#D8CEC2] hover:text-[#E6C38E] hover:underline transition-colors flex items-center gap-1 group"
                  >
                    <span className="text-xs text-[#D49B4B] group-hover:text-[#E6C38E]">›</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Product Categories */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#E6C38E] uppercase">
              Materials
            </h3>
            <ul className="space-y-2 text-sm">
              {PRODUCT_CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-[#D8CEC2] hover:text-[#E6C38E] hover:underline transition-colors flex items-center gap-1 group"
                  >
                    <span className="text-xs text-[#D49B4B] group-hover:text-[#E6C38E]">›</span>
                    <span className="truncate">{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="text-xs font-mono text-[#E6C38E] hover:text-[#FAF8F5] hover:underline font-bold flex items-center gap-1">
                  <span>View All Categories</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Contact Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#E6C38E] uppercase">
              Sus Gaon Depot
            </h3>
            <div className="space-y-2.5 text-xs text-[#D8CEC2]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D49B4B] shrink-0 mt-0.5" />
                <address className="not-italic leading-tight text-[#FAF8F5]">
                  {BUSINESS.address.full}
                </address>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D49B4B] shrink-0" />
                <div className="flex flex-col font-mono text-xs">
                  <a href={BUSINESS.phones.primary.link} className="hover:text-[#E6C38E] font-bold text-[#FAF8F5]">
                    {BUSINESS.phones.primary.display} (Primary)
                  </a>
                  <a href={BUSINESS.phones.alternative.link} className="hover:text-[#E6C38E] text-[#CFC5B9]">
                    {BUSINESS.phones.alternative.display}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-4 h-4 text-[#D49B4B] shrink-0" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#E6C38E] text-[#FAF8F5] font-mono break-all sm:break-normal">
                  {BUSINESS.email}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={BUSINESS.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#27211C] text-[#E6C38E] hover:bg-[#D49B4B] hover:text-[#181411] border border-[#D49B4B]/40 text-xs font-mono font-semibold transition-colors shadow-xs"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Trademark, Copyright & Developer Credit */}
        <div className="mt-12 pt-8 border-t border-[#D49B4B]/20 space-y-3 text-xs text-[#B8ACA0] font-mono">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-center md:text-left">
              © {currentYear} {BUSINESS.name} — Wholesale Plywood &amp; Interior Solutions, Pune. All rights reserved.
            </p>
            <p className="text-center md:text-right">
              All brand names, trademarks and logos are property of their respective owners.
            </p>
          </div>
          <div className="pt-3 border-t border-[#D49B4B]/10 flex flex-wrap items-center justify-center md:justify-between gap-2 text-[#CFC5B9]">
            <span>
              Developed &amp; Maintained by{" "}
              <strong className="text-[#FAF8F5] font-semibold">Tushar Singh</strong>
            </span>
            <a
              href="https://www.codewithtushar.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E6C38E] hover:text-[#FAF8F5] hover:underline font-semibold transition-colors whitespace-nowrap"
            >
              <span>Connect here (codewithtushar.me)</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
