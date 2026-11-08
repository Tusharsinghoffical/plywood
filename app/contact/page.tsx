"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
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
import { BUSINESS } from "@/data/business";
import { Locale } from "@/data/i18n";
import { getEnquiryDraft, saveEnquiryDraft, clearEnquiryDraft, EnquiryDraft } from "@/lib/enquiryDraft";
import { prepareEnquirySubmission, validatePhone } from "@/lib/submitEnquiry";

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

    const errs: Record<string, string> = {};
    if (!draft.fullName.trim()) {
      errs.fullName = "Please enter your full name";
    }
    if (!draft.phone.trim() || !validatePhone(draft.phone)) {
      errs.phone = "Please enter a valid 10-digit Indian mobile number";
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

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1E2525] flex flex-col font-sans selection:bg-[#D6B58C] selection:text-[#003F40]">
      <Navbar
        currentLocale={currentLocale}
        onLocaleChange={setCurrentLocale}
        onOpenQuickEnquiry={() => {
          const el = document.getElementById("contact-name");
          el?.focus();
        }}
      />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#002F32] text-[#F8F5EF] py-14 lg:py-20 border-b border-[#D6B58C]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#D6B58C] uppercase bg-[#003F40] px-3 py-1 rounded-full border border-[#D6B58C]/30">
              TRADE INQUIRIES &amp; DEPOT VISIT
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white leading-tight">
              Contact PLYDOTCOM
            </h1>
            <p className="text-sm sm:text-base text-[#E2C7A3] max-w-2xl leading-relaxed">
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
                <span className="text-xs font-mono font-bold tracking-widest text-[#003F40] uppercase bg-[#E2C7A3]/40 px-3 py-1 rounded-full">
                  DEPOT &amp; SHOWROOM
                </span>
                <h2 className="text-2xl font-serif font-bold text-[#003F40]">
                  Sus Gaon Trade Counter
                </h2>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Located near Shetty Garage on Sus-Pashan Road, our depot handles direct vehicle loading, pallet distribution, and carpenter cutting orders.
                </p>
              </div>

              {/* Verified Information Cards */}
              <div className="space-y-4 text-xs sm:text-sm text-gray-800">
                {/* Address Card */}
                <div className="p-4 rounded-2xl bg-white border border-[#D6B58C]/40 shadow-sm flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#003F40] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="block font-bold text-[#003F40]">Depot Address:</strong>
                    <address className="not-italic leading-relaxed text-gray-700">
                      {BUSINESS.address.full}
                    </address>
                    <a
                      href={BUSINESS.address.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#003F40] hover:underline pt-1"
                    >
                      <span>Get Driving Directions</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Phones Card */}
                <div className="p-4 rounded-2xl bg-white border border-[#D6B58C]/40 shadow-sm flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#003F40] shrink-0 mt-0.5" />
                  <div className="space-y-1 font-mono">
                    <strong className="block font-sans font-bold text-[#003F40]">Direct Phone Lines:</strong>
                    <p>
                      <a href={BUSINESS.phones.primary.link} className="hover:underline font-bold text-gray-900">
                        {BUSINESS.phones.primary.display}
                      </a>{" "}
                      <span className="text-xs text-gray-500">(Primary Phone &amp; WhatsApp)</span>
                    </p>
                    <p>
                      <a href={BUSINESS.phones.alternative.link} className="hover:underline text-gray-800">
                        {BUSINESS.phones.alternative.display}
                      </a>{" "}
                      <span className="text-xs text-gray-500">(Alternative Contact)</span>
                    </p>
                  </div>
                </div>

                {/* Email & Web Card */}
                <div className="p-4 rounded-2xl bg-white border border-[#D6B58C]/40 shadow-sm flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#003F40] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="block font-bold text-[#003F40]">Electronic Mail:</strong>
                    <p className="font-mono text-xs">
                      <a href={`mailto:${BUSINESS.email}`} className="hover:underline">
                        {BUSINESS.email}
                      </a>
                    </p>
                    <p className="font-mono text-xs text-gray-500">
                      Website: {BUSINESS.website}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Quick Connect Boxes */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-mono font-bold text-[#003F40] uppercase">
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
            </div>

            {/* Right 7 Cols: On-Page Enquiry Form */}
            <div className="lg:col-span-7">
              <div
                id="contact-form"
                className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-[#D6B58C]/50 shadow-2xl space-y-6"
              >
                <div className="space-y-1 pb-3 border-b border-[#D6B58C]/20">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#003F40] uppercase">
                    ONLINE SPECIFICATION FORM
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#003F40]">
                    Request a Wholesale Quote
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Submit your sheet requirements, brand choice, or service interest. Your enquiry opens directly in WhatsApp or Email with zero fake delays.
                  </p>
                </div>

                {submissionState === "opened" ? (
                  <div className="space-y-5 text-center py-8">
                    <div className="w-14 h-14 rounded-full bg-[#128C7E]/20 text-[#128C7E] flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8" />
                    </div>
                    <h4 className="text-lg font-bold text-[#003F40]">
                      Your Message is Ready in WhatsApp
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed max-w-md mx-auto">
                      Please press <strong className="text-gray-900">Send</strong> in WhatsApp to deliver your requirement directly to our Sus Gaon team.
                    </p>
                    {lastWaUrl && (
                      <div className="pt-2">
                        <a
                          href={lastWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#003F40] font-bold hover:underline font-mono"
                        >
                          <span>If WhatsApp did not open automatically, click here to retry</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                    <div className="pt-4 flex gap-3 justify-center">
                      <button
                        onClick={() => {
                          setSubmissionState("idle");
                          clearEnquiryDraft();
                          setDraft(getEnquiryDraft());
                        }}
                        className="px-5 py-2.5 rounded-xl bg-[#003F40] text-[#D6B58C] text-xs font-mono font-bold hover:bg-[#002F32]"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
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
                      <label htmlFor="contact-name" className="block text-xs font-mono font-bold text-[#003F40] mb-1">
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
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D6B58C]/40 text-sm focus:outline-none focus:ring-1 focus:ring-[#003F40]"
                      />
                      {errors.fullName && (
                        <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Phone & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-mono font-bold text-[#003F40] mb-1">
                          Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={draft.phone}
                          onChange={(e) => {
                            const upd = saveEnquiryDraft({ phone: e.target.value });
                            setDraft(upd);
                          }}
                          placeholder="10-digit Indian mobile"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D6B58C]/40 text-sm focus:outline-none focus:ring-1 focus:ring-[#003F40]"
                        />
                        {errors.phone && (
                          <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-mono font-bold text-[#003F40] mb-1">
                          Email Address <span className="text-gray-400 font-normal">(Optional)</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={draft.email}
                          onChange={(e) => {
                            const upd = saveEnquiryDraft({ email: e.target.value });
                            setDraft(upd);
                          }}
                          placeholder="name@example.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D6B58C]/40 text-sm focus:outline-none focus:ring-1 focus:ring-[#003F40]"
                        />
                      </div>
                    </div>

                    {/* Buyer Profile & Category */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-buyer-type" className="block text-xs font-mono font-bold text-[#003F40] mb-1">
                          I am a...
                        </label>
                        <select
                          id="contact-buyer-type"
                          value={draft.buyerType}
                          onChange={(e) => {
                            const upd = saveEnquiryDraft({ buyerType: e.target.value });
                            setDraft(upd);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D6B58C]/40 text-xs focus:outline-none focus:ring-1 focus:ring-[#003F40]"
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
                        <label htmlFor="contact-interest" className="block text-xs font-mono font-bold text-[#003F40] mb-1">
                          Interested In
                        </label>
                        <select
                          id="contact-interest"
                          value={draft.interestedIn}
                          onChange={(e) => {
                            const upd = saveEnquiryDraft({ interestedIn: e.target.value });
                            setDraft(upd);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D6B58C]/40 text-xs focus:outline-none focus:ring-1 focus:ring-[#003F40]"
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
                      <label htmlFor="contact-msg" className="block text-xs font-mono font-bold text-[#003F40] mb-1">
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
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#D6B58C]/40 text-sm focus:outline-none focus:ring-1 focus:ring-[#003F40] resize-none"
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
                        className="px-6 py-3 rounded-xl bg-[#003F40] text-[#D6B58C] hover:bg-[#002F32] hover:text-[#F8F5EF] font-mono text-xs font-bold transition-colors"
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

        {/* Lazy Google Maps Embed Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-3xl overflow-hidden border-2 border-[#D6B58C]/40 shadow-xl bg-white space-y-2 p-3">
            <div className="px-4 py-2 flex items-center justify-between text-xs font-mono text-gray-700">
              <span className="font-bold text-[#003F40]">📍 PLYDOTCOM Interactive Map</span>
              <span>Sus-Pashan Road, Sus Gaon, Pune – 411021</span>
            </div>
            <div className="h-80 sm:h-96 w-full rounded-2xl overflow-hidden">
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
