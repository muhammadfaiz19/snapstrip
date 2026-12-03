// language: TS · file: app/sitemap.ts · runtime: Next.js App Router metadata route
// *sitemap.xml — 2 URL yang diindek (halaman umum /result disengkalikan:
// *isinya butuh sesi studio, kosong saat diakses langsung).
import type { MetadataRoute } from "next";

const BASE = "https://snapstrip.empaiss.my.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: BASE,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE}/studio`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}