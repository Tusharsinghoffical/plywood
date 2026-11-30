"use client";

import React from "react";
import Link from "next/link";
import { X, Trash2, MessageCircle, PackagePlus } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { saveEnquiryDraft } from "@/lib/enquiryDraft";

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
      className="fixed inset-0 z-50 flex justify-end bg-[#022930]/50 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="w-full max-w-[min(28rem,100vw)] h-[100dvh] bg-white border-l border-[#035B6B]/20 shadow-2xl flex flex-col pb-[env(safe-area-inset-bottom)]">
        {/* Header */}
        <div className="p-4 bg-[#035B6B] border-b border-[#DFB47A]/25 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#024552] border border-[#DFB47A]/40 flex items-center justify-center text-[#DFB47A]">
              <PackagePlus className="w-4 h-4" />
            </div>
            <div>
              <h2 id="enquiry-drawer-title" className="text-sm font-bold text-white">
                Product Enquiry List ({items.length})
              </h2>
              <p className="text-[11px] text-[#DFB47A]">Consolidated quote request tool</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry list"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2.5 bg-[#FAF8F5]">
          {items.length === 0 ? (
            <div className="text-center py-12 text-[#4A6269] space-y-3">
              <PackagePlus className="w-10 h-10 mx-auto text-[#035B6B]" />
              <p className="text-sm text-[#0B2B33] font-semibold">Your enquiry list is empty</p>
              <p className="text-xs text-[#4A6269] max-w-xs mx-auto leading-relaxed">
                Click &ldquo;+ Add to Enquiry List&rdquo; on any plywood, laminate, hardware or door product to request a combined quote.
              </p>
              <Link
                href="/products"
                onClick={onClose}
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#035B6B] hover:bg-[#024552] text-[#DFB47A] hover:text-white font-bold text-xs shadow-xs transition-colors"
              >
                Browse Products Catalog
              </Link>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white border border-[#035B6B]/18 shadow-xs flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2 text-xs text-[#0B2B33]">
                  <span className="font-mono text-[#8F6832] font-bold">{idx + 1}.</span>
                  <span className="font-medium leading-snug">{item}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item)}
                  aria-label={`Remove ${item} from list`}
                  className="p-1.5 rounded-lg text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-4 bg-[#F5EFE6] border-t border-[#035B6B]/15 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#0B2B33] font-mono">
              <span>{items.length} items ready for quotation</span>
              <button
                type="button"
                onClick={onClearItems}
                className="text-red-600 hover:underline text-[11px] font-semibold"
              >
                Clear all
              </button>
            </div>

            <button
              type="button"
              onClick={handleWhatsAppSend}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#128C7E] hover:bg-[#0E6D62] text-white font-bold text-sm shadow-md transition-all active:scale-95"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Send Enquiry List on WhatsApp</span>
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleEmailSend}
                className="flex-1 py-2 rounded-xl bg-white hover:bg-[#F2EAE0] text-[#035B6B] border border-[#035B6B]/25 text-xs font-mono font-semibold transition-colors"
              >
                Send via Email
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenQuickEnquiry();
                }}
                className="flex-1 py-2 rounded-xl bg-[#DFB47A] hover:bg-[#EAD0A8] text-[#023842] font-bold text-xs transition-colors"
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
