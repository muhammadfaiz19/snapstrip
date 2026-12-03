// language: TSX · file: components/landing/CTASection.tsx - runtime: Next.js App Router (client component)
// *CTA ber-gaya papan felt ala Testimonials + kartu clay ala FAQ: note kertas
// *putih terpinned push pin di tengah papan ungu berbintik, tag clay bubble
// *di sekitarnya, chip 3 langkah nyambung ke HowItWorks. Motion dihormati
// *kalau user minta prefers-reduced-motion.
"use client";

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { FiArrowRight, FiChevronRight, FiUpload, FiSliders, FiDownload } from 'react-icons/fi';
import { shade, hexAlpha } from '@/lib/color';

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const CHIPS = [
  { label: 'Unggah', Icon: FiUpload },
  { label: 'Style', Icon: FiSliders },
  { label: 'Unduh', Icon: FiDownload },
] as const;

export interface ClayTagSpec {
  text: string;
  color: string;
  rotate: number;
}

/** Tag clay - ungu/pink dulu (brand), kuning biar playful (sama dgn palet pin). */
const TAGS: readonly ClayTagSpec[] = [
  { text: '100% gratis', color: '#7C3AED', rotate: -6 },
  { text: 'Tanpa watermark', color: '#EC4899', rotate: 5 },
  { text: 'Foto aman di HP', color: '#F2C230', rotate: -4 },
];

/** Posisi tag absolut di papan - hanya xl+ (lebar tempat note tidak menabrak
 *  slot; di bawah xl pakai baris statis di bawah note). */
const TAG_SLOTS = [
  { left: '5%', top: '13%' },
  { right: '6%', top: '26%' },
  { left: '9%', bottom: '11%' },
] as const;

/* ------------------------------------------------------------------ */
/* Ornamen clay                                                        */
/* ------------------------------------------------------------------ */

/** Push pin - kepala clay gradasi + jarum baja masuk ke kertas.
 *  Exported: dipakai juga oleh TreatSection. id gradient di-suffix warna karena
 *  dua pin di halaman yang sama = dua <defs>; id sama bikin pin kedua "mewarisi"
 *  gradient pin pertama (browser ambil match pertama). */
export const PushPin: React.FC<{ color: string }> = ({ color }) => {
  const dark = shade(color, -34);
  const light = shade(color, 42);
  const gid = `ssPin${color.replace('#', '')}`;
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[-22px] z-10 -translate-x-1/2"
      style={{ filter: 'drop-shadow(0 6px 8px rgba(35, 25, 45, 0.3))' }}
    >
      <svg width={34} height={46} viewBox="0 0 34 46" fill="none">
        <defs>
          <linearGradient id={`${gid}Head`} x1="7" y1="1" x2="27" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor={light} />
            <stop offset="0.55" stopColor={color} />
            <stop offset="1" stopColor={dark} />
          </linearGradient>
          <linearGradient id={`${gid}Needle`} x1="17" y1="22" x2="17" y2="45" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="0.5" stopColor="#B5B9C0" />
            <stop offset="1" stopColor="#6A6E75" />
          </linearGradient>
        </defs>
        {/* jarum - menembus permukaan kertas */}
        <path d="M17 23 L17 44" stroke={`url(#${gid}Needle)`} strokeWidth={2.4} strokeLinecap="round" />
        {/* leher */}
        <rect x={14.6} y={19} width={4.8} height={6} rx={2.2} fill={dark} />
        {/* kepala */}
        <circle cx={17} cy={12} r={9.5} fill={`url(#${gid}Head)`} />
        <circle cx={13.6} cy={8.6} r={3.1} fill="#FFFFFF" fillOpacity={0.55} />
      </svg>
    </span>
  );
};

