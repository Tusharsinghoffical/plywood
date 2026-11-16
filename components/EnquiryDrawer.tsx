"use client";

import React from "react";
import { X, Trash2, MessageCircle, Mail, PackagePlus, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { prepareEnquirySubmission } from "@/lib/submitEnquiry";
import { saveEnquiryDraft, getEnquiryDraft } from "@/lib/enquiryDraft";

export interface EnquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: string[];
  onRemoveItem: (item: string) => void;
  onClearItems: () => void;
  onOpenQuickEnquiry: () => void;
}

export default function EnquiryDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearItems,
  onOpenQuickEnquiry,
}: EnquiryDrawerProps) {
  if (!isOpen) return null;

  const handleWhatsAppSend = () => {
    // Sync items to shared enquiry draft
    const current = getEnquiryDraft();
    saveEnquiryDraft({ itemsList: items });

    const messageText = [
      `*WHOLESALE ENQUIRY LIST — PLYDOTCOM PUNE*`,
      `-----------------------------------------`,
      `I would like to enquire about wholesale pricing and availability for the following ${items.length} items:`,
      ...items.map((it, idx) => `${idx + 1}. ${it}`),
      `-----------------------------------------`,
      `Please share thickness options, brand availability, and rate card for Sus Gaon, Pune delivery.`,
    ].join("\n");

    const waUrl = `https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(messageText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleEmailSend = () => {
    saveEnquiryDraft({ itemsList: items });
    const subject = encodeURIComponent(`PLYDOTCOM Wholesale Product Enquiry (${items.length} Items)`);
    const body = encodeURIComponent(
      `Hello PLYDOTCOM Team,\n\nI am requesting a quotation for the following items:\n` +
      items.map((it, i) => `${i + 1}. ${it}`).join("\n") +
      `\n\nPlease share availability and wholesale quote.`
    );
    window.location.href = `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      role="dialog"
      aria-labelledby="enquiry-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="w-full max-w-[min(28rem,100vw)] h-[100dvh] bg-[#181411] border-l border-[#D49B4B]/40 shadow-2xl flex flex-col pb-[env(safe-area-inset-bottom)]">
        {/* Header */}
        <div className="p-4 bg-[#14110F] border-b border-[#D49B4B]/25 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PackagePlus className="w-5 h-5 text-[#D49B4B]" />
            <div>
              <h2 id="enquiry-drawer-title" className="text-sm font-bold text-white">
                Product Enquiry List ({items.length})
              </h2>
              <p className="text-[11px] text-[#E6C38E]">Consolidated quote request tool</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close enquiry list"
            className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-[#27211C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2.5">
          {items.length === 0 ? (
            <div className="text-center py-12 text-gray-400 space-y-2">
              <PackagePlus className="w-10 h-10 mx-auto text-[#D49B4B]/40" />
              <p className="text-sm text-[#FAF8F5] font-medium">Your enquiry list is empty</p>
              <p className="text-xs text-[#E6C38E]/70 max-w-xs mx-auto">
                Click &ldquo;+ Add to Enquiry List&rdquo; on any plywood, laminate, hardware or door product to request a combined quote.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#14110F] border border-[#D49B4B]/25 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2 text-xs text-white">
                  <span className="font-mono text-[#D49B4B] font-semibold">{idx + 1}.</span>
                  <span className="font-medium leading-snug">{item}</span>
                </div>
                <button
                  onClick={() => onRemoveItem(item)}
                  aria-label={`Remove ${item} from list`}
                  className="p-1.5 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-950/40"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-4 bg-[#14110F] border-t border-[#D49B4B]/25 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#E6C38E] font-mono">
              <span>{items.length} items ready for quotation</span>
              <button
                onClick={onClearItems}
                className="text-red-400 hover:underline text-[11px]"
              >
                Clear all
              </button>
            </div>

            <button
              onClick={handleWhatsAppSend}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#128C7E] hover:bg-[#0E6D62] text-white font-bold text-sm shadow-md transition-all active:scale-95"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Send Enquiry List on WhatsApp</span>
            </button>

            <div className="flex gap-2">
              <button
                onClick={handleEmailSend}
                className="flex-1 py-2 rounded-xl bg-[#27211C] hover:bg-[#181411] text-[#D49B4B] border border-[#D49B4B]/30 text-xs font-mono"
              >
                Send via Email
              </button>
              <button
                onClick={() => {
                  onClose();
                  onOpenQuickEnquiry();
                }}
                className="flex-1 py-2 rounded-xl bg-[#D49B4B] hover:bg-[#E6C38E] text-[#27211C] font-bold text-xs"
              >
                Fill Contact Form
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
