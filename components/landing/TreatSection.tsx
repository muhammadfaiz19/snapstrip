// language: TSX · file: components/landing/TreatSection.tsx · runtime: Next.js App Router (React 19), browser
// *Section "traktir creator" - se-tipe dgn section lain (Testimonials / FAQ / CTA):
//   header centered (h2 + span primary italic + subtitle), papan felt #F3EFFF
//   berbintik, dua note terpin (copy+nominal & QRIS), tag clay di sekitarnya.
// *QRIS via QrisCard (variant card) - nominal (field 54) langsung kebawa saat scan.
// *Motion dihormati kalau user minta prefers-reduced-motion (pola `calm`).
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiCheck, FiCoffee } from 'react-icons/fi';
import { QrisCard } from '@/components/treat/QrisCard';
import { TreatAmountPicker } from '@/components/treat/TreatAmountPicker';
import { ClayTag, PushPin, type ClayTagSpec } from '@/components/landing/CTASection';

const ease = [0.22, 1, 0.36, 1] as const;

/** Tag clay - palet sama dgn CTA (brand ungu/pink + kuning playful). */
const TAGS: readonly ClayTagSpec[] = [
  { text: 'Gratis selamanya', color: '#7C3AED', rotate: -6 },
  { text: 'Nominal bebas', color: '#EC4899', rotate: 5 },
  { text: 'Kopi dulu, foto kemudian', color: '#F2C230', rotate: -4 },
];

/** Posisi tag absolut di papan - hanya xl+ (di bawah xl: baris statis di bawah note). */
const TAG_SLOTS = [
  { left: '5%', top: '13%' },
  // Zona kosong di atas QR card (card mulai y≈100 dari atas papan) - jangan
  // dipasang di kanan-tengah: QR-nya ke-scan dari layar, tag boleh dekat
  // tepi tapi tidak boleh menutup sel QR.
  { right: '5%', top: '5%' },
  { left: '9%', bottom: '11%' },
] as const;

/** Permukaan note kertas - gradien & bayangan identik dgn note CTA (DRY visual). */
const PAPER_STYLE: React.CSSProperties = {
  background: 'linear-gradient(165deg, #FFFFFF 0%, #FCFBFF 58%, #F4F2FB 100%)',
  boxShadow:
    'inset 0 0 0 0.5px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.85), 0 20px 40px rgba(50,45,70,0.16), 0 6px 14px rgba(50,45,70,0.1), inset 0 -14px 20px -16px rgba(0,0,0,0.12)',
};

