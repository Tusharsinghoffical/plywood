// Authorised Distributor Brands
// Adhering strictly to Section 2 & 9.6: PLYDOTCOM lists these as its authorised distributor brands.
// No exaggerated claims or partnership distortions.

export interface BrandProductPreview {
  name: string;
  image: string;
  aspectRatio: string;
}

export interface BrandInfo {
  id: string;
  name: string;
  logo: string;
  darkLogoBg?: boolean;
  badge: string;
  tagline: string;
  description: string;
  specialties: string[];
  authorizedStatus: string;
  featuredProducts: BrandProductPreview[];
}

export const BRANDS: BrandInfo[] = [
  {
    id: "centuryply",
    name: "CenturyPly",
    logo: "/assets/aistudio/Century_Plyboards.svg_90b8e0fc.webp",
    badge: "Authorised Distributor",
    tagline: "Raho Befikar",
    description: "One of India's foremost plywood manufacturers, renowned for ViroKill antimicrobial technology, Club Prime BWP grade, BWR Commercial Plywood, and calibrated plywood solutions.",
    specialties: ["BWR Commercial Plywood", "Solid Wood Block Board", "Waterproof PVC Foam Board", "Architect Ply & Club Prime 710 IS"],
    authorizedStatus: "Authorised Wholesale Distributor Partner in Pune",
    featuredProducts: [
      { name: "BWR Commercial Plywood", image: "/assets/aistudio/image__1__e65adb26.png", aspectRatio: "4/5" },
      { name: "Solid Wood Block Board", image: "/assets/aistudio/image__2__cad71cf7.png", aspectRatio: "4/3" },
      { name: "Waterproof PVC Foam Board", image: "/assets/aistudio/image__6__7079b7fa.png", aspectRatio: "4/3" },
      { name: "Hydraulic Cabinet Hinges", image: "/assets/aistudio/image__10__ce2abf9a.png", aspectRatio: "1/1" },
    ],
  },
  {
    id: "archidply",
    name: "ArchidPly",
    logo: "/assets/aistudio/Archidply_Industries_Limited_-_Logo_-_300_5a1b0138.jpg",
    badge: "Authorised Distributor",
    tagline: "Creating Warm Spaces",
    description: "Pioneering Indian engineered wood company specializing in high-grade eco-friendly plywood, Natural Wood Veneers, Solid Core Flush Doors, and calibrated structural boards.",
    specialties: ["Natural Wood Veneers", "Solid Core Flush Doors", "Decorative Wooden Laminates", "Burma Teak Architectural Wood"],
    authorizedStatus: "Authorised Wholesale Distributor Partner in Pune",
    featuredProducts: [
      { name: "Natural Wood Veneers", image: "/assets/aistudio/image__5__2830e8b5.png", aspectRatio: "1/1" },
      { name: "Solid Core Flush Doors", image: "/assets/aistudio/image__13__97ae346a.png", aspectRatio: "16/9" },
      { name: "Burma Teak Architectural Wood", image: "/assets/aistudio/image__15__e85cb290.png", aspectRatio: "1/1" },
      { name: "Architectural Handles & Locks", image: "/assets/aistudio/image__12__8eaf22b9.png", aspectRatio: "4/3" },
    ],
  },
  {
    id: "greenply",
    name: "Greenply",
    logo: "/assets/aistudio/Greenply_logo.svg_0f885c36.webp",
    badge: "Authorised Distributor",
    tagline: "India's Trusted Plywood",
    description: "A household name in quality plywood, HDHMR Board, Pre-Laminated Particle Board, and block boards, renowned for zero-emission (E-0) formulations and heavy-duty marine applications.",
    specialties: ["HDHMR Board", "WP MDF (Waterproof Green MDF)", "Pre-Laminated Particle Board", "Zero Emission (E-0) Boards"],
    authorizedStatus: "Authorised Wholesale Distributor Partner in Pune",
    featuredProducts: [
      { name: "HDHMR Board", image: "/assets/aistudio/image__8__4c687b20.png", aspectRatio: "16/10" },
      { name: "Pre-Laminated Particle Board", image: "/assets/aistudio/image__9__634879ad.png", aspectRatio: "4/5" },
      { name: "Seasoned Timber & Battens", image: "/assets/aistudio/image__14__3741d454.png", aspectRatio: "4/3" },
      { name: "Telescopic Drawer Channels", image: "/assets/aistudio/image__11__840aa096.png", aspectRatio: "4/3" },
    ],
  },
  {
    id: "royale-touche",
    name: "Royale Touche",
    logo: "/assets/aistudio/rt-logo_45818956.png",
    darkLogoBg: true,
    badge: "Authorised Distributor",
    tagline: "Luxury Laminates & Surfaces",
    description: "India's premier luxury laminate brand manufacturing true 1.25mm thick Royale Touche Laminates, Decorative Wooden Laminates, and Fluted Wall Louvers with deep natural textures.",
    specialties: ["Royale Touche Laminates", "Decorative Wooden Laminates", "Fluted Wall Louvers", "Anti-Fingerprint Finishes"],
    authorizedStatus: "Authorised Wholesale Distributor Partner in Pune",
    featuredProducts: [
      { name: "Royale Touche Laminates", image: "/assets/aistudio/image__4__6a09f53a.png", aspectRatio: "1/1" },
      { name: "Decorative Wooden Laminates", image: "/assets/aistudio/image__3__9867765b.png", aspectRatio: "16/9" },
      { name: "Fluted Wall Louvers", image: "/assets/aistudio/image__7__220c0d33.png", aspectRatio: "1/1" },
      { name: "BWR Commercial Plywood", image: "/assets/aistudio/image_17df9236.png", aspectRatio: "4/3" },
    ],
  },
  {
    id: "recold-ply",
    name: "Recold Ply",
    logo: "/assets/aistudio/Recold_Ply_House-Style_Logo_0b180693.png",
    badge: "Authorised Distributor",
    tagline: "Strong Core Everyday Value",
    description: "Trusted structural commercial and moisture-resistant plywood sheets, Flexy Ply, and raw core boards offering reliable screw-holding and calibrated value for residential fitouts.",
    specialties: ["BWR Commercial Plywood", "Raw Plywood Sheets", "Flexy Ply (Flexible Plywood)", "MDF & WP MDF Boards"],
    authorizedStatus: "Authorised Wholesale Distributor Partner in Pune",
    featuredProducts: [
      { name: "Flexy Ply (Flexible Plywood)", image: "/assets/aistudio/IMG-20261116-WA0085_c8e5ce7d.jpg", aspectRatio: "3/4" },
      { name: "Raw Plywood", image: "/assets/aistudio/IMG-20261116-WA0083_531f2c51.jpg", aspectRatio: "3/4" },
      { name: "WP MDF (Green MDF)", image: "/assets/aistudio/IMG-20261116-WA0082_37d78e79.jpg", aspectRatio: "3/4" },
      { name: "MDF Board", image: "/assets/aistudio/IMG-20261116-WA0076_0a0fbe3d.jpg", aspectRatio: "3/4" },
    ],
  },
];

