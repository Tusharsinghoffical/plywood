// Verified Services Data
// Strictly adhering to verified business scope: Professional Carpentry Services, Architectural Design, Home / Office / Commercial Interior Solutions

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
      "Modular wardrobe carcass and shutter assembly",
      "Kitchen base and wall cabinet structural joinery",
      "Hydraulic hinge, soft-close runner, and lift-up system fitting",
      "Laminate pasting with cold-press and vacuum adhesion techniques",
      "Door frame erection and precision flush door hanging",
      "Custom bed frames, storage consoles, and study units",
    ],
    deliverables: [
      "On-site measurement & material cut-list preparation",
      "Zero-warp joinery execution with branded hardware",
      "Smooth edge trimming and surface alignment",
    ],
    enquiryPrefill: "Carpentry Services",
  },
  {
    id: "architectural-design",
    slug: "architectural-design",
    title: "Architectural Design",
    subtitle: "Technical layout planning, material coordination & spatial design",
    heroImage: "/assets/services/architectural.svg",
    aspectRatio: "4/3",
    shortDesc: "Architectural design services for planning and creating functional spaces.",
    overview: "Good woodworking begins with clear drawings. Our architectural design service assists homeowners, builders, and contractors with functional space layout drawings, modular furniture specifications, 2D elevation sections, and material selection schedules.",
    scopePoints: [
      "Detailed 2D floor plans & furniture layout drawings",
      "Elevation drawings with millwork and section details",
      "Material specifications (plywood grade, laminate swatches, hardware model numbers)",
      "Electrical and plumbing coordination for modular kitchen layouts",
      "Aesthetic space optimization for compact Pune apartments",
    ],
    deliverables: [
      "Comprehensive furniture layout plans",
      "Bill of Materials (BOM) guidance for direct wholesale purchase",
      "Layered 3D spatial concept visualization",
    ],
    enquiryPrefill: "Architectural Design",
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
      "Full home woodwork packages (kitchen, wardrobes, TV units, foyer)",
      "Office acoustic partitions, conference tables, and modular workstations",
      "Retail display racks, wall paneling, and reception counters",
      "False ceiling framing and decorative fluted wall cladding",
      "Turnkey material supply + skilled labor execution",
    ],
    deliverables: [
      "Single-point coordination from raw board to finished space",
      "Direct wholesale material cost savings with zero middlemen",
      "Structured milestone updates and timely handover",
    ],
    enquiryPrefill: "Interior Solutions",
  },
];
