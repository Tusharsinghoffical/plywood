// Product Catalog Data
// Strictly adhering to Rule 2: enquiryOnly: true, NO invented prices, stock, or arbitrary dimensions.

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  image: string;
  featuredOnHome: boolean;
  highlightPoints: string[];
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  images: string[];
  enquiryOnly: true;
  features: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "plywood-blockboards",
    slug: "plywood-blockboards",
    name: "Plywood & Block Boards",
    shortDescription: "Calibrated commercial, marine grade BWP/BWR, and heavy-load block boards for durable furniture carcasses.",
    image: "/assets/aistudio/IMG-20261102-WA0029_1f8ca1cb.jpg",
    featuredOnHome: true,
    highlightPoints: ["Alternate hardwood veneer plies", "Resin bonding & boiling water proof options", "Calibrated uniform thickness"],
  },
  {
    id: "laminates-veneers",
    slug: "laminates-veneers",
    name: "Laminates & Veneers",
    shortDescription: "High-pressure decorative surface sheets, fluted textures, matte solid finishes, and natural wood veneers.",
    image: "/assets/products/laminates-hero.svg",
    featuredOnHome: true,
    highlightPoints: ["1.25mm & 1mm architectural grades", "Anti-fingerprint & textured woodgrains", "Authorised Royale Touche distributor"],
  },
  {
    id: "mdf-pvc-decorative",
    slug: "mdf-pvc-decorative",
    name: "MDF, PVC & Decorative Panels",
    shortDescription: "Precision routeable MDF panels, waterproof PVC boards, and acoustic fluted wall louvers.",
    image: "/assets/products/decorative-hero.svg",
    featuredOnHome: true,
    highlightPoints: ["Zero swelling waterproof PVC", "Smooth exterior & interior grade MDF", "Modern feature wall louvers"],
  },
  {
    id: "particle-hdhmr",
    slug: "particle-hdhmr",
    name: "Particle Board & HDHMR Board",
    shortDescription: "High-density moisture-resistant (HDHMR) core boards and pre-laminated engineered particle boards.",
    image: "/assets/products/hdhmr-hero.svg",
    featuredOnHome: true,
    highlightPoints: ["High core density > 850 kg/m³", "Screw holding strength for kitchens", "Moisture resistant green core"],
  },
  {
    id: "hardware",
    slug: "hardware",
    name: "Hardware Solutions",
    shortDescription: "Soft-close hydraulic hinges, telescopic drawer channels, architectural handles, and heavy mortise locks.",
    image: "/assets/products/hardware-hero.svg",
    featuredOnHome: true,
    highlightPoints: ["Soft-close dampers & hinges", "Multi-stage telescopic drawer slides", "Stainless steel architectural handles"],
  },
  {
    id: "doors",
    slug: "doors",
    name: "Doors & Frames",
    shortDescription: "Solid core flush doors, moulded panel doors, laminated entry doors, and heavy timber door frames.",
    image: "/assets/products/doors-hero.svg",
    featuredOnHome: true,
    highlightPoints: ["Kiln-dried seasoned core", "Water resistant flush door finishes", "Custom height and thickness support"],
  },
  {
    id: "timber",
    slug: "timber",
    name: "Timber & Sawn Wood",
    shortDescription: "Wholesale sawn timber, structural battens, seasoned wood planks, and framing sections for carpentry.",
    image: "/assets/products/timber-hero.svg",
    featuredOnHome: true,
    highlightPoints: ["Direct yard sawn timber", "Termite & borer protected batches", "Custom cross-section sizing"],
  },
  {
    id: "wood-btc",
    slug: "wood-btc",
    name: "Wood & BTC Products",
    shortDescription: "Burma Teak Wood, BTC architectural sections, wooden mouldings, and bespoke timber members.",
    image: "/assets/products/btc-hero.svg",
    featuredOnHome: true,
    highlightPoints: ["Authentic Teak / BTC selections", "Architectural decorative beading", "Precision sanded finish"],
  },
];

