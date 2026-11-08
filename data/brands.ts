// Authorised Distributor Brands
// Adhering strictly to Section 2 & 9.6: PLYDOTCOM lists these as its authorised distributor brands.
// No exaggerated claims or partnership distortions.

export interface BrandInfo {
  id: string;
  name: string;
  logo: string;
  badge: string;
  tagline: string;
  description: string;
  specialties: string[];
  authorizedStatus: string;
}

export const BRANDS: BrandInfo[] = [
  {
    id: "centuryply",
    name: "CenturyPly",
    logo: "/assets/brands/centuryply.svg",
    badge: "Authorised Distributor",
    tagline: "Raho Befikar",
    description: "One of India's foremost plywood manufacturers, renowned for ViroKill antimicrobial technology, Club Prime BWP grade, and calibrated plywood solutions.",
    specialties: ["Club Prime 710 IS", "Sainik 710 Plywood", "ViroKill Anti-Viral Technology", "Calibrated Core Substrates"],
    authorizedStatus: "Authorised Wholesale Distributor Partner in Pune",
  },
  {
    id: "archidply",
    name: "ArchidPly",
    logo: "/assets/brands/archidply.svg",
    badge: "Authorised Distributor",
    tagline: "Creating Warm Spaces",
    description: "Pioneering Indian engineered wood company specializing in high-grade eco-friendly plywood, decorative veneers, and calibrated structural boards.",
    specialties: ["Calibrated Marine Ply", "Decorative Veneers", "Commercial Plywood", "Eco-friendly Low VOC"],
    authorizedStatus: "Authorised Wholesale Distributor Partner in Pune",
  },
  {
    id: "greenply",
    name: "Greenply",
    logo: "/assets/brands/greenply.svg",
    badge: "Authorised Distributor",
    tagline: "India's Trusted Plywood",
    description: "A household name in quality plywood and block boards, renowned for zero-emission (E-0) formulations, Virashield, and heavy-duty marine applications.",
    specialties: ["Zero Emission (E-0) Boards", "Green Club BWP Marine", "Optima G BWR", "Heavy Core Block Boards"],
    authorizedStatus: "Authorised Wholesale Distributor Partner in Pune",
  },
  {
    id: "royale-touche",
    name: "Royale Touche",
    logo: "/assets/brands/royale-touche.svg",
    badge: "Authorised Distributor",
    tagline: "Luxury Laminates & Surfaces",
    description: "India's premier luxury laminate brand manufacturing true 1.25mm thick high-pressure laminates with tactile surface finishes and deep natural textures.",
    specialties: ["1.25mm Architectural Thickness", "Anti-Fingerprint Finishes", "Deep Synchronised Woodgrains", "Over 600+ Designer Textures"],
    authorizedStatus: "Authorised Wholesale Distributor Partner in Pune",
  },
];
