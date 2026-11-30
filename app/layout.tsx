import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/data/business";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#035B6B",
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.canonicalUrl),
  title: {
    default: "PLYDOTCOM — Wholesale Plywood & Interior Solutions, Pune",
    template: "%s | PLYDOTCOM Pune",
  },
  description:
    "Authorised Wholesale Plywood, Hardware, Laminates, Veneers, Doors & Timber supplier in Sus Gaon, Pune. Official distributor of CenturyPly, ArchidPly, Greenply & Royale Touche. Call +91 8087962121.",
  keywords: [
    "plywood wholesale Pune",
    "plywood supplier Pune",
    "plywood shop Sus Gaon Pune",
    "plywood Sus Pashan Road",
    "CenturyPly distributor Pune",
    "ArchidPly supplier Pune",
    "Greenply wholesale Pune",
    "Royale Touche laminates Pune",
    "BWP marine plywood Pune",
    "firewall plywood Pune",
    "calibrated plywood Pune",
    "laminates supplier Baner Wakad",
    "hardware supplier Hinjewadi Pune",
    "timber supplier Pune",
    "interior solutions Sus Gaon",
    "carpentry contractor Pune",
    "wholesale building materials Pune",
  ],
  authors: [{ name: "Rakesh Patil, PLYDOTCOM" }],
  creator: "PLYDOTCOM",
  publisher: "PLYDOTCOM",
  alternates: {
    canonical: BUSINESS.canonicalUrl,
  },
  openGraph: {
    title: "PLYDOTCOM — Wholesale Plywood & Interior Solutions, Pune",
    description:
      "Wholesale Plywood, Hardware, Laminates, Veneers & Interior Solutions in Sus Gaon, Pune. Authorised distributor of CenturyPly, ArchidPly, Greenply & Royale Touche.",
    url: BUSINESS.canonicalUrl,
    siteName: "PLYDOTCOM",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/assets/aistudio/file_00000000f38c82118b091ee25a335375_a48a552e.png",
        width: 1200,
        height: 630,
        alt: "PLYDOTCOM Wholesale Plywood & Interior Solutions Pune Logo",
      },
      {
        url: "/assets/aistudio/IMG-20261102-WA0031_ffcea62b.jpg",
        width: 1080,
        height: 1080,
        alt: "PLYDOTCOM Authorised Distributor CenturyPly ArchidPly Greenply Royale Touche",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PLYDOTCOM — Wholesale Plywood & Interior Solutions, Pune",
    description:
      "Wholesale Plywood, Hardware, Laminates, Veneers & Interior Solutions in Sus Gaon, Pune. Authorised distributor of CenturyPly, ArchidPly, Greenply & Royale Touche.",
    images: ["/assets/aistudio/file_00000000f38c82118b091ee25a335375_a48a552e.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Sus Gaon, Pune, Maharashtra, India",
    "geo.position": "18.5529;73.7547",
    ICBM: "18.5529, 73.7547",
    "business:contact_data:street_address": "No. 48/11/2, Shop No. 1/2 Tapkir Wasti, Near Shetty Garage, Sus-Pashan Road, Sus Gaon",
    "business:contact_data:locality": "Pune",
    "business:contact_data:region": "Maharashtra",
    "business:contact_data:postal_code": "411021",
    "business:contact_data:country_name": "India",
    "business:contact_data:email": BUSINESS.email,
    "business:contact_data:phone_number": "+918087962121",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Enhanced GEO & AEO Structured Data Graph (Schema.org)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HomeAndConstructionBusiness", "WholesaleStore"],
        "@id": `${BUSINESS.canonicalUrl}/#business`,
        name: BUSINESS.name,
        legalName: "PLYDOTCOM Wholesale Plywood & Interior Solutions",
        alternateName: [
          "PLYDOTCOM Pune",
          "Ply Dot Com",
          "प्लाय डॉट कॉम",
          "दर्जेदार प्लायवूड म्हणजे प्लाय डॉट कॉम",
        ],
        description:
          "Wholesale Plywood, Laminates, Hardware, Doors, Timber, BTC Wood and Complete Interior Solutions in Sus Gaon, Pune. Authorised distributor for CenturyPly, ArchidPly, Greenply, and Royale Touche.",
        url: BUSINESS.canonicalUrl,
        logo: `${BUSINESS.canonicalUrl}/assets/aistudio/file_00000000f38c82118b091ee25a335375_a48a552e.png`,
        image: [
          `${BUSINESS.canonicalUrl}/assets/aistudio/file_00000000f38c82118b091ee25a335375_a48a552e.png`,
          `${BUSINESS.canonicalUrl}/assets/aistudio/IMG-20261102-WA0031_ffcea62b.jpg`,
          `${BUSINESS.canonicalUrl}/assets/aistudio/IMG-20261102-WA0032_080ab9b1.jpg`,
          `${BUSINESS.canonicalUrl}/assets/aistudio/IMG-20261102-WA0030_a5d5e7ac.jpg`,
        ],
        telephone: "+918087962121",
        email: BUSINESS.email,
        priceRange: "₹₹ - Wholesale Trade Rates",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI, NEFT, RTGS, Net Banking, Cheque",
        founder: {
          "@type": "Person",
          name: BUSINESS.founder.name,
          jobTitle: BUSINESS.founder.designation,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "No. 48/11/2, Shop No. 1/2 Tapkir Wasti, Near Shetty Garage, Sus-Pashan Road, Sus Gaon",
          addressLocality: "Pune",
          postalCode: "411021",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 18.5529,
          longitude: 73.7547,
        },
        hasMap: "https://maps.google.com/?q=18.5529,73.7547",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "20:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "10:00",
            closes: "18:00",
          },
        ],
        areaServed: [
          { "@type": "AdministrativeArea", name: "Sus Gaon, Pune" },
          { "@type": "AdministrativeArea", name: "Pashan, Pune" },
          { "@type": "AdministrativeArea", name: "Baner, Pune" },
          { "@type": "AdministrativeArea", name: "Wakad, Pimpri-Chinchwad" },
          { "@type": "AdministrativeArea", name: "Hinjewadi, Pune" },
          { "@type": "AdministrativeArea", name: "Aundh, Pune" },
          { "@type": "AdministrativeArea", name: "Kothrud, Pune" },
          { "@type": "AdministrativeArea", name: "Bavdhan, Pune" },
          { "@type": "AdministrativeArea", name: "Pune District, Maharashtra" },
        ],
        brand: BUSINESS.brands.map((b) => ({
          "@type": "Brand",
          name: b.name,
        })),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-8087962121",
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Marathi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-8805621111",
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Marathi"],
          },
        ],
        knowsAbout: [
          "BWP Marine Plywood IS:710",
          "MR Commercial Plywood IS:303",
          "Firewall Fire Retardant Technology",
          "ViroKill Anti-Viral Technology",
          "Calibrated Plywood & Block Boards",
          "Decorative Laminates & Veneers",
          "Architectural Hardware & Hinges",
          "Timber & BTC Wood",
          "Turnkey Interior Carpentry Solutions",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${BUSINESS.canonicalUrl}/#website`,
        url: BUSINESS.canonicalUrl,
        name: "PLYDOTCOM",
        description:
          "Wholesale Plywood & Interior Solutions in Sus Gaon, Pune.",
        publisher: {
          "@id": `${BUSINESS.canonicalUrl}/#business`,
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-[#FAF8F5] text-[#0B2B33]" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