export interface CenturyPlyProduct {
  id: string;
  name: string;
  tier: "LUXURY" | "PREMIUM" | "Premium Economy";
  waterproof: boolean;
  warranty: string;
  technologies: string[];
  mrpNote?: string;
  description: string;
  image?: string;
  aspectRatio?: string;
}

export interface CenturyPlyFaq {
  question: string;
  answer: string;
}

export const CENTURYPLY_PRODUCTS: CenturyPlyProduct[] = [
  {
    id: "architect-ply",
    name: "Architect Ply",
    tier: "LUXURY",
    waterproof: true,
    warranty: "10 Year Total Cover Comprehensive Warranty",
    technologies: ["Firewall Technology", "ViroKill Antimicrobial", "IS:710 Marine Grade", "Calibrated Core", "E0 Emission Compliant"],
    description: "Architect Ply embedded with Firewall and ViroKill technology is CenturyPly's most premium BWP marine-grade plywood sheet. It comes with India’s First Total Cover Warranty which includes a 10-year comprehensive warranty along with standard warranty, reimbursing full furniture cost in case of defect.",
    image: "/assets/aistudio/Architect_Ply_Plywood_Facelift_72_mm_030826_1_e85f023a4f_bb14d4e1.jpg",
    aspectRatio: "1/1",
  },
  {
    id: "club-prime",
    name: "Club Prime",
    tier: "PREMIUM",
    waterproof: true,
    warranty: "Total Cover Warranty (30 Year Anti-Termite & Borer)",
    technologies: ["Passes 25 BIS Stringent Tests", "FireWall Technology", "ViroKill Anti-Viral", "One India One Price"],
    mrpNote: "One India One Price: MRP ₹171/unit (incl. GST) *unit=929 sq.cm. approx. for 19mm",
    description: "Club Prime from the house of CenturyPly is the only plywood sheet that passes 25 stringent tests as per the Bureau of Indian Standards. It is a superior quality all-rounder plywood sheet that comes with revolutionary FireWall and ViroKill, backed by India's first Total Cover Warranty.",
    image: "/assets/aistudio/Architect_Ply_Plywood_Facelift_72_mm_030826_1_c93e4e06dd_36808ad3.jpg",
    aspectRatio: "1/1",
  },
  {
    id: "classic-marine",
    name: "Classic Marine & BWR Commercial Plywood",
    tier: "Premium Economy",
    waterproof: true,
    warranty: "25-Year Warranty",
    technologies: ["BWP / BWR Bonding", "GLP Protection", "Calibrated Thickness", "Moisture Resistance"],
    description: "Classic Marine & BWR Commercial Plywood is an innovative offering from CenturyPly, designed for the premium economy segment and backed by up to a 25-year warranty. It comes with superior structural features that make it strong, long-lasting, and high-performing for residential carpentry.",
    image: "/assets/aistudio/image__1__e65adb26.png",
    aspectRatio: "4/5",
  },
  {
    id: "bond-shield",
    name: "Bond Shield & Solid Wood Block Board",
    tier: "Premium Economy",
    waterproof: true,
    warranty: "21-Year CenturyPly Warranty",
    technologies: ["Certified Fire-Retardant", "Solid Pine Batten Core", "GLP Protection", "ViroKill Technology"],
    description: "CenturyPly Bond Shield and Solid Wood Block Board offer next-generation, safety-first performance engineered to protect against warping, fire, water, and wood-boring insects in demanding residential and commercial interior applications.",
    image: "/assets/aistudio/image__2__cad71cf7.png",
    aspectRatio: "4/3",
  },
];