export const TreatSection = () => {
  const reduced = useReducedMotion();
  const calm = !!reduced;
  const [thanked, setThanked] = useState(false);
  const [amount, setAmount] = useState<number | null>(null);

  return (
    <section id="traktir" className="py-24 sm:py-32 px-6 bg-white relative overflow-hidden">
      {/* Ambient glow - nyambungin warna brand dr section FAQ sebelumnya */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header - pola sama dgn section Testimonials, FAQ & CTA */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <motion.h2
            initial={calm ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease }}
            className="text-4xl sm:text-5xl font-black font-jakarta text-neutral-900 leading-[1.1] tracking-tight"
          >
            Traktir, <span className="text-primary italic">Yuk!</span>
          </motion.h2>
          <motion.p
            initial={calm ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.1 }}
            className="mt-4 text-neutral-500 leading-relaxed font-medium text-sm sm:text-base"
          >
            SnapStrip gratis selamanya. Kalau strip kamu makin aesthetic, kasih kopi gue
            biar server tetap nyala &amp; fitur baru terus rilis.
          </motion.p>
        </div>

        {/* Papan felt - tekstur titik ungu + inset shadow (konsisten dgn testimoni/CTA) */}
        <motion.div
          initial={calm ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[44px]"
          style={{
            boxSizing: 'border-box',
            border: '1px solid rgba(124,58,237,0.14)',
            backgroundColor: '#F3EFFF',
            backgroundImage: 'radial-gradient(rgba(124,58,237,0.16) 1px, transparent 1.3px)',
            backgroundSize: '13px 13px',
            boxShadow:
              'inset 0 2px 0 rgba(255,255,255,0.9), inset 0 -40px 70px -60px rgba(91,33,182,0.6), 0 30px 60px -45px rgba(91,33,182,0.4)',
          }}
        >
          <div className="relative px-5 py-14 sm:px-10 sm:py-20">
            {/* Tag clay absolut - hanya layar lebar (di bawah itu: baris statis) */}
            {TAGS.map((spec, i) => (
              <motion.div
                key={spec.text}
                aria-hidden
                initial={calm ? false : { opacity: 0, scale: 0.75, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 150, damping: 14, delay: 0.35 + i * 0.12 }}
                whileHover={calm ? undefined : { y: -4, rotate: spec.rotate * 0.4 }}
                className="absolute z-10 hidden xl:block"
                style={TAG_SLOTS[i]}
              >
                <ClayTag spec={spec} />
              </motion.div>
            ))}

            <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14 items-center">
              {/* Note kiri: copy + nominal + CTA */}
              <motion.div
                initial={calm ? false : { opacity: 0, y: 26, scale: 1.05 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: 'spring', stiffness: 140, damping: 16 }}
                whileHover={calm ? undefined : { y: -4 }}
                className="relative w-full"
              >
                <div className="relative" style={{ transform: 'rotate(-1.5deg)' }}>
                  <PushPin color="#7C3AED" />

                  <div
                    className="relative rounded-[22px] px-6 pt-10 pb-8 sm:px-8 sm:pt-12 sm:pb-10"
                    style={PAPER_STYLE}
                  >
                    {/* Chip eyebrow - pola chip CTA */}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/[0.07] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-primary sm:text-[11px]">
                      <FiCoffee className="h-3.5 w-3.5" aria-hidden />
                      Support the creator
                    </span>

                    <h3 className="mt-4 text-xl font-black font-jakarta leading-tight tracking-tight text-neutral-900 sm:text-2xl">
                      Server Nyala, Fitur Terus Rilis.
                    </h3>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-500">
                      Pilih nominal di bawah - QRIS-nya ikut ke-update real-time, jadi
                      tinggal scan. Atau skip dulu, gue tetep seneng kamu mampir.
                    </p>

                    <div className="mt-6">
                      <TreatAmountPicker amount={amount} onChange={setAmount} />
                    </div>

                    <div className="mt-6 min-h-[56px]">
                      <AnimatePresence mode="wait">
                        {!thanked ? (
                          <motion.button
                            key="cta"
                            type="button"
                            initial={calm ? false : { opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={calm ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                            onClick={() => setThanked(true)}
                            className="w-full h-14 rounded-full bg-primary text-white font-bold text-sm sm:text-base shadow-xl shadow-primary/30 hover:bg-primary-dark hover:shadow-primary/40 active:scale-[0.98] transition-all"
                          >
                            Udah Traktir, Kasih Tau Gue!
                          </motion.button>
                        ) : (
                          <motion.div
                            key="thanks"
                            initial={calm ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ type: 'spring', damping: 18, stiffness: 260 }}
                            className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-primary/5 border border-primary/15 px-5 py-3.5"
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
                </div>
              </motion.div>

              {/* Note kanan: QRIS terpin di papan */}
              <motion.div
                initial={calm ? false : { opacity: 0, y: 24, scale: 1.05 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', stiffness: 140, damping: 16, delay: 0.12 }}
                whileHover={calm ? undefined : { y: -4 }}
                className="relative mx-auto w-full max-w-[340px]"
              >
                <div className="relative" style={{ transform: 'rotate(2deg)' }}>
                  <PushPin color="#EC4899" />

                  <QrisCard amount={amount} onAmountChange={setAmount} variant="card" />

                  <p className="mt-3 text-center text-xs font-medium text-neutral-500">
                    GoPay · OVO · DANA · ShopeePay · m-banking
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Tag clay versi layar kecil - baris di bawah note */}
            <div className="relative mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-7 xl:hidden">
              {TAGS.map((spec) => (
                <ClayTag key={spec.text} spec={spec} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};