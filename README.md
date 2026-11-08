# PLYDOTCOM — Wholesale Plywood, Hardware & Interior Solutions, Pune

Official website for **PLYDOTCOM** (Wholesale Plywood & Interior Solutions), based in Sus Gaon, Pune.
Developed with Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, Lucide icons, Three.js 3D Plywood Joinery Lab, and Google Gemini server-side AI consultation.

---

## 1. Quick Start & Commands

```bash
# Install dependencies
npm install

# Run development server (runs on port 3000)
npm run dev

# Run fast unit tests (Node.js built-in test runner via tsx)
npx --yes tsx --test lib/rules.test.ts

# Production build
npm run build

# Start production server
npm start
```

---

## 2. Verified Business Data (Single Source of Truth)

All business facts, phone numbers, addresses, brand distributors, and email are centralized in:
`data/business.ts`

- **Business Name:** PLYDOTCOM (Positioning: WHOLESALE PLYWOOD)
- **Tagline:** "BUILD BETTER SPACES WITH TRUSTED PLYWOOD SOLUTIONS"
- **Founder:** Rakesh Patil (Designation: Founder)
- **Primary Phone & WhatsApp:** `+91 8087962121`
- **Alternative Contact:** `+91 8805621111`
- **Email:** `plydotcom@gmail.com`
- **Website:** `https://www.plydotcom.in`
- **Depot Address:** No. 48/11/2, Shop No. 1/2 Tapkir Wasti, Near Shetty Garage, Sus-Pashan Road, Sus Gaon, Pune – 411021, Maharashtra, India
- **Authorised Distributor Brands:** CenturyPly, ArchidPly, Greenply, Royale Touche

---

## 3. Project Structure

```
├── app/
│   ├── layout.tsx            # Root layout with SEO metadata & JSON-LD LocalBusiness schema
│   ├── page.tsx              # Home page (Hero, 3D Studio, categories, brands, services, CTA)
│   ├── about/page.tsx        # About page (Founder profile, trade identity, brands, showroom)
│   ├── products/page.tsx     # Products catalog with search, filters, enquiry drawer & 3D lab
│   ├── products/[slug]/      # Category landing pages (deep links)
│   ├── services/page.tsx     # Carpentry, Architectural Design, Interior Solutions
│   ├── brands/page.tsx       # Authorised Distributor Brands showcase
│   ├── gallery/page.tsx      # 5-Category showroom gallery with accessible lightbox
│   ├── contact/page.tsx      # Verified contact, Google Maps, and honest enquiry form
│   ├── not-found.tsx         # Branded 404 page
│   └── api/
│       └── ai-consult/       # Server-side Gemini API route (High Thinking mode)
├── components/
│   ├── 3d/
│   │   └── PlywoodVisualizer3D.tsx  # Three.js PBR Studio with exploded layers & collapsible dock
│   ├── Navbar.tsx            # Sticky navigation with tape-measure progress bar & i18n
│   ├── Footer.tsx            # Dark teal footer with trade disclaimers & contact
│   ├── SupportWidgets.tsx    # Unified customer support: WhatsApp, Call, Quick Enquiry, Assistant
│   ├── EnquiryDrawer.tsx     # Multi-item enquiry drawer (quote request tool)
│   ├── ImageLightbox.tsx     # Accessible gallery lightbox
│   ├── LayerDivider.tsx      # Plywood cut-edge motif
│   └── BackToTop.tsx         # Damped back-to-top button
├── data/
│   ├── business.ts           # Single source of truth for business data
│   ├── products.ts           # Product catalog data (enquiry-only, no fake prices)
│   ├── services.ts           # Verified carpentry, architectural and interior services
│   ├── brands.ts             # Authorised distributor brand specifications
│   ├── gallery.ts            # Curated gallery items
│   ├── images.ts             # Image registry
│   ├── chatbot.ts            # Client-side rule engine & honesty guards
│   └── i18n/                 # English (canonical), Hindi, Marathi translations
├── lib/
│   ├── enquiryDraft.ts       # Shared draft store across modal and contact page
│   ├── submitEnquiry.ts      # Phone validation & WhatsApp/Email generator
│   ├── rules.test.ts         # Fast unit tests for logic & honesty guards
│   └── analytics.ts          # Optional analytics wrapper
└── public/
    ├── assets/               # High fidelity SVGs for logo, founder, products, and brands
    ├── robots.txt            # Search engine crawler directive
    ├── sitemap.xml           # XML sitemap with all routes
    └── _headers              # Security & CSP headers
```

---

## 4. How to Update Content (Non-Developer Guide)

1. **Change a Phone Number or Address:**
   Open `data/business.ts` and modify `phones` or `address`. Every widget, page link, and chatbot reference updates automatically.
2. **Add a Product:**
   Open `data/products.ts` and add an entry to the `PRODUCTS` array with `{ id, slug, name, categoryId, shortDescription, images, enquiryOnly: true, features }`.
3. **Edit Chatbot Answers:**
   Open `data/chatbot.ts`. You can update keyword rules in `StaticChatEngine.processMessage()`. Remember never to claim live stock or price quotes; always hand off to WhatsApp.
4. **Edit Hindi / Marathi Translations:**
   Open `data/i18n/hi.ts` or `data/i18n/mr.ts`. Adjust strings under the respective section.

---

## 5. Security & Deployment

- **Deployment Ready:** Output is production ready for Vercel, Netlify, or Cloudflare Pages.
- **Security:** CSP headers configured in `public/_headers` and `vercel.json`. User input in chatbot and enquiry forms is rendered as plain text only (zero `dangerouslySetInnerHTML` with user input).
