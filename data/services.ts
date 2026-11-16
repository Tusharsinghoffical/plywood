// Verified Services Data
// Strictly adhering to verified business scope: Professional Carpentry Services, Architectural Design, Home / Office / Commercial Interior Solutions

export interface ServiceMaterialItem {
  name: string;
  image: string;
  aspectRatio: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  heroImage: string;
  aspectRatio: "2/3" | "4/3" | "16/9";
  shortDesc: string;
  overview: string;
  scopePoints: string[];
  deliverables: string[];
  enquiryPrefill: string;
  featuredMaterials: ServiceMaterialItem[];
}

export const SERVICES: ServiceDetail[] = [
  {
    id: "carpentry",
    slug: "professional-carpentry-services",
    title: "Professional Carpentry Services",
    subtitle: "Precision woodworking, hardware fitting & modular joinery",
    heroImage: "/assets/aistudio/DSC_5399_e46c113b.JPG",
    aspectRatio: "2/3",
    shortDesc: "Professional carpentry services to support your furniture, woodworking and interior requirements.",
    overview: "Our carpentry team brings seasoned woodworking expertise to residential and commercial projects across Pune. From precision sheet cutting and edge-banding alignment to custom carcass framing and concealed hardware installations, we ensure high structural integrity.",
    scopePoints: [
      "Modular wardrobe carcass and shutter assembly with BWR Commercial Plywood & Solid Wood Block Board",
      "Kitchen base and wall cabinet structural joinery with HDHMR Board & Waterproof PVC Foam Board",
      "Hydraulic Cabinet Hinges and Telescopic Drawer Channels precision fitting",
      "Laminate pasting with Decorative Wooden Laminates & Royale Touche Laminates",
      "Solid Core Flush Doors hanging and Architectural Handles & Locks installation",
      "Custom framing with Seasoned Timber & Battens and Burma Teak Architectural Wood",
    ],
    deliverables: [
      "On-site measurement & material cut-list preparation",
      "Zero-warp joinery execution with branded hardware",
      "Smooth edge trimming and surface alignment",
    ],
    enquiryPrefill: "Carpentry Services",
    featuredMaterials: [
      { name: "BWR Commercial Plywood", image: "/assets/aistudio/image__1__e65adb26.png", aspectRatio: "4/5" },
      { name: "Solid Wood Block Board", image: "/assets/aistudio/image__2__cad71cf7.png", aspectRatio: "4/3" },
      { name: "Hydraulic Cabinet Hinges", image: "/assets/aistudio/image__10__ce2abf9a.png", aspectRatio: "1/1" },
      { name: "Telescopic Drawer Channels", image: "/assets/aistudio/image__11__840aa096.png", aspectRatio: "4/3" },
      { name: "Architectural Handles & Locks", image: "/assets/aistudio/image__12__8eaf22b9.png", aspectRatio: "4/3" },
    ],
  },
  {
    id: "architectural-design",
    slug: "architectural-design",
    title: "Architectural Design",
    subtitle: "Technical layout planning, material coordination & spatial design",
    heroImage: "/assets/aistudio/image__3__9867765b.png",
    aspectRatio: "16/9",
    shortDesc: "Architectural design services for planning and creating functional spaces.",
    overview: "Good woodworking begins with clear drawings. Our architectural design service assists homeowners, builders, and contractors with functional space layout drawings, modular furniture specifications, 2D elevation sections, and material selection schedules.",
    scopePoints: [
      "Detailed 2D floor plans & furniture layout drawings",
      "Elevation drawings with Fluted Wall Louvers and Natural Wood Veneers details",
      "Material specifications (Decorative Wooden Laminates, Royale Touche Laminates, Burma Teak Architectural Wood)",
      "Electrical and plumbing coordination for modular kitchen layouts",
      "Aesthetic space optimization for compact Pune apartments",
    ],
    deliverables: [
      "Comprehensive furniture layout plans",
      "Bill of Materials (BOM) guidance for direct wholesale purchase",
      "Curated swatch & finish board scheduling",
    ],
    enquiryPrefill: "Architectural Design",
    featuredMaterials: [
      { name: "Decorative Wooden Laminates", image: "/assets/aistudio/image__3__9867765b.png", aspectRatio: "16/9" },
      { name: "Royale Touche Laminates", image: "/assets/aistudio/image__4__6a09f53a.png", aspectRatio: "1/1" },
      { name: "Natural Wood Veneers", image: "/assets/aistudio/image__5__2830e8b5.png", aspectRatio: "1/1" },
      { name: "Fluted Wall Louvers", image: "/assets/aistudio/image__7__220c0d33.png", aspectRatio: "1/1" },
      { name: "Burma Teak Architectural Wood", image: "/assets/aistudio/image__15__e85cb290.png", aspectRatio: "1/1" },
    ],
  },
  {
    id: "interior-solutions",
    slug: "home-office-commercial-interiors",
    title: "Home, Office & Commercial Interior Solutions",
    subtitle: "End-to-end interior execution for living & work environments",
    heroImage: "/assets/aistudio/IMG-20261102-WA0030_a5d5e7ac.jpg",
    aspectRatio: "2/3",
    shortDesc: "Interior solutions for residential, office and commercial spaces.",
    overview: "A holistic interior solution bridging wholesale plywood supply with dependable craftsmanship. We coordinate complete interior woodwork requirements for 1/2/3 BHK residences, corporate offices, retail showrooms, and clinics in Pune.",
    scopePoints: [
      "Full home woodwork packages (kitchen, wardrobes, TV units, Solid Core Flush Doors)",
      "Office modular workstations using HDHMR Board and Pre-Laminated Particle Board",
      "Wet-zone cabinetry with Waterproof PVC Foam Board",
      "Structural framing with Seasoned Timber & Battens",
      "Turnkey material supply + skilled labor execution",
    ],
    deliverables: [
      "Single-point coordination from raw board to finished space",
      "Direct wholesale material cost savings with zero middlemen",
      "Structured milestone updates and timely handover",
    ],
    enquiryPrefill: "Interior Solutions",
    featuredMaterials: [
      { name: "Waterproof PVC Foam Board", image: "/assets/aistudio/image__6__7079b7fa.png", aspectRatio: "4/3" },
      { name: "HDHMR Board", image: "/assets/aistudio/image__8__4c687b20.png", aspectRatio: "16/10" },
      { name: "Pre-Laminated Particle Board", image: "/assets/aistudio/image__9__634879ad.png", aspectRatio: "4/5" },
      { name: "Solid Core Flush Doors", image: "/assets/aistudio/image__13__97ae346a.png", aspectRatio: "16/9" },
      { name: "Seasoned Timber & Battens", image: "/assets/aistudio/image__14__3741d454.png", aspectRatio: "4/3" },
    ],
  },
];
