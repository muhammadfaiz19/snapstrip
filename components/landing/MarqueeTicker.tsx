// language: TSX · file: components/landing/MarqueeTicker.tsx - runtime: Next.js App Router (client component)
// *Ticker marquee infinite-scroll - adaptasi bersih & bertipe-strict dari
// *MarqueeTicker MeroLab (Framer), tanpa dependensi Framer. Konten campuran
// *teks + ikon (ReactNode) dirender N salinan identik lalu digeser via Web
// *Animations API (bukan CSS keyframes) supaya kecepatan bisa berubah mulus.
// *
// *Detail teknis yang bikin loop mulus & hemat resource:
//  - Tiap grup punya `gap` internal SAMA dengan `paddingRight`, dan track tidak
//    punya gap antar grup - jadi lebar 1 grup = konten + 1 gap, dan geser
//    sejauh -groupW persis 1 grup - tanpa jump/lompatan antar loop.
//  - Jumlah salinan dihitung dari lebar kontainer (ResizeObserver) - selalu
//    lebih dari cukup untuk mengisi layar selebar apapun, tanpa celah.
//  - Animasi (Web Animations API) di-pause saat band keluar viewport
//    (IntersectionObserver) - nol kerja saat tidak terlihat.
//  - Hover memperlambat (bukan sekadar pause) via updatePlaybackRate yang mulus.
//  - `will-change: transform` + transform-only - jalan di compositor, tanpa reflow.
//  - Fade edge pakai mask-image biar teks masuk/keluar lembut, bukan terpotong.
//  - Hormati prefers-reduced-motion: animate / slow / stop.
import * as React from 'react';

export type MarqueeItem =
  | { type: 'text'; text: string }
  | { type: 'icon'; icon: React.ReactNode; key?: string };

export interface MarqueeTickerProps {
  /** Konten yang diulang. Default: strapline brand SnapStrip. */
  items?: readonly MarqueeItem[];
  /** Kecepatan geser dalam px/detik. */
  speed?: number;
  /** Arah gerak. */
  direction?: 'left' | 'right';
  /** Jarak antar item & antar grup (px) - dipakai juga sebagai paddingRight grup. */
  gap?: number;
  /** Padding vertikal band (px). */
  paddingY?: number;
  /** Fade lembut di tepi kiri/kanan. */
  fadeEdges?: boolean;
  /** Lebar fade (px). */
  fadeWidth?: number;
  /** Perlambat saat hover (micro-interaction). */
  pauseOnHover?: boolean;
  /** Pengali kecepatan saat hover (0 = berhenti total, 1 = normal). */
  hoverSpeed?: number;
  /** Perilaku saat user minta reduce motion. */
  reducedMotion?: 'animate' | 'slow' | 'stop';
  backgroundColor?: string;
  textColor?: string;
  className?: string;
  'aria-label'?: string;
}

/** Ikon bintang 4 sisi - pengganti bintang SVG dari modul Framer (inline, tanpa jaringan). */
const Star = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M12 0C12 6 18 12 24 12C18 12 12 18 12 24C12 18 6 12 0 12C6 12 12 6 12 0Z" />
  </svg>
);

const STAR_ICON = <Star className="h-3.5 w-3.5 shrink-0 opacity-50 sm:h-4 sm:w-4" />;

/** Konten default - strapline brand. Bisa dioverride via prop `items`. */
const DEFAULT_ITEMS: readonly MarqueeItem[] = [
  { type: 'text', text: 'Photobooth Online' },
  { type: 'icon', icon: STAR_ICON, key: 'star-1' },
  { type: 'text', text: 'Bikin Foto Strip Aesthetic' },
  { type: 'icon', icon: STAR_ICON, key: 'star-2' },
  { type: 'text', text: 'Langsung dari Browser' },
  { type: 'icon', icon: STAR_ICON, key: 'star-3' },
  { type: 'text', text: 'Tanpa Aplikasi' },
  { type: 'icon', icon: STAR_ICON, key: 'star-4' },
  { type: 'text', text: 'Gratis Selamanya' },
  { type: 'icon', icon: STAR_ICON, key: 'star-5' },
];

/** Pantau preferensi reduce motion secara reaktif. */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

