// language: TSX · file: components/landing/FeatureCards.tsx - runtime: Next.js App Router (client component)
// *Section "Kenapa SnapStrip" - kartu sticky note warna-warni dipin di papan,
// *gaya & bentuk sama dgn kartu testimoni: serat kertas asli, push pin clay
// *di atas, sudut bawah terangkat (curl), miring dikit per kartu. Primitif
// *paper/pin diambil dari components/landing/stickynote (DRY dgn testimoni).
// *Grid 1 -> 2 (md) -> 3 (lg). Motion dihormati utk prefers-reduced-motion.
"use client";

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiUpload, FiCamera, FiLayout, FiZap, FiDownload, FiShare2 } from 'react-icons/fi';
import { shade } from '@/lib/color';
import {
  PAPER,
  PIN_SIZE,
  liftedCorner,
  paperEdges,
  paperSurface,
  pinAnchor,
  pushPinParts,
} from './stickynote';

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  /** Warna kertas sticky note - pastel harmonis dgn brand (palet testimoni). */
  paper: string;
}

const FEATURES: readonly Feature[] = [
  {
    icon: <FiUpload className="w-7 h-7" />,
    title: 'Unggah Banyak Foto',
    description: 'Drag & drop atau pilih banyak foto sekaligus dari galeri perangkatmu dengan mudah.',
    paper: '#BEE3FF',
  },
  {
    icon: <FiCamera className="w-7 h-7" />,
    title: 'Mode Photobooth',
    description: 'Ambil foto langsung dengan webcam. Rasakan getaran photobooth asli di browser.',
    paper: '#D9CCFF',
  },
  {
    icon: <FiLayout className="w-7 h-7" />,
    title: 'Bingkai Aesthetic',
    description: 'Pilihan bingkai yang terus bertambah: minimalis, retro, hingga pola lucu yang unik.',
    paper: '#FFB9D2',
  },
  {
    icon: <FiZap className="w-7 h-7" />,
    title: 'Filter Profesional',
    description: 'Ciptakan nuansa sinematik atau vintage dalam satu klik dengan teknologi filter modern.',
    paper: '#FFC2B0',
  },
  {
    icon: <FiDownload className="w-7 h-7" />,
    title: 'Hasil Kualitas HD',
    description: 'Unduh hasil kreasimu dalam resolusi tinggi yang siap untuk dicetak atau dipajang.',
    paper: '#BFF0D9',
  },
  {
    icon: <FiShare2 className="w-7 h-7" />,
    title: 'Siap Untuk Sosmed',
    description: 'Format yang sempurna untuk dibagikan ke Instagram Story, TikTok, atau Twitter.',
    paper: '#FFE98A',
  },
];

/** Warna push pin - rotasi brand (ungu/pink) + kuning biar tetap playful. */
const PIN_COLORS = ['#7C3AED', '#EC4899', '#F2C230'] as const;

/** Kemiringan tiap kartu (cycle tiap 4) - playful, sama dgn testimoni. */
const TILT = [-3.5, 2.8, -2, 3.2, -2.6, 2.2] as const;

const padTop = Math.max(26, Math.round(pinAnchor() + PIN_SIZE * 0.55));
const padding = 26;

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export const FeatureCards = () => {
  const reduced = useReducedMotion();
  const calm = !!reduced;
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-24 sm:py-32 px-6 bg-white relative overflow-hidden">
      {/* Ambient glow - nyambungin warna brand kayak section testimoni/FAQ */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] h-72 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative background text */}
      <div className="absolute top-40 left-0 text-[15rem] font-black text-neutral-50/50 select-none pointer-events-none -translate-x-1/2 rotate-90 uppercase tracking-tighter">
        Kenapa
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header - pola sama dgn section Testimonials & FAQ */}
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <motion.h2
            initial={calm ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease }}
            className="text-4xl sm:text-5xl font-black font-jakarta text-neutral-900 leading-[1.1] tracking-tight"
          >
            Kenapa <span className="text-primary italic">SnapStrip?</span>
          </motion.h2>
          <motion.p
            initial={calm ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.1 }}
            className="mt-4 text-neutral-500 leading-relaxed font-medium text-sm sm:text-base"
          >
            Enam alasan kenapa kreator memilih SnapStrip - semuanya jalan di
            browser kamu, gratis tanpa batas.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 justify-items-center items-start">
          {FEATURES.map((feature, i) => {
            const tilt = TILT[i % TILT.length];
            const isHover = hovered === i;
            const pinColor = PIN_COLORS[i % PIN_COLORS.length];
            const surface = paperSurface(feature.paper, PAPER);

            return (
              <motion.div
                key={feature.title}
                initial={calm ? false : { opacity: 0, scale: 1.16 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 230,
                  damping: 19,
                  delay: (i % 3) * 0.09,
                }}
                className="relative w-full max-w-[330px]"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Note - persis bentuk kartu testimoni: paper + curl + pin */}
                <div style={{ position: 'relative', transform: `rotate(${tilt}deg)` }}>
                  <span aria-hidden style={liftedCorner('left', 55, isHover)} />
                  <span aria-hidden style={liftedCorner('right', 55, isHover)} />

                  <div
                    style={{
                      position: 'relative',
                      borderRadius: 16,
                      padding: `${padTop}px ${padding}px ${padding}px`,
                      ...surface,
                      boxShadow: paperEdges(55, isHover),
                      transition: calm
                        ? 'none'
                        : 'box-shadow 0.25s ease, transform 0.25s ease',
                      transform: !calm && isHover ? 'translateY(-6px)' : 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 14,
                      color: '#171717',
                    }}
                  >
                    {/* Ikon clay - gradasi warna kertas (turunan gelap dgn shade) */}
                    <span
                      aria-hidden
                      className="flex w-14 h-14 items-center justify-center text-neutral-900"
                      style={{
                        borderRadius: '42% 58% 55% 45% / 52% 44% 56% 48%',
                        background: `radial-gradient(circle at 34% 28%, rgba(255,255,255,0.85) 0%, transparent 55%), linear-gradient(150deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.25) 45%, ${shade(feature.paper, -18)} 130%)`,
                        boxShadow: `0 6px 12px rgba(0,0,0,0.14), inset 0 2px 4px rgba(255,255,255,0.6), inset 0 -3px 6px rgba(0,0,0,0.1)`,
                        transition: 'transform 0.3s cubic-bezier(0.34, 1.4, 0.64, 1)',
                        transform: !calm && isHover ? 'rotate(-8deg) scale(1.06)' : 'none',
                      }}
                    >
                      {feature.icon}
                    </span>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <h3
                        style={{
                          margin: 0,
                          fontSize: 19,
                          fontWeight: 800,
                          lineHeight: 1.25,
                          letterSpacing: '-0.02em',
                          color: isHover && !calm ? '#7C3AED' : '#171717',
                          transition: 'color 0.2s ease',
                        }}
                      >
                        {feature.title}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: 14,
                          lineHeight: 1.55,
                          fontWeight: 500,
                          color: 'rgba(23,23,23,0.66)',
                        }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {/* Push pin clay - kepala gradasi + jarum masuk kertas */}
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: pinAnchor(),
                      width: 0,
                      height: 0,
                      pointerEvents: 'none',
                    }}
                  >
                    {pushPinParts(pinColor).map((part, k) => (
                      <span key={k} style={part} />
                    ))}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};