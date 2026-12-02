// language: TSX · file: components/treat/TreatPrompt.tsx · runtime: Next.js App Router (React 19), browser
// *Prompt traktir compact untuk halaman result — muncul setelah user download/share strip.
// *QRIS thumbnail -> modal scan (Esc + klik backdrop untuk tutup), micro-interaction thank-you.
// *Posisi dikontrol parent via `isOpen`; state thanked & modal dipegang komponen ini.
"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FiCheck, FiCoffee, FiX } from 'react-icons/fi';
import { QRIS_SRC, QRIS_ALT } from '@/lib/treat';

interface TreatPromptProps {
  isOpen: boolean;
}

export const TreatPrompt = ({ isOpen }: TreatPromptProps) => {
  const [thanked, setThanked] = useState(false);
  const [showQR, setShowQR] = useState(false);

  // Esc untuk nutup modal scan
  useEffect(() => {
    if (!showQR) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowQR(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showQR]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ type: 'spring', damping: 20, stiffness: 220 }}
            className="mt-6 rounded-3xl border border-primary/15 bg-linear-to-br from-primary/5 to-accent/5 p-4 sm:p-5 text-left"
          >
            <div className="flex items-start gap-4">
              {/* Thumbnail QRIS — klik untuk buka modal scan */}
              <button
                type="button"
                onClick={() => setShowQR(true)}
                aria-label="Buka QRIS untuk scan"
                className="shrink-0 w-16 sm:w-20 rounded-2xl bg-white p-1.5 ring-1 ring-neutral-200 shadow-md hover:ring-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                <Image
                  src={QRIS_SRC}
                  alt={QRIS_ALT}
                  width={1136}
                  height={1600}
                  unoptimized
                  className="w-full h-auto rounded-xl"
                />
              </button>

              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-primary">
                  <FiCoffee className="w-3 h-3" /> Traktir creator
                </span>
                <p className="mt-1.5 text-sm font-medium text-neutral-600 leading-relaxed">
                  Strip kamu jadi? ☕ Kalau suka, traktir kopi gue — bantu server tetap
                  nyala &amp; fitur baru terus rilis.
                </p>
              </div>
            </div>

            {/* Aksi */}
            {!thanked ? (
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowQR(true)}
                  className="h-11 px-5 rounded-xl bg-neutral-900 text-white text-sm font-bold hover:bg-primary transition-colors shadow-lg shadow-primary/20"
                >
                  Scan QRIS
                </button>
                <button
                  type="button"
                  onClick={() => setThanked(true)}
                  className="h-11 px-5 rounded-xl bg-white text-neutral-600 text-sm font-bold ring-1 ring-neutral-200 hover:text-primary hover:ring-primary/30 transition-colors"
                >
                  Udah Traktir! 🎉
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', damping: 18, stiffness: 260 }}
                className="mt-4 flex items-center gap-2.5 rounded-xl bg-white/80 px-3.5 py-2.5 ring-1 ring-primary/10"
              >
                <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
                  <FiCheck className="w-3 h-3" />
                </span>
                <p className="text-sm font-medium text-neutral-600">
                  Makasih banyak! 🥹 Duitnya gue buat ngopi.
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal scan QRIS */}
      <AnimatePresence>
        {showQR && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQR(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', damping: 22, stiffness: 280 }}
              role="dialog"
              aria-modal="true"
              aria-label="QRIS SnapStrip"
              className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,380px)] rounded-[32px] bg-white p-5 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-primary">
                  <FiCoffee className="w-3.5 h-3.5" /> Traktir SnapStrip
                </span>
                <button
                  type="button"
                  onClick={() => setShowQR(false)}
                  aria-label="Tutup"
                  className="p-2 -m-2 text-neutral-400 hover:text-neutral-900 transition-colors"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-3xl bg-linear-to-br from-primary/8 to-accent/8 p-3 ring-1 ring-neutral-200">
                <Image
                  src={QRIS_SRC}
                  alt={QRIS_ALT}
                  width={1136}
                  height={1600}
                  unoptimized
                  className="w-full h-auto rounded-2xl bg-white shadow-lg"
                />
              </div>

              <p className="mt-4 text-center text-xs font-medium text-neutral-500 leading-relaxed">
                Scan pakai GoPay · OVO · DANA · ShopeePay · m-banking apa aja.
                <br />
                <span className="text-neutral-400">
                  Di HP? Simpen gambarnya, terus scan dari device lain.
                </span>
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};