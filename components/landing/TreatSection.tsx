// language: TSX · file: components/landing/TreatSection.tsx · runtime: Next.js App Router (React 19), browser
// *Section "traktir creator": kartu 2 kolom (copy + saran nominal | QRIS tilt), micro-interaction thank-you.
// *QRIS src: /qris.png (kartu cetak resmi 1136×1600, dipasang unoptimized biar QR tetap tajam).
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FiCheck, FiCoffee } from 'react-icons/fi';
import { TREAT_AMOUNTS, QRIS_SRC, QRIS_ALT } from '@/lib/treat';

export const TreatSection = () => {
  const [thanked, setThanked] = useState(false);

  return (
    <section id="traktir" className="relative py-24 sm:py-32 px-6 bg-neutral-50 overflow-hidden">
      {/* Soft orbs biar bg neutral-50 tidak datar */}
      <div className="absolute top-16 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative max-w-5xl mx-auto rounded-[40px] bg-white border border-neutral-100 shadow-[0_24px_60px_rgba(124,58,237,0.08)] p-8 sm:p-12 md:p-16 grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-14 items-center"
      >
        {/* Kolom kiri: narasi + saran nominal */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-2 text-xs font-black uppercase tracking-[0.16em]">
            <FiCoffee className="w-4 h-4" /> Support the creator
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-black font-jakarta text-neutral-900 leading-[1.1] tracking-tight">
            Gratis Selamanya, Tapi Kopi Gue Abis —{' '}
            <span className="text-primary">Traktir, Yuk!</span> ☕
          </h2>

          <p className="mt-5 text-neutral-600 leading-relaxed font-medium">
            SnapStrip tidak pernah dipungut biaya. Kalau strip kamu bikin feed makin
            aesthetic, scan QRIS di sebelah — sekecil apapun nominalnya, itu bantu gue
            biar server tetap nyala &amp; fitur baru terus rilis.
          </p>

          {/* Saran nominal — hiasan informatif, QRIS bebas isi berapa */}
          <div className="mt-7 flex flex-wrap gap-3">
            {TREAT_AMOUNTS.map((item) => (
              <div
                key={item.amount}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 transition-colors hover:border-primary/40 hover:bg-primary/5"
              >
                <div className="text-sm font-black text-neutral-900">{item.amount}</div>
                <div className="text-xs font-medium text-neutral-500">{item.treat}</div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-neutral-400 font-medium">
            Bebas mau berapa aja. QRIS-nya nggak ngejudge. 🙂
          </p>

          {/* Micro-interaction: feedback thank-you */}
          <div className="mt-8 min-h-[92px]">
            <AnimatePresence mode="wait">
              {!thanked ? (
                <motion.button
                  key="cta"
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  onClick={() => setThanked(true)}
                  className="h-13 px-7 py-3.5 rounded-2xl bg-neutral-900 text-white font-bold text-sm hover:bg-primary shadow-lg shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                >
                  Udah Traktir, Kasih Tau Gue! 🎉
                </motion.button>
              ) : (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', damping: 18, stiffness: 260 }}
                  className="flex items-start gap-3 rounded-2xl bg-primary/5 border border-primary/15 px-4 py-3.5"
                >
                  <span className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center">
                    <FiCheck className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm font-medium text-neutral-700 leading-relaxed">
                    Wah, makasih banyak! 🥹 Duitnya gue buat ngopi biar fitur berikutnya
                    cepet rilis.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Kolom kanan: QRIS tilt, lurus pas hover */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <motion.div
            initial={{ opacity: 0, rotate: 8, y: 16 }}
            whileInView={{ opacity: 1, rotate: 4, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, type: 'spring', damping: 16, stiffness: 180 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            className="group relative w-full max-w-[340px] rounded-[32px] bg-linear-to-br from-primary/8 to-accent/8 p-4 sm:p-5 ring-1 ring-neutral-200 shadow-xl"
          >
            {/* Badge "kartu kasir" */}
            <div className="absolute -top-3 -right-3 rotate-6 bg-neutral-900 text-white text-[10px] font-black uppercase tracking-[0.18em] px-3 py-2 rounded-xl shadow-lg">
              Scan Me
            </div>

            <Image
              src={QRIS_SRC}
              alt={QRIS_ALT}
              width={1136}
              height={1600}
              unoptimized
              className="w-full h-auto rounded-2xl shadow-lg bg-white"
              priority={false}
            />
          </motion.div>

          <p className="text-center md:text-right text-xs font-medium text-neutral-500">
            Scan pakai GoPay · OVO · DANA · ShopeePay · m-banking apa aja
          </p>
        </div>
      </motion.div>
    </section>
  );
};