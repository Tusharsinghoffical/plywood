// Plywood Furniture Applications & Finished Woodwork Data
// Bridges raw wholesale plywood supply with actual built furniture pieces

export interface PlywoodFurnitureItem {
  id: string;
  name: string;
  category: "Kitchen" | "Bedroom" | "Living Room" | "Commercial" | "Doors & Framing";
  recommendedPlywood: string;
  recommendedThickness: string;
  recommendedLaminate: string;
  shortDesc: string;
  description: string;
  constructionDetails: string[];
  keyAdvantages: string[];
  hardwarePairing: string;
  warrantyCoverage: string;
  image: string;
  aspectRatio: string;
}

export const PLYWOOD_FURNITURE: PlywoodFurnitureItem[] = [
  {
    id: "furn-01",
    name: "Modular Kitchen Carcasses & Base Cabinets",
    category: "Kitchen",
    recommendedPlywood: "CenturyPly Architect Ply / BWR Commercial Plywood & Waterproof PVC Foam Board",
    recommendedThickness: "19mm Carcass & Base, 16mm Partitions, 12mm Backs",
    recommendedLaminate: "1.0mm Anti-Fingerprint Royale Touche Laminates",
    shortDesc: "100% boiling water proof modular kitchen units engineered for sink areas, wet zones, and heavy spice racks.",
    description: "Built with genuine BWP IS:710 Marine Grade plywood, BWR Commercial Plywood, and Waterproof PVC Foam Board to withstand daily Indian cooking steam, water spills, and heavy utensil loads. Zero swelling around under-sink plumbing and dishwashing zones.",
    constructionDetails: [
      "Phenol formaldehyde synthetic resin bonded core (IS:710)",
      "Zero core gap calibrated panels for precision edge-banding",
      "Dedicated under-sink waterproofing with Waterproof PVC Foam Board",
      "Soft-close Telescopic Drawer Channels & Hydraulic Cabinet Hinges",
    ],
    keyAdvantages: [
      "Immune to boiling water, moisture & steam",
      "Firewall & ViroKill technology embedded",
      "High screw withdrawal force prevents loose hinges",
    ],
    hardwarePairing: "Hydraulic Cabinet Hinges & Telescopic Drawer Channels",
    warrantyCoverage: "10-Year Comprehensive Total Cover Warranty",
    image: "/assets/aistudio/image__1__e65adb26.png",
    aspectRatio: "4/5",
  },
  {
    id: "furn-02",
    name: "Floor-to-Ceiling Wardrobes with Anti-Warp Shutters",
    category: "Bedroom",
    recommendedPlywood: "Solid Wood Block Board (Doors) & BWR Commercial Plywood (Carcass)",
    recommendedThickness: "25mm/19mm Shutters, 19mm External Box, 16mm Shelving",
    recommendedLaminate: "Royale Touche Laminates & Decorative Wooden Laminates",
    shortDesc: "Tall 8-foot bedroom wardrobes with anti-sagging Solid Wood Block Board cores and deep pull-out drawer units.",
    description: "Tall wardrobe doors require warp-resistant Solid Wood Block Board. Alternate seasoned pine batten construction prevents bowing even in Pune's humid monsoon seasons, ensuring smooth sliding and seamless shutter closure.",
    constructionDetails: [
      "Kiln-seasoned internal solid wood battens",
      "Cross-grain hardwood face veneers",
      "Heavy load shelving spans up to 900mm without sagging",
      "Integrated floor-to-ceiling alignment stiffeners",
    ],
    keyAdvantages: [
      "Rigid dimensional stability for 8ft tall shutters",
      "Lightweight yet superior bending resistance",
      "Glue line protection against wood-boring beetles",
    ],
    hardwarePairing: "Hydraulic Cabinet Hinges & Architectural Handles & Locks",
    warrantyCoverage: "21-Year Borer & Termite Proof Warranty",
    image: "/assets/aistudio/image__2__cad71cf7.png",
    aspectRatio: "4/3",
  },
  {
    id: "furn-03",
    name: "Living Room TV Unit & Fluted Feature Wall",
    category: "Living Room",
    recommendedPlywood: "BWR Commercial Plywood + Fluted Wall Louvers",
    recommendedThickness: "18mm Floating Console, 12mm Wall Paneling Substrate",
    recommendedLaminate: "Natural Wood Veneers & Fluted Wall Louvers",
    shortDesc: "Floating entertainment credenza with acoustic Fluted Wall Louvers and concealed cable chases.",
    description: "Designed for modern living rooms, combining calibrated BWR Commercial Plywood carcasses with Natural Wood Veneers and Fluted Wall Louvers cladding. Supports large screen TVs, heavy audio amplifiers, and integrated LED backlight channels.",
    constructionDetails: [
      "Calibrated flat surfaces for bubble-free veneer pressing",
      "Interlocking Fluted Wall Louvers feature backdrop",
      "Wire management cable routing channels",
      "Push-to-open hydraulic drop-down shutters",
    ],
    keyAdvantages: [
      "Seamless clean aesthetics without visible joints",
      "Solid anchor holding for heavy floating consoles",
      "High-density substrate prevents sound vibration",
    ],
    hardwarePairing: "Hydraulic Cabinet Hinges & Telescopic Drawer Channels",
    warrantyCoverage: "10-Year Manufacturer Warranty",
    image: "/assets/aistudio/image__7__220c0d33.png",
    aspectRatio: "1/1",
  },
  {
    id: "furn-04",
    name: "Hydraulic Lift-Up King Storage Beds",
    category: "Bedroom",
    recommendedPlywood: "19mm BWR Commercial Plywood & Decorative Wooden Laminates",
    recommendedThickness: "19mm Bed Frame & Headboard, 12mm Mattress Bottom Plies",
    recommendedLaminate: "Decorative Wooden Laminates & Natural Wood Veneers",
    shortDesc: "Heavy-duty king size platform beds with gas-spring hydraulic lifters providing massive under-bed storage.",
    description: "Built to endure daily dynamic mattress loads and seasonal climate shifts. Solid 19mm calibrated plywood structure with Decorative Wooden Laminates prevents dampness and fabric odor inside under-bed storage trunks.",
    constructionDetails: [
      "Full perimeter 19mm box beam construction",
      "Dual heavy-duty 120kg capacity gas-spring pistons",
      "Laminated interior storage trunk for dust-free cleaning",
      "Seasoned Timber & Battens structural headboard backing",
    ],
    keyAdvantages: [
      "Effortless single-hand lifting mechanism",
      "Zero creaking or joint looseness over decades",
      "Borer-treated calibrated wood",
    ],
    hardwarePairing: "120kg gas-spring hydraulic bed lifters & reinforced steel corner braces",
    warrantyCoverage: "25-Year Structural Longevity Guarantee",
    image: "/assets/aistudio/image__3__9867765b.png",
    aspectRatio: "16/9",
  },
  {
    id: "furn-05",
    name: "Commercial Modular Workstations & Office Credenzas",
    category: "Commercial",
    recommendedPlywood: "HDHMR Board & Pre-Laminated Particle Board",
    recommendedThickness: "25mm Desktops, 18mm Modesty & Legs, 12mm Wire Trays",
    recommendedLaminate: "Royale Touche Laminates with 2mm Machine Edge-Banding",
    shortDesc: "Durable office desks, conference tables, and multi-drawer file pedestals built with HDHMR Board and Pre-Laminated Particle Board.",
    description: "High-traffic office spaces demand exceptional wear resistance. Our HDHMR Board and Pre-Laminated Particle Board substrates combined with precision edge-banding protect desk corners from chair knocks and moisture spills.",
    constructionDetails: [
      "Impact-resistant 2mm hot-melt PVC edge-banding",
      "Built-in flip-box data/power cutouts",
      "Central locking system with Telescopic Drawer Channels",
      "Rigid modesty panel structural bracing",
    ],
    keyAdvantages: [
      "Scratch, stain, and heat resistant surfaces",
      "High load bearing capacity for multiple monitors",
      "Easy disassembly and site reconfiguration",
    ],
    hardwarePairing: "Telescopic Drawer Channels & Architectural Handles & Locks",
    warrantyCoverage: "15-Year Commercial Duty Warranty",
    image: "/assets/aistudio/image__8__4c687b20.png",
    aspectRatio: "16/10",
  },
  {
    id: "furn-06",
    name: "Solid Core Flush Doors & Burma Teak Architectural Wood Frames",
    category: "Doors & Framing",
    recommendedPlywood: "Solid Core Flush Doors & Burma Teak Architectural Wood",
    recommendedThickness: "30mm / 35mm / 40mm Flush Doors, 4x2.5 inch Timber Frames",
    recommendedLaminate: "Natural Wood Veneers & Decorative Wooden Laminates",
    shortDesc: "Heavy Solid Core Flush Doors paired with kiln-dried Seasoned Timber & Battens and Burma Teak Architectural Wood frames.",
    description: "Complete door solutions for main entrances, bedrooms, and bathrooms. Solid Core Flush Doors with FJ pine wood rail & stile infill provide superior sound isolation, thermal comfort, and secure lock mortising.",
    constructionDetails: [
      "FJ pine wood rail & stile with densified door-grade core",
      "3-ply calibrated plywood face with decorative veneer/laminate",
      "Precision factory rebates for Architectural Handles & Locks",
      "Burma Teak Architectural Wood door frames and beading",
    ],
    keyAdvantages: [
      "High acoustic dampening & privacy",
      "Weather-proof exterior door options",
      "Compatible with digital smart locks and concealed closers",
    ],
    hardwarePairing: "Architectural Handles & Locks, SS-304 butt hinges & door closers",
    warrantyCoverage: "20-Year Anti-Delamination Warranty",
    image: "/assets/aistudio/image__13__97ae346a.png",
    aspectRatio: "16/9",
  },
];
