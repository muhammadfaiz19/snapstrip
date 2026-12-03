// language: TSX · file: app/result/layout.tsx · runtime: Next.js App Router (server component)
// *Metadata khusus /result — noindex: isinya hanya ada setelah sesi studio
// *selesai (state di browser), jadi halaman kosong bagi crawler.
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hasil Strip Kamu",
  description:
    "Unduh dan bagikan photostrip aesthetic buatanmu dari SnapStrip.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/result" },
};

export default function ResultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}