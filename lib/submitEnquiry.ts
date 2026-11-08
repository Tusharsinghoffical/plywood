// Honest Enquiry Submission Adapter (Section 9.8)
// Zero fake success: constructs real WhatsApp wa.me link with encoded content, plus mailto fallback.

import { BUSINESS } from "@/data/business";
import { EnquiryDraft } from "./enquiryDraft";

export const INDIAN_PHONE_REGEX = /^(\+91[\-\s]?)?[6-9]\d{9}$/;

export function validatePhone(phone: string): boolean {
  const clean = phone.replace(/[\s\-]/g, "");
  return INDIAN_PHONE_REGEX.test(clean);
}

export interface SubmissionResult {
  success: boolean;
  whatsappUrl?: string;
  mailtoUrl?: string;
  errorMessage?: string;
  summaryText: string;
}

export function buildEnquirySummary(draft: EnquiryDraft): string {
  const lines: string[] = [
    `*NEW ENQUIRY — PLYDOTCOM WEBSITE*`,
    `---------------------------------`,
    `*Name:* ${draft.fullName.trim()}`,
    `*Phone:* ${draft.phone.trim()}`,
  ];

  if (draft.email && draft.email.trim().length > 0) {
    lines.push(`*Email:* ${draft.email.trim()}`);
  }

  lines.push(`*Buyer Profile:* ${draft.buyerType || "Not Specified"}`);
  lines.push(`*Interested In:* ${draft.interestedIn || "General Plywood / Woodwork"}`);

  if (draft.itemsList && draft.itemsList.length > 0) {
    lines.push(`*Selected Catalog Items:*`);
    draft.itemsList.forEach((item, idx) => {
      lines.push(`  ${idx + 1}. ${item}`);
    });
  }

  if (draft.message && draft.message.trim().length > 0) {
    lines.push(`*Message / Dimensions:*`);
    lines.push(`${draft.message.trim()}`);
  }

  lines.push(`---------------------------------`);
  lines.push(`Sent via www.plydotcom.in`);
  return lines.join("\n");
}

export function prepareEnquirySubmission(draft: EnquiryDraft, targetPhone = BUSINESS.phones.primary.clean): SubmissionResult {
  // Validation
  if (!draft.fullName || draft.fullName.trim().length === 0) {
    return { success: false, errorMessage: "Full name is required.", summaryText: "" };
  }

  if (!draft.phone || !validatePhone(draft.phone)) {
    return { success: false, errorMessage: "Please provide a valid 10-digit Indian phone number.", summaryText: "" };
  }

  const summary = buildEnquirySummary(draft);
  const encodedSummary = encodeURIComponent(summary);

  const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedSummary}`;
  const mailtoSubject = encodeURIComponent(`PLYDOTCOM Enquiry from ${draft.fullName.trim()} (${draft.interestedIn})`);
  const mailtoUrl = `mailto:${BUSINESS.email}?subject=${mailtoSubject}&body=${encodedSummary}`;

  return {
    success: true,
    whatsappUrl,
    mailtoUrl,
    summaryText: summary,
  };
}
