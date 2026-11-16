"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { usePathname } from "next/navigation";
import {
  Phone,
  MessageCircle,
  MessageSquareQuote,
  BotMessageSquare,
  X,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Send,
  ExternalLink,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Building2,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { StaticChatEngine, ChatMessage, buildWhatsAppChatHandoff, WELCOME_MESSAGE, QUICK_REPLIES } from "@/data/chatbot";
import { getEnquiryDraft, saveEnquiryDraft, clearEnquiryDraft, EnquiryDraft } from "@/lib/enquiryDraft";
import { prepareEnquirySubmission, validatePhone } from "@/lib/submitEnquiry";
import EnquirySuccessConfirmation from "@/components/EnquirySuccessConfirmation";

export type ActivePanel = null | "whatsapp" | "call" | "enquiry" | "chat";

interface SupportWidgetsProps {
  externalOpenPanel?: ActivePanel;
  onPanelChange?: (panel: ActivePanel) => void;
}

let messageIdCounter = 0;
function getNextMsgId(prefix: string): string {
  return `${prefix}-${++messageIdCounter}`;
}

export default function SupportWidgets({
  externalOpenPanel,
  onPanelChange,
}: SupportWidgetsProps) {
  const pathname = usePathname();
  const [internalPanel, setInternalPanel] = useState<ActivePanel>(null);
  const [mobileFabOpen, setMobileFabOpen] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  // Sync external & internal panel state
  const activePanel = externalOpenPanel !== undefined ? externalOpenPanel : internalPanel;
  const setActivePanel = React.useCallback(
    (panel: ActivePanel) => {
      setInternalPanel(panel);
      onPanelChange?.(panel);
    },
    [onPanelChange]
  );

  // Close panels on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePanel(null);
        setMobileFabOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setActivePanel]);

  // Quick Enquiry Form Draft State (Shared via enquiryDraft.ts)
  const [draft, setDraft] = useState<EnquiryDraft>(getEnquiryDraft());
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submissionState, setSubmissionState] = useState<"idle" | "submitting" | "opened">("idle");
  const [lastSubmissionUrl, setLastSubmissionUrl] = useState<string>("");

  // Real-time Phone Validation State in SupportWidgets
  const [phoneTouched, setPhoneTouched] = useState(false);
  const cleanPhone = draft.phone ? draft.phone.replace(/\D/g, "") : "";
  const phoneFeedback = useMemo(() => {
    if (!draft.phone.trim()) {
      return { isValid: false, message: "10-digit mobile number is required" };
    }
    if (cleanPhone.length < 10) {
      return {
        isValid: false,
        message: `Enter 10 digits (${cleanPhone.length}/10 entered)`,
      };
    }
    if (cleanPhone.length === 10) {
      if (!/^[6-9]/.test(cleanPhone)) {
        return {
          isValid: false,
          message: "Mobile numbers must start with 6, 7, 8, or 9",
        };
      }
      return {
        isValid: true,
        message: "Valid 10-digit mobile number",
      };
    }
    return {
      isValid: false,
      message: `Exceeds 10 digits (${cleanPhone.length} entered)`,
    };
  }, [draft.phone, cleanPhone]);

  // Chatbot State
  const chatEngineRef = useRef<StaticChatEngine | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    new StaticChatEngine().getInitialMessages()
  );
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [useAiThinkingAdvisor, setUseAiThinkingAdvisor] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activePanel === "chat") {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, activePanel]);

  // Handle Quick Enquiry Button Click
  const handleEnquiryClick = () => {
    if (pathname === "/contact") {
      // Scroll to on-page contact form
      const formEl = document.getElementById("contact-form");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth" });
        const nameInput = document.getElementById("contact-name");
        nameInput?.focus();
      }
      setActivePanel(null);
      setMobileFabOpen(false);
    } else {
      setActivePanel(activePanel === "enquiry" ? null : "enquiry");
      setMobileFabOpen(false);
    }
  };

  // Copy Phone Number Handler
  const handleCopyNumber = (num: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(num).then(() => {
        setCopiedNumber(num);
        setTimeout(() => setCopiedNumber(null), 2500);
      });
    } else {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = num;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedNumber(num);
      setTimeout(() => setCopiedNumber(null), 2500);
    }
  };

  // Enquiry Submission Handler
  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneTouched(true);
    const errors: Record<string, string> = {};

    if (!draft.fullName.trim()) {
      errors.fullName = "Please enter your name";
    }
    if (!draft.phone.trim() || !phoneFeedback.isValid) {
      errors.phone = phoneFeedback.message || "Please enter a valid 10-digit Indian phone number";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setSubmissionState("submitting");

    const result = prepareEnquirySubmission(draft);
    if (result.success && result.whatsappUrl) {
      setLastSubmissionUrl(result.whatsappUrl);
      // Open WhatsApp in new tab
      window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
      setSubmissionState("opened");
    }
  };

  // Chat message send handler
  const handleSendChatMessage = async (textToSend?: string) => {
    const text = textToSend || chatInput;
    if (!text.trim()) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: ChatMessage = {
      id: getNextMsgId("user"),
      sender: "user",
      text: text.trim(),
      timestamp: nowTime,
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatLoading(true);

    if (useAiThinkingAdvisor) {
      // Call Server-Side High Thinking API
      try {
        const res = await fetch("/api/ai-consult", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: text,
            roomType: "Residential / Commercial Space",
            projectScope: "Plywood, Laminate & Hardware Specification",
          }),
        });
        const data = await res.json();
        const botMsg: ChatMessage = {
          id: getNextMsgId("bot"),
          sender: "bot",
          text: data.consultation || "Technical consultation ready. Please contact PLYDOTCOM on WhatsApp to finalize your cut-list.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          actionLink: {
            label: "Send to WhatsApp",
            href: buildWhatsAppChatHandoff("AI Material Consultation", text),
            isExternal: true,
            isWhatsApp: true,
          },
        };
        setChatMessages((prev) => [...prev, botMsg]);
      } catch {
        const fallbackMsg: ChatMessage = {
          id: getNextMsgId("bot-fallback"),
          sender: "bot",
          text: "Our Pune technical team is available on WhatsApp to answer detailed calculations and material schedules.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          actionLink: {
            label: "Open WhatsApp",
            href: buildWhatsAppChatHandoff("General Consultation", text),
            isExternal: true,
            isWhatsApp: true,
          },
        };
        setChatMessages((prev) => [...prev, fallbackMsg]);
      } finally {
        setChatLoading(false);
      }
    } else {
      // Client-side rule based processing
      setTimeout(async () => {
        if (!chatEngineRef.current) {
          chatEngineRef.current = new StaticChatEngine();
        }
        const botResponse = await chatEngineRef.current.processMessage(text);
        setChatMessages((prev) => [...prev, botResponse]);
        setChatLoading(false);
      }, 350);
    }
  };

  const defaultWaMessage = encodeURIComponent(
    "Hello PLYDOTCOM, I visited your website and would like to enquire about your plywood and interior solutions. Please share more details."
  );

  return (
    <>
      {/* ======================================================== */}
      {/* Desktop / Laptop Bottom-Right Circular Stack (>= 1024px) */}
      {/* Bottom margin bottom-24 keeps clear separation above bottom-6 BackToTop */}
      {/* ======================================================== */}
      <aside
        className="hidden lg:flex fixed right-6 bottom-24 z-40 flex-col items-center gap-3"
        aria-label="Customer Support Actions"
      >
        {/* WhatsApp Circular Button */}
        <div className="relative group">
          <button
            onClick={() => setActivePanel(activePanel === "whatsapp" ? null : "whatsapp")}
            aria-label="Chat on WhatsApp"
            aria-expanded={activePanel === "whatsapp"}
            className={`w-12 h-12 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white border border-white/25 flex items-center justify-center shadow-[0_8px_22px_rgba(18,140,126,0.38)] hover:shadow-[0_12px_28px_rgba(18,140,126,0.52)] hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B] ${
              activePanel === "whatsapp" ? "ring-2 ring-white scale-105" : ""
            }`}
          >
            <MessageCircle className="w-5 h-5 fill-current" />
          </button>
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-[#14110F] border border-[#D49B4B]/40 text-[#FAF8F5] text-xs font-mono font-semibold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap pointer-events-none">
            WhatsApp Desk
          </div>
        </div>

        {/* Call Circular Button */}
        <div className="relative group">
          <button
            onClick={() => setActivePanel(activePanel === "call" ? null : "call")}
            aria-label="Call PLYDOTCOM Depot"
            aria-expanded={activePanel === "call"}
            className={`w-12 h-12 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-white border border-white/25 flex items-center justify-center shadow-[0_8px_22px_rgba(37,99,235,0.38)] hover:shadow-[0_12px_28px_rgba(37,99,235,0.52)] hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B] ${
              activePanel === "call" ? "ring-2 ring-white scale-105" : ""
            }`}
          >
            <Phone className="w-5 h-5" />
          </button>
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-[#14110F] border border-[#D49B4B]/40 text-[#FAF8F5] text-xs font-mono font-semibold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap pointer-events-none">
            Call Depot
          </div>
        </div>

        {/* Quick Enquiry Circular Button */}
        <div className="relative group">
          <button
            onClick={handleEnquiryClick}
            aria-label="Send Quick Enquiry"
            aria-expanded={activePanel === "enquiry"}
            className={`w-12 h-12 rounded-full bg-gradient-to-br from-[#E6C38E] to-[#C8862D] text-[#14110F] border border-[#FAF8F5]/40 flex items-center justify-center shadow-[0_8px_22px_rgba(212,155,75,0.38)] hover:shadow-[0_12px_28px_rgba(212,155,75,0.55)] hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              activePanel === "enquiry" ? "ring-2 ring-white scale-105" : ""
            }`}
          >
            <MessageSquareQuote className="w-5 h-5" />
          </button>
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-[#14110F] border border-[#D49B4B]/40 text-[#FAF8F5] text-xs font-mono font-semibold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap pointer-events-none">
            Quick Quote
          </div>
        </div>

        {/* PLYDOTCOM Chatbot Assistant Circular Button */}
        <div className="relative group">
          <button
            onClick={() => setActivePanel(activePanel === "chat" ? null : "chat")}
            aria-label="Open PLYDOTCOM Assistant"
            aria-expanded={activePanel === "chat"}
            className={`relative w-12 h-12 rounded-full bg-gradient-to-br from-[#27211C] to-[#14110F] text-[#E6C38E] border-2 border-[#D49B4B]/75 flex items-center justify-center shadow-[0_8px_22px_rgba(0,0,0,0.4)] hover:border-[#E6C38E] hover:text-white hover:shadow-[0_12px_28px_rgba(212,155,75,0.35)] hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B] ${
              activePanel === "chat" ? "ring-2 ring-[#E6C38E] scale-105" : ""
            }`}
          >
            <BotMessageSquare className="w-5 h-5" />
            <span
              className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#181411]"
              aria-hidden="true"
            />
          </button>
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-[#14110F] border border-[#D49B4B]/40 text-[#FAF8F5] text-xs font-mono font-semibold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap pointer-events-none">
            PLYDOTCOM Assistant
          </div>
        </div>
      </aside>

      {/* ======================================================== */}
      {/* Mobile / Tablet Bottom-Right Circular Floating Actions (< 1024px) */}
      {/* Positioned at bottom-21 right-4 to sit cleanly above bottom-5 BackToTop */}
      {/* ======================================================== */}
      <div className="lg:hidden fixed bottom-[84px] right-4 z-40 flex flex-col items-end gap-3">
        {/* Expanded Vertical Circular Action Stack */}
        {mobileFabOpen && (
          <div className="flex flex-col items-end gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-150">
            <button
              onClick={() => {
                setActivePanel("call");
                setMobileFabOpen(false);
              }}
              aria-label="Call PLYDOTCOM Depot"
              className="flex items-center gap-2.5 group"
            >
              <span className="px-3 py-1 rounded-full bg-[#181411]/95 border border-[#D49B4B]/40 text-xs font-mono font-semibold text-white shadow-lg">
                Call Depot
              </span>
              <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-white border border-white/25 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <Phone className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={handleEnquiryClick}
              aria-label="Send Quick Quote Enquiry"
              className="flex items-center gap-2.5 group"
            >
              <span className="px-3 py-1 rounded-full bg-[#181411]/95 border border-[#D49B4B]/40 text-xs font-mono font-semibold text-white shadow-lg">
                Quick Quote
              </span>
              <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#E6C38E] to-[#C8862D] text-[#14110F] border border-[#FAF8F5]/40 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <MessageSquareQuote className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={() => {
                setActivePanel("chat");
                setMobileFabOpen(false);
              }}
              aria-label="Open PLYDOTCOM Assistant"
              className="flex items-center gap-2.5 group"
            >
              <span className="px-3 py-1 rounded-full bg-[#181411]/95 border border-[#D49B4B]/40 text-xs font-mono font-semibold text-white shadow-lg">
                PLYDOTCOM Assistant
              </span>
              <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#27211C] to-[#14110F] border-2 border-[#D49B4B]/75 text-[#E6C38E] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform relative">
                <BotMessageSquare className="w-4 h-4" />
              </span>
            </button>
          </div>
        )}

        {/* Primary Circular Mobile Floating Buttons */}
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={() => {
              setMobileFabOpen(false);
              setActivePanel("whatsapp");
            }}
            aria-label="WhatsApp Support"
            className="w-12 h-12 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white flex items-center justify-center shadow-[0_8px_22px_rgba(18,140,126,0.38)] border border-white/25 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B]"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
          </button>

          <button
            onClick={() => setMobileFabOpen(!mobileFabOpen)}
            aria-label={mobileFabOpen ? "Close Support Options" : "Open PLYDOTCOM Assistant & Support"}
            aria-expanded={mobileFabOpen}
            className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#27211C] to-[#14110F] text-[#E6C38E] border-2 border-[#D49B4B]/75 flex items-center justify-center shadow-[0_8px_22px_rgba(0,0,0,0.4)] backdrop-blur-md hover:border-[#E6C38E] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B]"
          >
            {mobileFabOpen ? <X className="w-5 h-5" /> : <BotMessageSquare className="w-5 h-5" />}
            {!mobileFabOpen && (
              <span
                className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#181411]"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 1. WHATSAPP CHOOSER POPOVER / SHEET */}
      {/* ======================================================== */}
      {activePanel === "whatsapp" && (
        <div
          role="dialog"
          aria-labelledby="wa-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePanel(null);
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 p-3 sm:p-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] animate-in fade-in duration-150"
        >
          <div className="bg-[#181411] border border-[#D49B4B]/40 rounded-2xl w-full max-w-sm p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D49B4B]/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#128C7E] flex items-center justify-center text-white">
                  <MessageCircle className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h3 id="wa-modal-title" className="text-sm font-bold text-white">
                    Chat on WhatsApp
                  </h3>
                  <p className="text-[11px] text-[#E6C38E]">Select team member to connect</p>
                </div>
              </div>
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close WhatsApp popover"
                className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-[#27211C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              We respond promptly with wholesale price quotes, brand catalogs, and stock availability confirmations.
            </p>

            <div className="space-y-2.5">
              {/* Primary Number */}
              <a
                href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${defaultWaMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#27211C] hover:bg-[#128C7E] text-white border border-[#D49B4B]/30 transition-all group"
              >
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-[#E6C38E] group-hover:text-white">
                    Primary Wholesale Desk
                  </span>
                  <span className="text-sm font-mono">{BUSINESS.phones.primary.display}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#E6C38E] group-hover:text-white" />
              </a>

              {/* Alternative Number */}
              <a
                href={`https://wa.me/${BUSINESS.phones.alternative.clean}?text=${defaultWaMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#27211C] hover:bg-[#128C7E] text-white border border-[#D49B4B]/30 transition-all group"
              >
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-[#E6C38E] group-hover:text-white">
                    Alternative Support Desk
                  </span>
                  <span className="text-sm font-mono">{BUSINESS.phones.alternative.display}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#E6C38E] group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. CALL NUMBERS POPOVER / SHEET */}
      {/* ======================================================== */}
      {activePanel === "call" && (
        <div
          role="dialog"
          aria-labelledby="call-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePanel(null);
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 p-3 sm:p-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] animate-in fade-in duration-150"
        >
          <div className="bg-[#181411] border border-[#D49B4B]/40 rounded-2xl w-full max-w-sm p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D49B4B]/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h3 id="call-modal-title" className="text-sm font-bold text-white">
                    Call PLYDOTCOM Depot
                  </h3>
                  <p className="text-[11px] text-[#E6C38E]">Direct phone connection</p>
                </div>
              </div>
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close Call popover"
                className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-[#27211C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {/* Primary Phone */}
              <div className="p-3 rounded-xl bg-[#27211C] border border-[#D49B4B]/30 flex items-center justify-between">
                <a
                  href={BUSINESS.phones.primary.link}
                  className="flex flex-col hover:underline focus:outline-none"
                >
                  <span className="text-xs font-mono font-bold text-[#E6C38E]">Primary Phone</span>
                  <span className="text-base font-mono font-bold text-white">{BUSINESS.phones.primary.display}</span>
                </a>
                <button
                  onClick={() => handleCopyNumber(BUSINESS.phones.primary.display)}
                  className="p-2 rounded-lg bg-[#181411] hover:bg-[#14110F] text-[#E6C38E] border border-[#D49B4B]/30 text-xs flex items-center gap-1"
                  aria-label="Copy Primary Phone Number"
                >
                  {copiedNumber === BUSINESS.phones.primary.display ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span className="text-[11px] text-green-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Alternative Phone */}
              <div className="p-3 rounded-xl bg-[#27211C] border border-[#D49B4B]/30 flex items-center justify-between">
                <a
                  href={BUSINESS.phones.alternative.link}
                  className="flex flex-col hover:underline focus:outline-none"
                >
                  <span className="text-xs font-mono font-bold text-[#E6C38E]">Alternative Phone</span>
                  <span className="text-base font-mono font-bold text-white">{BUSINESS.phones.alternative.display}</span>
                </a>
                <button
                  onClick={() => handleCopyNumber(BUSINESS.phones.alternative.display)}
                  className="p-2 rounded-lg bg-[#181411] hover:bg-[#14110F] text-[#E6C38E] border border-[#D49B4B]/30 text-xs flex items-center gap-1"
                  aria-label="Copy Alternative Phone Number"
                >
                  {copiedNumber === BUSINESS.phones.alternative.display ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span className="text-[11px] text-green-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-[11px] text-[#E6C38E]/80 text-center font-mono">
              Depot location: Tapkir Wasti, Sus Gaon, Pune
            </p>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. QUICK ENQUIRY MODAL (Shared State via enquiryDraft.ts) */}
      {/* ======================================================== */}
      {activePanel === "enquiry" && (
        <div
          role="dialog"
          aria-labelledby="enquiry-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePanel(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150"
        >
          <div className="bg-[#181411] border border-[#D49B4B]/50 rounded-2xl w-full max-w-lg max-h-[90dvh] overflow-y-auto p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D49B4B]/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#D49B4B] flex items-center justify-center text-[#14110F]">
                  <MessageSquareQuote className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="enquiry-modal-title" className="text-base font-bold text-white">
                    Quick Material &amp; Service Enquiry
                  </h3>
                  <p className="text-xs text-[#E6C38E]">Direct wholesale response in Pune</p>
                </div>
              </div>
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close enquiry modal"
                className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-[#27211C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submissionState === "opened" ? (
              <EnquirySuccessConfirmation
                theme="dark"
                whatsappUrl={lastSubmissionUrl}
                fullName={draft.fullName}
                phone={draft.phone}
                category={draft.interestedIn}
                onReset={() => {
                  setSubmissionState("idle");
                  clearEnquiryDraft();
                  setDraft(getEnquiryDraft());
                  setPhoneTouched(false);
                }}
                onClose={() => setActivePanel(null)}
              />
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-3.5">
                {/* Full Name */}
                <div>
                  <label htmlFor="quick-fullname" className="block text-xs font-mono text-[#E6C38E] mb-1">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="quick-fullname"
                    type="text"
                    required
                    value={draft.fullName}
                    onChange={(e) => {
                      const updated = saveEnquiryDraft({ fullName: e.target.value });
                      setDraft(updated);
                    }}
                    placeholder="Enter your name"
                    className="w-full px-3 py-2 rounded-xl bg-[#14110F] border border-[#D49B4B]/30 text-white text-base sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#D49B4B]"
                  />
                  {formErrors.fullName && (
                    <p className="text-[11px] text-red-400 mt-0.5">{formErrors.fullName}</p>
                  )}
                </div>

                {/* Phone Field with Real-Time Validation */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="quick-phone" className="block text-xs font-mono text-[#E6C38E]">
                      Phone Number (10 digits) <span className="text-red-400">*</span>
                    </label>
                    {phoneTouched && (
                      <span
                        className={`text-[10px] font-mono font-semibold ${
                          phoneFeedback.isValid ? "text-green-400" : "text-amber-300"
                        }`}
                      >
                        {cleanPhone.length}/10 digits
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="quick-phone"
                      type="tel"
                      required
                      value={draft.phone}
                      onFocus={() => setPhoneTouched(true)}
                      onChange={(e) => {
                        setPhoneTouched(true);
                        const updated = saveEnquiryDraft({ phone: e.target.value });
                        setDraft(updated);
                        if (formErrors.phone) {
                          setFormErrors((prev) => {
                            const n = { ...prev };
                            delete n.phone;
                            return n;
                          });
                        }
                      }}
                      placeholder="e.g. 9823012345"
                      className={`w-full px-3 py-2 pr-9 rounded-xl bg-[#14110F] text-white text-base sm:text-sm focus:outline-none transition-all border ${
                        phoneTouched && draft.phone.trim()
                          ? phoneFeedback.isValid
                            ? "border-green-500 ring-1 ring-green-500/30 bg-green-950/20"
                            : "border-red-400 ring-1 ring-red-400/30 bg-red-950/20"
                          : "border-[#D49B4B]/30 focus:ring-1 focus:ring-[#D49B4B]"
                      }`}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      {phoneTouched && draft.phone.trim() ? (
                        phoneFeedback.isValid ? (
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-400" />
                        )
                      ) : null}
                    </div>
                  </div>
                  {phoneTouched && draft.phone.trim() && (
                    <p
                      className={`text-[11px] font-mono mt-1 flex items-center gap-1 ${
                        phoneFeedback.isValid ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      <span>{phoneFeedback.message}</span>
                    </p>
                  )}
                  {formErrors.phone && !phoneTouched && (
                    <p className="text-[11px] text-red-400 mt-0.5">{formErrors.phone}</p>
                  )}
                </div>

                {/* Buyer Type & Interested In Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="quick-buyer" className="block text-xs font-mono text-[#E6C38E] mb-1">
                      I am a...
                    </label>
                    <select
                      id="quick-buyer"
                      value={draft.buyerType}
                      onChange={(e) => {
                        const updated = saveEnquiryDraft({ buyerType: e.target.value });
                        setDraft(updated);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-[#14110F] border border-[#D49B4B]/30 text-white text-base sm:text-xs focus:outline-none focus:ring-1 focus:ring-[#D49B4B]"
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
                    <label htmlFor="quick-category" className="block text-xs font-mono text-[#E6C38E] mb-1">
                      Interested In
                    </label>
                    <select
                      id="quick-category"
                      value={draft.interestedIn}
                      onChange={(e) => {
                        const updated = saveEnquiryDraft({ interestedIn: e.target.value });
                        setDraft(updated);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-[#14110F] border border-[#D49B4B]/30 text-white text-base sm:text-xs focus:outline-none focus:ring-1 focus:ring-[#D49B4B]"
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

                {/* Message */}
                <div>
                  <label htmlFor="quick-message" className="block text-xs font-mono text-[#E6C38E] mb-1">
                    Requirement / Dimensions
                  </label>
                  <textarea
                    id="quick-message"
                    rows={3}
                    value={draft.message}
                    onChange={(e) => {
                      const updated = saveEnquiryDraft({ message: e.target.value });
                      setDraft(updated);
                    }}
                    placeholder="Specify sheet thickness (e.g. 18mm/19mm), brand preference or project requirements..."
                    className="w-full px-3 py-2 rounded-xl bg-[#14110F] border border-[#D49B4B]/30 text-white text-base sm:text-xs focus:outline-none focus:ring-1 focus:ring-[#D49B4B] resize-none"
                  />
                </div>

                {/* Submit Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-2">
                  <button
                    type="submit"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#128C7E] hover:bg-[#0E6D62] text-white font-bold text-xs tracking-wide shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Send via WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const res = prepareEnquirySubmission(draft);
                      if (res.success && res.mailtoUrl) {
                        window.location.href = res.mailtoUrl;
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#27211C] hover:bg-[#14110F] text-[#E6C38E] border border-[#D49B4B]/30 text-xs font-mono transition-colors"
                  >
                    Send by Email
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. PLYDOTCOM ASSISTANT (Simple, Responsive Multi-Device UI) */}
      {/* ======================================================== */}
      {activePanel === "chat" && (
        <>
          {/* Mobile backdrop for clean sheet dismissal */}
          <div
            onClick={() => setActivePanel(null)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] sm:hidden animate-in fade-in duration-150"
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="chat-panel-title"
            className="fixed inset-x-0 bottom-0 sm:inset-auto sm:bottom-5 sm:right-20 lg:bottom-6 lg:right-24 z-50 w-full sm:w-[min(390px,calc(100vw-6.5rem))] lg:w-[min(410px,calc(100vw-8rem))] h-[min(82dvh,560px)] sm:h-[min(560px,calc(100dvh-5rem))] lg:h-[min(580px,calc(100dvh-6rem))] max-h-[calc(100dvh-1rem)] bg-[#181411] border-t sm:border border-[#D49B4B]/45 rounded-t-3xl sm:rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.55)] flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom)] animate-in fade-in slide-in-from-bottom-4 sm:slide-in-from-bottom-2 duration-200"
          >
            {/* Mobile drag handle indicator */}
            <div className="sm:hidden pt-2 pb-0.5 flex justify-center bg-[#14110F] shrink-0">
              <span className="w-10 h-1 rounded-full bg-[#D49B4B]/40" />
            </div>

            {/* Clean Minimal Header */}
            <div className="bg-[#14110F] border-b border-[#D49B4B]/20 px-4 py-3 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                {/* Branded PLYDOTCOM Assistant Icon */}
                <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#E6C38E] to-[#C8862D] text-[#14110F] flex items-center justify-center shadow-md shrink-0">
                  <BotMessageSquare className="w-5 h-5" />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#14110F]"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <h3
                    id="chat-panel-title"
                    className="text-sm font-bold text-white flex items-center gap-1.5 truncate"
                  >
                    <span className="truncate">PLYDOTCOM Assistant</span>
                    {useAiThinkingAdvisor && (
                      <span className="text-[9px] font-mono bg-[#D49B4B] text-[#14110F] px-1.5 py-0.5 rounded-full font-bold shrink-0">
                        AI
                      </span>
                    )}
                  </h3>
                  <p className="text-[11px] text-[#E6C38E]/80 truncate">
                    Instant Help • Sus Gaon, Pune
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {/* Compact AI Advisor Toggle */}
                <button
                  type="button"
                  onClick={() => setUseAiThinkingAdvisor(!useAiThinkingAdvisor)}
                  title={
                    useAiThinkingAdvisor
                      ? "Switch to Fast Guide"
                      : "Enable AI Material Advisor"
                  }
                  className={`px-2.5 py-1.5 rounded-full text-[11px] font-mono flex items-center gap-1 transition-colors ${
                    useAiThinkingAdvisor
                      ? "bg-[#D49B4B] text-[#14110F] font-bold"
                      : "text-[#E6C38E] hover:text-white bg-[#27211C] border border-[#D49B4B]/25"
                  }`}
                >
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>{useAiThinkingAdvisor ? "AI On" : "AI"}</span>
                </button>

                {/* Restart Chat */}
                <button
                  type="button"
                  onClick={() => {
                    setChatMessages(new StaticChatEngine().getInitialMessages());
                  }}
                  title="Restart conversation"
                  aria-label="Restart conversation"
                  className="p-2 rounded-full text-[#E6C38E]/80 hover:text-white hover:bg-[#27211C] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Close */}
                <button
                  type="button"
                  onClick={() => setActivePanel(null)}
                  aria-label="Close Assistant"
                  className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-[#27211C] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Scrollable Chat Feed */}
            <div
              className="flex-1 min-h-0 p-3.5 sm:p-4 overflow-y-auto space-y-3 text-xs sm:text-[13px]"
              aria-live="polite"
            >
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap break-words ${
                      msg.sender === "user"
                        ? "bg-[#D49B4B] text-[#14110F] font-medium rounded-br-sm shadow-sm"
                        : "bg-[#221C17] text-[#FAF8F5] border border-[#D49B4B]/20 rounded-bl-sm"
                    }`}
                  >
                    {msg.text}

                    {/* Action Link / WhatsApp handoff */}
                    {msg.actionLink && (
                      <div className="mt-2.5 pt-2 border-t border-[#D49B4B]/20">
                        {msg.actionLink.actionType === "enquiryModal" ? (
                          <button
                            type="button"
                            onClick={() => {
                              setActivePanel("enquiry");
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D49B4B] text-[#14110F] font-bold text-xs shadow-sm hover:bg-[#E6C38E] transition-colors"
                          >
                            <span>{msg.actionLink.label}</span>
                          </button>
                        ) : (
                          <a
                            href={msg.actionLink.href}
                            target={msg.actionLink.isExternal ? "_blank" : undefined}
                            rel={
                              msg.actionLink.isExternal
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm transition-colors ${
                              msg.actionLink.isWhatsApp
                                ? "bg-[#128C7E] text-white hover:bg-[#0E6D62]"
                                : "bg-[#D49B4B] text-[#14110F] hover:bg-[#E6C38E]"
                            }`}
                          >
                            <span>{msg.actionLink.label}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] font-mono text-[#E6C38E]/55 mt-1 px-1">
                    {msg.timestamp}
                  </span>

                  {/* Clean Quick Reply Chips */}
                  {msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {msg.quickReplies.map((qr) => (
                        <button
                          key={qr}
                          type="button"
                          onClick={() => handleSendChatMessage(qr)}
                          className="px-3 py-1.5 rounded-full bg-[#14110F] border border-[#D49B4B]/35 text-[#E6C38E] hover:bg-[#D49B4B] hover:text-[#14110F] transition-colors text-[11px] font-medium"
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {chatLoading && (
                <div className="inline-flex items-center gap-2 text-xs text-[#E6C38E] bg-[#221C17] px-3.5 py-2 rounded-2xl rounded-bl-sm border border-[#D49B4B]/20">
                  <span className="w-2 h-2 rounded-full bg-[#D49B4B] animate-pulse" />
                  <span className="font-mono text-[11px]">Replying...</span>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Direct WhatsApp Footer Strip */}
            <div className="bg-[#14110F] border-t border-[#D49B4B]/15 px-4 py-1.5 flex items-center justify-between text-[11px] shrink-0">
              <span className="text-[#E6C38E]/75">Need direct wholesale rates?</span>
              <a
                href={buildWhatsAppChatHandoff(
                  "Customer Assistant Chat",
                  chatMessages[chatMessages.length - 1]?.text
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#25D366] hover:underline"
              >
                <span>WhatsApp Desk</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Simple Pill Composer Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChatMessage();
              }}
              className="p-3 bg-[#14110F] border-t border-[#D49B4B]/20 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                maxLength={280}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={
                  useAiThinkingAdvisor
                    ? "Ask material or sheet estimates..."
                    : "Ask about plywood, laminates, or services..."
                }
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-[#181411] border border-[#D49B4B]/35 text-white text-base sm:text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#D49B4B] focus:ring-1 focus:ring-[#D49B4B]"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || chatLoading}
                aria-label="Send Message"
                className="w-10 h-10 rounded-full bg-[#D49B4B] text-[#14110F] hover:bg-[#E6C38E] disabled:opacity-40 flex items-center justify-center shrink-0 transition-all active:scale-95 shadow-md"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </>
      )}
    </>
  );
}
