// language: TSX · file: components/treat/TreatPrompt.tsx · runtime: Next.js App Router (React 19), browser
// *Prompt traktir compact untuk halaman result — muncul setelah user download/share strip.
// *Thumbnail QRIS (variant thumb) → lightbox QrisCard: diperbesar, pilih nominal (field 54,
// *langsung segitu saat scan), unduh PNG. Esc + backdrop untuk tutup (dihandle QrisCard).
// *Posisi dikontrol parent via `isOpen`; state thanked & amount dipegang komponen ini.
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiCoffee } from 'react-icons/fi';
import { QrisCard } from '@/components/treat/QrisCard';

interface TreatPromptProps {
  isOpen: boolean;
}

export const TreatPrompt = ({ isOpen }: TreatPromptProps) => {
  const [thanked, setThanked] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [amount, setAmount] = useState<number | null>(null);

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
              {/* Thumbnail QRIS — klik untuk buka lightbox (perbesar + unduh + nominal) */}
              <QrisCard
                amount={amount}
                onAmountChange={setAmount}
                variant="thumb"
                open={showQR}
                onOpenChange={setShowQR}
              />

              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-primary">
                  <FiCoffee className="w-3 h-3" /> Traktir creator
                </span>
                <p className="mt-1.5 text-sm font-medium text-neutral-600 leading-relaxed">
                  Strip kamu jadi? ☕ Kalau suka, traktir kopi gue — bantu server tetap
                  nyala &amp; fitur baru terus rilis.
                </p>
                <p className="mt-1 text-[11px] font-bold text-neutral-400">
                  Pilih nominal → pas discan langsung segitu.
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
                  <FiCheck className="w-3.5 h-3.5" />
                </span>
                <p className="text-sm font-medium text-neutral-600">
                  Makasih banyak! 🥹 Duitnya gue buat ngopi.
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};