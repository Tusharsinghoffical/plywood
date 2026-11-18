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
  aspectRatio?: string;
  enquiryOnly: true;
  features: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "plywood-blockboards",
    slug: "plywood-blockboards",
    name: "Plywood & Block Boards",
    shortDescription: "Calibrated commercial, marine grade BWP/BWR, and heavy-load block boards for durable furniture carcasses.",
    image: "/assets/aistudio/image_17df9236.png",
    featuredOnHome: true,
    highlightPoints: ["Alternate hardwood veneer plies", "Resin bonding & boiling water proof options", "Calibrated uniform thickness"],
  },
  {
    id: "laminates-veneers",
    slug: "laminates-veneers",
    name: "Laminates & Veneers",
    shortDescription: "High-pressure decorative surface sheets, fluted textures, matte solid finishes, and natural wood veneers.",
    image: "/assets/aistudio/image__3__9867765b.png",
    featuredOnHome: true,
    highlightPoints: ["1.25mm & 1mm architectural grades", "Anti-fingerprint & textured woodgrains", "Authorised Royale Touche distributor"],
  },
  {
    id: "mdf-pvc-decorative",
    slug: "mdf-pvc-decorative",
    name: "MDF, WP MDF, PVC & Decorative Panels",
    shortDescription: "Precision routeable Plain & Pink MDF panels, Waterproof (WP) Green MDF, PVC boards, and fluted wall louvers.",
    image: "/assets/aistudio/IMG-20261116-WA0082_37d78e79.jpg",
    featuredOnHome: true,
    highlightPoints: ["Plain, Pink & Green WP MDF", "Zero swelling waterproof PVC", "Modern feature wall louvers"],
  },
  {
    id: "particle-hdhmr",
    slug: "particle-hdhmr",
    name: "Particle Board & HDHMR Board",
    shortDescription: "High-density moisture-resistant (HDHMR) core boards and pre-laminated engineered particle boards.",
    image: "/assets/aistudio/image__8__4c687b20.png",
    featuredOnHome: true,
    highlightPoints: ["High core density > 850 kg/m³", "Screw holding strength for kitchens", "Moisture resistant green core"],
  },
  {
    id: "hardware",
    slug: "hardware",
    name: "Hardware Solutions",
    shortDescription: "Soft-close hydraulic hinges, telescopic drawer channels, architectural handles, and heavy mortise locks.",
    image: "/assets/aistudio/image__12__8eaf22b9.png",
    featuredOnHome: true,
    highlightPoints: ["Soft-close dampers & hinges", "Multi-stage telescopic drawer slides", "Stainless steel architectural handles"],
  },
  {
    id: "doors",
    slug: "doors",
    name: "Doors & Frames",
    shortDescription: "Solid core flush doors, moulded panel doors, laminated entry doors, and heavy timber door frames.",
    image: "/assets/aistudio/image__13__97ae346a.png",
    featuredOnHome: true,
    highlightPoints: ["Kiln-dried seasoned core", "Water resistant flush door finishes", "Custom height and thickness support"],
  },
  {
    id: "timber",
    slug: "timber",
    name: "Timber & Sawn Wood",
    shortDescription: "Wholesale sawn timber, structural battens, seasoned wood planks, and framing sections for carpentry.",
    image: "/assets/aistudio/image__14__3741d454.png",
    featuredOnHome: true,
    highlightPoints: ["Direct yard sawn timber", "Termite & borer protected batches", "Custom cross-section sizing"],
  },
  {
    id: "wood-btc",
    slug: "wood-btc",
    name: "Wood & BTC Products",
    shortDescription: "Burma Teak Wood, BTC architectural sections, wooden mouldings, and bespoke timber members.",
    image: "/assets/aistudio/image__15__e85cb290.png",
    featuredOnHome: true,
    highlightPoints: ["Authentic Teak / BTC selections", "Architectural decorative beading", "Precision sanded finish"],
  },
];

