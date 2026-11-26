import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const BASE_URL = "https://parc-export.com";
const OG_IMAGE =
  "https://images.unsplash.com/photo-1695222833131-54ee679ae8e5?auto=format&fit=crop&w=1200&q=80";
const TITLE = "Parc Export | We buy used trucks across Europe for export";
const DESCRIPTION =
  "Direct buyer of used tractor units from European fleets, lessors and liquidators. Volvo, Scania, DAF, MAN, Mercedes-Benz, Renault Trucks, 2018+, Euro 6. Exported to our own showrooms in Jordan, Syria, Saudi Arabia and Egypt.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: TITLE, template: "%s | Parc Export" },
  description: DESCRIPTION,
  keywords: [
    "sell used trucks",
    "used tractor units buyer",
    "truck fleet buyer Europe",
    "sell truck fleet",
    "truck export Middle East",
    "used Volvo FH buyer",
    "used Scania R buyer",
    "fleet remarketing",
    "truck liquidation buyer",
  ],
  alternates: { canonical: BASE_URL },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: BASE_URL,
    siteName: "Parc Export",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Parc Export" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Parc Export",
  url: BASE_URL,
  email: "contact@parc-export.com",
  telephone: "+48 692 608 308",
  description: DESCRIPTION,
  areaServed: ["Europe", "Jordan", "Syria", "Saudi Arabia", "Egypt"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="min-h-screen font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
