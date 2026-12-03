// language: TS · file: app/manifest.ts · runtime: Next.js App Router metadata route
// *Web app manifest — instalable feel (standalone) + theme warna brand.
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SnapStrip — Bikin Foto Strip Aesthetic Online",
    short_name: "SnapStrip",
    description:
      "Photobooth online gratis: bikin foto strip aesthetic langsung dari browser.",
    id: "/",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fafafa",
    theme_color: "#7C3AED",
    icons: [
      {
        src: "/favicon.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}