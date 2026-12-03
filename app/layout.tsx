import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PreLoader } from "@/components/PreLoader";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const SITE_URL = "https://snapstrip.empaiss.my.id";

/** Structured data - rich result eligibility (WebApplication / WebSite / Organization). */
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#webapp`,
      name: "SnapStrip",
      alternateName: "SnapStrip Studio",
      url: SITE_URL,
      description:
        "Photobooth online gratis untuk membuat foto strip aesthetic langsung dari browser: pilih layout, ambil foto, tambah filter dan bingkai, lalu unduh.",
      applicationCategory: "DesignApplication",
      operatingSystem: "Any",
      browserRequirements: "Browser modern dengan dukungan kamera (HTTPS)",
      inLanguage: "id",
      offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
      author: {
        "@type": "Person",
        name: "Muhammad Faiz",
        url: "https://empaiss.my.id/",
      },
      publisher: { "@type": "Organization", name: "SnapStrip" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "SnapStrip",
      inLanguage: "id",
      publisher: {
        "@type": "Person",
        name: "Muhammad Faiz",
        url: "https://empaiss.my.id/",
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "SnapStrip",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      sameAs: [
        "https://www.instagram.com/empaiss_",
        "https://www.tiktok.com/@empaisssssss",
        "https://github.com/muhammadfaiz19",
        "https://empaiss.my.id/",
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SnapStrip - Bikin Foto Strip Aesthetic Online Gratis",
    template: "%s | SnapStrip",
  },
  description:
    "Photobooth online gratis untuk bikin foto strip aesthetic langsung dari browser - pilih layout, ambil foto, tambah filter, langsung unduh. Tanpa aplikasi, tanpa ribet.",
  applicationName: "SnapStrip",
  authors: [{ name: "Muhammad Faiz", url: "https://empaiss.my.id/" }],
  keywords: [
    "photostrip",
    "photobooth",
    "photobooth online",
    "photobooth online gratis",
    "bikin foto strip",
    "foto strip aesthetic",
    "pembuat photostrip",
    "studio foto online",
    "snapstrip",
    "empaiss",
  ],
  creator: "Muhammad Faiz",
  publisher: "Muhammad Faiz",
  category: "design",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "SnapStrip - Bikin Foto Strip Aesthetic Online Gratis",
    description:
      "Photobooth online gratis: foto bareng, pilih layout & filter, langsung jadi photostrip aesthetic. Tanpa aplikasi, tanpa ribet.",
    url: SITE_URL,
    siteName: "SnapStrip",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SnapStrip - bikin foto strip aesthetic online gratis",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SnapStrip - Bikin Foto Strip Aesthetic Online Gratis",
    description:
      "Photobooth online gratis: foto bareng, pilih layout & filter, langsung jadi photostrip aesthetic.",
    images: ["/og-image.png"],
    creator: "@empaiss_",
  },
  icons: {
    icon: [
      { url: "/favicon.png?v=3", type: "image/png" },
      { url: "/favicon.ico?v=3", type: "image/x-icon" },
    ],
    shortcut: "/favicon.png?v=3",
    apple: "/logo.png?v=3",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7C3AED",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bangers&family=Pacifico&family=Press+Start+2P&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className={`${jakarta.variable} antialiased`}>
        <PreLoader />
        {children}
      </body>
    </html>
  );
}