/** Tag clay: punggung blob berekor (ala BubbleBack FAQ) + wajah putih. */
export const ClayTag: React.FC<{ spec: ClayTagSpec }> = ({ spec }) => {
  const dark = shade(spec.color, -18);
  const light = shade(spec.color, 16);
  return (
    <span className="relative inline-block" style={{ transform: `rotate(${spec.rotate}deg)` }}>
      {/* punggung clay - blob organik di belakang wajah */}
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: '-18% -10% -22% -12%',
          borderRadius: '44% 52% 46% 50% / 50% 44% 54% 48%',
          background: `radial-gradient(ellipse 60% 50% at 30% 25%, ${light} 0%, transparent 60%), linear-gradient(150deg, ${light} 0%, ${spec.color} 45%, ${dark} 100%)`,
          boxShadow: `0 10px 20px ${hexAlpha(dark, 0.3)}, inset 0 2px 4px rgba(255,255,255,0.35)`,
        }}
      />
      {/* ekor bubble */}
      <span
        aria-hidden
        style={{
          position: 'absolute',
          left: '14%',
          bottom: '-26%',
          width: '26%',
          height: '42%',
          borderRadius: '40% 60% 70% 30% / 50% 40% 60% 50%',
          background: `linear-gradient(200deg, ${spec.color} 0%, ${dark} 100%)`,
          transform: 'rotate(-16deg)',
          boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.2)',
        }}
      />
      {/* wajah clay putih */}
      <span
        className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-black tracking-tight text-neutral-900"
        style={{
          boxShadow:
            '0 12px 24px rgba(50,45,70,0.16), 0 3px 8px rgba(50,45,70,0.1), inset 0 2px 3px rgba(255,255,255,0.95), inset 0 -3px 6px rgba(80,70,100,0.08)',
        }}
      >
        <span
          aria-hidden
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: spec.color,
            boxShadow: `0 2px 4px ${hexAlpha(dark, 0.5)}`,
          }}
        />
        {spec.text}
      </span>
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export const CTASection = () => {
  const reduced = useReducedMotion();
  const calm = !!reduced;

  return (
    <section id="cta" className="py-24 sm:py-32 px-6 relative overflow-hidden">
      {/* Ambient glow - nyambungin glow HowItWorks sebelumnya */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header - pola sama dgn section Testimonials & FAQ */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <motion.h2
            initial={calm ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease }}
            className="text-4xl sm:text-5xl font-black font-jakarta text-neutral-900 leading-[1.1] tracking-tight"
          >
            Siap Bikin <span className="text-primary italic">Strip Pertamamu?</span>
          </motion.h2>
          <motion.p
            initial={calm ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.1 }}
            className="mt-4 text-neutral-500 leading-relaxed font-medium text-sm sm:text-base"
          >
            Tempelkan idemu di papan ini - buka studio, klik, selesai dalam hitungan detik.
          </motion.p>
        </div>

        {/* Papan felt - tekstur titik ungu + inset shadow (konsisten dgn testimoni) */}
        <motion.div
          initial={calm ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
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
            {/* Tag clay absolut - hanya di layar lebar (di bawah itu: baris statis) */}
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

            {/* Note kertas terpinned - pusat CTA */}
            <motion.div
              initial={calm ? false : { opacity: 0, y: 26, scale: 1.05 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 140, damping: 16 }}
              whileHover={calm ? undefined : { y: -4 }}
              className="relative mx-auto w-full max-w-xl"
            >
              <div className="relative" style={{ transform: 'rotate(-1.5deg)' }}>
                <PushPin color="#7C3AED" />

                <div
                  className="relative rounded-[22px] px-6 pt-10 pb-8 text-center sm:px-10 sm:pt-12 sm:pb-10"
                  style={{
                    background: 'linear-gradient(165deg, #FFFFFF 0%, #FCFBFF 58%, #F4F2FB 100%)',
                    boxShadow:
                      'inset 0 0 0 0.5px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.85), 0 20px 40px rgba(50,45,70,0.16), 0 6px 14px rgba(50,45,70,0.1), inset 0 -14px 20px -16px rgba(0,0,0,0.12)',
                  }}
                >
                  {/* Chip 3 langkah - nyambung ke section HowItWorks */}
                  <div className="mb-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                    {CHIPS.map((chip, i) => (
                      <React.Fragment key={chip.label}>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/[0.07] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-primary sm:text-[11px]">
                          <chip.Icon className="h-3.5 w-3.5" aria-hidden />
                          {chip.label}
                        </span>
                        {i < CHIPS.length - 1 && (
                          <FiChevronRight className="h-3.5 w-3.5 text-neutral-300" aria-hidden />
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <h3 className="text-2xl font-black font-jakarta leading-tight tracking-tight text-neutral-900 sm:text-4xl">
                    Mulai Bikin SnapStrip Kamu.
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm font-medium leading-relaxed text-neutral-500 sm:text-base">
                    Semua layout, filter, dan bingkai gratis selamanya. Proses kilat,
                    hasil memuaskan - tinggal unduh dan pamerkan.
                  </p>

                  <div className="mt-7">
                    <Link href="/studio">
                      <Button
                        variant="primary"
                        size="lg"
                        className="group/btn h-14 w-full rounded-full px-9 text-base shadow-xl shadow-primary/30 hover:shadow-primary/40 sm:w-auto sm:px-11 sm:text-lg"
                      >
                        Buka Studio Sekarang
                        <FiArrowRight
                          className="ml-2 h-5 w-5 transition-all group-hover/btn:translate-x-1"
                          aria-hidden
                        />
                      </Button>
                    </Link>
                  </div>

                  <p className="mt-4 text-[11px] font-bold tracking-wide text-neutral-400 sm:text-xs">
                    Tanpa akun · Tanpa install · Foto tidak pernah diupload
                  </p>
                </div>
              </div>
            </motion.div>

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