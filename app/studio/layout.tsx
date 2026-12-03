// language: TSX · file: app/studio/layout.tsx · runtime: Next.js App Router (server component)
// *Metadata khusus /studio — page-nya client component (CameraProvider) jadi
// *metadata di-export dari layout wrapper agar judul & deskripsi berbeda per halaman.
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio — Photobooth Online dari Browser",
  description:
    "Ambil foto langsung dari kamera, pilih layout strip, filter, bingkai, dan teks — lalu unduh photostrip aesthetic. Gratis, tanpa install.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/studio" },
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}