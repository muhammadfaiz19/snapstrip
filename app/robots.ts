// language: TS · file: app/robots.ts · runtime: Next.js App Router metadata route
// *robots.txt dinamis — index semuanya kecuali /result (halaman state-dependent,
// *kosong tanpa sesi studio jadi tidak ada nilai bagi crawler).
import type { MetadataRoute } from "next";

const BASE = "https://snapstrip.empaiss.my.id";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/result"],
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}