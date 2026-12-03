// language: TSX · file: components/landing/TreatSection.tsx · runtime: Next.js App Router (React 19), browser
// *Section "traktir creator" — clean & simpel tapi ada motion + layout kreatif:
//   2 kolom asimetris, QRIS melayang lembut dengan halo gradien, reveal stagger saat scroll.
// *QRIS via QrisCard (variant card) — nominal (field 54) langsung kebawa saat scan.
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiCoffee, FiHeart } from 'react-icons/fi';
import { QrisCard } from '@/components/treat/QrisCard';
import { TreatAmountPicker } from '@/components/treat/TreatAmountPicker';

const ease = [0.22, 1, 0.36, 1] as const;

export const TreatSection = () => {
  const [thanked, setThanked] = useState(false);
  const [amount, setAmount] = useState<number | null>(null);

  return (
    <section id="traktir" className="relative py-32 px-6 bg-neutral-50 overflow-hidden">
      <div className="relative max-w-4xl mx-auto grid md:grid-cols-[1.05fr_0.95fr] gap-12 md:gap-16 items-center">
        {/* Kolom kiri: copy + nominal */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] border border-primary/15"
          >
            <FiCoffee className="w-4 h-4" /> Support the creator
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.05 }}
            className="mt-5 text-3xl sm:text-5xl font-black font-jakarta text-neutral-900 leading-[1.08] tracking-tight"
          >
            Traktir, <span className="text-primary italic">Yuk!</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.1 }}
            className="mt-4 text-neutral-500 leading-relaxed font-medium text-sm sm:text-base"
          >
            SnapStrip gratis selamanya. Kalau strip kamu makin aesthetic, kasih kopi gue
            biar server tetap nyala &amp; fitur baru terus rilis.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.15 }}
            className="mt-7"
          >
            <TreatAmountPicker amount={amount} onChange={setAmount} />
          </motion.div>

          <div className="mt-7 min-h-[56px]">
            <AnimatePresence mode="wait">
              {!thanked ? (
                <motion.button
                  key="cta"
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  onClick={() => setThanked(true)}
                  className="w-full sm:w-auto h-14 px-8 rounded-2xl bg-primary text-white font-bold text-sm sm:text-base shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all"
                >
                  Udah Traktir, Kasih Tau Gue!
                </motion.button>
              ) : (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', damping: 18, stiffness: 260 }}
                  className="w-full sm:w-auto inline-flex items-center gap-2.5 rounded-2xl bg-primary/5 border border-primary/15 px-5 py-3.5"
                >
                  <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                    <FiCheck className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm font-medium text-neutral-700">Makasih banyak!</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Kolom kanan: QRIS melayang + halo gradien */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: 6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 3 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', damping: 16, stiffness: 170, delay: 0.15 }}
          whileHover={{ rotate: 0, scale: 1.02 }}
          className="relative mx-auto w-full max-w-[320px]"
        >
          {/* Halo lembut (solid, tanpa gradasi) */}
          <div className="absolute -inset-4 bg-primary/10 rounded-[36px] blur-2xl opacity-60" />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative rounded-[32px] bg-white p-4 ring-1 ring-neutral-200 shadow-xl"
          >
            <div className="absolute -top-3 -right-3 rotate-6 bg-neutral-900 text-white text-[10px] font-black uppercase tracking-[0.18em] px-3 py-2 rounded-xl shadow-lg z-10 inline-flex items-center gap-1.5">
              <FiHeart className="w-3 h-3 text-accent" /> Scan Me
            </div>

            <QrisCard amount={amount} onAmountChange={setAmount} variant="card" />

            <p className="mt-3 text-center text-xs font-medium text-neutral-500">
              GoPay · OVO · DANA · ShopeePay · m-banking
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};