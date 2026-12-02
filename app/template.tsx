// language: TSX · file: app/template.tsx · runtime: Next.js App Router (React 19), browser
// *Template App Router REMOUNT tiap navigasi route → dipakai sebagai transisi masuk halaman.
// *Tanpa ini, pindah route (landing ↔ studio ↔ result) swap instan = keras & "ngagetin";
// *dengan fade + lift 350ms perpindahannya lembut. (Exit tidak perlu: halaman lama tetap
// *terlihat sampai halaman baru selesai fade-in di atasnya.)
"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}