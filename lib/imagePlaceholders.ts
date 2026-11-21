// Category-matched low-resolution SVG blur placeholders for smooth lazy-loaded blur-up transitions.

interface BlurPalette {
  base: string;
  mid: string;
  accent: string;
}

const CATEGORY_BLUR_PALETTES: Record<string, BlurPalette> = {
  "plywood-blockboards": {
    base: "#F3EAE0",
    mid: "#DFC39B",
    accent: "#B88A55",
  },
  "laminates-veneers": {
    base: "#EFE5D8",
    mid: "#B8895E",
    accent: "#7A5233",
  },
  "mdf-pvc-decorative": {
    base: "#EBF0EA",
    mid: "#BDD0BC",
    accent: "#8EA98E",
  },
  "particle-hdhmr": {
    base: "#E9EFE8",
    mid: "#B2CBB1",
    accent: "#84A386",
  },
  hardware: {
    base: "#F1EFEA",
    mid: "#D4CFC7",
    accent: "#ABA49A",
  },
  doors: {
    base: "#EFE6DB",
    mid: "#C9AA88",
    accent: "#916B48",
  },
  timber: {
    base: "#F4EBD9",
    mid: "#DDBB8F",
    accent: "#B88C57",
  },
  "wood-btc": {
    base: "#F2E6D3",
    mid: "#D3A66B",
    accent: "#9E6E38",
  },
};

const DEFAULT_PALETTE: BlurPalette = {
  base: "#F4EEE5",
  mid: "#DFC9A8",
  accent: "#B88B53",
};

function encodeSvgDataUrl(svg: string): string {
  const compact = svg.replace(/\s+/g, " ").trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(compact)}`;
}

function createBlurSvg(palette: BlurPalette): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 30" preserveAspectRatio="none">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${palette.base}"/>
        <stop offset="55%" stop-color="${palette.mid}"/>
        <stop offset="100%" stop-color="${palette.accent}"/>
      </linearGradient>
      <filter id="b">
        <feGaussianBlur stdDeviation="3.5"/>
      </filter>
    </defs>
    <rect width="40" height="30" fill="${palette.base}"/>
    <rect x="4" y="4" width="32" height="22" rx="4" fill="url(#g)" opacity="0.65" filter="url(#b)"/>
    <circle cx="28" cy="11" r="8" fill="${palette.accent}" opacity="0.28" filter="url(#b)"/>
  </svg>`;
  return encodeSvgDataUrl(svg);
}

export const DEFAULT_BLUR_DATA_URL: string = createBlurSvg(DEFAULT_PALETTE);

const CACHE: Record<string, string> = {};

export function getCategoryBlurDataUrl(categoryId: string): string {
  if (!CACHE[categoryId]) {
    const palette = CATEGORY_BLUR_PALETTES[categoryId] ?? DEFAULT_PALETTE;
    CACHE[categoryId] = createBlurSvg(palette);
  }
  return CACHE[categoryId];
}