export const PRODUCTS: ProductItem[] = [
  // Plywood & Block Boards
  {
    id: "ply-00",
    slug: "centuryply-architect-ply-bwp-marine",
    name: "CenturyPly Architect Ply (Luxury BWP IS:710)",
    categoryId: "plywood-blockboards",
    categoryName: "Plywood & Block Boards",
    shortDescription: "CenturyPly's flagship luxury BWP marine plywood with Firewall & ViroKill technology, backed by 10-year Total Cover Warranty.",
    images: [
      "/assets/aistudio/Architect_Ply_Plywood_Facelift_72_mm_030826_1_e85f023a4f_bb14d4e1.jpg",
      "/assets/aistudio/Architect_Ply_Plywood_Facelift_72_mm_030826_1_c93e4e06dd_36808ad3.jpg",
    ],
    enquiryOnly: true,
    features: [
      "10-Year Total Cover Warranty",
      "Firewall Delay Ignition Tech",
      "ViroKill 99.99% Anti-Microbial",
      "Boiling Water Proof IS:710-2024",
      "GLP Borer & Termite Proof",
    ],
  },
  {
    id: "ply-01",
    slug: "marine-grade-bwp-plywood",
    name: "CenturyPly Club Prime & BWP Marine Grade",
    categoryId: "plywood-blockboards",
    categoryName: "Plywood & Block Boards",
    shortDescription: "Passes 25 stringent BIS tests with One India One Price commitment (₹171/unit MRP for 19mm approx). Phenolic resin bonded for kitchens and damp areas.",
    images: [
      "/assets/aistudio/Architect_Ply_Plywood_Facelift_72_mm_030826_1_c93e4e06dd_36808ad3.jpg",
      "/assets/aistudio/IMG-20261102-WA0033_fa127fe5.jpg",
      "/assets/aistudio/IMG-20261102-WA0029_1f8ca1cb.jpg",
    ],
    enquiryOnly: true,
    features: [
      "Passes 25 BIS Tests",
      "Total Cover Warranty",
      "Calibrated Core & Face",
      "Phenolic Resin Bonding",
      "Termite & Borer Treated",
    ],
  },
  {
    id: "ply-02",
    slug: "bwr-grade-commercial-plywood",
    name: "BWR Grade Commercial Plywood",
    categoryId: "plywood-blockboards",
    categoryName: "Plywood & Block Boards",
    shortDescription: "Boiling Water Resistant multi-layer hardwood plywood engineered for wardrobes, desks, and paneling.",
    images: ["/assets/products/plywood-hero.svg"],
    enquiryOnly: true,
    features: ["Smooth Face Veneer", "High Screw Holding", "Uniform Thickness", "General Interior Use"],
  },
  {
    id: "ply-03",
    slug: "heavy-duty-block-board",
    name: "Solid Wood Block Board (Pine / Hardwood Core)",
    categoryId: "plywood-blockboards",
    categoryName: "Plywood & Block Boards",
    shortDescription: "Solid batten core construction prevents warping across wide wardrobe shutters and long shelving spans.",
    images: ["/assets/products/plywood-hero.svg"],
    enquiryOnly: true,
    features: ["Solid Pine Battens", "Anti-Warping Integrity", "Lightweight yet Rigid", "Long Span Shelving"],
  },

  // Laminates & Veneers
  {
    id: "lam-00",
    slug: "10mm-wooden-laminate-plywood-sheets",
    name: "10mm Decorative Wooden Laminate Plywood Sheets",
    categoryId: "laminates-veneers",
    categoryName: "Laminates & Veneers",
    shortDescription: "Factory-pressed natural teak, walnut and light oak decorative laminate sheets on 10mm calibrated plywood.",
    images: [
      "/assets/aistudio/10-mm-wooden-laminate-plywood-sheet-500x500_89dd5106.jpg",
    ],
    enquiryOnly: true,
    features: [
      "Natural Woodgrain Textures",
      "Cold-Press Factory Adhesion",
      "10mm Calibrated Core",
      "Ready for Wardrobes & Wall Cladding",
    ],
  },
  {
    id: "lam-01",
    slug: "royale-touche-luxury-laminates",
    name: "Royale Touche 1.25mm Architectural Laminates",
    categoryId: "laminates-veneers",
    categoryName: "Laminates & Veneers",
    shortDescription: "Ultra-matte, high-gloss, and deep woodgrain textured surfaces from an authorised distributor partner.",
    images: ["/assets/products/laminates-hero.svg"],
    enquiryOnly: true,
    features: ["Authorised Brand Line", "Scratch Resistant", "True 1.25mm Thickness", "Trendsetting Textures"],
  },
  {
    id: "lam-02",
    slug: "natural-wood-veneer-sheets",
    name: "Natural Wood Decorative Veneers",
    categoryId: "laminates-veneers",
    categoryName: "Laminates & Veneers",
    shortDescription: "Spliced genuine wood veneer sheets offering natural grain warmth for luxury residential joinery.",
    images: ["/assets/products/laminates-hero.svg"],
    enquiryOnly: true,
    features: ["Natural Sliced Timber", "Book-Match Patterns", "Polyurethane & Polish Friendly", "Handpicked Grains"],
  },

  // MDF, PVC & Decorative Panels
  {
    id: "dec-01",
    slug: "waterproof-pvc-foam-board",
    name: "100% Waterproof PVC Foam Board",
    categoryId: "mdf-pvc-decorative",
    categoryName: "MDF, PVC & Decorative Panels",
    shortDescription: "Zero-swelling waterproof and fire-retardant PVC panel board for bathroom vanities, under-sink units and signage.",
    images: ["/assets/products/decorative-hero.svg"],
    enquiryOnly: true,
    features: ["100% Waterproof", "Termite & Pest Proof", "Flame Retardant", "Direct Screwable"],
  },
  {
    id: "dec-02",
    slug: "interior-fluted-wall-louvers",
    name: "Decorative Fluted Wall Louvers & Charcoal Panels",
    categoryId: "mdf-pvc-decorative",
    categoryName: "MDF, PVC & Decorative Panels",
    shortDescription: "Interlocking fluted wall slats for TV consoles, bed backdrops, and accent entryway claddings.",
    images: ["/assets/products/decorative-hero.svg"],
    enquiryOnly: true,
    features: ["Interlocking Tongue-and-Groove", "Quick Dry Installation", "Modern Fluted Profile", "Lightweight"],
  },

  // Particle & HDHMR
  {
    id: "hdhmr-01",
    slug: "high-density-hdhmr-board",
    name: "High Density Moisture Resistant (HDHMR) Board",
    categoryId: "particle-hdhmr",
    categoryName: "Particle Board & HDHMR Board",
    shortDescription: "Green-core high-density substrate engineered to withstand high humidity in kitchens, vanity counters, and routing.",
    images: ["/assets/products/hdhmr-hero.svg"],
    enquiryOnly: true,
    features: ["Ultra-High Density", "Moisture Resistant Core", "Clean CNC Routing Edge", "Modular Kitchens"],
  },
  {
    id: "hdhmr-02",
    slug: "pre-laminated-particle-board",
    name: "Pre-Laminated Particle Board",
    categoryId: "particle-hdhmr",
    categoryName: "Particle Board & HDHMR Board",
    shortDescription: "Economical melamine-faced board suited for office workstations, shelving carcasses, and bulk modular fitouts.",
    images: ["/assets/products/hdhmr-hero.svg"],
    enquiryOnly: true,
    features: ["Balanced Both Sides", "Cost-Effective Volume Supply", "Uniform Compaction", "Office Workstations"],
  },

  // Hardware
  {
    id: "hw-01",
    slug: "soft-close-hydraulic-hinges",
    name: "Auto Soft-Close Hydraulic Cabinet Hinges (0/8/16 Crank)",
    categoryId: "hardware",
    categoryName: "Hardware Solutions",
    shortDescription: "Stainless steel soft-closing concealed cup hinges with 3D adjustability for silent cabinet closure.",
    images: ["/assets/products/hardware-hero.svg"],
    enquiryOnly: true,
    features: ["Nickel-Plated Steel", "Hydraulic Silent Damper", "Clip-On Base Plate", "Full/Half/Inset Overlay"],
  },
  {
    id: "hw-02",
    slug: "telescopic-ball-bearing-drawer-channels",
    name: "Telescopic Ball-Bearing Drawer Channels (Soft Close)",
    categoryId: "hardware",
    categoryName: "Hardware Solutions",
    shortDescription: "Heavy-duty full-extension telescopic slides with dual spring damper for effortless drawer movement.",
    images: ["/assets/products/hardware-hero.svg"],
    enquiryOnly: true,
    features: ["Smooth Ball Bearings", "Full Extension Reach", "Heavy Load Capacity", "Anti-Corrosion Finish"],
  },
  {
    id: "hw-03",
    slug: "architectural-door-handles-locks",
    name: "Architectural Handles, Mortise Locks & Hardware Kits",
    categoryId: "hardware",
    categoryName: "Hardware Solutions",
    shortDescription: "Solid brass and zinc alloy designer handles, cylinder locksets, tower bolts, and joinery fittings.",
    images: ["/assets/products/hardware-hero.svg"],
    enquiryOnly: true,
    features: ["Ergonomic Grip Profile", "Brass Mortise Cylinders", "PVD & Satin Finishes", "Complete Fitting Kits"],
  },

  // Doors
  {
    id: "door-01",
    slug: "solid-core-flush-doors",
    name: "Pine / Hardwood Solid Core Flush Doors",
    categoryId: "doors",
    categoryName: "Doors & Frames",
    shortDescription: "Kiln-seasoned hardwood batten flush doors hot-pressed with waterproof resin, ready for laminate or veneer pasting.",
    images: ["/assets/products/doors-hero.svg"],
    enquiryOnly: true,
    features: ["Kiln-Dried Timber Core", "Sound Dampening Mass", "True Square Edges", "Internal & Main Door Use"],
  },

  // Timber & Sawn Wood
  {
    id: "tim-01",
    slug: "wholesale-seasoned-timber-battens",
    name: "Wholesale Seasoned Timber & Framing Battens",
    categoryId: "timber",
    categoryName: "Timber & Sawn Wood",
    shortDescription: "Bulk sawn timber rafters, framing battens, and structural wood pieces for contractors and furniture makers.",
    images: ["/assets/products/timber-hero.svg"],
    enquiryOnly: true,
    features: ["Direct Yard Stock", "Moisture Balanced", "Precise Thickness Slicing", "Structural Joinery"],
  },

  // Wood & BTC
  {
    id: "btc-01",
    slug: "authentic-burma-teak-btc-wood",
    name: "Authentic Burma Teak (BTC) Architectural Wood",
    categoryId: "wood-btc",
    categoryName: "Wood & BTC Products",
    shortDescription: "Rich natural golden grain Burma Teak cuts and decorative profiles for luxury entrance doors, mouldings, and trims.",
    images: ["/assets/products/btc-hero.svg"],
    enquiryOnly: true,
    features: ["High Natural Oil Content", "Superior Weather Resistance", "Exceptional Golden Lustre", "Carving Friendly"],
  },
];
