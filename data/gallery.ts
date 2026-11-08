// Gallery Data
// Adhering strictly to Section 9.7: Categories: Business & Showroom, Founder & Promotional Creatives, Products, Brand Promotions, Plywood & Wood Materials
// Uncropped posters (object-contain), no repeated images, accessible captions.

export interface GalleryItem {
  id: string;
  title: string;
  category: "Business & Showroom" | "Founder & Promotional Creatives" | "Products" | "Brand Promotions" | "Plywood & Wood Materials";
  image: string;
  aspect: "square" | "portrait" | "landscape";
  caption: string;
  sourceType: "owner" | "brand" | "stock" | "placeholder";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    title: "PLYDOTCOM Wholesale Counter & Showroom",
    category: "Business & Showroom",
    image: "/assets/gallery/showroom-counter.svg",
    aspect: "landscape",
    caption: "Our trade counter at Tapkir Wasti, Sus Gaon, Pune. Handling bulk board deliveries and contractor orders.",
    sourceType: "owner",
  },
  {
    id: "gal-02",
    title: "Rakesh Patil, Founder — PLYDOTCOM",
    category: "Founder & Promotional Creatives",
    image: "/assets/gallery/founder-hero.svg",
    aspect: "portrait",
    caption: "Rakesh Patil, Founder of PLYDOTCOM. Committed to bringing wholesale plywood and trusted interior solutions to Pune.",
    sourceType: "owner",
  },
  {
    id: "gal-03",
    title: "Official Brand Banner — Wholesale Plywood Pune",
    category: "Founder & Promotional Creatives",
    image: "/assets/gallery/promotional-poster.svg",
    aspect: "portrait",
    caption: "Official promotional creative displaying PLYDOTCOM wholesale positioning and verified direct contact details.",
    sourceType: "owner",
  },
  {
    id: "gal-04",
    title: "High Density Marine Grade BWP Plywood Sheets",
    category: "Plywood & Wood Materials",
    image: "/assets/gallery/plywood-stack.svg",
    aspect: "landscape",
    caption: "Calibrated boiling water proof (BWP 710) plywood sheets stacked in the Sus Gaon warehouse yard.",
    sourceType: "stock",
  },
  {
    id: "gal-05",
    title: "CenturyPly Club Prime & Sainik Authorised Showcase",
    category: "Brand Promotions",
    image: "/assets/gallery/centuryply-promo.svg",
    aspect: "landscape",
    caption: "Authorised CenturyPly distribution boards with antimicrobial ViroKill and boiling water proof guarantee.",
    sourceType: "brand",
  },
  {
    id: "gal-06",
    title: "Royale Touche 1.25mm Architectural Laminate Portfolio",
    category: "Brand Promotions",
    image: "/assets/gallery/royale-touche-promo.svg",
    aspect: "landscape",
    caption: "Designer swatches and full sheets of Royale Touche high-pressure laminates with tactile anti-fingerprint finishes.",
    sourceType: "brand",
  },
  {
    id: "gal-07",
    title: "Concealed Hydraulic Hinges & Telescopic Channels",
    category: "Products",
    image: "/assets/gallery/hardware-display.svg",
    aspect: "square",
    caption: "Tested architectural cabinet hardware: soft-close hydraulic dampers, full-extension drawer channels, and handles.",
    sourceType: "stock",
  },
  {
    id: "gal-08",
    title: "Kiln-Dried Hardwood Battens & Framing Timber",
    category: "Plywood & Wood Materials",
    image: "/assets/gallery/timber-yard.svg",
    aspect: "landscape",
    caption: "Straight-grain seasoned sawn timber and BTC wood sections ready for precision cutting and carpentry framing.",
    sourceType: "stock",
  },
  {
    id: "gal-09",
    title: "Fluted Charcoal Louvers & Decorative Wall Panels",
    category: "Products",
    image: "/assets/gallery/fluted-panel.svg",
    aspect: "square",
    caption: "Modern interior tongue-and-groove acoustic wall louvers and waterproof PVC foam boards.",
    sourceType: "stock",
  },
  {
    id: "gal-10",
    title: "Greenply Zero Emission E-0 Marine Ply Batch",
    category: "Brand Promotions",
    image: "/assets/gallery/greenply-promo.svg",
    aspect: "landscape",
    caption: "Authorised Greenply stock highlighting zero-emission, formaldehyde-safe residential plywood formulations.",
    sourceType: "brand",
  },
];
