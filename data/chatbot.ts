// PLYDOTCOM Assistant rule-based FAQ engine
// Strictly adhering to Section 8.3: Verified facts only. No live inventory/pricing claims.

import { BUSINESS } from "./business";

export interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  quickReplies?: string[];
  actionLink?: {
    label: string;
    href: string;
    isExternal?: boolean;
    isWhatsApp?: boolean;
    actionType?: "enquiryModal" | "link";
  };
}

export interface ChatEngine {
  processMessage(userText: string): Promise<ChatMessage>;
  getInitialMessages(): ChatMessage[];
}

export const WELCOME_MESSAGE = "Hello! Welcome to PLYDOTCOM. How can we help you today?";

export const QUICK_REPLIES = [
  "Product Enquiry",
  "Service Enquiry",
  "Get a Quote",
  "Contact Information",
];

export function buildWhatsAppChatHandoff(topic: string, userQuery?: string): string {
  const parts = [
    `Hello PLYDOTCOM, I am enquiring via your website assistant.`,
    `Topic: ${topic}`,
  ];
  if (userQuery && userQuery.trim().length > 0) {
    parts.push(`Query: "${userQuery.trim()}"`);
  }
  parts.push(`Please share further assistance.`);
  return `https://wa.me/${BUSINESS.phones.primary.clean}?text=${encodeURIComponent(parts.join("\n"))}`;
}

// Client-side rule-based matching engine
export class StaticChatEngine implements ChatEngine {
  getInitialMessages(): ChatMessage[] {
    return [
      {
        id: "msg-welcome",
        sender: "bot",
        text: WELCOME_MESSAGE,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        quickReplies: QUICK_REPLIES,
      },
    ];
  }

  async processMessage(userText: string): Promise<ChatMessage> {
    const raw = userText.toLowerCase().trim();
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    // Mandatory Honesty Check: Price, stock, discounts, delivery times, order status
    const isPriceOrStock =
      raw.includes("price") ||
      raw.includes("rate") ||
      raw.includes("cost") ||
      raw.includes("discount") ||
      raw.includes("bhav") ||
      raw.includes("kitna") ||
      raw.includes("stock") ||
      raw.includes("available") ||
      raw.includes("order status") ||
      raw.includes("delivery time") ||
      raw.includes("inventory");

    if (isPriceOrStock) {
      return {
        id: "msg-" + Date.now(),
        sender: "bot",
        text: "I can't see live prices or stock here. Please message our team on WhatsApp and they'll help you.",
        timestamp: time,
        actionLink: {
          label: "Ask on WhatsApp",
          href: buildWhatsAppChatHandoff("Pricing & Stock Enquiry", userText),
          isExternal: true,
          isWhatsApp: true,
        },
      };
    }

    // Product Enquiry intent
    if (
      raw.includes("product") ||
      raw.includes("plywood") ||
      raw.includes("laminate") ||
      raw.includes("veneer") ||
      raw.includes("hardware") ||
      raw.includes("board") ||
      raw.includes("door") ||
      raw.includes("timber") ||
      raw.includes("samagri")
    ) {
      return {
        id: "msg-" + Date.now(),
        sender: "bot",
        text: "We supply wholesale Plywood, Block Boards, Laminates (Royale Touche), Veneers, MDF, PVC Panels, HDHMR, Hardware, Flush Doors, and Burma Teak (BTC). You can browse our products catalog or connect directly on WhatsApp for custom requirements.",
        timestamp: time,
        quickReplies: ["Get a Quote", "Contact Information"],
        actionLink: {
          label: "Browse Products Catalog",
          href: "/products",
          actionType: "link",
        },
      };
    }

    // Service Enquiry intent
    if (
      raw.includes("service") ||
      raw.includes("carpenter") ||
      raw.includes("carpentry") ||
      raw.includes("design") ||
      raw.includes("interior") ||
      raw.includes("architect") ||
      raw.includes("furniture work")
    ) {
      return {
        id: "msg-" + Date.now(),
        sender: "bot",
        text: "PLYDOTCOM offers 3 verified professional services in Pune:\n1. Professional Carpentry Services (joinery, modular carcasses, hardware fitting)\n2. Architectural Design (space planning & 2D drawings)\n3. Home, Office & Commercial Interior Solutions.",
        timestamp: time,
        quickReplies: ["Get a Quote", "Contact Information"],
        actionLink: {
          label: "Explore Services",
          href: "/services",
          actionType: "link",
        },
      };
    }

    // Get a Quote intent
    if (
      raw.includes("quote") ||
      raw.includes("quotation") ||
      raw.includes("estimate") ||
      raw.includes("inquiry") ||
      raw.includes("enquiry")
    ) {
      return {
        id: "msg-" + Date.now(),
        sender: "bot",
        text: "To get a detailed wholesale quote, please share your requirement via our Quick Enquiry form or send your material list directly on WhatsApp. Our Sus Gaon team will review and respond promptly.",
        timestamp: time,
        quickReplies: ["Product Enquiry", "Contact Information"],
        actionLink: {
          label: "Open Quick Enquiry",
          href: "#enquiry",
          actionType: "enquiryModal",
        },
      };
    }

    // Contact Information intent
    if (
      raw.includes("contact") ||
      raw.includes("phone") ||
      raw.includes("number") ||
      raw.includes("address") ||
      raw.includes("location") ||
      raw.includes("where") ||
      raw.includes("pune") ||
      raw.includes("sus")
    ) {
      return {
        id: "msg-" + Date.now(),
        sender: "bot",
        text: `PLYDOTCOM Wholesale Counter:\n📍 No. 48/11/2, Shop No. 1/2 Tapkir Wasti, Near Shetty Garage, Sus-Pashan Road, Sus Gaon, Pune – 411021\n📞 Phones: 8087962121 / 8805621111\n✉️ Email: plydotcom@gmail.com`,
        timestamp: time,
        quickReplies: ["Get Directions", "Get a Quote"],
        actionLink: {
          label: "Get Directions on Google Maps",
          href: BUSINESS.address.directionsUrl,
          isExternal: true,
        },
      };
    }

    // Brands intent
    if (
      raw.includes("brand") ||
      raw.includes("century") ||
      raw.includes("greenply") ||
      raw.includes("archid") ||
      raw.includes("royale") ||
      raw.includes("recold")
    ) {
      return {
        id: "msg-" + Date.now(),
        sender: "bot",
        text: "PLYDOTCOM is an Authorised Wholesale Distributor for: CenturyPly, ArchidPly, Greenply, Royale Touche, and Recold Ply.",
        timestamp: time,
        quickReplies: ["Product Enquiry", "Get a Quote"],
        actionLink: {
          label: "View Authorised Brands",
          href: "/brands",
          actionType: "link",
        },
      };
    }

    // Friendly Fallback for Unmatched Messages
    return {
      id: "msg-" + Date.now(),
      sender: "bot",
      text: "I'm a simple automated assistant and may not have that exact answer. Please message our Pune team on WhatsApp and they'll help you immediately.",
      timestamp: time,
      quickReplies: QUICK_REPLIES,
      actionLink: {
        label: "Continue on WhatsApp",
        href: buildWhatsAppChatHandoff("General Customer Enquiry", userText),
        isExternal: true,
        isWhatsApp: true,
      },
    };
  }
}
