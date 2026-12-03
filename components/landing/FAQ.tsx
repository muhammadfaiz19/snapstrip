// language: TSX · file: components/landing/FAQ.tsx - runtime: Next.js App Router (client component)
// *FAQ kartu speech-bubble ala ClayFAQ - punggung clay berwarna per item,
// *lonceng clay yang berayun saat kartu dibuka, sweep cahaya di wajah kartu,
// *dan kartu miring dikit biar playful. Grid 1 kolom (mobile) -> 2 kolom (lg).
// *Aksesibel: tiap item = <button aria-expanded> + region ber-aria-labelledby.
// *Semua motion dimatikan kalau user minta prefers-reduced-motion.
"use client";

import React, { useId, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

interface FaqItem {
  q: string;
  a: React.ReactNode;
}

const FAQS: readonly FaqItem[] = [
  {
    q: 'Apakah SnapStrip benar-benar gratis?',
    a: 'Ya, 100% gratis. Semua layout, filter, dan bingkai bisa dipakai tanpa biaya. Kalau kamu suka, ada opsi traktir creator di halaman ini - tapi sama sekali tidak wajib.',
  },
  {
    q: 'Apakah foto saya disimpan di server?',
    a: (
      <>
        Tidak. Semua foto diproses langsung di browser kamu dan tidak pernah diupload ke
        server kami. Foto hanya ada di perangkatmu sampai kamu sendiri yang mengunduhnya.
      </>
    ),
  },
  {
    q: 'Apakah hasilnya ada watermark?',
    a: 'Tidak ada watermark sama sekali. Hasil strip bersih, resolusi tinggi, dan siap kamu cetak atau bagikan ke media sosial.',
  },
  {
    q: 'Format download-nya apa saja?',
    a: 'Hasil diunduh sebagai gambar PNG beresolusi tinggi - cocok untuk dicetak maupun diunggah ke Instagram Story, TikTok, atau Twitter tanpa pecah.',
  },
  {
    q: 'Bisa dipakai di HP atau harus laptop?',
    a: (
      <>
        Bisa di HP maupun desktop. Di HP kamu bisa unggah foto dari galeri atau langsung
        pakai kamera depan. Di desktop, tersedia mode webcam untuk sensasi booth asli.
        Semua tombol dibuat nyaman untuk layar sentuh.
      </>
    ),
  },
  {
    q: 'Perlu install aplikasi atau daftar akun?',
    a: 'Tidak perlu keduanya. SnapStrip jalan penuh di browser - tanpa unduh aplikasi, tanpa bikin akun. Buka, kreasi, unduh, selesai.',
  },
];

/** Aksen per kartu - brand ungu/pink dulu, lalu pendukung dari palet site. */
const ACCENTS = ['#7C3AED', '#EC4899', '#A78BFA', '#38BDF8', '#FB923C', '#34D399'] as const;

/** Kemiringan + offset tiap kartu (cycle tiap 4) - dipertahankan dari desain asli. */
const LAYOUT = [
  { rotate: -4.5, faceRotate: 2.5, offsetX: -10, bubbleRotate: -6 },
  { rotate: 3.5, faceRotate: -2, offsetX: 14, bubbleRotate: 4 },
  { rotate: -2.5, faceRotate: 1.5, offsetX: -6, bubbleRotate: -3 },
  { rotate: 2, faceRotate: -1, offsetX: 8, bubbleRotate: 2.5 },
] as const;

const TEXT_COLOR = 'var(--color-neutral-900)';
const MUTED_COLOR = 'var(--color-neutral-600)';

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Warna utils                                                         */
/* ------------------------------------------------------------------ */

function shade(hex: string, amount: number): string {
  const raw = hex.replace('#', '');
  const full = raw.length === 3 ? raw.split('').map((c) => c + c).join('') : raw.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return hex;
  const clamp = (v: number) => Math.max(0, Math.min(255, v));
  const r = clamp((num >> 16 & 255) + amount);
  const g = clamp((num >> 8 & 255) + amount);
  const b = clamp((num & 255) + amount);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

function hexAlpha(hex: string, alpha: number): string {
  const raw = hex.replace('#', '');
  const full = raw.length === 3 ? raw.split('').map((c) => c + c).join('') : raw.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return hex;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ------------------------------------------------------------------ */
/* Keyframes (sekali render, dimatikan utk reduced-motion)             */
/* ------------------------------------------------------------------ */

const KEYFRAMES = `
@keyframes SnapStripBellSwing {
  0%, 100% { transform: rotate(0deg); }
  18% { transform: rotate(16deg); }
  40% { transform: rotate(-14deg); }
  62% { transform: rotate(10deg); }
  82% { transform: rotate(-8deg); }
}
@keyframes SnapStripFaceSweep {
  0% { transform: translate(8%, -10%); opacity: 0.5; }
  18% { transform: translate(-6%, -4%); opacity: 0.9; }
  40% { transform: translate(14%, -12%); opacity: 0.7; }
  62% { transform: translate(-2%, -6%); opacity: 0.85; }
  82% { transform: translate(10%, -10%); opacity: 0.65; }
  100% { transform: translate(8%, -10%); opacity: 0.5; }
}
@media (prefers-reduced-motion: reduce) {
  .snapstrip-bell-active { animation: none !important; }
  .snapstrip-face-sweep { animation: none !important; }
}
`;

/* ------------------------------------------------------------------ */
/* Clay bell (SVG - gradien clay, tanpa asset eksternal)               */
/* ------------------------------------------------------------------ */

const ClayBell: React.FC<{ color: string; active: boolean; uid: string }> = ({
  color,
  active,
  uid,
}) => {
  const dark = shade(color, -34);
  const light = shade(color, 42);
  const bodyId = `ss-bell-body-${uid}`;
  const shineId = `ss-bell-shine-${uid}`;
  return (
    <span
      aria-hidden
      className={active ? 'snapstrip-bell-active' : undefined}
      style={{
        position: 'absolute',
        top: -22,
        right: -6,
        width: 44,
        height: 44,
        zIndex: 2,
        pointerEvents: 'none',
        transformOrigin: '50% 18%',
        filter: 'drop-shadow(0 6px 8px rgba(35, 25, 45, 0.28))',
        animation: active
          ? 'SnapStripBellSwing 1.05s cubic-bezier(0.4, 0.12, 0.2, 1) infinite'
          : 'none',
      }}
    >
      <svg width={44} height={44} viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id={bodyId} x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor={light} />
            <stop offset="0.55" stopColor={color} />
            <stop offset="1" stopColor={dark} />
          </linearGradient>
          <radialGradient
            id={shineId}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(18 16) rotate(45) scale(16)"
          >
            <stop stopColor="#fff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* gagang atas */}
        <circle cx="24" cy="8.5" r="4.4" fill={dark} />
        <rect x="22.3" y="9.5" width="3.4" height="6" rx="1.7" fill={dark} />
        {/* badan lonceng */}
        <path
          d="M24 14.2c-7.3 0-12.6 5.5-12.6 13.4v5.6c0 2.2-.9 4.3-2.5 5.9l-1.3 1.3c-.9.9-.3 2.5 1 2.5h30.8c1.3 0 1.9-1.6 1-2.5l-1.3-1.3c-1.6-1.6-2.5-3.7-2.5-5.9v-5.6c0-7.9-5.3-13.4-12.6-13.4z"
          fill={`url(#${bodyId})`}
        />
        <path
          d="M24 14.2c-7.3 0-12.6 5.5-12.6 13.4v5.6c0 2.2-.9 4.3-2.5 5.9l-1.3 1.3c-.9.9-.3 2.5 1 2.5h30.8c1.3 0 1.9-1.6 1-2.5l-1.3-1.3c-1.6-1.6-2.5-3.7-2.5-5.9v-5.6c0-7.9-5.3-13.4-12.6-13.4z"
          fill={`url(#${shineId})`}
          style={{ mixBlendMode: 'soft-light' }}
        />
        {/* rim bawah + pentolan */}
        <path d="M11 39.2h26" stroke="#fff" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="24" cy="43.6" rx="4.6" ry="3.6" fill={dark} />
        <ellipse cx="22.4" cy="42.8" rx="1.8" ry="1.3" fill="#fff" fillOpacity="0.35" />
      </svg>
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Punggung clay (speech bubble blob di belakang kartu)                */
/* ------------------------------------------------------------------ */

const BubbleBack: React.FC<{ color: string; rotate: number }> = ({ color, rotate }) => {
  const dark = shade(color, -18);
  const light = shade(color, 16);
  return (
    <span
      aria-hidden
      style={{
        position: 'absolute',
        inset: '-10% -8% -18% -12%',
        zIndex: 0,
        transform: `rotate(${rotate}deg)`,
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '42% 48% 44% 50% / 48% 42% 50% 46%',
          background: `radial-gradient(ellipse 60% 50% at 30% 25%, ${light} 0%, transparent 60%), linear-gradient(150deg, ${light} 0%, ${color} 45%, ${dark} 100%)`,
          boxShadow: `0 18px 36px ${hexAlpha(dark, 0.35)}, inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -4px 8px ${hexAlpha(dark, 0.25)}`,
        }}
      />
      {/* ekor bubble */}
      <span
        style={{
          position: 'absolute',
          left: '8%',
          bottom: '-2%',
          width: '28%',
          height: '32%',
          borderRadius: '40% 60% 70% 30% / 50% 40% 60% 50%',
          background: `linear-gradient(200deg, ${color} 0%, ${dark} 100%)`,
          transform: 'rotate(-18deg)',
          boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.2)',
        }}
      />
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export const FAQ = () => {
  // null = semua tertutup. Hanya satu yang terbuka sekaligus.
  const [open, setOpen] = useState<number | null>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const calm = !!reduced;
  const rawId = useId();
  const scope = `faq${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <section id="faq" className="py-24 sm:py-32 px-6 bg-neutral-50 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <style>{KEYFRAMES}</style>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-14 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease }}
            className="text-4xl sm:text-5xl font-black font-jakarta text-neutral-900 leading-[1.1] tracking-tight"
          >
            Masih <span className="text-primary italic">Penasaran?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.1 }}
            className="mt-4 text-neutral-500 leading-relaxed font-medium text-sm sm:text-base"
          >
            Ketuk kartunya - jawaban keluar, loncengnya berbunyi.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-12 justify-items-center items-start">
          {FAQS.map((item, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            const pos = LAYOUT[i % LAYOUT.length];
            const isOpen = open === i;
            const isHover = hovered === i;
            const lift = !calm && (isOpen || isHover);
            const buttonId = `${scope}-button-${i}`;
            const panelId = `${scope}-panel-${i}`;
            const uid = `${scope}-${i}`;

            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease, delay: (i % 2) * 0.06 }}
                className="relative w-full max-w-[340px]"
                style={{
                  marginLeft: pos.offsetX,
                  transform: `rotate(${pos.rotate}deg) translateY(${lift ? -4 : 0}px)`,
                  transition: calm
                    ? 'none'
                    : 'transform 0.3s cubic-bezier(0.34, 1.4, 0.64, 1)',
                  zIndex: isOpen ? 3 : 1,
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <BubbleBack color={accent} rotate={pos.bubbleRotate} />

                {/* Wajah kartu - gradien clay putih + inner highlight */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    borderRadius: 36,
                    minHeight: isOpen ? undefined : 116,
                    background: `linear-gradient(165deg, ${shade('#FFFFFF', 8)} 0%, #FFFFFF 55%, ${shade('#FFFFFF', -6)} 100%)`,
                    transform: `rotate(${pos.faceRotate}deg)`,
                    boxShadow: isOpen
                      ? `0 20px 40px rgba(50,45,70,0.2), 0 6px 14px rgba(50,45,70,0.12), inset 0 2px 3px rgba(255,255,255,0.9), inset 0 -3px 6px rgba(80,70,100,0.08)`
                      : `0 16px 32px rgba(50,45,70,0.16), 0 4px 10px rgba(50,45,70,0.1), inset 0 2px 3px rgba(255,255,255,0.9), inset 0 -3px 6px rgba(80,70,100,0.08)`,
                    transition: 'box-shadow 0.25s ease',
                    overflow: 'visible',
                  }}
                >
                  {/* Sweep cahaya saat kartu terbuka */}
                  {isOpen && (
                    <span
                      aria-hidden
                      className="snapstrip-face-sweep"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 36,
                        overflow: 'hidden',
                        pointerEvents: 'none',
                        zIndex: 0,
                        animation: 'SnapStripFaceSweep 1.05s cubic-bezier(0.4, 0.12, 0.2, 1) infinite',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          top: -30,
                          right: -40,
                          width: '75%',
                          height: '90%',
                          borderRadius: '50%',
                          background: `radial-gradient(ellipse 70% 55% at 70% 18%, ${hexAlpha(shade(accent, 50), 0.6)} 0%, ${hexAlpha(accent, 0.32)} 38%, transparent 70%)`,
                          mixBlendMode: 'soft-light',
                        }}
                      />
                    </span>
                  )}

                  <ClayBell color={accent} active={isOpen} uid={uid} />

                  <h3 style={{ position: 'relative', zIndex: 1, margin: 0 }}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      id={buttonId}
                      className="flex w-full items-start justify-between gap-4 text-left px-6 pt-7 pb-4"
                    >
                      <span
                        className="flex-1 text-base font-bold tracking-tight leading-snug"
                        style={{ color: isOpen ? accent : TEXT_COLOR }}
                      >
                        {item.q}
                      </span>
                      <span
                        aria-hidden
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] text-lg font-bold leading-none text-white"
                        style={{
                          background: isOpen ? accent : hexAlpha(accent, 0.16),
                          color: isOpen ? '#fff' : accent,
                          boxShadow: isOpen ? `0 4px 10px ${hexAlpha(accent, 0.4)}` : 'none',
                          transition: 'background 0.2s ease, color 0.2s ease',
                        }}
                      >
                        {isOpen ? '\u2212' : '+'}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="overflow-hidden"
                        style={{ position: 'relative', zIndex: 1 }}
                      >
                        <p
                          className="px-6 pb-6 text-sm leading-relaxed font-medium"
                          style={{
                            margin: 0,
                            paddingTop: 12,
                            borderTop: `1px solid ${hexAlpha(accent, 0.22)}`,
                            color: MUTED_COLOR,
                          }}
                        >
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};