export const CENTURYPLY_FAQS: CenturyPlyFaq[] = [
  {
    question: "How do I care for CenturyPly plywood?",
    answer: "To maintain the quality of CenturyPly plywood, keep it dry and clean. Avoid exposing raw unlaminated edges to excessive standing moisture or direct harsh sunlight for prolonged periods. Regularly wipe off dust and dirt, and apply a protective finish, laminate, or edge-banding to enhance its longevity.",
  },
  {
    question: "What are the different types of CenturyPly plywood available at PLYDOTCOM?",
    answer: "PLYDOTCOM supplies CenturyPly's full range in Pune: Architect Ply (Luxury BWP IS:710), Club Prime (Premium 25 BIS tests passed), Classic Marine (25-yr warranty), Bond Shield (Fire-retardant BWP), BWR Commercial Plywood, and Solid Wood Block Board.",
  },
  {
    question: "Is CenturyPly plywood waterproof?",
    answer: "Yes, CenturyPly Marine Grade lines like Architect Ply, Club Prime, and Bond Shield are certified Boiling Water Proof (BWP IS:710). They are bonded with synthetic phenol formaldehyde resin and tested by boiling continuously for 72 hours without ply delamination.",
  },
  {
    question: "What is CenturyPly plywood made of?",
    answer: "CenturyPly is manufactured using selected alternate cross-banded hardwood veneers sourced sustainably. Core veneers are chemically impregnated with Glue Line Protection (GLP) and bonded under extreme heat and hydraulic pressure for uniform density.",
  },
  {
    question: "What makes CenturyPly plywood different from regular plywood?",
    answer: "CenturyPly incorporates patented technologies including Firewall (delays fire ignition and spread) and ViroKill (kills 99.99% of surface viruses and bacteria). Furthermore, CenturyPly is calibrated to millimeter-uniform thickness with zero core gaps.",
  },
  {
    question: "Is CenturyPly plywood termite and borer resistant?",
    answer: "Yes. All CenturyPly structural sheets receive specialized Glue Line Protection (GLP), which chemically poisons wood-boring insects and termites on contact, ensuring lifetime immunity under normal indoor conditions.",
  },
  {
    question: "How to verify the warranty and authenticity of CenturyPly plywood?",
    answer: "Every genuine CenturyPly sheet carries a unique QR code on the face, an ISI 710/303 stamp, and the CenturyPromise app digital verification. You can also dial Century Customer Care at 1800-5722-122 with batch numbers.",
  },
  {
    question: "Which CenturyPly plywood products come with Total Cover Warranty?",
    answer: "CenturyPly Architect Ply and Club Prime come with India's First Total Cover Warranty. In the rare event of manufacturing defect, Total Cover reimburses the entire cost of the furniture (including plywood, laminates, and carpentry labor) for the initial 10-year period.",
  },
];
