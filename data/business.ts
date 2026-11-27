// Single Source of Truth for verified business data
// As per Section 2 & 3 of specification: NEVER invent details, no fake claims.

export interface BusinessData {
  name: string;
  positioning: string;
  tagline: string;
  logoUrl: string;
  founder: {
    name: string;
    designation: string;
    photoUrl: string;
  };
  storefrontPhotoUrl?: string;
  email: string;
  website: string;
  canonicalUrl: string;
  phones: {
    primary: {
      display: string;
      clean: string;
      label: string;
      link: string;
      waLink: string;
    };
    alternative: {
      display: string;
      clean: string;
      label: string;
      link: string;
      waLink: string;
    };
  };
  address: {
    full: string;
    shopNumber: string;
    locality: string;
    landmark: string;
    road: string;
    area: string;
    city: string;
    pincode: string;
    state: string;
    country: string;
    googleMapsEmbedUrl: string;
    directionsUrl: string;
  };
  brands: Array<{
    id: string;
    name: string;
    distributorStatus: string;
    description: string;
    logoText: string;
  }>;
  categories: string[];
  services: Array<{
    id: string;
    title: string;
    shortDesc: string;
    fullDesc: string;
  }>;
  buyerTypes: Array<{
    id: string;
    label: string;
    description: string;
  }>;
}

export const BUSINESS: BusinessData = {
  name: "PLYDOTCOM",
  positioning: "WHOLESALE PLYWOOD",
  tagline: "BUILD BETTER SPACES WITH TRUSTED PLYWOOD SOLUTIONS",
  logoUrl: "/assets/aistudio/file_00000000f38c82118b091ee25a335375_a48a552e.png",
  founder: {
    name: "Rakesh Patil",
    designation: "Founder",
    photoUrl: "/assets/aistudio/WhatsApp_Image_2026-11-21_at_7.16.30_AM_ffcea62b.jpeg",
  },
  storefrontPhotoUrl: "/assets/aistudio/IMG-20261102-WA0034_68b39730.jpg",
  email: "plydotcom@gmail.com",
  website: "www.plydotcom.in",
  canonicalUrl: "https://www.plydotcom.in",
  phones: {
    primary: {
      display: "8087962121",
      clean: "918087962121",
      label: "Primary Phone & WhatsApp",
      link: "tel:+918087962121",
      waLink: "https://wa.me/918087962121",
    },
    alternative: {
      display: "8805621111",
      clean: "918805621111",
      label: "Alternative Contact",
      link: "tel:+918805621111",
      waLink: "https://wa.me/918805621111",
    },
  },
  address: {
    full: "No. 48/11/2, Shop No. 1/2 Tapkir Wasti, Near Shetty Garage, Sus-Pashan Road, Sus Gaon, Pune – 411021, Maharashtra, India",
    shopNumber: "Shop No. 1/2",
    locality: "Tapkir Wasti",
    landmark: "Near Shetty Garage",
    road: "Sus-Pashan Road",
    area: "Sus Gaon",
    city: "Pune",
    pincode: "411021",
    state: "Maharashtra",
    country: "India",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=No.+48%2F11%2F2%2C+Shop+No.+1%2F2+Tapkir+Wasti%2C+Near+Shetty+Garage%2C+Sus-Pashan+Road%2C+Sus+Gaon%2C+Pune+%E2%80%93+411021&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("No. 48/11/2, Shop No. 1/2 Tapkir Wasti, Near Shetty Garage, Sus-Pashan Road, Sus Gaon, Pune – 411021"),
  },
  brands: [
    {
      id: "centuryply",
      name: "CenturyPly",
      distributorStatus: "Authorised Distributor",
      description: "Leading plywood and board manufacturer renowned for Club Prime, Sainik, and architectural-grade panels.",
      logoText: "CENTURYPLY",
    },
    {
      id: "archidply",
      name: "ArchidPly",
      distributorStatus: "Authorised Distributor",
      description: "Trusted manufacturer of premium grade decorative laminates, plywoods, and calibrated engineered boards.",
      logoText: "ARCHIDPLY",
    },
    {
      id: "greenply",
      name: "Greenply",
      distributorStatus: "Authorised Distributor",
      description: "Pioneering Indian plywood brand delivering zero-emission, marine-grade and commercial plywood solutions.",
      logoText: "GREENPLY",
    },
    {
      id: "royale-touche",
      name: "Royale Touche",
      distributorStatus: "Authorised Distributor",
      description: "Luxury decorative laminate brand offering 1.25mm architectural surfaces with tactile finishes.",
      logoText: "ROYALE TOUCHE",
    },
  ],
  categories: [
    "Plywood",
    "Block Boards",
    "Laminates",
    "Veneers",
    "MDF Boards",
    "PVC Panels",
    "Decorative Panels",
    "Particle Boards",
    "HDHMR Boards",
    "Hardware",
    "Doors",
    "Timber",
    "BTC",
    "Wood Products",
  ],
  services: [
    {
      id: "carpentry",
      title: "Professional Carpentry Services",
      shortDesc: "Professional carpentry services to support your furniture, woodworking and interior requirements.",
      fullDesc: "Dedicated carpentry craftsmanship for precision cutting, carcass joinery, hardware installation, wardrobe assembly, and customized on-site woodworking.",
    },
    {
      id: "architectural-design",
      title: "Architectural Design",
      shortDesc: "Architectural design services for planning and creating functional spaces.",
      fullDesc: "Technical layout planning, material specification, elevation detailing, and 3D architectural alignment for residential, commercial and studio projects.",
    },
    {
      id: "interior-solutions",
      title: "Home, Office & Commercial Interior Solutions",
      shortDesc: "Interior solutions for residential, office and commercial spaces.",
      fullDesc: "Complete material coordination and execution support spanning wall paneling, ceiling treatments, modular kitchen structures, and workspace fitouts.",
    },
  ],
  buyerTypes: [
    { id: "homeowner", label: "Homeowners", description: "Direct wholesale rates for apartment and bungalow interior woodwork." },
    { id: "architect", label: "Architects & Interior Designers", description: "Sample catalogs, technical specifications, and bulk client coordination." },
    { id: "contractor", label: "Contractors", description: "Timely site delivery, volume supply schedules, and calibrated material batches." },
    { id: "carpenter", label: "Carpenters & Craftsmen", description: "Trade-friendly support, cutting accuracy, and full hardware matching." },
    { id: "dealer", label: "Dealers & Sub-Stockists", description: "B2B wholesale pricing on full pallets and direct bundle shipments." },
  ],
};
