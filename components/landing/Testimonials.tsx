// language: TSX · file: components/landing/Testimonials.tsx - runtime: Next.js App Router (client component)
// *Papan testimoni ala Pinfold - sticky note dengan push pin, bisa di-drag di
// *desktop (pointer halus), plus tools "Acak" / "Rapikan" buat susun ulang.
// *Tombol "Acak" ganti halaman data sekaligus nyebar catatan bebas ke seluruh
// *papan (roamSpots - rejection sampling, anti-tabrak).
// *Catatan masuk bertahap (pin-on entrance) saat papan masuk viewport.
// *Responsif: 2 kolom + papan tinggi (mobile) -> 3 kolom (sm+), scatter berbasis %
// *jadi tidak pernah overflow berkat clamp kiri/atas.
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { FiGrid, FiShuffle } from 'react-icons/fi';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type NoteShape = 'square' | 'tall' | 'wide';

interface TestimonialNote {
  name: string;
  handle: string;
  quote: string;
  /** Warna kertas sticky-note (soft pastel supaya tetap harmonis dgn brand). */
  color: string;
  shape: NoteShape;
}

const NOTES: readonly TestimonialNote[] = [
  /* Halaman 1 */
  {
    name: 'Nadia P.',
    handle: '@nadia.jpg',
    quote: 'Buka browser, langsung jadi. Hasilnya aesthetic banget buat feed!',
    color: '#FFE98A',
    shape: 'tall',
  },
  {
    name: 'Rafi A.',
    handle: '@rafiii',
    quote: 'Kameranya kayak booth beneran - countdown-nya bikin seru!',
    color: '#FFB9D2',
    shape: 'square',
  },
  {
    name: 'Sinta & Dinda',
    handle: '@sintadinda',
    quote: 'Buat souvenir ulang tahun: unduh, cetak, done. Gratis!',
    color: '#BEE3FF',
    shape: 'wide',
  },
  {
    name: 'Bagas K.',
    handle: '@bagask',
    quote: 'Privasi aman, foto diproses di HP. Filter & bingkai banyak!',
    color: '#BFF0D9',
    shape: 'tall',
  },
  {
    name: 'Alia R.',
    handle: '@aliar',
    quote: '12 foto langsung jadi strip rapi. Tinggal kasih tanggal.',
    color: '#D9CCFF',
    shape: 'square',
  },
  {
    name: 'Yoga M.',
    handle: '@yogamr',
    quote: 'PNG-nya jernih, cetak 6R tetap tajam. Tanpa watermark!',
    color: '#FFC2B0',
    shape: 'wide',
  },
  /* Halaman 2 */
  {
    name: 'Farhan D.',
    handle: '@farhand',
    quote: 'Timestamp-nya bisa diatur - cocok buat jurnal harian.',
    color: '#FFE98A',
    shape: 'square',
  },
  {
    name: 'Laras W.',
    handle: '@larasw',
    quote: 'Bareng satu kelas: 12 foto langsung jadi strip rapi.',
    color: '#FFB9D2',
    shape: 'tall',
  },
  {
    name: 'Bimo A.',
    handle: '@bimoa',
    quote: 'Ringan di laptop lama pun tetap lancar, nggak lag.',
    color: '#BEE3FF',
    shape: 'wide',
  },
  {
    name: 'Anisa H.',
    handle: '@nisah',
    quote: 'Mode webcam-nya berasa kayak photobooth beneran.',
    color: '#BFF0D9',
    shape: 'square',
  },
  {
    name: 'Reza T.',
    handle: '@rezat',
    quote: 'Tinggal klik unduh, PNG langsung siap cetak.',
    color: '#D9CCFF',
    shape: 'tall',
  },
  {
    name: 'Dewi S.',
    handle: '@dewis',
    quote: 'Warnanya cerah, hasilnya beda dari app sebelah.',
    color: '#FFC2B0',
    shape: 'wide',
  },
  /* Halaman 3 */
  {
    name: 'Gilang R.',
    handle: '@gilangr',
    quote: 'Gratis, ringan, dan nggak minta izin aneh-aneh.',
    color: '#FFE98A',
    shape: 'tall',
  },
  {
    name: 'Putri M.',
    handle: '@putrim',
    quote: 'Layout stripnya banyak - milihnya yang susah, bagus semua.',
    color: '#FFB9D2',
    shape: 'wide',
  },
  {
    name: 'Angga K.',
    handle: '@anggak',
    quote: 'Share ke story langsung dari browser, mulus.',
    color: '#BEE3FF',
    shape: 'square',
  },
  {
    name: 'Vina O.',
    handle: '@vinao',
    quote: 'Foto nggak pernah keluar HP - janjinya ditepati.',
    color: '#BFF0D9',
    shape: 'tall',
  },
  {
    name: 'Rendi P.',
    handle: '@rendip',
    quote: 'Filter grayscale-nya aesthetic banget buat feed.',
    color: '#D9CCFF',
    shape: 'wide',
  },
  {
    name: 'Sari N.',
    handle: '@sarin',
    quote: 'Buat acara kantor: 30 strip selesai dalam 10 menit.',
    color: '#FFC2B0',
    shape: 'square',
  },
];

