// Shared enquiry draft store across Quick Enquiry Modal and Contact Page form
// Backed by sessionStorage with try/catch and in-memory fallback (Section 8.1)

export interface EnquiryDraft {
  fullName: string;
  phone: string;
  email: string;
  buyerType: string;
  interestedIn: string;
  message: string;
  itemsList?: string[]; // Multiple items added from product enquiry list
}

const STORAGE_KEY = "plydotcom_enquiry_draft_v1";

let inMemoryFallback: EnquiryDraft = {
  fullName: "",
  phone: "",
  email: "",
  buyerType: "Homeowner",
  interestedIn: "Plywood",
  message: "",
  itemsList: [],
};

const listeners = new Set<(draft: EnquiryDraft) => void>();

export function getEnquiryDraft(): EnquiryDraft {
  if (typeof window === "undefined") {
    return inMemoryFallback;
  }
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // sessionStorage disabled or unavailable
  }
  return inMemoryFallback;
}

export function saveEnquiryDraft(partial: Partial<EnquiryDraft>): EnquiryDraft {
  const current = getEnquiryDraft();
  const updated: EnquiryDraft = { ...current, ...partial };
  inMemoryFallback = updated;

  if (typeof window !== "undefined") {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota / sandbox error
    }
  }

  listeners.forEach((fn) => fn(updated));
  return updated;
}

export function clearEnquiryDraft(): void {
  const blank: EnquiryDraft = {
    fullName: "",
    phone: "",
    email: "",
    buyerType: "Homeowner",
    interestedIn: "Plywood",
    message: "",
    itemsList: [],
  };
  inMemoryFallback = blank;
  if (typeof window !== "undefined") {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  listeners.forEach((fn) => fn(blank));
}

export function subscribeEnquiryDraft(fn: (draft: EnquiryDraft) => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
