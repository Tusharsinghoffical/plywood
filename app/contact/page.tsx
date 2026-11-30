"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Clock,
  Send,
  Building2,
  Check,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SupportWidgets, { ActivePanel } from "@/components/SupportWidgets";
import BackToTop from "@/components/BackToTop";
import LayerDivider from "@/components/LayerDivider";
import ContactFaq from "@/components/ContactFaq";
import PlydotcomWatermark from "@/components/PlydotcomWatermark";
import EnquirySuccessConfirmation from "@/components/EnquirySuccessConfirmation";
import { BUSINESS } from "@/data/business";
import { Locale } from "@/data/i18n";
import { getEnquiryDraft, saveEnquiryDraft, clearEnquiryDraft, EnquiryDraft } from "@/lib/enquiryDraft";
import { prepareEnquirySubmission, validatePhone } from "@/lib/submitEnquiry";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  // Draft state synchronized with enquiryDraft store
  const [draft, setDraft] = useState<EnquiryDraft>(getEnquiryDraft());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submissionState, setSubmissionState] = useState<"idle" | "submitting" | "opened">("idle");
  const [lastWaUrl, setLastWaUrl] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [mountTime] = useState(() => Date.now());

  // Real-time field interaction tracking
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  // Real-time Phone Validation Calculation
  const cleanPhone = draft.phone ? draft.phone.replace(/\D/g, "") : "";
  const phoneFeedback = useMemo(() => {
    if (!draft.phone.trim()) {
      return { isValid: false, message: "Mobile number is required for quote dispatch" };
    }
    if (cleanPhone.length < 10) {
      return {
        isValid: false,
        message: `Must be 10 digits (${cleanPhone.length}/10 entered)`,
      };
    }
    if (cleanPhone.length === 10) {
      if (!/^[6-9]/.test(cleanPhone)) {
        return {
          isValid: false,
          message: "Indian mobile numbers must start with 6, 7, 8, or 9",
        };
      }
      return {
        isValid: true,
        message: "Valid 10-digit Indian mobile number",
      };
    }
    return {
      isValid: false,
      message: `Number exceeds 10 digits (${cleanPhone.length} entered)`,
    };
  }, [draft.phone, cleanPhone]);

  // Real-time Email Validation Calculation
  const emailFeedback = useMemo(() => {
    if (!draft.email.trim()) {
      return { isValid: true, message: "" }; // Optional
    }
    if (EMAIL_REGEX.test(draft.email.trim())) {
      return {
        isValid: true,
        message: "Valid email address format",
      };
    }
    return {
      isValid: false,
      message: "Please enter a valid email address (e.g. name@example.com)",
    };
  }, [draft.email]);

  // Check URL query parameters for pre-filling buyer type or category
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const typeParam = params.get("type");
      const categoryParam = params.get("category");
      if (typeParam || categoryParam) {
        const timer = setTimeout(() => {
          const update = saveEnquiryDraft({
            buyerType: typeParam || undefined,
            interestedIn: categoryParam || undefined,
          });
          setDraft(update);
        }, 0);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Spam honeypot & time-on-page check
    if (honeypot || Date.now() - mountTime < 1000) {
      return;
    }

    setPhoneTouched(true);
    setEmailTouched(true);

    const errs: Record<string, string> = {};
    if (!draft.fullName.trim()) {
      errs.fullName = "Please enter your full name";
    }
    if (!draft.phone.trim() || !phoneFeedback.isValid) {
      errs.phone = phoneFeedback.message || "Please enter a valid 10-digit Indian mobile number";
    }
    if (draft.email.trim() && !emailFeedback.isValid) {
      errs.email = emailFeedback.message;
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSubmissionState("submitting");

    const result = prepareEnquirySubmission(draft);
    if (result.success && result.whatsappUrl) {
      setLastWaUrl(result.whatsappUrl);
      window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
      setSubmissionState("opened");
    }
  };

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
            name: "Contact & Sus Gaon Depot",
            item: `${BUSINESS.canonicalUrl}/contact`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How does PLYDOTCOM calculate wholesale plywood pricing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "As an enquiry-based wholesale distributor in Sus Gaon, Pune, we supply genuine trade rates determined by board thickness, core composition (Commercial MR, BWR, BWP 710 Marine), brand specifications, and project sheet volume.",
            },
          },
          {
            "@type": "Question",
            name: "Can homeowners purchase at wholesale rates, or is it strictly trade-only?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Homeowners outfitting their apartments, bungalows, or individual rooms can purchase directly from PLYDOTCOM at genuine wholesale rates. We help you review your carpenter's cut-list and schedule bulk deliveries.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer bulk delivery directly to project sites across Pune?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We operate direct site dispatches from our Sus Gaon depot across Sus, Pashan, Baner, Wakad, Hinjewadi, Aundh, Kothrud, Bavdhan, and greater Pune.",
            },
          },
          {
            "@type": "Question",
            name: "What are the standard delivery lead times for bulk sheet orders?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "In-stock core materials (such as CenturyPly Sainik 710, Greenply Marine, standard BWR boards, and Royale Touche 1.25mm laminates) are typically prepared for same-day or next-day site delivery from our Sus Gaon warehouse.",
            },
          },
          {
            "@type": "Question",
            name: "What warranty terms apply to authorized brand purchases?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "PLYDOTCOM is an authorized distributor of CenturyPly, ArchidPly, Greenply, and Royale Touche. Every sheet is 100% manufacturer-backed and supplied with official factory batch codes, ISI standard markings, and official GST invoices.",
            },
          },
          {
            "@type": "Question",
            name: "Can I visit the Sus Gaon depot to inspect physical laminate and veneer swatches?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, you are warmly invited to visit our trade depot counter at No. 48/11/2, Shop No. 1/2 Tapkir Wasti, Near Shetty Garage, Sus-Pashan Road, Sus Gaon, Pune. We maintain comprehensive physical catalogs and hardware displays.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#0B2B33] flex flex-col font-sans selection:bg-[#DFB47A] selection:text-[#023842]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => {
          const el = document.getElementById("contact-name");
          el?.focus();
        }}
      />

      <main className="flex-1 overflow-x-clip">
        {/* Header */}
        <section className="bg-gradient-to-b from-[#F5EFE6] to-[#FAF8F5] text-[#0B2B33] py-14 lg:py-20 border-b border-[#035B6B]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#035B6B] uppercase bg-white px-3 py-1 rounded-full border border-[#035B6B]/20 shadow-xs self-start">
                TRADE INQUIRIES &amp; DEPOT VISIT
              </span>
              <PlydotcomWatermark variant="hero-badge" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#0B2B33] leading-tight">
              Contact PLYDOTCOM
            </h1>
            <p className="text-sm sm:text-base text-[#3D555C] max-w-2xl leading-relaxed">
              Connect directly with our wholesale trade desk in Sus Gaon, Pune. Enquire via WhatsApp, phone call, or submit the quotation form below.
            </p>
          </div>
        </section>

        <LayerDivider />

        {/* Contact Details & Form Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 5 Cols: Verified Business Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#035B6B] uppercase bg-[#DFB47A]/25 border border-[#DFB47A]/40 px-3 py-1 rounded-full">
                  DEPOT &amp; SHOWROOM
                </span>
                <h2 className="text-2xl font-serif font-bold text-[#0B2B33]">
                  Sus Gaon Trade Counter
                </h2>
                <p className="text-xs sm:text-sm text-[#3D555C] leading-relaxed">
                  Located near Shetty Garage on Sus-Pashan Road, our depot handles direct vehicle loading, pallet distribution, and carpenter cutting orders.
                </p>

                {/* Depot Real Storefront Photo */}
                <div className="rounded-2xl overflow-hidden border border-[#035B6B]/20 shadow-md bg-[#FAF8F5]">
                  <div className="relative aspect-[2/1] w-full">
                    <Image
                      src="/assets/aistudio/IMG-20261102-WA0034_68b39730.jpg"
                      alt="PLYDOTCOM Wholesale Counter & Storefront on Sus-Pashan Road, Sus Gaon, Pune"
                      fill
                      className="object-contain"
                      priority
                      referrerPolicy="no-referrer"
                    />
                    <PlydotcomWatermark variant="watermark" size="md" position="bottom-right" className="m-2" />
                  </div>
                  <div className="px-3.5 py-2 bg-[#F5EFE6] border-t border-[#035B6B]/15 text-[11px] font-mono text-[#8F6832] flex items-center justify-between">
                    <span>Depot Entrance • Sus Gaon</span>
                    <span className="text-[#035B6B] font-bold">Pune - 411021</span>
                  </div>
                </div>
              </div>

              {/* Verified Information Cards */}
              <div className="space-y-4 text-xs sm:text-sm text-[#3D555C]">
                {/* Address Card */}
                <div className="p-4 rounded-2xl bg-white border border-[#035B6B]/18 shadow-sm flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#035B6B] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="block font-bold text-[#0B2B33]">Depot Address:</strong>
                    <address className="not-italic leading-relaxed text-[#3D555C]">
                      {BUSINESS.address.full}
                    </address>
                    <a
                      href={BUSINESS.address.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#035B6B] hover:text-[#8F6832] hover:underline pt-1"
                    >
                      <span>Get Driving Directions</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Phones Card */}
                <div className="p-4 rounded-2xl bg-white border border-[#035B6B]/18 shadow-sm flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#035B6B] shrink-0 mt-0.5" />
                  <div className="space-y-1 font-mono">
                    <strong className="block font-sans font-bold text-[#0B2B33]">Direct Phone Lines:</strong>
                    <p>
                      <a href={BUSINESS.phones.primary.link} className="hover:underline font-bold text-[#0B2B33]">
                        {BUSINESS.phones.primary.display}
                      </a>{" "}
                      <span className="text-xs text-[#4A6269]">(Primary Phone &amp; WhatsApp)</span>
                    </p>
                    <p>
                      <a href={BUSINESS.phones.alternative.link} className="hover:underline text-[#3D555C]">
                        {BUSINESS.phones.alternative.display}
                      </a>{" "}
                      <span className="text-xs text-[#4A6269]">(Alternative Contact)</span>
                    </p>
                  </div>
                </div>

                {/* Email & Web Card */}
                <div className="p-4 rounded-2xl bg-white border border-[#035B6B]/18 shadow-sm flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#035B6B] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="block font-bold text-[#0B2B33]">Electronic Mail:</strong>
                    <p className="font-mono text-xs">
                      <a href={`mailto:${BUSINESS.email}`} className="text-[#035B6B] hover:underline">
                        {BUSINESS.email}
                      </a>
                    </p>
                    <p className="font-mono text-xs text-[#4A6269]">
                      Website: {BUSINESS.website}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Quick Connect Boxes */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-mono font-bold text-[#035B6B] uppercase">
                  Direct WhatsApp Channels:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`https://wa.me/${BUSINESS.phones.primary.clean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#128C7E] hover:bg-[#0E6D62] text-white flex items-center justify-between text-xs font-bold shadow-md transition-all active:scale-95"
                  >
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Desk 1 (8087962121)</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`https://wa.me/${BUSINESS.phones.alternative.clean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#128C7E] hover:bg-[#0E6D62] text-white flex items-center justify-between text-xs font-bold shadow-md transition-all active:scale-95"
                  >
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Desk 2 (8805621111)</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Official Trade Visiting Card */}
              <div className="p-4 rounded-2xl bg-white border border-[#035B6B]/20 text-[#0B2B33] shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-[#8F6832] uppercase tracking-wider">
                    OFFICIAL TRADE VISITING CARD
                  </span>
                  <span className="text-[10px] font-mono bg-[#F5EFE6] border border-[#DFB47A]/45 px-2 py-0.5 rounded text-[#035B6B] font-semibold">
                    DIRECT CONTACT
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#035B6B]/15">
                  <Image
                    src="/assets/aistudio/IMG-20261102-WA0028_86c50157.jpg"
                    alt="PLYDOTCOM Founder Rakesh Patil Official Trade Visiting Card"
                    fill
                    className="object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[11px] text-[#4A6269] leading-relaxed">
                  Founder Rakesh Patil • Tapkir Wasti, Sus Gaon, Pune. Save or screenshot for direct trade dispatch.
                </p>
              </div>
            </div>

            {/* Right 7 Cols: On-Page Enquiry Form */}
            <div className="lg:col-span-7">
              <div
                id="contact-form"
                className="p-5 sm:p-8 lg:p-10 rounded-3xl bg-white border-2 border-[#035B6B]/25 shadow-2xl space-y-6"
              >
                <div className="space-y-1 pb-3 border-b border-[#035B6B]/15">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#8F6832] uppercase">
                    ONLINE SPECIFICATION FORM
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#0B2B33]">
                    Request a Wholesale Quote
                  </h3>
                  <p className="text-xs text-[#4A6269] leading-relaxed">
                    Submit your sheet requirements, brand choice, or service interest. Your enquiry opens directly in WhatsApp or Email with zero fake delays.
                  </p>
                </div>

                {submissionState === "opened" ? (
                  <EnquirySuccessConfirmation
                    theme="light"
                    whatsappUrl={lastWaUrl}
                    fullName={draft.fullName}
                    phone={draft.phone}
                    category={draft.interestedIn}
                    onReset={() => {
                      setSubmissionState("idle");
                      clearEnquiryDraft();
                      setDraft(getEnquiryDraft());
                      setPhoneTouched(false);
                      setEmailTouched(false);
                    }}
                  />
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Honeypot anti-spam field */}
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        tabIndex={-1}
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        autoComplete="off"
                      />
                    </div>

                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono font-bold text-[#0B2B33] mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={draft.fullName}
                        onChange={(e) => {
                          const upd = saveEnquiryDraft({ fullName: e.target.value });
                          setDraft(upd);
                        }}
                        placeholder="e.g. Rajesh Shinde"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#035B6B]/25 text-base sm:text-sm text-[#0B2B33] focus:outline-none focus:ring-1 focus:ring-[#035B6B]"
                      />
                      {errors.fullName && (
                        <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Phone & Email Row with Real-Time Inline Validation */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Mobile Number Field */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label htmlFor="contact-phone" className="block text-xs font-mono font-bold text-[#0B2B33]">
                            Mobile Number <span className="text-red-500">*</span>
                          </label>
                          {phoneTouched && (
                            <span
                              className={`text-[10px] font-mono font-semibold ${
                                phoneFeedback.isValid ? "text-green-600" : "text-[#8F6832]"
                              }`}
                            >
                              {cleanPhone.length}/10 digits
                            </span>
                          )}
                        </div>
                        <div className="relative">
                          <input
                            id="contact-phone"
                            type="tel"
                            required
                            value={draft.phone}
                            onFocus={() => setPhoneTouched(true)}
                            onChange={(e) => {
                              setPhoneTouched(true);
                              const upd = saveEnquiryDraft({ phone: e.target.value });
                              setDraft(upd);
                              if (errors.phone) {
                                setErrors((prev) => {
                                  const n = { ...prev };
                                  delete n.phone;
                                  return n;
                                });
                              }
                            }}
                            placeholder="e.g. 9823012345"
                            className={`w-full px-4 py-2.5 pr-10 rounded-xl bg-[#FAF8F5] text-base sm:text-sm text-[#0B2B33] transition-all focus:outline-none border ${
                              phoneTouched && draft.phone.trim()
                                ? phoneFeedback.isValid
                                  ? "border-green-500 focus:ring-2 focus:ring-green-500/20 bg-green-50/20"
                                  : "border-red-400 focus:ring-2 focus:ring-red-400/20 bg-red-50/20"
                                : "border-[#035B6B]/25 focus:ring-1 focus:ring-[#035B6B]"
                            }`}
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            {phoneTouched && draft.phone.trim() ? (
                              phoneFeedback.isValid ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-red-500" />
                              )
                            ) : null}
                          </div>
                        </div>
                        {phoneTouched && draft.phone.trim() && (
                          <p
                            className={`text-[11px] font-mono mt-1 flex items-center gap-1 ${
                              phoneFeedback.isValid ? "text-green-600" : "text-red-500"
                            }`}
                          >
                            <span>{phoneFeedback.message}</span>
                          </p>
                        )}
                        {errors.phone && !phoneTouched && (
                          <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>
                        )}
                      </div>

                      {/* Email Address Field */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label htmlFor="contact-email" className="block text-xs font-mono font-bold text-[#0B2B33]">
                            Email Address <span className="text-[#4A6269] font-normal">(Optional)</span>
                          </label>
                          {draft.email.trim() && (
                            <span
                              className={`text-[10px] font-mono ${
                                emailFeedback.isValid ? "text-green-600" : "text-[#8F6832]"
                              }`}
                            >
                              {emailFeedback.isValid ? "Valid" : "Check format"}
                            </span>
                          )}
                        </div>
                        <div className="relative">
                          <input
                            id="contact-email"
                            type="email"
                            value={draft.email}
                            onFocus={() => setEmailTouched(true)}
                            onChange={(e) => {
                              setEmailTouched(true);
                              const upd = saveEnquiryDraft({ email: e.target.value });
                              setDraft(upd);
                              if (errors.email) {
                                setErrors((prev) => {
                                  const n = { ...prev };
                                  delete n.email;
                                  return n;
                                });
                              }
                            }}
                            placeholder="name@example.com"
                            className={`w-full px-4 py-2.5 pr-10 rounded-xl bg-[#FAF8F5] text-base sm:text-sm text-[#0B2B33] transition-all focus:outline-none border ${
                              emailTouched && draft.email.trim()
                                ? emailFeedback.isValid
                                  ? "border-green-500 focus:ring-2 focus:ring-green-500/20 bg-green-50/20"
                                  : "border-red-400 focus:ring-2 focus:ring-red-400/20 bg-red-50/20"
                                : "border-[#035B6B]/25 focus:ring-1 focus:ring-[#035B6B]"
                            }`}
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            {emailTouched && draft.email.trim() ? (
                              emailFeedback.isValid ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-red-500" />
                              )
                            ) : null}
                          </div>
                        </div>
                        {emailTouched && draft.email.trim() && (
                          <p
                            className={`text-[11px] font-mono mt-1 flex items-center gap-1 ${
                              emailFeedback.isValid ? "text-green-600" : "text-red-500"
                            }`}
                          >
                            <span>{emailFeedback.message}</span>
                          </p>
                        )}
                        {errors.email && (
                          <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Buyer Profile & Category */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-buyer-type" className="block text-xs font-mono font-bold text-[#0B2B33] mb-1">
                          I am a...
                        </label>
                        <select
                          id="contact-buyer-type"
                          value={draft.buyerType}
                          onChange={(e) => {
                            const upd = saveEnquiryDraft({ buyerType: e.target.value });
                            setDraft(upd);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#035B6B]/25 text-base sm:text-xs text-[#0B2B33] focus:outline-none focus:ring-1 focus:ring-[#035B6B]"
                        >
                          <option value="Homeowner">Homeowner</option>
                          <option value="Architect & Designer">Architect &amp; Designer</option>
                          <option value="Contractor">Contractor</option>
                          <option value="Carpenter">Carpenter</option>
                          <option value="Dealer / Sub-Stockist">Dealer / Sub-Stockist</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-interest" className="block text-xs font-mono font-bold text-[#0B2B33] mb-1">
                          Interested In
                        </label>
                        <select
                          id="contact-interest"
                          value={draft.interestedIn}
                          onChange={(e) => {
                            const upd = saveEnquiryDraft({ interestedIn: e.target.value });
                            setDraft(upd);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#035B6B]/25 text-base sm:text-xs text-[#0B2B33] focus:outline-none focus:ring-1 focus:ring-[#035B6B]"
                        >
                          <option value="Plywood & Block Boards">Plywood &amp; Block Boards</option>
                          <option value="Laminates & Veneers">Laminates &amp; Veneers</option>
                          <option value="MDF, PVC & Decorative Panels">MDF, PVC &amp; Decorative</option>
                          <option value="HDHMR & Particle Boards">HDHMR &amp; Particle Boards</option>
                          <option value="Hardware Solutions">Hardware Solutions</option>
                          <option value="Doors & Frames">Doors &amp; Frames</option>
                          <option value="Timber & BTC Wood">Timber &amp; BTC Wood</option>
                          <option value="Carpentry Services">Carpentry Services</option>
                          <option value="Architectural Design">Architectural Design</option>
                          <option value="Interior Solutions">Interior Solutions</option>
                          <option value="Full Project Supply">Full Project Supply</option>
                        </select>
                      </div>
                    </div>

                    {/* Requirement Message */}
                    <div>
                      <label htmlFor="contact-msg" className="block text-xs font-mono font-bold text-[#0B2B33] mb-1">
                        Requirement Details / Cut-List / Quantities
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={4}
                        value={draft.message}
                        onChange={(e) => {
                          const upd = saveEnquiryDraft({ message: e.target.value });
                          setDraft(upd);
                        }}
                        placeholder="Mention sheet quantities, thickness (e.g., 18mm BWP), preferred brands (CenturyPly, Greenply, Royale Touche), or delivery site location in Pune..."
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#035B6B]/25 text-base sm:text-sm text-[#0B2B33] focus:outline-none focus:ring-1 focus:ring-[#035B6B] resize-none"
                      />
                    </div>

                    {/* Submit Actions */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#128C7E] hover:bg-[#0E6D62] text-white font-bold text-sm shadow-md transition-all active:scale-95"
                      >
                        <MessageCircle className="w-5 h-5 fill-current" />
                        <span>Send Enquiry via WhatsApp</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const res = prepareEnquirySubmission(draft);
                          if (res.success && res.mailtoUrl) {
                            window.location.href = res.mailtoUrl;
                          }
                        }}
                        className="px-6 py-3 rounded-xl bg-[#035B6B] text-[#DFB47A] hover:bg-[#024552] hover:text-white font-mono text-xs font-bold transition-colors"
                      >
                        Send by Email
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        <LayerDivider />

        {/* Frequently Asked Questions Section */}
        <ContactFaq />

        <LayerDivider />

        {/* Lazy Google Maps Embed Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-3xl overflow-hidden border-2 border-[#035B6B]/20 shadow-xl bg-white space-y-2 p-3">
            <div className="px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#3D555C]">
              <span className="font-bold text-[#035B6B]">📍 PLYDOTCOM Interactive Map</span>
              <span>Sus-Pashan Road, Sus Gaon, Pune – 411021</span>
            </div>
            <div className="h-64 sm:h-80 lg:h-96 w-full rounded-2xl overflow-hidden">
              <iframe
                title="PLYDOTCOM Sus Gaon Pune Google Map"
                src={BUSINESS.address.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <SupportWidgets externalOpenPanel={activePanel} onPanelChange={setActivePanel} />
      <BackToTop />
    </div>
  );
}