/** Catatan per halaman - 18 data dibagi 3 halaman yang berganti otomatis. */
const PAGE_SIZE = 6;

/** Jeda antar halaman (ms). Tiap ganti halaman timer ikut di-reset. */
const PAGE_INTERVAL = 6500;

/** Total halaman paging otomatis (18 data -> 3 halaman). */
const PAGE_COUNT = Math.max(1, Math.ceil(NOTES.length / PAGE_SIZE));

/** Warna push pin - rotasi brand (ungu/pink) + kuning biar tetap playful. */
const PIN_COLORS = ['#7C3AED', '#EC4899', '#F2C230'] as const;

const PIN_SIZE = 26;

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Layout math (port dari Pinfold: grain deterministik + scatter)      */
/* ------------------------------------------------------------------ */

/** Hash deterministik - posisi scatter stabil selama seed tidak berubah. */
function grain(seed: number, i: number, k: number): number {
  let t = (seed * 374761393 + i * 668265263 + k * 1442695041) >>> 0;
  t = Math.imul(t ^ (t >>> 13), 1274126177);
  t ^= t >>> 16;
  t = Math.imul(t ^ (t >>> 7), 2246822519);
  return ((t ^ (t >>> 15)) >>> 0) / 4294967295;
}

interface Spot {
  left: number;
  top: number;
  turn: number;
}

function scatterSpots(
  count: number,
  columns: number,
  scatter: number,
  lean: number,
  seed: number,
): Spot[] {
  const cols = Math.max(1, Math.min(columns, count || 1));
  const rows = Math.max(1, Math.ceil(count / cols));
  const loose = Math.max(0, Math.min(100, scatter)) / 100;
  const spots: Spot[] = [];
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / cols);
    const inRow = Math.min(cols, count - row * cols);
    const slot = (i % cols) + (cols - inRow) / 2;
    const jx = (grain(seed, i, 1) * 2 - 1) * 0.22 * loose;
    const jy = (grain(seed, i, 2) * 2 - 1) * 0.3 * loose;
    const turn = (grain(seed, i, 3) * 2 - 1) * lean;
    spots.push({
      left: ((slot + 0.5 + jx) / cols) * 100,
      top: ((row + 0.5 + jy) / rows) * 100,
      turn,
    });
  }
  return spots;
}

/** Scatter bebas: setiap catatan boleh mendiami titik mana pun di papan.
 *  Rejection sampling - titik acak ditolak kalau nabrak catatan lain (+gap);
 *  kalau papan terlalu sempit, ambil kandidat dengan overlap terkecil.
 *  Margin 6px = batas clamp di DOM, sehingga clamp jadi no-op. */
