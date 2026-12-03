import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PreLoader } from "@/components/PreLoader";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://snapstrip.empaiss.my.id"),
  title: "SnapStrip | Bikin Foto Strip Aesthetic Online",
  description: "Snap It. Style It. Strip It. Web app untuk membuat photostrip aesthetic langsung dari browser. Dibuat oleh Muhammad Faiz (empaiss).",
  authors: [{ name: "Muhammad Faiz", url: "https://empaiss.my.id/" }],
  keywords: ["photostrip", "photobooth online", "aesthetic", "empaiss", "snapstrip", "bikin foto strip"],
  creator: "Muhammad Faiz",
  publisher: "Muhammad Faiz",
  openGraph: {
    title: "SnapStrip | Bikin Foto Strip Aesthetic Online",
    description: "Web app untuk membuat photostrip aesthetic langsung dari browser. Tanpa aplikasi, tanpa ribet.",
    url: "https://snapstrip.empaiss.my.id",
    siteName: "SnapStrip",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SnapStrip - Bikin Foto Strip Aesthetic Online",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SnapStrip | Bikin Foto Strip Aesthetic Online",
    description: "Web app untuk membuat photostrip aesthetic langsung dari browser.",
    images: ["/og-image.png"],
    creator: "@empaiss_",
  },
  icons: {
    icon: [
      { url: "/favicon.png?v=2", type: "image/png" },
      { url: "/favicon.ico?v=2", type: "image/x-icon" },
    ],
    shortcut: "/favicon.png?v=2",
    apple: "/logo.png?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Bangers&family=Pacifico&family=Press+Start+2P&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${jakarta.variable} antialiased`}>
        <PreLoader />
        {children}
      </body>
    </html>
  );
}
