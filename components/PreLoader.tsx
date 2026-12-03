// language: TSX · file: components/PreLoader.tsx · runtime: Next.js App Router (React 19), browser
// *Preloader full-screen: strip utuh di tengah + 4 foto mengelilingi, terbang masuk staggered (rotate),
//   judul italic serif di bawah, lalu exit blur(8px) + overlay slide ke atas.
// *Port mekanik dari Framer "Pre Loader": enter 1.8s ease [.8,.2,.2,.8], exit 1s [.96,-.02,.38,1.01].
// *Judul = wordmark brand (font-jakarta 800 + titik ungu) + tagline uppercase,
//   biar branding kelihatan sejak layar pertama.
// *Aset WebP (ringan): strip.webp (utuh) + frame-{1..4}.webp (crop) dari hasil-download-gambar-snapstrip.
// *Preloader di-render sejak SSR (visible awal true) → overlay menutupi halaman di paint pertama, tanpa blink.
// *Jalan tiap full page load (SPA navigation tidak reload → tidak mengganggu), hormati reduced-motion.
"use client";

import * as React from 'react';
import { motion } from 'framer-motion';

interface PreloaderFrame {
  x: number;
  y: number;
  rotation: number;
  enterY: number;
  delay: number;
}

/** Frame tengah = strip utuh (foto asli, tidak dipotong). */
const STRIP = { x: 50, y: 48, rotation: -2, enterY: 520, delay: 0 };

/** 4 foto mengelilingi strip tengah (x/y % of viewport). */
const FRAMES: PreloaderFrame[] = [
  { x: 20, y: 24, rotation: -12, enterY: 460, delay: 0.15 },
  { x: 80, y: 22, rotation: 11, enterY: 460, delay: 0.3 },
  { x: 21, y: 74, rotation: 9, enterY: 380, delay: 0.45 },
  { x: 79, y: 76, rotation: -10, enterY: 380, delay: 0.6 },
];

const ENTER_EASE = [0.8, 0.2, 0.2, 0.8] as const;
const EXIT_EASE = [0.96, -0.02, 0.38, 1.01] as const;

const EXIT_DELAY_MS = 3800;
const UNMOUNT_MS = EXIT_DELAY_MS + 1200;

export function PreLoader() {
  const [visible, setVisible] = React.useState(true);
  const [exiting, setExiting] = React.useState(false);

  React.useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reduced-motion: langsung lepas overlay (jangan tinggalkan preloader statis menutupi halaman).
    if (reduce) {
      setVisible(false);
      return;
    }

    // Preloader sudah ikut ter-render sejak HTML pertama (SSR) → tidak ada blink konten utama.
    document.body.style.overflow = 'hidden';

    const exitTimer = window.setTimeout(() => setExiting(true), EXIT_DELAY_MS);
    const unmountTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = '';
    }, UNMOUNT_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = '';
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      data-preloader
      role="status"
      aria-label="Memuat SnapStrip"
      className="fixed inset-0 z-[100] bg-white overflow-hidden"
      initial={{ y: 0 }}
      animate={exiting ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 1, ease: EXIT_EASE }}
    >
      {/* Content group: exit = blur + fade (lalu overlay slide di lapisan atas) */}
      <motion.div
        className="absolute inset-0"
        animate={exiting ? { filter: 'blur(8px)', opacity: 0 } : { filter: 'blur(0px)', opacity: 1 }}
        transition={{ duration: 1, ease: EXIT_EASE }}
      >
        {/* Strip utuh di tengah - terbang dari bawah */}
        <div
          data-preloader-strip=""
          style={{
            position: 'absolute',
            left: `${STRIP.x}%`,
            top: `${STRIP.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <motion.img
            src="/preloader/strip.webp"
            alt=""
            draggable={false}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            initial={{ y: STRIP.enterY, opacity: 0.001, rotate: STRIP.rotation }}
            animate={{ y: 0, opacity: 1, rotate: STRIP.rotation }}
            transition={{ duration: 1.8, ease: ENTER_EASE, delay: STRIP.delay }}
          />
        </div>

        {/* 4 foto mengelilingi - terbang dari bawah, staggered */}
        {FRAMES.map((frame, i) => (
          <div
            key={i}
            data-preloader-frame=""
            style={{
              position: 'absolute',
              left: `${frame.x}%`,
              top: `${frame.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <motion.img
              src={`/preloader/frame-${i + 1}.webp`}
              alt=""
              draggable={false}
              loading="eager"
              decoding="async"
              initial={{ y: frame.enterY, opacity: 0.001, rotate: frame.rotation }}
              animate={{ y: 0, opacity: 1, rotate: frame.rotation }}
              transition={{ duration: 1.8, ease: ENTER_EASE, delay: frame.delay }}
            />
          </div>
        ))}

        {/* Wordmark brand + tagline (font sistem - sama persis kayak navbar) di bawah strip */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '88%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <motion.p
            data-preloader-title=""
            initial={{ y: 600, opacity: 0.001 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.8, ease: ENTER_EASE, delay: 1.3 }}
            className="select-none text-neutral-900 text-center"
          >
            <span className="block whitespace-nowrap">
              SnapStrip<span className="text-primary">.</span>
            </span>
            <span data-preloader-tagline="" className="block whitespace-nowrap">
              Photobooth Online · Gratis
            </span>
          </motion.p>
        </div>
      </motion.div>

      <style>{`
        [data-preloader] [data-preloader-strip] {
          height: 60vh;
          z-index: 2;
        }
        [data-preloader] [data-preloader-strip] img {
          display: block;
          height: 100%;
          width: auto;
          border-radius: 12px;
          box-shadow: 0 12px 44px 4px rgba(0, 0, 0, 0.22);
          user-select: none;
        }
        [data-preloader] [data-preloader-frame] {
          width: 200px;
          height: 133px;
          z-index: 1;
        }
        [data-preloader] [data-preloader-frame] img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 10px;
          box-shadow: 0 4px 16px 2px rgba(0, 0, 0, 0.15);
          user-select: none;
        }
        [data-preloader] [data-preloader-title] {
          /* Font brand sendiri (Plus Jakarta Sans via --font-jakarta) - branding
             konsisten sama navbar & OG, bukan serif warisan template. */
          font-family: var(--font-jakarta), system-ui, sans-serif;
          font-weight: 800;
          font-style: normal;
          font-size: 40px;
          letter-spacing: -0.03em;
          line-height: 1;
          z-index: 3;
        }
        [data-preloader] [data-preloader-tagline] {
          font-family: var(--font-jakarta), system-ui, sans-serif;
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          text-indent: 0.3em; /* kompensasi tracking supaya optically center */
          color: #A1A1AA;
          margin-top: 12px;
        }
        @media (max-width: 640px) {
          [data-preloader] [data-preloader-strip] { height: 44vh; }
          [data-preloader] [data-preloader-frame] { width: 112px; height: 75px; }
          [data-preloader] [data-preloader-frame] img { border-radius: 8px; }
          [data-preloader] [data-preloader-title] { font-size: 28px; }
          [data-preloader] [data-preloader-tagline] { font-size: 9px; margin-top: 8px; }
        }
      `}</style>
    </motion.div>
  );
}