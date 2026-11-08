import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BUSINESS } from "@/data/business";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#002F32",
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.canonicalUrl),
  title: {
    default: "PLYDOTCOM — Wholesale Plywood & Interior Solutions, Pune",
    template: "%s | PLYDOTCOM Pune",
  },
  description:
    "Wholesale Plywood, Hardware, Laminates, Veneers & Interior Solutions in Sus Gaon, Pune. Authorised distributor of CenturyPly, ArchidPly, Greenply & Royale Touche.",
  keywords: [
    "plywood wholesale Pune",
    "plywood supplier Pune",
    "plywood shop Pune",
    "laminates supplier Pune",
    "hardware supplier Pune",
    "timber supplier Pune",
    "interior solutions Pune",
    "plywood Sus Gaon Pune",
    "plywood Sus Pashan Road",
  ],
  authors: [{ name: "Rakesh Patil, PLYDOTCOM" }],
  creator: "PLYDOTCOM",
  publisher: "PLYDOTCOM",
  alternates: {
    canonical: BUSINESS.canonicalUrl,
  },
  openGraph: {
    title: "PLYDOTCOM — Wholesale Plywood & Interior Solutions",
    description:
      "Wholesale Plywood, Hardware, Laminates, Veneers & Interior Solutions in Sus Gaon, Pune. Authorised distributor of CenturyPly, ArchidPly, Greenply & Royale Touche.",
    url: BUSINESS.canonicalUrl,
    siteName: "PLYDOTCOM",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/assets/gallery/promotional-poster.svg",
        width: 1200,
        height: 630,
        alt: "PLYDOTCOM Wholesale Plywood & Interior Solutions Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PLYDOTCOM — Wholesale Plywood & Interior Solutions",
    description:
      "Wholesale Plywood, Hardware, Laminates, Veneers & Interior Solutions in Sus Gaon, Pune. Authorised distributor of CenturyPly, ArchidPly, Greenply & Royale Touche.",
    images: ["/assets/gallery/promotional-poster.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // LocalBusiness Structured Data JSON-LD (Section 10)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: BUSINESS.name,
    legalName: "PLYDOTCOM Wholesale Plywood & Interior Solutions",
    description:
      "Wholesale Plywood, Laminates, Hardware, Doors, Timber and Complete Interior Solutions in Sus Gaon, Pune.",
    url: BUSINESS.canonicalUrl,
    telephone: "+918087962121",
    email: BUSINESS.email,
    founder: {
      "@type": "Person",
      name: BUSINESS.founder.name,
      jobTitle: BUSINESS.founder.designation,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 48/11/2, Shop No. 1/2 Tapkir Wasti, Near Shetty Garage, Sus-Pashan Road, Sus Gaon",
      addressLocality: "Pune",
      postalCode: "411021",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    brand: BUSINESS.brands.map((b) => ({
      "@type": "Brand",
      name: b.name,
    })),
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-[#F8F5EF] text-[#1E2525]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
