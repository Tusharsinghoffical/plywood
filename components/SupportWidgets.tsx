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
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { StaticChatEngine, ChatMessage, buildWhatsAppChatHandoff } from "@/data/chatbot";
import { getEnquiryDraft, saveEnquiryDraft, clearEnquiryDraft, EnquiryDraft } from "@/lib/enquiryDraft";
import { prepareEnquirySubmission } from "@/lib/submitEnquiry";
import EnquirySuccessConfirmation from "@/components/EnquirySuccessConfirmation";
import MobileBottomNav from "@/components/MobileBottomNav";
import EnquiryDrawer from "@/components/EnquiryDrawer";

export type ActivePanel = null | "whatsapp" | "call" | "enquiry" | "chat";

interface SupportWidgetsProps {
  externalOpenPanel?: ActivePanel;
  onPanelChange?: (panel: ActivePanel) => void;
  hideWhatsAppButton?: boolean;
}

const ENQUIRY_STORAGE_KEY = "plydotcom_enquiry_list";

let messageIdCounter = 0;
function getNextMsgId(prefix: string): string {
  return `${prefix}-${++messageIdCounter}`;
}

export default function SupportWidgets({
  externalOpenPanel,
  onPanelChange,
  hideWhatsAppButton = false,
}: SupportWidgetsProps) {
  const pathname = usePathname();
  const [internalPanel, setInternalPanel] = useState<ActivePanel>(null);
  const [mobileFabOpen, setMobileFabOpen] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [enquiryDrawerOpen, setEnquiryDrawerOpen] = useState(false);
  const [enquiryItems, setEnquiryItems] = useState<string[]>([]);

  // Sync external & internal panel state
  const activePanel = externalOpenPanel !== undefined ? externalOpenPanel : internalPanel;
  const setActivePanel = React.useCallback(
    (panel: ActivePanel) => {
      setInternalPanel(panel);
      onPanelChange?.(panel);
    },
    [onPanelChange]
  );

  // Sync Enquiry List items across pages and MobileBottomNav
  useEffect(() => {
    const syncEnquiryList = () => {
      try {
        const stored = localStorage.getItem(ENQUIRY_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setEnquiryItems(Array.isArray(parsed) ? parsed : []);
        } else {
          setEnquiryItems([]);
        }
      } catch {
        setEnquiryItems([]);
      }
    };

    syncEnquiryList();
    window.addEventListener("plydotcom-enquiry-change", syncEnquiryList);
    window.addEventListener("storage", syncEnquiryList);
    return () => {
      window.removeEventListener("plydotcom-enquiry-change", syncEnquiryList);
      window.removeEventListener("storage", syncEnquiryList);
    };
  }, []);

  const updateEnquiryStorage = (nextItems: string[]) => {
    setEnquiryItems(nextItems);
    try {
      localStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify(nextItems));
      window.dispatchEvent(new Event("plydotcom-enquiry-change"));
    } catch {
      // Ignore storage failures
    }
  };

  // Close panels on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePanel(null);
        setMobileFabOpen(false);
        setEnquiryDrawerOpen(false);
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
        if (!res.ok || data.error) {
          throw new Error(
            data.error || "AI Advisor is temporarily unavailable."
          );
        }
        const botMsg: ChatMessage = {
          id: getNextMsgId("bot"),
          sender: "bot",
          text:
            data.consultation ||
            "Technical consultation ready. Please contact PLYDOTCOM on WhatsApp to finalize your cut-list.",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          actionLink: {
            label: "Send to WhatsApp",
            href: buildWhatsAppChatHandoff("AI Material Consultation", text),
            isExternal: true,
            isWhatsApp: true,
          },
        };
        setChatMessages((prev) => [...prev, botMsg]);
      } catch (err: unknown) {
        const messageText =
          err instanceof Error && err.message
            ? err.message
            : "Our Pune technical team is available on WhatsApp to answer detailed calculations and material schedules.";
        const fallbackMsg: ChatMessage = {
          id: getNextMsgId("bot-fallback"),
          sender: "bot",
          text: messageText,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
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
        className={`hidden lg:flex fixed right-6 z-40 flex-col items-center gap-3 ${
          hideWhatsAppButton ? "bottom-[148px]" : "bottom-24"
        }`}
        aria-label="Customer Support Actions"
      >
        {/* WhatsApp Circular Button */}
        {!hideWhatsAppButton && (
          <div className="relative group">
            <button
              onClick={() => setActivePanel(activePanel === "whatsapp" ? null : "whatsapp")}
              aria-label="Chat on WhatsApp"
              aria-expanded={activePanel === "whatsapp"}
              className={`w-12 h-12 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white border border-white/60 flex items-center justify-center shadow-[0_8px_22px_rgba(18,140,126,0.34)] hover:shadow-[0_12px_28px_rgba(18,140,126,0.48)] hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B] ${
                activePanel === "whatsapp" ? "ring-2 ring-[#27211C] scale-105" : ""
              }`}
            >
              <MessageCircle className="w-5 h-5 fill-current" />
            </button>
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-white border border-[#D49B4B]/40 text-[#27211C] text-xs font-mono font-semibold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
              WhatsApp Desk
            </div>
          </div>
        )}

        {/* Call Circular Button */}
        <div className="relative group">
          <button
            onClick={() => setActivePanel(activePanel === "call" ? null : "call")}
            aria-label="Call PLYDOTCOM Depot"
            aria-expanded={activePanel === "call"}
            className={`w-12 h-12 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-white border border-white/60 flex items-center justify-center shadow-[0_8px_22px_rgba(37,99,235,0.34)] hover:shadow-[0_12px_28px_rgba(37,99,235,0.48)] hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B] ${
              activePanel === "call" ? "ring-2 ring-[#27211C] scale-105" : ""
            }`}
          >
            <Phone className="w-5 h-5" />
          </button>
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-white border border-[#D49B4B]/40 text-[#27211C] text-xs font-mono font-semibold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
            Call Depot
          </div>
        </div>

        {/* Quick Enquiry Circular Button */}
        <div className="relative group">
          <button
            onClick={handleEnquiryClick}
            aria-label="Send Quick Enquiry"
            aria-expanded={activePanel === "enquiry"}
            className={`w-12 h-12 rounded-full bg-gradient-to-br from-[#E6C38E] to-[#D49B4B] text-[#27211C] border border-white/80 flex items-center justify-center shadow-[0_8px_22px_rgba(212,155,75,0.36)] hover:shadow-[0_12px_28px_rgba(212,155,75,0.52)] hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#27211C] ${
              activePanel === "enquiry" ? "ring-2 ring-[#27211C] scale-105" : ""
            }`}
          >
            <MessageSquareQuote className="w-5 h-5" />
          </button>
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-white border border-[#D49B4B]/40 text-[#27211C] text-xs font-mono font-semibold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
            Quick Quote
          </div>
        </div>

        {/* PLYDOTCOM Chatbot Assistant Circular Button */}
        <div className="relative group">
          <button
            onClick={() => setActivePanel(activePanel === "chat" ? null : "chat")}
            aria-label="Open PLYDOTCOM Assistant"
            aria-expanded={activePanel === "chat"}
            className={`relative w-12 h-12 rounded-full bg-gradient-to-br from-[#FFFDF9] to-[#F4EEE5] text-[#8C5E30] border-2 border-[#D49B4B] flex items-center justify-center shadow-[0_8px_22px_rgba(39,33,28,0.16)] hover:border-[#8C5E30] hover:text-[#27211C] hover:shadow-[0_12px_28px_rgba(212,155,75,0.34)] hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B] ${
              activePanel === "chat" ? "ring-2 ring-[#8C5E30] scale-105" : ""
            }`}
          >
            <BotMessageSquare className="w-5 h-5" />
            <span
              className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white"
              aria-hidden="true"
            />
          </button>
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 bg-white border border-[#D49B4B]/40 text-[#27211C] text-xs font-mono font-semibold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
            PLYDOTCOM Assistant
          </div>
        </div>
      </aside>

      {/* ======================================================== */}
      {/* Mobile / Tablet Bottom-Right Circular Floating Actions (< 1024px) */}
      {/* Clears MobileBottomNav (64px) + BackToTop (bottom-80px) cleanly */}
      {/* ======================================================== */}
      <div
        className={`lg:hidden fixed right-4 md:right-6 z-40 flex flex-col items-end gap-3 ${
          hideWhatsAppButton
            ? "bottom-[196px] md:bottom-[144px]"
            : "bottom-[138px] md:bottom-[84px]"
        }`}
      >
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
              <span className="px-3 py-1 rounded-full bg-white/95 border border-[#D49B4B]/40 text-xs font-mono font-semibold text-[#27211C] shadow-lg">
                Call Depot
              </span>
              <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-white border border-white/60 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <Phone className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={handleEnquiryClick}
              aria-label="Send Quick Quote Enquiry"
              className="flex items-center gap-2.5 group"
            >
              <span className="px-3 py-1 rounded-full bg-white/95 border border-[#D49B4B]/40 text-xs font-mono font-semibold text-[#27211C] shadow-lg">
                Quick Quote
              </span>
              <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#E6C38E] to-[#D49B4B] text-[#27211C] border border-white/70 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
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
              <span className="px-3 py-1 rounded-full bg-white/95 border border-[#D49B4B]/40 text-xs font-mono font-semibold text-[#27211C] shadow-lg">
                PLYDOTCOM Assistant
              </span>
              <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FFFDF9] to-[#F4EEE5] border-2 border-[#D49B4B] text-[#8C5E30] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform relative">
                <BotMessageSquare className="w-4 h-4" />
              </span>
            </button>
          </div>
        )}

        {/* Primary Circular Mobile Floating Buttons */}
        <div className="flex flex-col items-center gap-2.5">
          {!hideWhatsAppButton && (
            <button
              onClick={() => {
                setMobileFabOpen(false);
                setActivePanel("whatsapp");
              }}
              aria-label="WhatsApp Support"
              className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white flex items-center justify-center shadow-[0_8px_22px_rgba(18,140,126,0.36)] border border-white/60 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B]"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
            </button>
          )}

          <button
            onClick={() => setMobileFabOpen(!mobileFabOpen)}
            aria-label={mobileFabOpen ? "Close Support Options" : "Open PLYDOTCOM Assistant & Support"}
            aria-expanded={mobileFabOpen}
            className="relative w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#FFFDF9] to-[#F4EEE5] text-[#8C5E30] border-2 border-[#D49B4B] flex items-center justify-center shadow-[0_8px_22px_rgba(39,33,28,0.16)] backdrop-blur-md hover:border-[#8C5E30] hover:text-[#27211C] hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49B4B]"
          >
            {mobileFabOpen ? <X className="w-5 h-5" /> : <BotMessageSquare className="w-5 h-5" />}
            {!mobileFabOpen && (
              <span
                className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MOBILE BOTTOM NAVIGATION BAR (< 768px) */}
      {/* ======================================================== */}
      <MobileBottomNav
        enquiryCount={enquiryItems.length}
        isEnquiryOpen={enquiryDrawerOpen}
        onOpenEnquiryList={() => {
          setActivePanel(null);
          setMobileFabOpen(false);
          setEnquiryDrawerOpen(true);
        }}
      />

      {/* Shared Enquiry List Drawer accessible from MobileBottomNav on any page */}
      <EnquiryDrawer
        isOpen={enquiryDrawerOpen}
        onClose={() => setEnquiryDrawerOpen(false)}
        items={enquiryItems}
        onRemoveItem={(item) => updateEnquiryStorage(enquiryItems.filter((it) => it !== item))}
        onClearItems={() => updateEnquiryStorage([])}
        onOpenQuickEnquiry={() => {
          setEnquiryDrawerOpen(false);
          setActivePanel("enquiry");
        }}
      />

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
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-3 sm:p-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] animate-in fade-in duration-150"
        >
          <div className="bg-white border border-[#D49B4B]/40 rounded-2xl w-full max-w-sm p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D49B4B]/25">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#128C7E] flex items-center justify-center text-white">
                  <MessageCircle className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h3 id="wa-modal-title" className="text-sm font-bold text-[#27211C]">
                    Chat on WhatsApp
                  </h3>
                  <p className="text-[11px] text-[#8C5E30]">Select team member to connect</p>
                </div>
              </div>
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close WhatsApp popover"
                className="p-1.5 rounded-lg text-[#27211C]/70 hover:text-[#27211C] hover:bg-[#F4EEE5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              We respond promptly with wholesale price quotes, brand catalogs, and stock availability confirmations.
            </p>

            <div className="space-y-2.5">
              {/* Primary Number */}
              <a
                href={`https://wa.me/${BUSINESS.phones.primary.clean}?text=${defaultWaMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5] hover:bg-[#128C7E] text-[#27211C] hover:text-white border border-[#D49B4B]/35 transition-all group"
              >
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-[#8C5E30] group-hover:text-white">
                    Primary Wholesale Desk
                  </span>
                  <span className="text-sm font-mono font-semibold">{BUSINESS.phones.primary.display}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#8C5E30] group-hover:text-white" />
              </a>

              {/* Alternative Number */}
              <a
                href={`https://wa.me/${BUSINESS.phones.alternative.clean}?text=${defaultWaMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5] hover:bg-[#128C7E] text-[#27211C] hover:text-white border border-[#D49B4B]/35 transition-all group"
              >
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-[#8C5E30] group-hover:text-white">
                    Alternative Support Desk
                  </span>
                  <span className="text-sm font-mono font-semibold">{BUSINESS.phones.alternative.display}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#8C5E30] group-hover:text-white" />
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
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-3 sm:p-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] animate-in fade-in duration-150"
        >
          <div className="bg-white border border-[#D49B4B]/40 rounded-2xl w-full max-w-sm p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D49B4B]/25">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h3 id="call-modal-title" className="text-sm font-bold text-[#27211C]">
                    Call PLYDOTCOM Depot
                  </h3>
                  <p className="text-[11px] text-[#8C5E30]">Direct phone connection</p>
                </div>
              </div>
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close Call popover"
                className="p-1.5 rounded-lg text-[#27211C]/70 hover:text-[#27211C] hover:bg-[#F4EEE5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {/* Primary Phone */}
              <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#D49B4B]/35 flex items-center justify-between">
                <a
                  href={BUSINESS.phones.primary.link}
                  className="flex flex-col hover:underline focus:outline-none"
                >
                  <span className="text-xs font-mono font-bold text-[#8C5E30]">Primary Phone</span>
                  <span className="text-base font-mono font-bold text-[#27211C]">{BUSINESS.phones.primary.display}</span>
                </a>
                <button
                  onClick={() => handleCopyNumber(BUSINESS.phones.primary.display)}
                  className="p-2 rounded-lg bg-white hover:bg-[#F4EEE5] text-[#27211C] border border-[#D49B4B]/40 text-xs flex items-center gap-1"
                  aria-label="Copy Primary Phone Number"
                >
                  {copiedNumber === BUSINESS.phones.primary.display ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-[11px] text-emerald-700 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#8C5E30]" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Alternative Phone */}
              <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#D49B4B]/35 flex items-center justify-between">
                <a
                  href={BUSINESS.phones.alternative.link}
                  className="flex flex-col hover:underline focus:outline-none"
                >
                  <span className="text-xs font-mono font-bold text-[#8C5E30]">Alternative Phone</span>
                  <span className="text-base font-mono font-bold text-[#27211C]">{BUSINESS.phones.alternative.display}</span>
                </a>
                <button
                  onClick={() => handleCopyNumber(BUSINESS.phones.alternative.display)}
                  className="p-2 rounded-lg bg-white hover:bg-[#F4EEE5] text-[#27211C] border border-[#D49B4B]/40 text-xs flex items-center gap-1"
                  aria-label="Copy Alternative Phone Number"
                >
                  {copiedNumber === BUSINESS.phones.alternative.display ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-[11px] text-emerald-700 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#8C5E30]" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-[11px] text-[#8C5E30] text-center font-mono">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150"
        >
          <div className="bg-white border border-[#D49B4B]/50 rounded-2xl w-full max-w-lg max-h-[90dvh] overflow-y-auto p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D49B4B]/25">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#D49B4B] flex items-center justify-center text-[#27211C]">
                  <MessageSquareQuote className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="enquiry-modal-title" className="text-base font-bold text-[#27211C]">
                    Quick Material &amp; Service Enquiry
                  </h3>
                  <p className="text-xs text-[#8C5E30]">Direct wholesale response in Pune</p>
                </div>
              </div>
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close enquiry modal"
                className="p-1.5 rounded-lg text-[#27211C]/70 hover:text-[#27211C] hover:bg-[#F4EEE5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submissionState === "opened" ? (
              <EnquirySuccessConfirmation
                theme="light"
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
                  <label htmlFor="quick-fullname" className="block text-xs font-mono font-semibold text-[#27211C] mb-1">
                    Full Name <span className="text-red-500">*</span>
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
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#D49B4B]/40 text-[#27211C] text-base sm:text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#D49B4B]"
                  />
                  {formErrors.fullName && (
                    <p className="text-[11px] text-red-600 mt-0.5">{formErrors.fullName}</p>
                  )}
                </div>

                {/* Phone Field with Real-Time Validation */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="quick-phone" className="block text-xs font-mono font-semibold text-[#27211C]">
                      Phone Number (10 digits) <span className="text-red-500">*</span>
                    </label>
                    {phoneTouched && (
                      <span
                        className={`text-[10px] font-mono font-semibold ${
                          phoneFeedback.isValid ? "text-emerald-700" : "text-amber-700"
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
                      className={`w-full px-3 py-2 pr-9 rounded-xl bg-[#FAF8F5] text-[#27211C] text-base sm:text-sm placeholder:text-gray-400 focus:outline-none transition-all border ${
                        phoneTouched && draft.phone.trim()
                          ? phoneFeedback.isValid
                            ? "border-emerald-500 ring-1 ring-emerald-500/30 bg-emerald-50/40"
                            : "border-red-400 ring-1 ring-red-400/30 bg-red-50/40"
                          : "border-[#D49B4B]/40 focus:ring-1 focus:ring-[#D49B4B]"
                      }`}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      {phoneTouched && draft.phone.trim() ? (
                        phoneFeedback.isValid ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        )
                      ) : null}
                    </div>
                  </div>
                  {phoneTouched && draft.phone.trim() && (
                    <p
                      className={`text-[11px] font-mono mt-1 flex items-center gap-1 ${
                        phoneFeedback.isValid ? "text-emerald-700" : "text-red-600"
                      }`}
                    >
                      <span>{phoneFeedback.message}</span>
                    </p>
                  )}
                  {formErrors.phone && !phoneTouched && (
                    <p className="text-[11px] text-red-600 mt-0.5">{formErrors.phone}</p>
                  )}
                </div>

                {/* Buyer Type & Interested In Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="quick-buyer" className="block text-xs font-mono font-semibold text-[#27211C] mb-1">
                      I am a...
                    </label>
                    <select
                      id="quick-buyer"
                      value={draft.buyerType}
                      onChange={(e) => {
                        const updated = saveEnquiryDraft({ buyerType: e.target.value });
                        setDraft(updated);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#D49B4B]/40 text-[#27211C] text-base sm:text-xs focus:outline-none focus:ring-1 focus:ring-[#D49B4B]"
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
                    <label htmlFor="quick-category" className="block text-xs font-mono font-semibold text-[#27211C] mb-1">
                      Interested In
                    </label>
                    <select
                      id="quick-category"
                      value={draft.interestedIn}
                      onChange={(e) => {
                        const updated = saveEnquiryDraft({ interestedIn: e.target.value });
                        setDraft(updated);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#D49B4B]/40 text-[#27211C] text-base sm:text-xs focus:outline-none focus:ring-1 focus:ring-[#D49B4B]"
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
                  <label htmlFor="quick-message" className="block text-xs font-mono font-semibold text-[#27211C] mb-1">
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
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#D49B4B]/40 text-[#27211C] text-base sm:text-xs placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#D49B4B] resize-none"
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
                    className="px-4 py-2.5 rounded-xl bg-[#F4EEE5] hover:bg-[#EFE6D8] text-[#27211C] border border-[#D49B4B]/40 text-xs font-mono font-semibold transition-colors"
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
      {/* 4. PLYDOTCOM ASSISTANT (Light Theme, Responsive Multi-Device UI) */}
      {/* ======================================================== */}
      {activePanel === "chat" && (
        <>
          {/* Mobile backdrop for clean sheet dismissal */}
          <div
            onClick={() => setActivePanel(null)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] sm:hidden animate-in fade-in duration-150"
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="chat-panel-title"
            className="fixed inset-x-0 bottom-0 sm:inset-auto sm:bottom-5 sm:right-20 lg:bottom-6 lg:right-24 z-50 w-full sm:w-[min(390px,calc(100vw-6.5rem))] lg:w-[min(410px,calc(100vw-8rem))] h-[min(82dvh,560px)] sm:h-[min(560px,calc(100dvh-5rem))] lg:h-[min(580px,calc(100dvh-6rem))] max-h-[calc(100dvh-1rem)] bg-white border-t sm:border border-[#D49B4B]/45 rounded-t-3xl sm:rounded-2xl shadow-[0_20px_60px_rgba(39,33,28,0.22)] flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom)] animate-in fade-in slide-in-from-bottom-4 sm:slide-in-from-bottom-2 duration-200"
          >
            {/* Mobile drag handle indicator */}
            <div className="sm:hidden pt-2 pb-0.5 flex justify-center bg-[#F4EEE5] shrink-0">
              <span className="w-10 h-1 rounded-full bg-[#D49B4B]/45" />
            </div>

            {/* Clean Minimal Header */}
            <div className="bg-[#F4EEE5] border-b border-[#D49B4B]/25 px-4 py-3 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                {/* Branded PLYDOTCOM Assistant Icon */}
                <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#E6C38E] to-[#D49B4B] text-[#27211C] flex items-center justify-center shadow-sm border border-[#D49B4B]/60 shrink-0">
                  <BotMessageSquare className="w-5 h-5" />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#F4EEE5]"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <h3
                    id="chat-panel-title"
                    className="text-sm font-bold text-[#27211C] flex items-center gap-1.5 truncate"
                  >
                    <span className="truncate">PLYDOTCOM Assistant</span>
                    {useAiThinkingAdvisor && (
                      <span className="text-[9px] font-mono bg-[#D49B4B] text-[#27211C] px-1.5 py-0.5 rounded-full font-bold shrink-0">
                        AI
                      </span>
                    )}
                  </h3>
                  <p className="text-[11px] text-[#8C5E30] truncate">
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
                      ? "bg-[#D49B4B] text-[#27211C] font-bold"
                      : "text-[#8C5E30] hover:text-[#27211C] bg-white border border-[#D49B4B]/35"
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
                  className="p-2 rounded-full text-[#8C5E30] hover:text-[#27211C] hover:bg-[#EFE6D8] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Close */}
                <button
                  type="button"
                  onClick={() => setActivePanel(null)}
                  aria-label="Close Assistant"
                  className="p-2 rounded-full text-[#27211C]/70 hover:text-[#27211C] hover:bg-[#EFE6D8] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Scrollable Chat Feed */}
            <div
              className="flex-1 min-h-0 p-3.5 sm:p-4 overflow-y-auto space-y-3 text-xs sm:text-[13px] bg-[#FAF8F5]"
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
                        ? "bg-[#D49B4B] text-[#27211C] font-medium rounded-br-sm shadow-xs"
                        : "bg-white text-[#27211C] border border-[#D49B4B]/30 rounded-bl-sm shadow-xs"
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
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D49B4B] text-[#27211C] font-bold text-xs shadow-xs hover:bg-[#E6C38E] transition-colors"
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
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-xs transition-colors ${
                              msg.actionLink.isWhatsApp
                                ? "bg-[#128C7E] text-white hover:bg-[#0E6D62]"
                                : "bg-[#D49B4B] text-[#27211C] hover:bg-[#E6C38E]"
                            }`}
                          >
                            <span>{msg.actionLink.label}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] font-mono text-gray-500 mt-1 px-1">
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
                          className="px-3 py-1.5 rounded-full bg-white border border-[#D49B4B]/45 text-[#8C5E30] hover:bg-[#D49B4B] hover:text-[#27211C] transition-colors text-[11px] font-medium shadow-xs"
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {chatLoading && (
                <div className="inline-flex items-center gap-2 text-xs text-[#8C5E30] bg-white px-3.5 py-2 rounded-2xl rounded-bl-sm border border-[#D49B4B]/30 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#D49B4B] animate-pulse" />
                  <span className="font-mono text-[11px]">Replying...</span>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Direct WhatsApp Footer Strip */}
            <div className="bg-[#F4EEE5] border-t border-[#D49B4B]/20 px-4 py-1.5 flex items-center justify-between text-[11px] shrink-0">
              <span className="text-gray-600">Need direct wholesale rates?</span>
              <a
                href={buildWhatsAppChatHandoff(
                  "Customer Assistant Chat",
                  chatMessages[chatMessages.length - 1]?.text
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#128C7E] hover:underline"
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
              className="p-3 bg-[#F4EEE5] border-t border-[#D49B4B]/25 flex items-center gap-2 shrink-0"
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
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-white border border-[#D49B4B]/40 text-[#27211C] text-base sm:text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#D49B4B] focus:ring-1 focus:ring-[#D49B4B]"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || chatLoading}
                aria-label="Send Message"
                className="w-10 h-10 rounded-full bg-[#D49B4B] text-[#27211C] hover:bg-[#E6C38E] disabled:opacity-40 flex items-center justify-center shrink-0 transition-all active:scale-95 shadow-sm"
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