function roamSpots(
  frames: { w: number; h: number }[],
  boardW: number,
  boardH: number,
  lean: number,
  seed: number,
): Spot[] {
  const MARGIN = 6;
  const GAP = boardW < 600 ? 10 : 22;
  const MAX_TRIES = 120;
  const placed: { x: number; y: number; w: number; h: number }[] = [];
  const spots: Spot[] = [];
  frames.forEach((f, i) => {
    const minX = MARGIN;
    const minY = MARGIN;
    const spanW = Math.max(0, boardW - f.w - MARGIN - minX);
    const spanH = Math.max(0, boardH - f.h - MARGIN - minY);
    const penalty = (x: number, y: number): number => {
      let p = 0;
      for (const q of placed) {
        const ox = Math.min(x + f.w, q.x + q.w + GAP / 2) - Math.max(x, q.x - GAP / 2);
        const oy = Math.min(y + f.h, q.y + q.h + GAP / 2) - Math.max(y, q.y - GAP / 2);
        if (ox > 0 && oy > 0) p += ox * oy;
      }
      return p;
    };
    let bx = minX;
    let by = minY;
    let best = Infinity;
    for (let t = 0; t < MAX_TRIES; t++) {
      const x = minX + grain(seed, i, 11 + t) * spanW;
      const y = minY + grain(seed, i, 31 + t) * spanH;
      const p = penalty(x, y);
      if (p === 0) {
        bx = x;
        by = y;
        break;
      }
      if (p < best) {
        best = p;
        bx = x;
        by = y;
      }
    }
    placed.push({ x: bx, y: by, w: f.w, h: f.h });
    spots.push({
      left: ((bx + f.w / 2) / boardW) * 100,
      top: ((by + f.h / 2) / boardH) * 100,
      turn: (grain(seed, i, 3) * 2 - 1) * lean,
    });
  });
  return spots;
}

function noteFrame(shape: NoteShape, size: number): { w: number; h: number } {
  if (shape === 'tall') return { w: size * 0.82, h: size * 1.14 };
  if (shape === 'wide') return { w: size * 1.22, h: size * 0.9 };
  return { w: size, h: size };
}

/* ------------------------------------------------------------------ */
/* Paper surface (serat kertas via SVG turbulence, di-cache per id)    */
/* ------------------------------------------------------------------ */

const tileCache: Record<string, string> = {};

