// language: TSX · file: components/landing/stickynote.tsx - runtime: Next.js App Router (shared primitive)
// *Primitif paper & push pin untuk sticky note - dipakai Testimonials (papan
// *testimoni) dan FeatureCards (kartu "Kenapa SnapStrip") supaya tekstur
// *kertas, bayangan tepi, curl, dan pin tidak terduplikasi di dua tempat.
"use client";

import React from 'react';

export const PIN_SIZE = 26;

export interface PaperConfig {
  tooth: number;
  fibers: boolean;
}

/** Konfigurasi serat kertas default - dipakai semua note di site. */
export const PAPER: PaperConfig = { tooth: 45, fibers: true };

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

/** Lapisan background kertas: highlight diagonal + serat + flek + cloud. */
export function paperSurface(color: string, paper: PaperConfig): React.CSSProperties {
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
export function paperEdges(depth: number, raised: boolean): string {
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
export function liftedCorner(
  side: 'left' | 'right',
  depth: number,
  raised: boolean,
): React.CSSProperties {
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

export function pinAnchor(): number {
  return PIN_SIZE * 0.78;
}

export function pushPinParts(color: string): React.CSSProperties[] {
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
    // spekulasi highlight
    {
      ...disc(tx - S * 0.08, ty - S * 0.09, S * 0.2),
      transform: 'scaleX(1.4) rotate(-32deg)',
      background: 'radial-gradient(closest-side, rgba(255,255,255,0.9) 0, rgba(255,255,255,0) 100%)',
    },
  ];
}