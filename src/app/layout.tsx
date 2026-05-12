import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const ogImage =
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80";

export const metadata: Metadata = {
  metadataBase: new URL("https://parc-export.com"),
  title: "Rachat de Flottes de Transport & Camions | Parc Export",
  description:
    "Parc Export rachète vos flottes de véhicules utilitaires et tracteurs routiers directement, sans intermédiaire. Offre ferme sous 48h pour 10 à 50 unités. Contactez-nous.",
  keywords: [
    "rachat parc véhicules",
    "reprise flotte transport",
    "vente camions occasion",
    "achat tracteurs routiers",
    "cession parc utilitaires France",
  ],
  openGraph: {
    title: "Rachat de Flottes de Transport & Camions | Parc Export",
    description:
      "Parc Export rachète vos flottes de véhicules utilitaires et tracteurs routiers directement, sans intermédiaire. Offre ferme sous 48h pour 10 à 50 unités. Contactez-nous.",
    type: "website",
    locale: "fr_FR",
    url: "https://parc-export.com",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Parc Export" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rachat de Flottes de Transport & Camions | Parc Export",
    description:
      "Parc Export rachète vos flottes de véhicules utilitaires et tracteurs routiers directement, sans intermédiaire. Offre ferme sous 48h pour 10 à 50 unités.",
    images: [ogImage],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Parc Export",
  description: "Reprise directe de parcs de véhicules de transport",
  url: "https://parc-export.com",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    availableLanguage: ["French", "English", "Polish"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${bebasNeue.variable} min-h-screen`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