function noiseTile(
  key: string,
  size: number,
  freq: string,
  octaves: number,
  seed: number,
  rgb: string,
  slope: number,
  shift: number,
  kind = 'fractalNoise',
): string {
  const id = `${kind}|${key}|${size}|${freq}|${octaves}|${seed}|${rgb}|${slope.toFixed(3)}|${shift.toFixed(3)}`;
  const cached = tileCache[id];
  if (cached) return cached;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>` +
    `<filter id='t' x='0' y='0' width='100%' height='100%'>` +
    `<feTurbulence type='${kind}' baseFrequency='${freq}' numOctaves='${octaves}' seed='${seed}' stitchTiles='stitch'/>` +
    `<feColorMatrix values='0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 ${slope.toFixed(3)} ${shift.toFixed(3)}'/>` +
    `</filter><rect width='100%' height='100%' filter='url(#t)'/></svg>`;
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  tileCache[id] = url;
  return url;
}

interface PaperConfig {
  tooth: number;
  fibers: boolean;
}

function paperSurface(color: string, paper: PaperConfig): React.CSSProperties {
  const tooth = Math.max(0, Math.min(1, paper.tooth / 100));
  const layers = [
    'linear-gradient(172deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0) 52%, rgba(0,0,0,0) 72%, rgba(0,0,0,0.07) 100%)',
    'radial-gradient(130% 90% at 100% 100%, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0) 38%)',
    'radial-gradient(90% 60% at 0% 100%, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0) 40%)',
  ];
  const sizes = ['100% 100%', '100% 100%', '100% 100%'];
  if (tooth > 0) {
    layers.push(noiseTile('tooth', 150, '0.9', 4, 3, '0', 1.1 * tooth, -0.5 * tooth));
    sizes.push('150px 150px');
    layers.push(noiseTile('fleck', 170, '1.3', 2, 9, '1', 1.3 * tooth, -0.68 * tooth));
    sizes.push('170px 170px');
    layers.push(noiseTile('cloud', 360, '0.018', 4, 33, '0', 0.42 * tooth, -0.15 * tooth));
    sizes.push('360px 360px');
    if (paper.fibers) {
      layers.push(noiseTile('fibre', 300, '0.03', 3, 21, '0', 1.5 * tooth, -0.95 * tooth, 'turbulence'));
      sizes.push('300px 300px');
    }
  }
  return {
    backgroundColor: color,
    backgroundImage: layers.join(', '),
    backgroundSize: sizes.join(', '),
  };
}

/** Bayangan tepi kertas: inner shading + drop shadow sesuai "depth". */
function paperEdges(depth: number, raised: boolean): string {
  const s = Math.max(0, depth) / 55;
  const k = raised ? 2 : 1;
  const inner =
    'inset 0 0 0 0.5px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -14px 20px -16px rgba(0,0,0,0.16)';
  return (
    `${inner}, 0 1px 1.5px rgba(0,0,0,${Math.min(0.3, 0.2 * s)}), ` +
    `0 ${3 * k}px ${6 * k}px rgba(0,0,0,${Math.min(0.2, 0.09 * s)})`
  );
}

/** Sudut kertas yang terangkat (curl) - dua sudut bawah kiri/kanan. */
function liftedCorner(side: 'left' | 'right', depth: number, raised: boolean): React.CSSProperties {
  const s = Math.max(0, depth) / 55;
  const k = raised ? 1.8 : 1;
  const flip = side === 'left' ? -1 : 1;
  return {
    position: 'absolute',
    bottom: 9,
    [side]: 7,
    width: '46%',
    height: '26%',
    borderRadius: 4,
    boxShadow: `0 ${15 * s * k}px ${13 * s * k}px rgba(0,0,0,${Math.min(0.5, 0.34 * s)})`,
    transform: `rotate(${3.6 * flip}deg) skewX(${7 * flip}deg)`,
  } as React.CSSProperties;
}

/* ------------------------------------------------------------------ */
/* Push pin (port bagian "pin" dari Pinfold)                          */
/* ------------------------------------------------------------------ */

function pinAnchor(): number {
  return PIN_SIZE * 0.78;
}

function pushPinParts(color: string): React.CSSProperties[] {
  const S = PIN_SIZE;
  // Bulatkan ke 4 desimal: Math.atan2/hypot bersifat implementation-defined,
  // Node (SSR) dan Chrome (client) bisa menghasilkan selisih 1 ULP sehingga
  // string atribut style berbeda dan React melempar hydration mismatch.
  const r = (n: number): number => Math.round(n * 1e4) / 1e4;
  const disc = (cx: number, cy: number, d: number): React.CSSProperties => ({
    position: 'absolute',
    left: r(cx - d / 2),
    top: r(cy - d / 2),
    width: r(d),
    height: r(d),
    borderRadius: '50%',
  });
  const fx = -S * 0.1;
  const fy = -S * 0.22;
  const gx = -S * 0.16;
  const gy = -S * 0.36;
  const tx = -S * 0.2;
  const ty = -S * 0.46;
  const len = r(Math.hypot(fx, fy));
  const ang = r((Math.atan2(fy, fx) * 180) / Math.PI);
  return [
    // lubang tusukan di kertas
    {
      ...disc(0, 0, 5),
      background:
        'radial-gradient(circle, rgba(0,0,0,0.55) 0, rgba(0,0,0,0.18) 45%, rgba(0,0,0,0) 72%)',
    },
    // bayangan pin di kertas
    {
      ...disc(S * 0.38, S * 0.36, S * 1.3),
      transform: 'scaleY(0.7) rotate(24deg)',
      background:
        'radial-gradient(closest-side, rgba(0,0,0,0.36) 0%, rgba(0,0,0,0.2) 42%, rgba(0,0,0,0) 100%)',
    },
    // jarum
    {
      position: 'absolute',
      left: 0,
      top: -1,
      width: len,
      height: 2,
      transformOrigin: '0 50%',
      transform: `rotate(${ang}deg)`,
      background: 'linear-gradient(180deg, #FFFFFF 0%, #B5B9C0 50%, #6A6E75 100%)',
      borderRadius: 1,
    },
    // kepala pin
    {
      ...disc(fx, fy, S),
      background: `radial-gradient(circle at 36% 30%, rgba(255,255,255,0.42) 0, rgba(255,255,255,0) 48%), radial-gradient(circle at 66% 74%, rgba(0,0,0,0.45) 0, rgba(0,0,0,0) 70%), ${color}`,
      boxShadow: 'inset 0 -1px 1.5px rgba(0,0,0,0.3), 0 1px 1.5px rgba(0,0,0,0.35)',
    },
    // leher pin
    {
      ...disc(gx, gy, S * 0.64),
      background: `linear-gradient(125deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 38%, rgba(0,0,0,0.38) 100%), ${color}`,
      boxShadow: '0 1.5px 1.5px rgba(0,0,0,0.32)',
    },
    // tutup atas
    {
      ...disc(tx, ty, S * 0.58),
      background: `radial-gradient(circle at 38% 34%, rgba(255,255,255,0.62) 0, rgba(255,255,255,0.14) 42%, rgba(0,0,0,0.12) 100%), ${color}`,
      boxShadow: 'inset 0 -1px 1px rgba(0,0,0,0.28), inset 0 1px 1px rgba(255,255,255,0.55)',
    },
    // spekilasi highlight
    {
      ...disc(tx - S * 0.08, ty - S * 0.09, S * 0.2),
      transform: 'scaleX(1.4) rotate(-32deg)',
      background: 'radial-gradient(closest-side, rgba(255,255,255,0.9) 0, rgba(255,255,255,0) 100%)',
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

/** Lebar papan nyata - dasar hitungan kolom & ukuran note. */
function useContainerWidth(ref: React.RefObject<HTMLDivElement | null>): number {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.getBoundingClientRect().width);
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      setWidth(entries[0]?.contentRect.width ?? 0);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

/** True hanya di perangkat pointer halus (mouse/trackpad) - drag di HP dimatikan
 *  supaya gesture drag tidak menelan scroll halaman. */
function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const read = () => setFine(mq.matches);
    read();
    mq.addEventListener('change', read);
    return () => mq.removeEventListener('change', read);
  }, []);
  return fine;
}

/** Gate entrance: papan masuk viewport + tab aktif -> catatan mulai terpasang. */
function useOnScreen(ref: React.RefObject<HTMLDivElement | null>): boolean {
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inView = false;
    let tabShown = typeof document === 'undefined' || document.visibilityState !== 'hidden';
    const settle = () => setOnScreen(inView && tabShown);
    let watcher: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === 'undefined') {
      inView = true;
      settle();
    } else {
      watcher = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) inView = entry.isIntersecting;
          settle();
        },
        { threshold: 0.12 },
      );
      watcher.observe(el);
    }
    const onTab = () => {
      tabShown = document.visibilityState !== 'hidden';
      settle();
    };
    document.addEventListener('visibilitychange', onTab);
    return () => {
      watcher?.disconnect();
      document.removeEventListener('visibilitychange', onTab);
    };
  }, [ref]);
  return onScreen;
}

/* ------------------------------------------------------------------ */
/* Satu sticky note (draggable)                                        */
/* ------------------------------------------------------------------ */

const PAPER: PaperConfig = { tooth: 45, fibers: true };

interface LiveNoteProps {
  index: number;
  note: TestimonialNote;
  spot: Spot;
  box: { w: number; h: number };
  layer: number;
  raise: (i: number) => void;
  shellRef: React.RefObject<HTMLDivElement | null>;
  padTop: number;
  pinColor: string;
  calm: boolean;
  landed: boolean;
  homing: number;
  dragEnabled: boolean;
  entrance: boolean;
  fontSize: number;
  padding: number;
  avatar: number;
}

const LiveNote: React.FC<LiveNoteProps> = ({
  index,
  note,
  spot,
  box,
  layer,
  raise,
  shellRef,
  padTop,
  pinColor,
  calm,
  landed,
  homing,
  dragEnabled,
  entrance,
  fontSize,
  padding,
  avatar,
}) => {
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const base = useMotionValue(spot.turn);
  const speed = useVelocity(dx);
  const [held, setHeld] = useState(false);

  // Swing mengikuti kecepatan drag - kertas "berayun" saat ditarik.
  const kick = useTransform(speed, (v) =>
    calm ? 0 : Math.max(-14, Math.min(14, -v * 0.012)),
  );
  const swing = useSpring(kick, { stiffness: 260, damping: 16, mass: 0.8 });
  const turn = useTransform<number, number>([base, swing], ([b, s]) => b + s);

  // Tilt menuju posisi spot terbaru (shuffle / tidy mengubah seed).
  useEffect(() => {
    const ctl = animate(
      base,
      spot.turn,
      calm ? { duration: 0 } : { type: 'spring', stiffness: 140, damping: 18 },
    );
    return () => ctl.stop();
  }, [spot.turn, calm, base]);

  // Balik ke titik awal setelah shuffle/tidy (drag offset di-reset ke 0).
  const firstHome = useRef(true);
  useEffect(() => {
    if (firstHome.current) {
      firstHome.current = false;
      return;
    }
    const cfg = calm
      ? ({ duration: 0 } as const)
      : ({ type: 'spring', stiffness: 160, damping: 20 } as const);
    const a = animate(dx, 0, cfg);
    const b = animate(dy, 0, cfg);
    return () => {
      a.stop();
      b.stop();
    };
  }, [homing, calm, dx, dy]);

  const surface = useMemo(() => paperSurface(note.color, PAPER), [note.color]);
  const pinBits = useMemo(() => pushPinParts(pinColor), [pinColor]);
  const initials = note.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      style={{
        position: 'absolute',
        left: `clamp(${box.w / 2 + 6}px, ${spot.left}%, calc(100% - ${box.w / 2 + 6}px))`,
        top: `clamp(${box.h / 2 + 6}px, ${spot.top}%, calc(100% - ${box.h / 2 + 6}px))`,
        width: 0,
        height: 0,
        zIndex: layer,
        transition: calm
          ? 'none'
          : 'left 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), top 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
    >
      <motion.div
        drag={dragEnabled}
        dragConstraints={shellRef}
        dragElastic={0.08}
        dragTransition={{ power: 0.25, timeConstant: 220 }}
        onPointerDown={() => raise(index)}
        onDragStart={() => setHeld(true)}
        onDragEnd={() => setHeld(false)}
        initial={entrance ? { opacity: 0, scale: 1.16 } : false}
        animate={
          landed
            ? {
                opacity: 1,
                scale: 1,
                transition: {
                  type: 'spring',
                  stiffness: 230,
                  damping: 19,
                  delay: entrance ? index * 0.07 : 0,
                },
              }
            : { opacity: 0, scale: 1.16 }
        }
        whileHover={!calm && dragEnabled ? { scale: 1.035 } : undefined}
        whileDrag={{ scale: 1.06 }}
        exit={
          calm
            ? { opacity: 0, transition: { duration: 0 } }
            : {
                // scale/y saja: rotate sengaja tidak dianimasikan karena `turn`
                // adalah useTransform turunan (bukan motion value yang writable).
                opacity: 0,
                scale: 0.86,
                y: -36,
                transition: {
                  duration: 0.42,
                  ease,
                  delay: (index % PAGE_SIZE) * 0.05,
                },
              }
        }
        style={{
          position: 'absolute',
          left: -box.w / 2,
          top: -box.h / 2,
          width: box.w,
          height: box.h,
          x: dx,
          y: dy,
          rotate: turn,
          cursor: dragEnabled ? (held ? 'grabbing' : 'grab') : 'default',
          touchAction: dragEnabled ? 'none' : 'auto',
          userSelect: 'none',
          WebkitUserSelect: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: `50% ${pinAnchor()}px`,
          }}
        >
          <span aria-hidden style={liftedCorner('left', 55, held)} />
          <span aria-hidden style={liftedCorner('right', 55, held)} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              boxSizing: 'border-box',
              padding: `${padTop}px ${padding}px ${padding}px`,
              borderRadius: 16,
              ...surface,
              boxShadow: paperEdges(55, held),
              transition: 'box-shadow 0.25s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 8,
              overflow: 'hidden',
              color: '#171717',
            }}
          >
            <blockquote
              style={{
                margin: 0,
                fontSize,
                fontWeight: 600,
                lineHeight: 1.3,
                letterSpacing: '-0.01em',
                overflow: 'hidden',
                flex: '1 1 auto',
                minHeight: 0,
              }}
            >
              {`“${note.quote}”`}
            </blockquote>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '0 0 auto' }}>
              <span
                aria-hidden
                style={{
                  width: avatar,
                  height: avatar,
                  borderRadius: '50%',
                  flex: '0 0 auto',
                  background: 'rgba(0,0,0,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: Math.max(9, avatar * 0.38),
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                }}
              >
                {initials}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {note.name}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    lineHeight: 1.25,
                    color: 'rgba(23,23,23,0.55)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {note.handle}
                </span>
              </div>
            </div>
          </div>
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
            {pinBits.map((part, k) => (
              <span key={k} style={part} />
            ))}
          </span>
        </div>
      </motion.div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export const Testimonials = () => {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const calm = !!reduced;
  const measured = useContainerWidth(shellRef);
  const onScreen = useOnScreen(shellRef);
  const dragEnabled = useFinePointer();

  const [shake, setShake] = useState(0);
  const [neat, setNeat] = useState(false);
  const [homing, setHoming] = useState(0);
  const [stack, setStack] = useState<Record<number, number>>({});
  const peak = useRef(NOTES.length + 1);
  /** Halaman aktif (0..PAGE_COUNT-1) - berganti otomatis tiap PAGE_INTERVAL. */
  const [page, setPage] = useState(0);
  /** True saat pointer tertekan di papan (drag / pegang catatan) -> siklus jeda.
   *  Hover biasa TIDAK menahan: data tetap berganti walau kursor di papan. */
  const [interacting, setInteracting] = useState(false);
  // Gate entrance tanpa effect: papan sudah di viewport (atau user minta calm)
  // -> catatan langsung di posisi terpasang.
  const landed = calm || onScreen;

  const raise = useCallback((i: number) => {
    peak.current += 1;
    const level = peak.current;
    setStack((prev) => (prev[i] === level ? prev : { ...prev, [i]: level }));
  }, []);

  // Siklus halaman: ganti otomatis tiap PAGE_INTERVAL (mode="wait" -> keluar
  // dulu semua, baru halaman berikutnya masuk). Jeda hanya saat pointer tertekan
  // di papan (sedang drag catatan), dan saat papan belum terlihat (buang cycle
  // percuma di luar viewport).
  useEffect(() => {
    if (interacting || !onScreen) return;
    const id = window.setTimeout(
      () => setPage((p) => (p + 1) % PAGE_COUNT),
      PAGE_INTERVAL,
    );
    return () => window.clearTimeout(id);
  }, [interacting, onScreen, page]);

  // Halaman berganti -> tumpukan z-index catatan lama di-reset.
  useEffect(() => {
    setStack({});
    peak.current = NOTES.length + 1;
  }, [page]);

  /** Catatan halaman aktif - sisanya tidak dirender (paging, bukan carousel). */
  const visible = useMemo(
    () => NOTES.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
    [page],
  );

  // Lebar default 900 saat SSR/hydration -> tidak ada mismatch layout awal.
  const w = measured || 900;
  const columns = w < 560 ? 2 : 3;
  const noteSize = w < 560 ? 160 : w < 900 ? 176 : 200;
  const boardHeight = w < 560 ? 640 : 560;
  const inset = w < 560 ? 16 : 28;
  const padding = Math.round(noteSize * 0.09);
  const fontSize = Math.max(13, Math.round(noteSize * 0.082));
  const avatar = w < 560 ? 24 : 28;
  const padTop = Math.max(padding, Math.round(pinAnchor() + PIN_SIZE * 0.55));

  const spots = useMemo(() => {
    const seed = 4 + shake * 97 + page * 13;
    if (neat) return scatterSpots(visible.length, columns, 0, 0, seed);
    return roamSpots(
      visible.map((n) => noteFrame(n.shape, noteSize)),
      Math.max(240, w - inset * 2),
      Math.max(320, boardHeight - inset * 2),
      10,
      seed,
    );
  }, [visible, columns, neat, shake, page, w, boardHeight, inset, noteSize]);

  const doShuffle = () => {
    setNeat(false);
    // Acak juga menukar datanya: lanjut ke halaman berikutnya (batch 6 berbeda).
    setPage((p) => (p + 1) % PAGE_COUNT);
    setShake((n) => n + 1);
    setHoming((n) => n + 1);
  };
  const doTidy = () => {
    setNeat(true);
    setHoming((n) => n + 1);
  };

  return (
    <section id="testimonials" className="py-24 sm:py-32 px-6 bg-white relative overflow-hidden">
      {/* Ambient glow lembut - nyambungin warna brand */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] h-72 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease }}
            className="text-4xl sm:text-5xl font-black font-jakarta text-neutral-900 leading-[1.1] tracking-tight"
          >
            Ribuan Strip, <span className="text-primary italic">Ribuan Cerita</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.1 }}
            className="mt-4 text-neutral-500 leading-relaxed font-medium text-sm sm:text-base"
          >
            Semua tertempel di papan ini - tarik catatannya, tekan Acak buat ganti
            datanya sambil catatan berantakan ke mana-mana, atau rapikan lagi seperti
            papan tulis beneran. Catatan berganti halaman otomatis.
          </motion.p>
        </div>

        {/* Papan felt - tekstur titik ungu + inset shadow biar ada kedalaman */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease }}
          ref={shellRef}
          role="group"
          aria-label="Papan testimoni SnapStrip - catatan pengguna"
          onPointerDown={() => setInteracting(true)}
          onPointerUp={() => setInteracting(false)}
          onPointerCancel={() => setInteracting(false)}
          onPointerLeave={() => setInteracting(false)}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[44px]"
          style={{
            height: boardHeight,
            boxSizing: 'border-box',
            border: '1px solid rgba(124,58,237,0.14)',
            backgroundColor: '#F3EFFF',
            backgroundImage: 'radial-gradient(rgba(124,58,237,0.16) 1px, transparent 1.3px)',
            backgroundSize: '13px 13px',
            boxShadow:
              'inset 0 2px 0 rgba(255,255,255,0.9), inset 0 -40px 70px -60px rgba(91,33,182,0.6), 0 30px 60px -45px rgba(91,33,182,0.4)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: inset,
              right: inset,
              top: inset,
              bottom: inset,
            }}
          >
            <AnimatePresence mode="wait">
              {visible.map((note, i) => (
                <LiveNote
                  key={`${page}-${note.handle}`}
                  index={i}
                  note={note}
                  spot={spots[i]}
                  box={noteFrame(note.shape, noteSize)}
                  layer={stack[i] ?? i + 1}
                  raise={raise}
                  shellRef={shellRef}
                  padTop={padTop}
                  pinColor={PIN_COLORS[i % PIN_COLORS.length]}
                  calm={calm}
                  landed={landed}
                  homing={homing}
                  dragEnabled={dragEnabled}
                  entrance={!calm}
                  fontSize={fontSize}
                  padding={padding}
                  avatar={avatar}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Tools: Acak / Rapikan - pill putih kanan bawah papan */}
          <div
            className="absolute z-[1000] flex gap-1 rounded-full bg-white/95 p-1 backdrop-blur-sm"
            style={{ right: inset - 8, bottom: inset - 8, boxShadow: '0 8px 18px rgba(0,0,0,0.18)' }}
          >
            <button
              type="button"
              onClick={doShuffle}
              className="h-9 px-4 rounded-full flex items-center gap-2 text-sm font-bold text-neutral-900 hover:bg-neutral-100 active:scale-95 transition-all duration-200"
            >
              <FiShuffle className="w-4 h-4 text-primary" aria-hidden />
              Acak
            </button>
            <button
              type="button"
              onClick={doTidy}
              aria-pressed={neat}
              className={`h-9 px-4 rounded-full flex items-center gap-2 text-sm font-bold text-neutral-900 active:scale-95 transition-all duration-200 ${
                neat ? 'bg-primary/10 text-primary' : 'hover:bg-neutral-100'
              }`}
            >
              <FiGrid className="w-4 h-4" aria-hidden />
              Rapikan
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};