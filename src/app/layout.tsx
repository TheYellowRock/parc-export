import type { Metadata } from "next";
import { Bebas_Neue, Instrument_Serif, Inter } from "next/font/google";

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

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const BASE_URL = "https://parc-export.com";
const OG_IMAGE =
  "https://images.unsplash.com/photo-1695222833131-54ee679ae8e5?auto=format&fit=crop&w=1200&q=80";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Parc Export — Rachat de flottes poids lourds | Offre ferme sous 72h",
    template: "%s | Parc Export",
  },

  description:
    "Parc Export achète directement les flottes de poids lourds aux transporteurs français. Tracteurs routiers, porteurs, bennes — offre ferme sous 72h, enlèvement sous 2 semaines. Zéro intermédiaire.",

  keywords: [
    "rachat flotte camions",
    "rachat poids lourds",
    "cession parc poids lourds",
    "reprise flotte transport",
    "achat tracteurs routiers",
    "vente camions occasion transporteur",
    "rachat semi-remorque",
    "reprise véhicules poids lourds France",
    "acheteur direct camions",
    "cession flotte transporteur",
    "rachat camions Volvo Scania DAF MAN",
    "vente flotte poids lourds",
    "reprise parc véhicules",
    "achat camions occasion entreprise",
  ],

  authors: [{ name: "Parc Export" }],
  creator: "Parc Export",
  publisher: "Parc Export",

  alternates: {
    canonical: BASE_URL,
  },

  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: BASE_URL,
    siteName: "Parc Export",
    title: "Parc Export — Rachat de flottes poids lourds | Offre ferme sous 72h",
    description:
      "Acheteur direct de flottes de poids lourds en France. Tracteurs, porteurs, bennes — offre ferme sous 72h, enlèvement sous 2 semaines, zéro intermédiaire.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Parc Export — Rachat de flottes poids lourds",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Parc Export — Rachat de flottes poids lourds",
    description:
      "Acheteur direct de flottes de poids lourds en France. Offre ferme sous 72h, enlèvement sous 2 semaines, zéro intermédiaire.",
    images: [OG_IMAGE],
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
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Parc Export",
      url: BASE_URL,
      description:
        "Acheteur direct de flottes de poids lourds pour transporteurs français. Offre ferme sous 72h, enlèvement sous 2 semaines.",
      email: "contact@parc-export.com",
      areaServed: {
        "@type": "Country",
        name: "France",
      },
      knowsAbout: [
        "Tracteurs routiers",
        "Poids lourds",
        "Reprise de flottes de transport",
        "Porteurs frigorifiques",
        "Camions-bennes",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Parc Export",
      publisher: { "@id": `${BASE_URL}/#organization` },
      inLanguage: "fr-FR",
    },
    {
      "@type": "Service",
      "@id": `${BASE_URL}/#service`,
      name: "Rachat de flottes poids lourds",
      provider: { "@id": `${BASE_URL}/#organization` },
      serviceType: "Rachat de véhicules industriels",
      description:
        "Rachat direct de flottes de poids lourds (tracteurs routiers, porteurs, bennes) pour transporteurs français. À partir de 3 unités. Offre sous 72h. Enlèvement sous 2 semaines.",
      areaServed: {
        "@type": "Country",
        name: "France",
      },
      offers: {
        "@type": "Offer",
        description:
          "Rachat de véhicules poids lourds d'occasion : Volvo, Scania, DAF, Mercedes-Benz, MAN, Renault Trucks. Lot minimum 3 unités.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body
        className={`${inter.variable} ${bebasNeue.variable} ${instrumentSerif.variable} min-h-screen`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
