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
    recommendedPlywood: "CenturyPly Architect Ply / BWP IS:710 Marine Grade",
    recommendedThickness: "19mm Carcass & Base, 16mm Partitions, 12mm Backs",
    recommendedLaminate: "1.0mm Anti-Fingerprint Royale Touche or High-Gloss Acrylic",
    shortDesc: "100% boiling water proof modular kitchen units engineered for sink areas, wet zones, and heavy spice racks.",
    description: "Built exclusively with genuine BWP IS:710 Marine Grade plywood to withstand daily Indian cooking steam, water spills, and heavy utensil loads. Zero swelling around under-sink plumbing and dishwashing zones.",
    constructionDetails: [
      "Phenol formaldehyde synthetic resin bonded core (IS:710)",
      "Zero core gap calibrated panels for precision edge-banding",
      "Dedicated under-sink waterproofing with marine sealant",
      "Soft-close tandem box drawer joinery",
    ],
    keyAdvantages: [
      "Immune to boiling water, moisture & steam",
      "Firewall & ViroKill technology embedded",
      "High screw withdrawal force prevents loose hinges",
    ],
    hardwarePairing: "Hydraulic soft-close clip-on hinges & full-extension tandem boxes",
    warrantyCoverage: "10-Year Comprehensive Total Cover Warranty",
    image: "/assets/aistudio/Architect_Ply_Plywood_Facelift_72_mm_030826_1_e85f023a4f_bb14d4e1.jpg",
    aspectRatio: "1/1",
  },
  {
    id: "furn-02",
    name: "Floor-to-Ceiling Wardrobes with Anti-Warp Shutters",
    category: "Bedroom",
    recommendedPlywood: "Solid Pine Batten Block Boards (Doors) & BWR Plywood (Carcass)",
    recommendedThickness: "25mm/19mm Shutters, 19mm External Box, 16mm Shelving",
    recommendedLaminate: "1.25mm Royale Touche Luxury Woodgrain or Textured Matte",
    shortDesc: "Tall 8-foot bedroom wardrobes with anti-sagging solid wood block board cores and deep pull-out drawer units.",
    description: "Tall wardrobe doors require warp-resistant solid core block boards. Alternate seasoned pine batten construction prevents bowing even in Pune's humid monsoon seasons, ensuring smooth sliding and seamless shutter closure.",
    constructionDetails: [
      "Kiln-seasoned internal solid wood battens",
      "Cross-grain hardwood face veneers",
      "Heavy load shelving spans up to 900mm without sagging",
      "Integrated floor-to-ceiling alignment stiffeners",
    ],
    keyAdvantages: [
      "Rigid dimensional stability for 8ft tall shutters",
      "Lightweight yet superior bending resistance",
      "Gluer line protection against wood-boring beetles",
    ],
    hardwarePairing: "Concealed 3D adjustable hydraulic hinges & heavy-duty bottom rollers",
    warrantyCoverage: "21-Year Borer & Termite Proof Warranty",
    image: "/assets/aistudio/IMG-20261102-WA0030_a5d5e7ac.jpg",
    aspectRatio: "2/3",
  },
  {
    id: "furn-03",
    name: "Living Room TV Unit & Fluted Feature Wall",
    category: "Living Room",
    recommendedPlywood: "BWR Grade Commercial Plywood + HDHMR",
    recommendedThickness: "18mm Floating Console, 12mm Wall Paneling Substrate",
    recommendedLaminate: "Teak / Walnut Natural Wood Veneers & Charcoal Fluted Louvers",
    shortDesc: "Floating entertainment credenza with acoustic fluted paneling and concealed cable chases.",
    description: "Designed for modern living rooms, combining calibrated commercial plywood carcasses with elegant veneer and fluted profile cladding. Supports large screen TVs, heavy audio amplifiers, and integrated LED backlight channels.",
    constructionDetails: [
      "Calibrated flat surfaces for bubble-free veneer pressing",
      "Heavy-duty steel concealed wall brackets",
      "Wire management cable routing channels",
      "Push-to-open hydraulic drop-down shutters",
    ],
    keyAdvantages: [
      "Seamless clean aesthetics without visible joints",
      "Solid anchor holding for heavy floating consoles",
      "High-density substrate prevents sound vibration",
    ],
    hardwarePairing: "Concealed heavy-duty wall-hanging brackets & tip-on latches",
    warrantyCoverage: "10-Year Manufacturer Warranty",
    image: "/assets/aistudio/10-mm-wooden-laminate-plywood-sheet-500x500_89dd5106.jpg",
    aspectRatio: "1/1",
  },
  {
    id: "furn-04",
    name: "Hydraulic Lift-Up King Storage Beds",
    category: "Bedroom",
    recommendedPlywood: "19mm Calibrated Marine Grade BWP / BWR Plywood",
    recommendedThickness: "19mm Bed Frame & Headboard, 12mm Mattress Bottom Plies",
    recommendedLaminate: "0.8mm Inner Liner Laminate & 1mm Textured Exterior",
    shortDesc: "Heavy-duty king size platform beds with gas-spring hydraulic lifters providing massive under-bed storage.",
    description: "Built to endure daily dynamic mattress loads and seasonal climate shifts. Solid 19mm calibrated plywood structure with interior antibacterial liner laminate prevents dampness and fabric odor inside under-bed storage trunks.",
    constructionDetails: [
      "Full perimeter 19mm box beam construction",
      "Dual heavy-duty 120kg capacity gas-spring pistons",
      "Laminated interior storage trunk for dust-free cleaning",
      "Padded headboard structural backing",
    ],
    keyAdvantages: [
      "Effortless single-hand lifting mechanism",
      "Zero creaking or joint looseness over decades",
      "Borer-treated calibrated marine wood",
    ],
    hardwarePairing: "120kg gas-spring hydraulic bed lifters & reinforced steel corner braces",
    warrantyCoverage: "25-Year Structural Longevity Guarantee",
    image: "/assets/aistudio/Architect_Ply_Plywood_Facelift_72_mm_030826_1_c93e4e06dd_36808ad3.jpg",
    aspectRatio: "1/1",
  },
  {
    id: "furn-05",
    name: "Commercial Modular Workstations & Office Credenzas",
    category: "Commercial",
    recommendedPlywood: "High-Density HDHMR & BWR Commercial Plywood",
    recommendedThickness: "25mm Desktops, 18mm Modesty & Legs, 12mm Wire Trays",
    recommendedLaminate: "1.0mm Solid Matte Laminates with 2mm Machine Edge-Banding",
    shortDesc: "Durable office desks, conference tables, and multi-drawer file pedestals designed for commercial facilities.",
    description: "High-traffic office spaces demand exceptional wear resistance. Our commercial plywood and HDHMR substrates combined with precision edge-banding protect desk corners from chair knocks and moisture spills.",
    constructionDetails: [
      "Impact-resistant 2mm hot-melt PVC edge-banding",
      "Built-in flip-box data/power cutouts",
      "Central locking system for 3-drawer pedestals",
      "Rigid modesty panel structural bracing",
    ],
    keyAdvantages: [
      "Scratch, stain, and heat resistant surfaces",
      "High load bearing capacity for multiple monitors",
      "Easy disassembly and site reconfiguration",
    ],
    hardwarePairing: "Central drawer gang locks, cable grommets & leveling glides",
    warrantyCoverage: "15-Year Commercial Duty Warranty",
    image: "/assets/aistudio/IMG-20261102-WA0031_ffcea62b.jpg",
    aspectRatio: "16/9",
  },
  {
    id: "furn-06",
    name: "Solid Flush Doors & Architectural Teak Wood Frames",
    category: "Doors & Framing",
    recommendedPlywood: "Solid Core Flush Doors (IS:2202) & Seasoned Burma Teak (BTC)",
    recommendedThickness: "30mm / 35mm / 40mm Flush Doors, 4x2.5 inch Timber Frames",
    recommendedLaminate: "4mm Natural Teak Veneer or 1mm Decorative Door Skin",
    shortDesc: "Heavy solid core flush doors paired with kiln-dried seasoned hardwood and Burma Teak door frames.",
    description: "Complete door solutions for main entrances, bedrooms, and bathrooms. Solid core timber infill provides superior sound isolation, thermal comfort, and secure lock mortising.",
    constructionDetails: [
      "Seasoned solid hardwood framing and batten core",
      "Waterproof bonding resistant to weather fluctuations",
      "Precision factory rebates for heavy mortise deadbolts",
      "Smooth calibrated veneer faces ready for melamine polish",
    ],
    keyAdvantages: [
      "High acoustic dampening & privacy",
      "Weather-proof exterior door options",
      "Compatible with digital smart locks and concealed closers",
    ],
    hardwarePairing: "Heavy-duty SS-304 butt hinges, mortise lever handles & magnetic door stops",
    warrantyCoverage: "20-Year Anti-Delamination Warranty",
    image: "/assets/aistudio/DSC_5399_e46c113b.JPG",
    aspectRatio: "2/3",
  },
];