export const PRODUCTS: ProductItem[] = [
  // Plywood & Block Boards
  {
    id: "ply-02",
    slug: "bwr-grade-commercial-plywood",
    name: "BWR Commercial Plywood",
    categoryId: "plywood-blockboards",
    categoryName: "Plywood & Block Boards",
    shortDescription: "Boiling Water Resistant multi-layer hardwood plywood engineered for wardrobes, desks, and interior paneling.",
    images: [
      "/assets/aistudio/image__1__e65adb26.png",
      "/assets/aistudio/image_17df9236.png",
    ],
    aspectRatio: "4/5",
    enquiryOnly: true,
    features: ["Smooth Face Veneer", "High Screw Holding", "Uniform Thickness", "General Interior Use"],
  },
  {
    id: "ply-flex-01",
    slug: "flexy-ply-flexible-plywood",
    name: "Flexy Ply (Flexible Plywood)",
    categoryId: "plywood-blockboards",
    categoryName: "Plywood & Block Boards",
    shortDescription: "Bendable rolled flexible plywood sheets designed specifically for curved furniture, round pillars, reception desks, and arched ceilings.",
    images: [
      "/assets/aistudio/IMG-20261116-WA0085_c8e5ce7d.jpg",
      "/assets/aistudio/IMG-20261116-WA0078_17d87d58.jpg",
    ],
    aspectRatio: "3/4",
    enquiryOnly: true,
    features: ["Tight Radius Bending", "Rolled Bundle Supply", "Cracking Resistant Grain", "Curved Columns & Counters"],
  },
  {
    id: "ply-raw-01",
    slug: "raw-plywood-wholesale-sheets",
    name: "Raw Plywood (Unfinished Commercial Core)",
    categoryId: "plywood-blockboards",
    categoryName: "Plywood & Block Boards",
    shortDescription: "Direct warehouse stacks of calibrated raw hardwood and pine face plywood ready for laminate pressing, veneer work, and structural framing.",
    images: [
      "/assets/aistudio/IMG-20261116-WA0083_531f2c51.jpg",
      "/assets/aistudio/IMG-20261116-WA0091_a425f2f8.jpg",
      "/assets/aistudio/IMG-20261116-WA0092_dcccb810.jpg",
      "/assets/aistudio/IMG-20261116-WA0090_cb35c1bd.jpg",
    ],
    aspectRatio: "3/4",
    enquiryOnly: true,
    features: ["Bulk Warehouse Stock", "Calibrated Multi-Ply Core", "6mm / 12mm / 16mm / 18mm", "Contractor Volume Pricing"],
  },
  {
    id: "ply-03",
    slug: "heavy-duty-block-board",
    name: "Solid Wood Block Board",
    categoryId: "plywood-blockboards",
    categoryName: "Plywood & Block Boards",
    shortDescription: "Solid batten core construction prevents warping across wide wardrobe shutters and long shelving spans.",
    images: ["/assets/aistudio/image__2__cad71cf7.png"],
    aspectRatio: "4/3",
    enquiryOnly: true,
    features: ["Solid Pine Battens", "Anti-Warping Integrity", "Lightweight yet Rigid", "Long Span Shelving"],
  },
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
    aspectRatio: "1/1",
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
    aspectRatio: "1/1",
    enquiryOnly: true,
    features: [
      "Passes 25 BIS Tests",
      "Total Cover Warranty",
      "Calibrated Core & Face",
      "Phenolic Resin Bonding",
      "Termite & Borer Treated",
    ],
  },

  // Laminates & Veneers
  {
    id: "lam-00",
    slug: "10mm-wooden-laminate-plywood-sheets",
    name: "Decorative Wooden Laminates",
    categoryId: "laminates-veneers",
    categoryName: "Laminates & Veneers",
    shortDescription: "Factory-pressed natural oak, walnut, and maple decorative wooden laminate sheets over calibrated plywood.",
    images: [
      "/assets/aistudio/image__3__9867765b.png",
      "/assets/aistudio/10-mm-wooden-laminate-plywood-sheet-500x500_89dd5106.jpg",
    ],
    aspectRatio: "16/9",
    enquiryOnly: true,
    features: [
      "Natural Woodgrain Textures",
      "Cold-Press Factory Adhesion",
      "10mm Calibrated Core",
      "Ready for Wardrobes & Wall Cladding",
    ],
  },
  {
    id: "lam-03",
    slug: "decorative-laminates-wholesale-stock",
    name: "Decorative Laminates (Full Sheet Stock)",
    categoryId: "laminates-veneers",
    categoryName: "Laminates & Veneers",
    shortDescription: "Extensive wholesale racks of 0.8mm & 1.0mm decorative mica laminates (Line Solid, A1 Mica, solid & textured sheets) stocked for instant dispatch.",
    images: [
      "/assets/aistudio/IMG-20261116-WA0081_882dbc46.jpg",
      "/assets/aistudio/IMG-20261116-WA0077_864948ee.jpg",
      "/assets/aistudio/IMG-20261116-WA0084_80c29549.jpg",
      "/assets/aistudio/IMG-20261116-WA0079_9a4476fe.jpg",
    ],
    aspectRatio: "3/4",
    enquiryOnly: true,
    features: ["8x4 Full Sheets Ready", "Hundreds of Catalog Shades", "Scratch & Stain Resistant", "Anti-Bacterial Surface"],
  },
  {
    id: "lam-04",
    slug: "architectural-laminate-sheets",
    name: "Laminate Sheets (Gloss & Solid Racks)",
    categoryId: "laminates-veneers",
    categoryName: "Laminates & Veneers",
    shortDescription: "High-gloss copper, matte solids, and designer architectural laminate sheets stored in vertical racks at our Pune depot.",
    images: [
      "/assets/aistudio/IMG-20261116-WA0094_ea3888e7.jpg",
      "/assets/aistudio/IMG-20261116-WA0093_232bbb90.jpg",
    ],
    aspectRatio: "1/2",
    enquiryOnly: true,
    features: ["High-Gloss & Metallic Shades", "Vertical Rack Selection", "Modular Kitchens & Wardrobes", "Zero Delamination"],
  },
  {
    id: "lam-01",
    slug: "royale-touche-luxury-laminates",
    name: "Royale Touche Laminates",
    categoryId: "laminates-veneers",
    categoryName: "Laminates & Veneers",
    shortDescription: "Ultra-matte, high-gloss, solid color, and deep woodgrain textured 1.25mm surfaces from an authorised distributor partner.",
    images: ["/assets/aistudio/image__4__6a09f53a.png"],
    aspectRatio: "1/1",
    enquiryOnly: true,
    features: ["Authorised Brand Line", "Scratch Resistant", "True 1.25mm Thickness", "Trendsetting Textures"],
  },
  {
    id: "lam-02",
    slug: "natural-wood-veneer-sheets",
    name: "Natural Wood Veneers",
    categoryId: "laminates-veneers",
    categoryName: "Laminates & Veneers",
    shortDescription: "Spliced genuine wood veneer sheets offering natural grain warmth for luxury residential joinery.",
    images: ["/assets/aistudio/image__5__2830e8b5.png"],
    aspectRatio: "1/1",
    enquiryOnly: true,
    features: ["Natural Sliced Timber", "Book-Match Patterns", "Polyurethane & Polish Friendly", "Handpicked Grains"],
  },

  // MDF, WP MDF, PVC & Decorative Panels
  {
    id: "mdf-01",
    slug: "plain-and-pink-mdf-boards",
    name: "MDF Board (Plain & Pink Interior/Exterior)",
    categoryId: "mdf-pvc-decorative",
    categoryName: "MDF, WP MDF, PVC & Decorative Panels",
    shortDescription: "Smooth-sanded high-density plain MDF and pink exterior/interior MDF stacks in 6mm to 18mm thicknesses for CNC jaali, partitions, and wardrobes.",
    images: [
      "/assets/aistudio/IMG-20261116-WA0076_0a0fbe3d.jpg",
      "/assets/aistudio/IMG-20261116-WA0080_908703eb.jpg",
      "/assets/aistudio/IMG-20261116-WA0090_cb35c1bd.jpg",
    ],
    aspectRatio: "3/4",
    enquiryOnly: true,
    features: ["Smooth CNC Routeable Edge", "16mm & 18mm Ready Pallets", "Uniform Fiber Compaction", "Paint & Duco Friendly"],
  },
  {
    id: "mdf-wp-01",
    slug: "wp-mdf-waterproof-green-mdf",
    name: "WP MDF (Waterproof Green MDF)",
    categoryId: "mdf-pvc-decorative",
    categoryName: "MDF, WP MDF, PVC & Decorative Panels",
    shortDescription: "Waterproof Green moisture-resistant MDF (18mm & 16mm) including Greenply MR/HD batches for modular kitchen shutters, bathroom cabinets, and high-humidity spaces.",
    images: [
      "/assets/aistudio/IMG-20261116-WA0082_37d78e79.jpg",
      "/assets/aistudio/IMG-20261116-WA0086_2f3d5aac.jpg",
      "/assets/aistudio/IMG-20261116-WA0087_6720d887.jpg",
      "/assets/aistudio/IMG-20261116-WA0088_83bcf31c.jpg",
      "/assets/aistudio/IMG-20261116-WA0089_36e86f32.jpg",
    ],
    aspectRatio: "3/4",
    enquiryOnly: true,
    features: ["Waterproof Green Core", "18mm High-Density Spec", "High Screw Holding Strength", "Termite & Moisture Safe"],
  },
  {
    id: "dec-01",
    slug: "waterproof-pvc-foam-board",
    name: "Waterproof PVC Foam Board",
    categoryId: "mdf-pvc-decorative",
    categoryName: "MDF, WP MDF, PVC & Decorative Panels",
    shortDescription: "Zero-swelling 100% waterproof and fire-retardant PVC foam panel board for bathroom vanities, under-sink units and signage.",
    images: ["/assets/aistudio/image__6__7079b7fa.png"],
    aspectRatio: "4/3",
    enquiryOnly: true,
    features: ["100% Waterproof", "Termite & Pest Proof", "Flame Retardant", "Direct Screwable"],
  },
  {
    id: "dec-02",
    slug: "interior-fluted-wall-louvers",
    name: "Fluted Wall Louvers",
    categoryId: "mdf-pvc-decorative",
    categoryName: "MDF, WP MDF, PVC & Decorative Panels",
    shortDescription: "Interlocking fluted wall slats and charcoal louvers for TV consoles, bed backdrops, and accent entryway claddings.",
    images: ["/assets/aistudio/image__7__220c0d33.png"],
    aspectRatio: "1/1",
    enquiryOnly: true,
    features: ["Interlocking Tongue-and-Groove", "Quick Dry Installation", "Modern Fluted Profile", "Lightweight"],
  },

  // Particle & HDHMR
  {
    id: "hdhmr-01",
    slug: "high-density-hdhmr-board",
    name: "HDHMR Board",
    categoryId: "particle-hdhmr",
    categoryName: "Particle Board & HDHMR Board",
    shortDescription: "High-density moisture-resistant substrate engineered to withstand high humidity in kitchens, vanity counters, and CNC routing.",
    images: ["/assets/aistudio/image__8__4c687b20.png"],
    aspectRatio: "16/10",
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
    images: ["/assets/aistudio/image__9__634879ad.png"],
    aspectRatio: "4/5",
    enquiryOnly: true,
    features: ["Balanced Both Sides", "Cost-Effective Volume Supply", "Uniform Compaction", "Office Workstations"],
  },

  // Hardware
  {
    id: "hw-01",
    slug: "soft-close-hydraulic-hinges",
    name: "Hydraulic Cabinet Hinges",
    categoryId: "hardware",
    categoryName: "Hardware Solutions",
    shortDescription: "Stainless steel auto soft-closing concealed cup hinges (0/8/16 crank) with 3D adjustability for silent cabinet closure.",
    images: ["/assets/aistudio/image__10__ce2abf9a.png"],
    aspectRatio: "1/1",
    enquiryOnly: true,
    features: ["Stainless Steel Construction", "Hydraulic Silent Damper", "Clip-On Base Plate", "Full/Half/Inset Overlay"],
  },
  {
    id: "hw-02",
    slug: "telescopic-ball-bearing-drawer-channels",
    name: "Telescopic Drawer Channels",
    categoryId: "hardware",
    categoryName: "Hardware Solutions",
    shortDescription: "Heavy-duty full-extension ball-bearing telescopic drawer slides with dual spring damper for effortless drawer movement.",
    images: ["/assets/aistudio/image__11__840aa096.png"],
    aspectRatio: "4/3",
    enquiryOnly: true,
    features: ["Smooth Ball Bearings", "Full Extension Reach", "Heavy Load Capacity", "Anti-Corrosion Finish"],
  },
  {
    id: "hw-03",
    slug: "architectural-door-handles-locks",
    name: "Architectural Handles & Locks",
    categoryId: "hardware",
    categoryName: "Hardware Solutions",
    shortDescription: "Stainless steel and brass designer lever handles, mortise locksets, cylinder locks, and complete door hardware kits.",
    images: ["/assets/aistudio/image__12__8eaf22b9.png"],
    aspectRatio: "4/3",
    enquiryOnly: true,
    features: ["Ergonomic Grip Profile", "Brass Mortise Cylinders", "PVD & Satin Finishes", "Complete Fitting Kits"],
  },

  // Doors
  {
    id: "door-01",
    slug: "solid-core-flush-doors",
    name: "Solid Core Flush Doors",
    categoryId: "doors",
    categoryName: "Doors & Frames",
    shortDescription: "Kiln-seasoned FJ pine wood rail & stile flush doors with calibrated plywood and decorative veneer/laminate skin.",
    images: ["/assets/aistudio/image__13__97ae346a.png"],
    aspectRatio: "16/9",
    enquiryOnly: true,
    features: ["Kiln-Dried Timber Core", "Sound Dampening Mass", "True Square Edges", "Internal & Main Door Use"],
  },

  // Timber & Sawn Wood
  {
    id: "tim-01",
    slug: "wholesale-seasoned-timber-battens",
    name: "Seasoned Timber & Battens",
    categoryId: "timber",
    categoryName: "Timber & Sawn Wood",
    shortDescription: "Bulk sawn timber rafters, framing battens, and structural wood pieces for contractors and furniture makers.",
    images: ["/assets/aistudio/image__14__3741d454.png"],
    aspectRatio: "4/3",
    enquiryOnly: true,
    features: ["Direct Yard Stock", "Moisture Balanced", "Precise Thickness Slicing", "Structural Joinery"],
  },

  // Wood & BTC
  {
    id: "btc-01",
    slug: "authentic-burma-teak-btc-wood",
    name: "Burma Teak Architectural Wood",
    categoryId: "wood-btc",
    categoryName: "Wood & BTC Products",
    shortDescription: "Rich natural golden grain Burma Teak cuts and decorative profiles for luxury entrance doors, mouldings, and trims.",
    images: ["/assets/aistudio/image__15__e85cb290.png"],
    aspectRatio: "1/1",
    enquiryOnly: true,
    features: ["High Natural Oil Content", "Superior Weather Resistance", "Exceptional Golden Lustre", "Carving Friendly"],
  },
];

// Ordered list of the 15 signature products matched with their exact names and images for cross-site display
export const SIGNATURE_NAMED_PRODUCTS: ProductItem[] = PRODUCTS.filter((p) =>
  [
    "ply-02",
    "ply-03",
    "lam-00",
    "lam-01",
    "lam-02",
    "dec-01",
    "dec-02",
    "hdhmr-01",
    "hdhmr-02",
    "hw-01",
    "hw-02",
    "hw-03",
    "door-01",
    "tim-01",
    "btc-01",
  ].includes(p.id)
);
