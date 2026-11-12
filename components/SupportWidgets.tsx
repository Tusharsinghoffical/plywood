"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { usePathname } from "next/navigation";
import {
  Phone,
  MessageCircle,
  MessageSquareQuote,
  Bot,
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
      {/* Desktop / Laptop Right-Edge Toolbar (>= 1024px) */}
      {/* ======================================================== */}
      <aside
        className="hidden lg:flex fixed right-4 bottom-24 z-30 flex-col items-center gap-3 bg-[#002F32]/95 border border-[#D6B58C]/40 p-2 rounded-2xl shadow-2xl backdrop-blur-md"
        aria-label="Customer Support Toolbar"
      >
        {/* WhatsApp Button (Semantic Green #128C7E with high contrast) */}
        <div className="relative group">
          <button
            onClick={() => setActivePanel(activePanel === "whatsapp" ? null : "whatsapp")}
            aria-label="Chat on WhatsApp"
            aria-expanded={activePanel === "whatsapp"}
            className="w-11 h-11 rounded-xl bg-[#128C7E] text-white flex items-center justify-center hover:bg-[#0E6D62] transition-transform active:scale-95 shadow-md"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
          </button>
          <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 hidden group-hover:block bg-[#001F22] text-[#E2C7A3] text-xs font-mono font-medium px-2.5 py-1 rounded shadow-lg whitespace-nowrap pointer-events-none">
            WhatsApp Chooser
          </div>
        </div>

        {/* Call Button (Semantic Blue #1565C0) */}
        <div className="relative group">
          <button
            onClick={() => setActivePanel(activePanel === "call" ? null : "call")}
            aria-label="Call PLYDOTCOM Depot"
            aria-expanded={activePanel === "call"}
            className="w-11 h-11 rounded-xl bg-[#1565C0] text-white flex items-center justify-center hover:bg-[#0D47A1] transition-transform active:scale-95 shadow-md"
          >
            <Phone className="w-5 h-5" />
          </button>
          <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 hidden group-hover:block bg-[#001F22] text-[#E2C7A3] text-xs font-mono font-medium px-2.5 py-1 rounded shadow-lg whitespace-nowrap pointer-events-none">
            Call Numbers
          </div>
        </div>

        {/* Quick Enquiry Modal Trigger */}
        <div className="relative group">
          <button
            onClick={handleEnquiryClick}
            aria-label="Send Quick Enquiry"
            aria-expanded={activePanel === "enquiry"}
            className="w-11 h-11 rounded-xl bg-[#D6B58C] text-[#003F40] flex items-center justify-center hover:bg-[#E2C7A3] transition-transform active:scale-95 shadow-md"
          >
            <MessageSquareQuote className="w-5 h-5" />
          </button>
          <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 hidden group-hover:block bg-[#001F22] text-[#E2C7A3] text-xs font-mono font-medium px-2.5 py-1 rounded shadow-lg whitespace-nowrap pointer-events-none">
            Quick Enquiry
          </div>
        </div>

        {/* PLYDOTCOM Assistant Bot Trigger */}
        <div className="relative group">
          <button
            onClick={() => setActivePanel(activePanel === "chat" ? null : "chat")}
            aria-label="Open PLYDOTCOM Assistant"
            aria-expanded={activePanel === "chat"}
            className="w-11 h-11 rounded-xl bg-[#003F40] text-[#D6B58C] border border-[#D6B58C]/40 flex items-center justify-center hover:bg-[#002F32] hover:text-[#F8F5EF] transition-transform active:scale-95 shadow-md"
          >
            <Bot className="w-5 h-5" />
          </button>
          <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 hidden group-hover:block bg-[#001F22] text-[#E2C7A3] text-xs font-mono font-medium px-2.5 py-1 rounded shadow-lg whitespace-nowrap pointer-events-none">
            PLYDOTCOM Assistant
          </div>
        </div>
      </aside>

      {/* ======================================================== */}
      {/* Mobile / Tablet Bottom FAB (< 1024px) */}
      {/* ======================================================== */}
      <div className="lg:hidden fixed bottom-6 right-4 z-30 flex flex-col items-end gap-2.5">
        {/* Expanded Stack */}
        {mobileFabOpen && (
          <div className="flex flex-col items-end gap-2 mb-1 animate-in fade-in slide-in-from-bottom-2 duration-150">
            {/* WhatsApp */}
            <button
              onClick={() => {
                setActivePanel("whatsapp");
                setMobileFabOpen(false);
              }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#128C7E] text-white shadow-xl text-xs font-medium"
            >
              <span>WhatsApp</span>
              <MessageCircle className="w-4 h-4 fill-current" />
            </button>

            {/* Call */}
            <button
              onClick={() => {
                setActivePanel("call");
                setMobileFabOpen(false);
              }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#1565C0] text-white shadow-xl text-xs font-medium"
            >
              <span>Call Us</span>
              <Phone className="w-4 h-4" />
            </button>

            {/* Quick Enquiry */}
            <button
              onClick={handleEnquiryClick}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#D6B58C] text-[#003F40] shadow-xl text-xs font-bold"
            >
              <span>Quick Enquiry</span>
              <MessageSquareQuote className="w-4 h-4" />
            </button>

            {/* Assistant Bot */}
            <button
              onClick={() => {
                setActivePanel("chat");
                setMobileFabOpen(false);
              }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#003F40] text-[#D6B58C] border border-[#D6B58C]/40 shadow-xl text-xs font-medium"
            >
              <span>Assistant</span>
              <Bot className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Master Floating Action Button */}
        <button
          onClick={() => setMobileFabOpen(!mobileFabOpen)}
          aria-label={mobileFabOpen ? "Close Support Options" : "Open Customer Support Menu"}
          aria-expanded={mobileFabOpen}
          className="w-13 h-13 rounded-full bg-[#003F40] text-[#D6B58C] border-2 border-[#D6B58C] flex items-center justify-center shadow-2xl active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#D6B58C]"
        >
          {mobileFabOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>

      {/* ======================================================== */}
      {/* 1. WHATSAPP CHOOSER POPOVER / SHEET */}
      {/* ======================================================== */}
      {activePanel === "whatsapp" && (
        <div
          role="dialog"
          aria-labelledby="wa-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-4 animate-in fade-in duration-150"
        >
          <div className="bg-[#002F32] border border-[#D6B58C]/40 rounded-2xl w-full max-w-sm p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D6B58C]/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#128C7E] flex items-center justify-center text-white">
                  <MessageCircle className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h3 id="wa-modal-title" className="text-sm font-bold text-white">
                    Chat on WhatsApp
                  </h3>
                  <p className="text-[11px] text-[#E2C7A3]">Select team member to connect</p>
                </div>
              </div>
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close WhatsApp popover"
                className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-[#003F40]"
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
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#003F40] hover:bg-[#128C7E] text-white border border-[#D6B58C]/30 transition-all group"
              >
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-[#D6B58C] group-hover:text-white">
                    Primary Wholesale Desk
                  </span>
                  <span className="text-sm font-mono">{BUSINESS.phones.primary.display}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#D6B58C] group-hover:text-white" />
              </a>

              {/* Alternative Number */}
              <a
                href={`https://wa.me/${BUSINESS.phones.alternative.clean}?text=${defaultWaMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#003F40] hover:bg-[#128C7E] text-white border border-[#D6B58C]/30 transition-all group"
              >
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-[#D6B58C] group-hover:text-white">
                    Alternative Support Desk
                  </span>
                  <span className="text-sm font-mono">{BUSINESS.phones.alternative.display}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#D6B58C] group-hover:text-white" />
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
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-4 animate-in fade-in duration-150"
        >
          <div className="bg-[#002F32] border border-[#D6B58C]/40 rounded-2xl w-full max-w-sm p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D6B58C]/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#1565C0] flex items-center justify-center text-white">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h3 id="call-modal-title" className="text-sm font-bold text-white">
                    Call PLYDOTCOM Depot
                  </h3>
                  <p className="text-[11px] text-[#E2C7A3]">Direct phone connection</p>
                </div>
              </div>
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close Call popover"
                className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-[#003F40]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {/* Primary Phone */}
              <div className="p-3 rounded-xl bg-[#003F40] border border-[#D6B58C]/30 flex items-center justify-between">
                <a
                  href={BUSINESS.phones.primary.link}
                  className="flex flex-col hover:underline focus:outline-none"
                >
                  <span className="text-xs font-mono font-bold text-[#D6B58C]">Primary Phone</span>
                  <span className="text-base font-mono font-bold text-white">{BUSINESS.phones.primary.display}</span>
                </a>
                <button
                  onClick={() => handleCopyNumber(BUSINESS.phones.primary.display)}
                  className="p-2 rounded-lg bg-[#002F32] hover:bg-[#001F22] text-[#D6B58C] border border-[#D6B58C]/30 text-xs flex items-center gap-1"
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
              <div className="p-3 rounded-xl bg-[#003F40] border border-[#D6B58C]/30 flex items-center justify-between">
                <a
                  href={BUSINESS.phones.alternative.link}
                  className="flex flex-col hover:underline focus:outline-none"
                >
                  <span className="text-xs font-mono font-bold text-[#D6B58C]">Alternative Phone</span>
                  <span className="text-base font-mono font-bold text-white">{BUSINESS.phones.alternative.display}</span>
                </a>
                <button
                  onClick={() => handleCopyNumber(BUSINESS.phones.alternative.display)}
                  className="p-2 rounded-lg bg-[#002F32] hover:bg-[#001F22] text-[#D6B58C] border border-[#D6B58C]/30 text-xs flex items-center gap-1"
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

            <p className="text-[11px] text-[#E2C7A3]/80 text-center font-mono">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 overflow-y-auto animate-in fade-in duration-150"
        >
          <div className="bg-[#002F32] border border-[#D6B58C]/50 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-[#D6B58C]/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#D6B58C] flex items-center justify-center text-[#003F40]">
                  <MessageSquareQuote className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="enquiry-modal-title" className="text-base font-bold text-white">
                    Quick Material &amp; Service Enquiry
                  </h3>
                  <p className="text-xs text-[#E2C7A3]">Direct wholesale response in Pune</p>
                </div>
              </div>
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close enquiry modal"
                className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-[#003F40]"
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
                  <label htmlFor="quick-fullname" className="block text-xs font-mono text-[#D6B58C] mb-1">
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
                    className="w-full px-3 py-2 rounded-xl bg-[#001F22] border border-[#D6B58C]/30 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D6B58C]"
                  />
                  {formErrors.fullName && (
                    <p className="text-[11px] text-red-400 mt-0.5">{formErrors.fullName}</p>
                  )}
                </div>

                {/* Phone Field with Real-Time Validation */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="quick-phone" className="block text-xs font-mono text-[#D6B58C]">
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
                      className={`w-full px-3 py-2 pr-9 rounded-xl bg-[#001F22] text-white text-sm focus:outline-none transition-all border ${
                        phoneTouched && draft.phone.trim()
                          ? phoneFeedback.isValid
                            ? "border-green-500 ring-1 ring-green-500/30 bg-green-950/20"
                            : "border-red-400 ring-1 ring-red-400/30 bg-red-950/20"
                          : "border-[#D6B58C]/30 focus:ring-1 focus:ring-[#D6B58C]"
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
                    <label htmlFor="quick-buyer" className="block text-xs font-mono text-[#D6B58C] mb-1">
                      I am a...
                    </label>
                    <select
                      id="quick-buyer"
                      value={draft.buyerType}
                      onChange={(e) => {
                        const updated = saveEnquiryDraft({ buyerType: e.target.value });
                        setDraft(updated);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-[#001F22] border border-[#D6B58C]/30 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#D6B58C]"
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
                    <label htmlFor="quick-category" className="block text-xs font-mono text-[#D6B58C] mb-1">
                      Interested In
                    </label>
                    <select
                      id="quick-category"
                      value={draft.interestedIn}
                      onChange={(e) => {
                        const updated = saveEnquiryDraft({ interestedIn: e.target.value });
                        setDraft(updated);
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-[#001F22] border border-[#D6B58C]/30 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#D6B58C]"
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
                  <label htmlFor="quick-message" className="block text-xs font-mono text-[#D6B58C] mb-1">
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
                    className="w-full px-3 py-2 rounded-xl bg-[#001F22] border border-[#D6B58C]/30 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#D6B58C] resize-none"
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
                    className="px-4 py-2.5 rounded-xl bg-[#003F40] hover:bg-[#001F22] text-[#D6B58C] border border-[#D6B58C]/30 text-xs font-mono transition-colors"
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
      {/* 4. PLYDOTCOM ASSISTANT (Chatbot adhering to 8.3 & Thinking Mode) */}
      {/* ======================================================== */}
      {activePanel === "chat" && (
        <div
          role="dialog"
          aria-labelledby="chat-panel-title"
          className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 z-50 w-full sm:w-[420px] h-[560px] max-h-[90vh] bg-[#002F32] border border-[#D6B58C]/40 rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in duration-150"
        >
          {/* Header */}
          <div className="bg-[#001F22] border-b border-[#D6B58C]/25 p-3.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#003F40] border border-[#D6B58C]/40 flex items-center justify-center text-[#D6B58C]">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 id="chat-panel-title" className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>PLYDOTCOM Assistant</span>
                  {useAiThinkingAdvisor && (
                    <span className="text-[10px] font-mono bg-[#D6B58C] text-[#003F40] px-1.5 py-0.5 rounded font-bold">
                      HIGH THINKING
                    </span>
                  )}
                </h3>
                <p className="text-[10px] text-[#E2C7A3]/80">Automated assistant • Pune Trade Desk</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Toggle Thinking Mode */}
              <button
                onClick={() => setUseAiThinkingAdvisor(!useAiThinkingAdvisor)}
                title={useAiThinkingAdvisor ? "Switch to Fast FAQ mode" : "Enable Deep Architectural Thinking Advisor"}
                className={`p-1.5 rounded-lg text-xs font-mono flex items-center gap-1 transition-colors ${
                  useAiThinkingAdvisor
                    ? "bg-[#D6B58C] text-[#003F40] font-bold"
                    : "text-[#E2C7A3] hover:text-white bg-[#003F40]"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{useAiThinkingAdvisor ? "AI Active" : "AI Advisor"}</span>
              </button>

              {/* Close */}
              <button
                onClick={() => setActivePanel(null)}
                aria-label="Close Assistant"
                className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-[#003F40]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Assistant Honesty Banner */}
          <div className="bg-[#003F40]/60 px-3 py-1.5 text-[11px] font-mono text-[#D6B58C] border-b border-[#D6B58C]/15 flex items-center justify-between shrink-0">
            <span>Automated assistant. For live help, use WhatsApp or call.</span>
            <button
              onClick={() => {
                setChatMessages(new StaticChatEngine().getInitialMessages());
              }}
              title="Restart chat"
              className="text-[#E2C7A3] hover:text-white p-0.5"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          {/* Chat Message Scroll Area */}
          <div
            className="flex-1 p-4 overflow-y-auto space-y-3 text-xs"
            aria-live="polite"
          >
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 leading-relaxed whitespace-pre-wrap ${
                    msg.sender === "user"
                      ? "bg-[#D6B58C] text-[#003F40] font-medium rounded-tr-none"
                      : "bg-[#001F22] text-[#F8F5EF] border border-[#D6B58C]/25 rounded-tl-none"
                  }`}
                >
                  {msg.text}

                  {/* Action Link / WhatsApp handoff */}
                  {msg.actionLink && (
                    <div className="mt-2.5 pt-2 border-t border-[#D6B58C]/20">
                      {msg.actionLink.actionType === "enquiryModal" ? (
                        <button
                          onClick={() => {
                            setActivePanel("enquiry");
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D6B58C] text-[#003F40] font-bold text-xs shadow-sm hover:bg-[#E2C7A3]"
                        >
                          <span>{msg.actionLink.label}</span>
                        </button>
                      ) : (
                        <a
                          href={msg.actionLink.href}
                          target={msg.actionLink.isExternal ? "_blank" : undefined}
                          rel={msg.actionLink.isExternal ? "noopener noreferrer" : undefined}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm ${
                            msg.actionLink.isWhatsApp
                              ? "bg-[#128C7E] text-white hover:bg-[#0E6D62]"
                              : "bg-[#D6B58C] text-[#003F40] hover:bg-[#E2C7A3]"
                          }`}
                        >
                          <span>{msg.actionLink.label}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <span className="text-[10px] font-mono text-[#E2C7A3]/60 mt-1 px-1">
                  {msg.timestamp}
                </span>

                {/* Quick Reply Chips */}
                {msg.quickReplies && msg.quickReplies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.quickReplies.map((qr) => (
                      <button
                        key={qr}
                        onClick={() => handleSendChatMessage(qr)}
                        className="px-2.5 py-1 rounded-full bg-[#003F40] border border-[#D6B58C]/30 text-[#D6B58C] hover:bg-[#D6B58C] hover:text-[#003F40] transition-colors text-[11px] font-medium"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {chatLoading && (
              <div className="flex items-center gap-2 text-xs text-[#D6B58C] bg-[#001F22] p-2.5 rounded-xl w-32 border border-[#D6B58C]/20">
                <span className="w-2 h-2 rounded-full bg-[#D6B58C]" />
                <span className="font-mono text-[11px]">Consulting...</span>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Persistent WhatsApp Handoff Bar */}
          <div className="bg-[#001F22] border-t border-[#D6B58C]/20 px-3 py-1.5 flex items-center justify-between text-xs">
            <span className="text-[11px] text-[#E2C7A3]">Prefer direct assistance?</span>
            <a
              href={buildWhatsAppChatHandoff("Customer Assistant Chat", chatMessages[chatMessages.length - 1]?.text)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#128C7E] hover:underline"
            >
              <span>Continue on WhatsApp</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChatMessage();
            }}
            className="p-3 bg-[#002F32] border-t border-[#D6B58C]/25 flex items-center gap-2"
          >
            <input
              type="text"
              maxLength={280}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={useAiThinkingAdvisor ? "Ask complex wood/sheet estimation questions..." : "Ask about products, carpentry or quote..."}
              className="flex-1 px-3 py-2 rounded-xl bg-[#001F22] border border-[#D6B58C]/30 text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#D6B58C]"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || chatLoading}
              aria-label="Send Message"
              className="p-2.5 rounded-xl bg-[#D6B58C] text-[#003F40] hover:bg-[#E2C7A3] disabled:opacity-40 transition-colors shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
