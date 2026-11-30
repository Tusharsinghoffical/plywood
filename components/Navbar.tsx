"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronRight, Phone, MessageSquareQuote, Globe } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { Locale, localeLabels, getTranslations } from "@/data/i18n";

export interface NavbarProps {
  onOpenQuickEnquiry?: () => void;
  currentLocale?: Locale;
  onLocaleChange?: (locale: Locale) => void;
}

export default function Navbar({
  onOpenQuickEnquiry,
  currentLocale = "en",
  onLocaleChange,
}: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const closeDropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const productsMenuRef = useRef<HTMLDivElement | null>(null);

  const openProductsDropdown = useCallback(() => {
    if (closeDropdownTimerRef.current) {
      clearTimeout(closeDropdownTimerRef.current);
      closeDropdownTimerRef.current = null;
    }
    setProductsDropdownOpen(true);
  }, []);

  const scheduleCloseProductsDropdown = useCallback(() => {
    if (closeDropdownTimerRef.current) {
      clearTimeout(closeDropdownTimerRef.current);
    }
    closeDropdownTimerRef.current = setTimeout(() => {
      setProductsDropdownOpen(false);
    }, 180);
  }, []);

  const t = getTranslations(currentLocale);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMobileMenuOpen(false);
      setMobileCategoriesOpen(false);
      setProductsDropdownOpen(false);
      setLangMenuOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setProductsDropdownOpen(false);
        setLangMenuOpen(false);
      }
    };
    const handlePointerDownOutside = (e: MouseEvent) => {
      if (productsMenuRef.current && !productsMenuRef.current.contains(e.target as Node)) {
        setProductsDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDownOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDownOutside);
      if (closeDropdownTimerRef.current) {
        clearTimeout(closeDropdownTimerRef.current);
      }
    };
  }, []);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/products", label: t.nav.products, hasDropdown: true },
    { href: "/services", label: t.nav.services },
    { href: "/brands", label: t.nav.brands },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#035B6B]/95 backdrop-blur-md border-b border-[#DFB47A]/30 shadow-md transition-all">
      {/* Top Trade Announcement Bar */}
      <div className="bg-[#024552] border-b border-[#DFB47A]/20 px-4 py-1.5 text-xs text-[#DCE8EA] hidden md:flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-[#DFB47A] font-semibold truncate">📍 Sus-Pashan Road, Sus Gaon, Pune</span>
          <span className="text-[#DFB47A]/45 hidden lg:inline">|</span>
          <span className="text-[#DCE8EA] hidden lg:inline truncate">Authorised Distributor: CenturyPly • ArchidPly • Greenply • Royale Touche • Recold Ply</span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS.phones.primary.link}
            className="flex items-center gap-1.5 text-white hover:text-[#DFB47A] transition-colors font-mono font-semibold"
          >
            <Phone className="w-3.5 h-3.5 text-[#DFB47A]" />
            <span>{BUSINESS.phones.primary.display}</span>
          </a>
          <span className="text-[#DFB47A]/45">|</span>
          <a
            href={BUSINESS.phones.alternative.link}
            className="text-[#DCE8EA] hover:text-white transition-colors font-mono"
          >
            {BUSINESS.phones.alternative.display}
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2" aria-label="Main Navigation">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 py-1.5 group focus:outline-none focus:ring-2 focus:ring-[#DFB47A] rounded-lg shrink-0">
          <div className="relative w-36 sm:w-48 lg:w-52 h-11 sm:h-14">
            <Image
              src="/assets/aistudio/file_00000000f38c82118b091ee25a335375_a48a552e.png"
              alt="PLYDOTCOM Wholesale Plywood & Interior Solutions 3D Gold Logo"
              fill
              className="object-contain object-left"
              priority
              referrerPolicy="no-referrer"
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  ref={productsMenuRef}
                  className="relative"
                  onMouseEnter={openProductsDropdown}
                  onMouseLeave={scheduleCloseProductsDropdown}
                >
                  <div
                    className={`flex items-center rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive || productsDropdownOpen
                        ? "text-[#DFB47A] bg-[#024552] font-semibold"
                        : "text-[#F2F7F8] hover:text-[#DFB47A] hover:bg-white/10"
                    }`}
                  >
                    <Link
                      href={link.href}
                      className="pl-3 pr-1 py-2 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB47A] rounded-l-lg"
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        productsDropdownOpen
                          ? setProductsDropdownOpen(false)
                          : openProductsDropdown()
                      }
                      aria-label="Toggle Product Categories"
                      aria-expanded={productsDropdownOpen}
                      className="pr-2.5 pl-1 py-2 rounded-r-lg text-[#DFB47A] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB47A]"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          productsDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {/* Zero-gap hover bridge + Deep Teal Dropdown Menu */}
                  {productsDropdownOpen && (
                    <div
                      onMouseEnter={openProductsDropdown}
                      onMouseLeave={scheduleCloseProductsDropdown}
                      className="absolute top-full left-0 pt-2 w-80 z-50"
                    >
                      <div className="bg-[#024552] border border-[#DFB47A]/35 rounded-2xl shadow-2xl p-2.5 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="px-3 py-1.5 border-b border-[#DFB47A]/20 mb-1.5 flex items-center justify-between">
                          <span className="text-[11px] font-mono font-bold tracking-widest text-[#DFB47A] uppercase">
                            Product Categories
                          </span>
                          <span className="text-[10px] font-mono text-[#BFD4D8]">
                            {PRODUCT_CATEGORIES.length} Lines
                          </span>
                        </div>
                        <div className="max-h-80 overflow-y-auto space-y-1 pr-0.5">
                          {PRODUCT_CATEGORIES.map((cat) => (
                            <Link
                              key={cat.id}
                              href={`/products?category=${cat.slug}`}
                              onClick={() => setProductsDropdownOpen(false)}
                              className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#F2F7F8] bg-[#035B6B]/75 hover:bg-[#056D80] hover:text-[#DFB47A] border border-transparent hover:border-[#DFB47A]/35 transition-all group/cat"
                            >
                              <span className="truncate">{cat.name}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#DFB47A] group-hover/cat:text-[#EAD0A8] group-hover/cat:translate-x-0.5 transition-all shrink-0" />
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2 pt-2 border-t border-[#DFB47A]/20">
                          <Link
                            href="/products"
                            onClick={() => setProductsDropdownOpen(false)}
                            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#DFB47A] hover:bg-[#EAD0A8] text-[#023842] text-xs font-mono font-bold transition-colors"
                          >
                            <span>View Full Catalog</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#DFB47A] bg-[#024552] font-semibold"
                    : "text-[#F2F7F8] hover:text-[#DFB47A] hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right CTA and Language Selector */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono text-[#F2F7F8] hover:bg-white/10 border border-[#DFB47A]/35 transition-colors"
              aria-label="Change Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#DFB47A]" />
              <span>{localeLabels[currentLocale]}</span>
              <ChevronDown className="w-3 h-3 opacity-75" />
            </button>
            {langMenuOpen && (
              <div className="absolute right-0 mt-1 w-28 bg-[#024552] border border-[#DFB47A]/35 rounded-lg shadow-2xl p-1 z-50">
                {(["en", "hi", "mr"] as Locale[]).map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      onLocaleChange?.(loc);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                      currentLocale === loc
                        ? "bg-[#DFB47A] text-[#023842] font-bold"
                        : "text-[#F2F7F8] hover:bg-[#035B6B] hover:text-[#DFB47A]"
                    }`}
                  >
                    {localeLabels[loc]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Quote Button */}
          <button
            onClick={onOpenQuickEnquiry}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#DFB47A] text-[#023842] text-sm font-bold tracking-wide hover:bg-[#EAD0A8] transition-all shadow-sm active:scale-95 whitespace-nowrap"
          >
            <MessageSquareQuote className="w-4 h-4" />
            <span>{t.nav.getQuote}</span>
          </button>
        </div>

        {/* Mobile & Tablet Hamburger Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={mobileMenuOpen}
            className="p-2.5 rounded-lg bg-[#024552] text-white border border-[#DFB47A]/40 hover:bg-[#056D80] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Tape-Measure Progress Bar Motif */}
      <div className="relative w-full h-1 bg-[#023842] overflow-hidden" role="progressbar" aria-valuenow={Math.round(scrollProgress)} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="h-full bg-gradient-to-r from-[#C49658] via-[#DFB47A] to-[#EAD0A8] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Deep Teal Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-[#024552] border-b border-[#DFB47A]/30 px-4 pt-4 pb-6 space-y-3 animate-in fade-in duration-200 shadow-2xl">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#DFB47A]/20">
            <span className="text-xs font-mono text-[#DFB47A] font-semibold">Language:</span>
            <div className="flex items-center gap-1.5">
              {(["en", "hi", "mr"] as Locale[]).map((loc) => (
                <button
                  key={loc}
                  onClick={() => onLocaleChange?.(loc)}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-medium transition-colors ${
                    currentLocale === loc ? "bg-[#DFB47A] text-[#023842] font-bold" : "text-[#F2F7F8] bg-[#035B6B] hover:bg-[#056D80]"
                  }`}
                >
                  {localeLabels[loc]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div key={link.href} className="rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between gap-1">
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex-1 block px-3 py-2.5 rounded-lg text-base font-medium ${
                          pathname.startsWith(link.href)
                            ? "bg-[#035B6B] text-[#DFB47A] font-semibold"
                            : "text-[#F2F7F8] hover:bg-white/10"
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
                        aria-label="Toggle Mobile Product Categories"
                        aria-expanded={mobileCategoriesOpen}
                        className="p-2.5 rounded-lg bg-[#035B6B] border border-[#DFB47A]/35 text-[#DFB47A]"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            mobileCategoriesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {mobileCategoriesOpen && (
                      <div className="mt-1 ml-3 pl-3 border-l border-[#DFB47A]/40 space-y-1 py-1">
                        {PRODUCT_CATEGORIES.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/products?category=${cat.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 rounded-lg text-xs font-medium text-[#DCE8EA] hover:bg-[#035B6B] hover:text-[#DFB47A]"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                    pathname === link.href ? "bg-[#035B6B] text-[#DFB47A] font-semibold" : "text-[#F2F7F8] hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuickEnquiry?.();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#DFB47A] hover:bg-[#EAD0A8] text-[#023842] font-bold text-base shadow-sm transition-colors"
            >
              <MessageSquareQuote className="w-5 h-5" />
              <span>{t.nav.getQuote}</span>
            </button>
          </div>

          <div className="pt-2 text-center text-xs font-mono text-[#BFD4D8]">
            Call: {BUSINESS.phones.primary.display} • {BUSINESS.phones.alternative.display}
          </div>
        </div>
      )}
    </header>
  );
}
