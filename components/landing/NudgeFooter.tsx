"use client";

import * as React from 'react';

/**
 * NudgeFooter
 *
 * A giant wordmark with playful sticker / cutout decorations that spring away
 * from the cursor. Ported & themed for SnapStrip - no Framer dependency.
 *
 * The wordmark auto-sizes to fill the container width. Decorations are
 * positioned in % of the artwork so the composition scales cleanly.
 */

type Layer = 'back' | 'front';

export interface NudgeDecoration {
  name: string;
  kind: 'image' | 'badge';
  image?: { src: string; srcSet?: string };
  text?: string;
  color?: string;
  ink?: string;
  /** Desktop center, % of artwork. */
  x: number;
  y: number;
  /** Desktop size, % of artwork width. */
  size: number;
  rotation: number;
  layer: Layer;
  /** Multiplier for how strongly this piece reacts to the cursor. */
  response: number;
  /** Mobile overrides (applied at ≤600px). */
  mobileX?: number;
  mobileY?: number;
  mobileSize?: number;
  hideOnMobile?: boolean;
}

export interface NudgeFooterProps {
  wordmark?: string;
  color?: string;
  fontFamily?: string;
  fontWeight?: number;
  letterSpacing?: string;
  aspectRatio?: number;
  mobileRatio?: number;
  decorations?: NudgeDecoration[];
  /** Enable the cursor-nudge physics (ignored on touch / reduced motion). */
  enabled?: boolean;
  radius?: number;
  distance?: number;
  stiffness?: number;
  damping?: number;
  twist?: number;
  shadow?: boolean;
  className?: string;
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
const numeric = (n: number | undefined, fallback: number) =>
  Number.isFinite(n as number) ? (n as number) : fallback;

/** A soft 10-petal flower used as the sticker silhouette. */
const FLOWER = (() => {
  const points = Array.from({ length: 144 }, (_, i) => {
    const a = (i / 144) * Math.PI * 2;
    const r = 44 + 5 * Math.cos(a * 10);
    return `${i ? 'L' : 'M'}${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
  });
  return points.join(' ') + ' Z';
})();

const DEFAULT_DECORATIONS: NudgeDecoration[] = [
  {
    name: 'Logo kiri',
    kind: 'image',
    image: { src: '/logo-transparent.png' },
    x: 8,
    y: 22,
    size: 15,
    rotation: -12,
    layer: 'back',
    response: 0.85,
    mobileX: 10,
    mobileY: 18,
    mobileSize: 22,
  },
  {
    name: 'Logo kanan',
    kind: 'image',
    image: { src: '/logo-transparent.png' },
    x: 92,
    y: 20,
    size: 14,
    rotation: 11,
    layer: 'back',
    response: 0.95,
    mobileX: 90,
    mobileY: 16,
    mobileSize: 20,
  },
  {
    name: 'Yay',
    kind: 'badge',
    text: 'YAY!',
    color: '#EC4899',
    ink: '#FFFFFF',
    x: 50,
    y: 13,
    size: 8,
    rotation: -6,
    layer: 'front',
    response: 1.05,
    mobileX: 50,
    mobileY: 12,
    mobileSize: 13,
  },
  {
    name: 'Stay aesthetic',
    kind: 'badge',
    text: 'STAY\nAESTHETIC',
    color: '#A855F7',
    ink: '#FFFFFF',
    x: 15,
    y: 50,
    size: 10,
    rotation: 12,
    layer: 'front',
    response: 1.2,
    mobileX: 16,
    mobileY: 46,
    mobileSize: 15,
  },
  {
    name: 'Good vibes',
    kind: 'badge',
    text: 'GOOD\nVIBES',
    color: '#F6ABF1',
    ink: '#841347',
    x: 85,
    y: 48,
    size: 13,
    rotation: -8,
    layer: 'back',
    response: 1.1,
    mobileX: 84,
    mobileY: 46,
    mobileSize: 18,
  },
  {
    name: 'Wow',
    kind: 'badge',
    text: 'WOW',
    color: '#6EE7B7',
    ink: '#065F46',
    x: 50,
    y: 38,
    size: 9,
    rotation: 8,
    layer: 'front',
    response: 1.15,
    mobileX: 50,
    mobileY: 36,
    mobileSize: 14,
  },
  {
    name: 'Snap it',
    kind: 'badge',
    text: 'SNAP\nIT!',
    color: '#FFCA67',
    ink: '#7D4215',
    x: 20,
    y: 84,
    size: 9,
    rotation: -13,
    layer: 'front',
    response: 1.1,
    mobileX: 20,
    mobileY: 82,
    mobileSize: 14,
  },
  {
    name: '100% cute',
    kind: 'badge',
    text: '100%\nCUTE',
    color: '#38BDF8',
    ink: '#075985',
    x: 80,
    y: 86,
    size: 8,
    rotation: 11,
    layer: 'front',
    response: 1.15,
    mobileX: 80,
    mobileY: 84,
    mobileSize: 13,
  },
];

export function NudgeFooter({
  wordmark = 'SnapStrip',
  color = '#7C3AED',
  fontFamily = 'var(--font-jakarta), Plus Jakarta Sans, sans-serif',
  fontWeight = 800,
  letterSpacing = '-0.06em',
  aspectRatio = 2.6,
  mobileRatio = 1.65,
  decorations = DEFAULT_DECORATIONS,
  enabled = true,
  radius = 190,
  distance = 120,
  stiffness = 115,
  damping = 15,
  twist = 17,
  shadow = false,
  className,
}: NudgeFooterProps) {
  const scopeId = React.useId();
  const root = React.useRef<HTMLDivElement>(null);
  const measure = React.useRef<HTMLSpanElement>(null);
  const elements = React.useRef<Array<HTMLDivElement | null>>([]);

  const [fontSize, setFontSize] = React.useState<number | null>(null);
  const [compact, setCompact] = React.useState(false);

  const items = React.useMemo(() => decorations.slice(0, 16), [decorations]);

  // Fit the wordmark to the container width.
  React.useEffect(() => {
    const host = root.current;
    const probe = measure.current;
    if (!host || !probe) return;

    let disposed = false;
    const resize = () => {
      if (disposed || !root.current || !measure.current) return;
      const width = root.current.clientWidth;
      React.startTransition(() => setCompact(width <= 600));
      const natural = measure.current.offsetWidth;
      if (width > 0 && natural > 0) {
        const size = (width * 0.96) / natural * 100;
        React.startTransition(() => setFontSize(size));
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    observer.observe(probe);
    document.fonts?.ready.then(resize);

    return () => {
      disposed = true;
      observer.disconnect();
    };
  }, [wordmark, fontFamily, fontWeight, letterSpacing]);

  // Cursor-nudge spring physics.
  React.useEffect(() => {
    const host = root.current;
    if (!host || !enabled || typeof window === 'undefined') return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

    const bodies = items.map(() => ({ x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0 }));
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;
    let last = 0;
    let inView = true;
    let disposed = false;

    const allowed = () =>
      !disposed && !reduced.matches && fine.matches && inView && !document.hidden;

    const paint = (i: number) => {
      const body = bodies[i];
      const node = elements.current[i];
      if (node) {
        node.style.transform = `translate(-50%, -50%) translate3d(${body.x.toFixed(3)}px,${body.y.toFixed(3)}px,0) rotate(${numeric(items[i].rotation, 0) + body.r}deg)`;
      }
    };

    const reset = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      pointer = null;
      bodies.forEach((b, i) => {
        b.x = b.y = b.r = b.vx = b.vy = b.vr = 0;
        paint(i);
      });
    };

    const tick = (now: number) => {
      raf = 0;
      if (!allowed()) {
        reset();
        return;
      }
      const dt = last ? clamp((now - last) / 1e3, 1 / 240, 1 / 30) : 1 / 60;
      last = now;
      const width = host.clientWidth;
      const height = host.clientHeight;
      const mobile = width <= 600;
      const scale = clamp(width / 1200, 0.4, 1.5);

      let moving = false;
      bodies.forEach((b, i) => {
        const item = items[i];
        let tx = 0;
        let ty = 0;
        let tr = 0;

        if (pointer && !(mobile && item.hideOnMobile)) {
          const x = (width * numeric(mobile ? item.mobileX ?? item.x : item.x, 50)) / 100;
          const y = (height * numeric(mobile ? item.mobileY ?? item.y : item.y, 50)) / 100;
          let dx = x - pointer.x;
          let dy = y - pointer.y;
          const len = Math.hypot(dx, dy);
          const range = Math.max(1, radius * scale);

          if (len < range) {
            if (len < 0.1) {
              dx = Math.cos(i * 2.4);
              dy = Math.sin(i * 2.4);
            }
            const divisor = len < 0.1 ? 1 : len;
            const force =
              Math.pow(1 - len / range, 1.35) *
              distance *
              scale *
              clamp(numeric(item.response, 1), 0, 3);
            tx = (dx / divisor) * force;
            ty = (dy / divisor) * force;
            tr = clamp((tx - ty * 0.25) / Math.max(1, distance * scale), -1, 1) * twist;
          }
        }

        const spring = clamp(stiffness, 20, 300);
        const friction = Math.exp(-clamp(damping, 5, 40) * dt);
        b.vx = (b.vx + (tx - b.x) * spring * dt) * friction;
        b.vy = (b.vy + (ty - b.y) * spring * dt) * friction;
        b.vr = (b.vr + (tr - b.r) * spring * dt) * friction;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.r += b.vr * dt;

        if (
          Math.abs(tx - b.x) + Math.abs(ty - b.y) + Math.abs(tr - b.r) +
          Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.vr) > 0.08
        ) {
          moving = true;
        } else {
          b.x = tx;
          b.y = ty;
          b.r = tr;
          b.vx = b.vy = b.vr = 0;
        }
        paint(i);
      });

      if (moving) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const wake = () => {
      if (allowed() && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer = {
        x: ((event.clientX - rect.left) * host.clientWidth) / rect.width,
        y: ((event.clientY - rect.top) * host.clientHeight) / rect.height,
      };
      wake();
    };

    const leave = () => {
      pointer = null;
      wake();
    };

    const preference = () => reset();

    const viewport = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) reset();
    });
    viewport.observe(host);

    const resize = new ResizeObserver(reset);
    resize.observe(host);

    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    host.addEventListener('pointercancel', leave);
    window.addEventListener('blur', reset);
    document.addEventListener('visibilitychange', reset);
    reduced.addEventListener('change', preference);
    fine.addEventListener('change', preference);

    return () => {
      disposed = true;
      reset();
      viewport.disconnect();
      resize.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      host.removeEventListener('pointercancel', leave);
      window.removeEventListener('blur', reset);
      document.removeEventListener('visibilitychange', reset);
      reduced.removeEventListener('change', preference);
      fine.removeEventListener('change', preference);
    };
  }, [enabled, items, radius, distance, stiffness, damping, twist]);

  return (
    <div
      ref={root}
      className={className}
      data-nudge-footer=""
      data-nudge-scope={scopeId}
      style={{
        width: '100%',
        position: 'relative',
        aspectRatio: compact ? mobileRatio : aspectRatio,
        overflow: 'visible',
        isolation: 'isolate',
      }}
    >
      <style>{`
        [data-nudge-scope="${scopeId}"] { container-type: inline-size; container-name: nudge-footer; }
        [data-nudge-scope="${scopeId}"] .nudge-piece { position: absolute; left: var(--nx); top: var(--ny); width: var(--ns); pointer-events: none; will-change: transform; }
        [data-nudge-scope="${scopeId}"] .nudge-piece img { display: block; width: 100%; height: auto; user-select: none; }
        [data-nudge-scope="${scopeId}"] .nudge-badge { display: block; width: 100%; aspect-ratio: 1; position: relative; }
        [data-nudge-scope="${scopeId}"] .nudge-badge-copy { position: absolute; inset: 16%; display: flex; align-items: center; justify-content: center; text-align: center; font-family: var(--font-jakarta), sans-serif; font-weight: 800; font-size: var(--nbf); line-height: 1.04; letter-spacing: -0.035em; white-space: pre-line; }
        [data-nudge-scope="${scopeId}"] .nudge-float { width: 100%; animation: nudgeFloat var(--fd, 5s) ease-in-out var(--fdel, 0s) infinite; will-change: transform; }
        @keyframes nudgeFloat {
          0%   { transform: translateY(0) rotate(0deg); }
          25%  { transform: translateY(-7px) rotate(2.5deg); }
          50%  { transform: translateY(0) rotate(0deg); }
          75%  { transform: translateY(6px) rotate(-2.5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        @container nudge-footer (max-width: 600px) {
          [data-nudge-scope="${scopeId}"] .nudge-piece { left: var(--nmx); top: var(--nmy); width: var(--nms); }
          [data-nudge-scope="${scopeId}"] .nudge-mobile-hidden { display: none; }
          [data-nudge-scope="${scopeId}"] .nudge-badge-copy { font-size: var(--nmbf); }
        }
        @media (prefers-reduced-motion: reduce) {
          [data-nudge-scope="${scopeId}"] .nudge-piece { will-change: auto; }
          [data-nudge-scope="${scopeId}"] .nudge-float { animation: none; }
        }
      `}</style>

      {/* Hidden probe used to measure the wordmark's natural width. */}
      <div
        aria-hidden="true"
        style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
      >
        <span
          ref={measure}
          style={{
            fontFamily,
            fontWeight,
            letterSpacing,
            position: 'absolute',
            display: 'block',
            visibility: 'hidden',
            whiteSpace: 'pre',
            fontSize: 100,
            lineHeight: 1,
            width: 'max-content',
          }}
        >
          {wordmark}
        </span>
      </div>

      <div
        data-nudge-wordmark=""
        style={{
          fontFamily,
          fontWeight,
          letterSpacing,
          position: 'absolute',
          bottom: '0%',
          left: '50%',
          transform: 'translateX(-50%)',
          color,
          fontSize: fontSize ?? '33cqw',
          whiteSpace: 'pre',
          lineHeight: 1.2,
          width: 'max-content',
          zIndex: 1,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {wordmark}
      </div>

      {items.map((item, i) => {
        const size = numeric(item.size, 12);
        const vars = {
          '--nx': `${numeric(item.x, 50)}%`,
          '--ny': `${numeric(item.y, 50)}%`,
          '--ns': `${size}%`,
          '--nmx': `${numeric(item.mobileX ?? item.x, 50)}%`,
          '--nmy': `${numeric(item.mobileY ?? item.y, 50)}%`,
          '--nms': `${numeric(item.mobileSize ?? item.size, 12)}%`,
          '--nbf': `${size * 0.14}cqw`,
          '--nmbf': `${numeric(item.mobileSize ?? item.size, 12) * 0.14}cqw`,
          // Idle float - durasi & delay beda tiap item biar nggak barengan
          '--fd': `${(4 + (i % 5) * 0.6).toFixed(2)}s`,
          '--fdel': `${(-(i * 0.7)).toFixed(2)}s`,
        } as React.CSSProperties;

        return (
          <div
            key={item.name ?? i}
            ref={(el) => {
              elements.current[i] = el;
            }}
            className={`nudge-piece${item.hideOnMobile ? ' nudge-mobile-hidden' : ''}`}
            aria-hidden="true"
            data-nudge-piece={item.name ?? i}
            style={{
              ...vars,
              zIndex: item.layer === 'back' ? 0 : 2,
              transform: `translate(-50%,-50%) rotate(${numeric(item.rotation, 0)}deg)`,
              filter: shadow ? 'drop-shadow(7px 10px 4px rgba(69,16,42,.15))' : undefined,
            }}
          >
            {item.kind === 'badge' ? (
              <div className="nudge-float">
                <div className="nudge-badge">
                  <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', display: 'block' }}>
                    <path d={FLOWER} fill={item.color ?? '#FFCA67'} />
                  </svg>
                  <div className="nudge-badge-copy" style={{ color: item.ink ?? '#72163C' }}>
                    {item.text ?? 'STAY\nPLAYFUL'}
                  </div>
                </div>
              </div>
            ) : item.image?.src ? (
              <div className="nudge-float">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image.src} srcSet={item.image.srcSet} sizes={`${size}vw`} alt="" draggable={false} />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}