export function MarqueeTicker({
  items = DEFAULT_ITEMS,
  speed: speedProp = 60,
  direction = 'left',
  gap = 32,
  paddingY = 18,
  fadeEdges = true,
  fadeWidth = 80,
  pauseOnHover = true,
  hoverSpeed = 0.2,
  reducedMotion = 'stop',
  backgroundColor = 'var(--color-primary, #7C3AED)',
  textColor = '#FFFFFF',
  className,
  'aria-label': ariaLabel = 'SnapStrip photobooth online gratis',
}: MarqueeTickerProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const groupRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const animRef = React.useRef<Animation | null>(null);
  const inViewRef = React.useRef(true);

  const [groupW, setGroupW] = React.useState(0);
  const [rootW, setRootW] = React.useState(0);
  const [hovered, setHovered] = React.useState(false);
  // Default true: animasi langsung jalan; IntersectionObserver mengoreksi saat
  // band ternyata di luar layar. Tidak dipakai di markup -> aman dari mismatch SSR.
  const [inView, setInView] = React.useState(true);

  const prefersReduced = usePrefersReducedMotion();

  // Kunci ringkas yang berubah saat konten/ukuran berubah - pemicu remeasure.
  const itemsKey = React.useMemo(
    () => items.map((it, i) => (it.type === 'text' ? `t:${it.text}` : `i:${it.key ?? i}`)).join('\u0001'),
    [items],
  );

  // Ukur lebar 1 grup + lebar kontainer. ResizeObserver juga menangkap font
  // yang selesai load belakangan / gambar yang masuk.
  React.useLayoutEffect(() => {
    const measure = () => {
      if (groupRef.current) setGroupW(groupRef.current.offsetWidth);
      if (rootRef.current) setRootW(rootRef.current.offsetWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (groupRef.current) ro.observe(groupRef.current);
    if (rootRef.current) ro.observe(rootRef.current);
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(measure);
    }
    return () => ro.disconnect();
  }, [itemsKey, gap, paddingY, textColor]);

  // Kecepatan efektif (px/s), hormati reduce motion.
  let speed = Math.max(1, speedProp);
  let stopped = false;
  if (prefersReduced) {
    if (reducedMotion === 'slow') speed *= 0.3;
    if (reducedMotion === 'stop') stopped = true;
  }

  // Cukup salinan untuk selalu mengisi band selebar apapun.
  const copies = groupW > 0 ? Math.max(2, Math.ceil(rootW / groupW) + 1) : 2;

  // Loop animasi via Web Animations API (bisa berubah kecepatan mulus).
  React.useEffect(() => {
    const el = trackRef.current;
    if (!el || groupW === 0 || stopped || typeof el.animate !== 'function') return;
    const from = direction === 'left' ? 0 : -groupW;
    const to = direction === 'left' ? -groupW : 0;
    const anim = el.animate(
      [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }],
      { duration: (groupW / speed) * 1000, iterations: Infinity, easing: 'linear' },
    );
    animRef.current = anim;
    if (!inViewRef.current) anim.pause(); // dibuat paused bila di luar layar
    return () => {
      anim.cancel();
      animRef.current = null;
    };
  }, [groupW, speed, direction, stopped, copies]);

  // Jeda total saat band keluar viewport - resume di posisi sama saat kembali.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        setInView(entry.isIntersecting);
      },
      { rootMargin: '100px' }, // mulai sedikit sebelum band masuk layar
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    const anim = animRef.current;
    if (!anim) return;
    if (inView) anim.play();
    else anim.pause();
  }, [inView, groupW, speed, direction, stopped, copies]);

  // Perlambat mulus saat hover (bukan restart animasi).
  React.useEffect(() => {
    const anim = animRef.current;
    if (!anim) return;
    const target = pauseOnHover && hovered ? Math.max(0, hoverSpeed) : 1;
    if (typeof anim.updatePlaybackRate === 'function') anim.updatePlaybackRate(target);
    else anim.playbackRate = target;
  }, [hovered, pauseOnHover, hoverSpeed, groupW, speed, direction, stopped, copies]);

  const fade = fadeEdges ? Math.max(0, fadeWidth) : 0;
  const mask = fade
    ? `linear-gradient(to right, transparent 0, #000 ${fade}px, #000 calc(100% - ${fade}px), transparent 100%)`
    : undefined;

  const textStyle: React.CSSProperties = {
    color: textColor,
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    flexShrink: 0,
    fontWeight: 800,
    letterSpacing: '0.12em',
    fontSize: 'clamp(0.875rem, 2vw, 1.125rem)',
  };

  const renderItem = (it: MarqueeItem, i: number) =>
    it.type === 'text' ? (
      <span key={`t${i}`} style={textStyle}>
        {it.text}
      </span>
    ) : (
      <span key={`i${i}`} aria-hidden className="flex shrink-0 items-center">
        {it.icon}
      </span>
    );

  const renderGroup = (g: number) => {
    const first = g === 0;
    return (
      <div
        key={g}
        ref={first ? groupRef : undefined}
        aria-hidden={first ? undefined : true}
        style={{ display: 'flex', alignItems: 'center', flexShrink: 0, gap, paddingRight: gap }}
      >
        {items.map(renderItem)}
      </div>
    );
  };

  return (
    <section
      ref={rootRef}
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        paddingTop: paddingY,
        paddingBottom: paddingY,
        boxSizing: 'border-box',
        background: backgroundColor,
        WebkitMaskImage: mask,
        maskImage: mask,
      }}
    >
      <div ref={trackRef} style={{ display: 'flex', flexShrink: 0, willChange: 'transform' }}>
        {Array.from({ length: copies }, (_, g) => renderGroup(g))}
      </div>
    </section>
  );
}