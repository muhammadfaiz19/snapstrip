import { CatalogFrameData } from '@/types';

const SYMBOLS: Record<string, string> = {
  stars: '★', hearts: '♥', sakura: '✿', spark: '✦', notes: '♪', snow: '❄', moon: '☾',
};

const FONT_FAMILY: Record<'h' | 's' | 'm', string> = {
  h: '"Bangers", Impact, sans-serif',
  s: '"Pacifico", cursive',
  m: '"Press Start 2P", monospace',
};

const makeRng = (seed: number) => {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

/** Area foto pada layout aktif. */
export interface CatalogArea {
  /** Batas atas area foto (padding top). */
  top: number;
  /** Batas bawah area foto (akhir baris terakhir). */
  photoBottom: number;
}

/** Gambar pola latar pada area w×h. */
const drawPattern = (
  g: CanvasRenderingContext2D,
  f: CatalogFrameData,
  w: number,
  h: number,
  rnd: () => number
) => {
  const pc = f.patternColor;
  const p = f.pattern;
  g.fillStyle = pc;
  g.strokeStyle = pc;
  g.globalAlpha = p === 'checker' ? 1 : 0.5;
  g.lineWidth = 5;
  const sx = w / 300;
  const sy = h / 900;

  if (p === 'checker') {
    const size = 36 * sx;
    for (let y = 0; y < h; y += size) for (let x = 0; x < w; x += size) {
      if ((Math.round(x / size) + Math.round(y / size)) % 2) g.fillRect(x, y, size, size);
    }
  } else if (p === 'stripes') {
    g.lineWidth = 14 * sx;
    for (let x = -h; x < w; x += 44 * sx) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + h, 0); g.stroke(); }
  } else if (p === 'dots') {
    for (let i = 0; i < 38; i++) {
      const y = (10 + i * 24) * sy;
      for (let x = (i % 2) * 12 * sx; x < w; x += 24 * sx) {
        g.beginPath(); g.arc(x, y, (2 + (y / h) * 6) * sx, 0, 7); g.fill();
      }
    }
  } else if (p === 'zig') {
    for (let y = 0; y < h; y += 44 * sy) {
      g.beginPath();
      for (let x = 0; x <= w; x += 20 * sx) g.lineTo(x, y + (Math.round(x / (20 * sx)) % 2) * 14 * sy);
      g.stroke();
    }
  } else if (p === 'grid') {
    g.lineWidth = 2;
    g.beginPath();
    for (let x = 0; x < w; x += 30 * sx) { g.moveTo(x, 0); g.lineTo(x, h); }
    for (let y = 0; y < h; y += 30 * sy) { g.moveTo(0, y); g.lineTo(w, y); }
    g.stroke();
  } else if (p === 'dia') {
    g.lineWidth = 3;
    for (let y = 0; y < h + 40; y += 40 * sy) for (let x = 0; x < w + 40; x += 40 * sx) {
      g.beginPath(); g.moveTo(x, y - 20 * sy); g.lineTo(x + 20 * sx, y); g.lineTo(x, y + 20 * sy); g.lineTo(x - 20 * sx, y); g.closePath(); g.stroke();
    }
  } else if (p === 'cross') {
    g.font = `${28 * sx}px sans-serif`;
    for (let y = 20 * sy; y < h; y += 40 * sy) for (let x = (Math.round(y / (40 * sy)) % 2) * 18 * sx; x < w; x += 36 * sx) g.fillText('+', x, y);
  } else if (p === 'sun') {
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * 6.283;
      g.beginPath(); g.moveTo(w / 2, h / 2); g.arc(w / 2, h / 2, Math.max(w, h), a, a + 0.11); g.fill();
    }
  } else if (p === 'tri') {
    for (let y = 0; y < h; y += 44 * sy) for (let x = (Math.round(y / (44 * sy)) % 2) * 22 * sx; x < w; x += 44 * sx) {
      g.beginPath(); g.moveTo(x - 12 * sx, y + 12 * sy); g.lineTo(x + 12 * sx, y + 12 * sy); g.lineTo(x, y - 10 * sy); g.fill();
    }
  } else if (p === 'speed') {
    g.lineWidth = 2;
    for (let i = 0; i < 60; i++) {
      const y = rnd() * h; const x = rnd() * w;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (60 + rnd() * 120) * sx, y); g.stroke();
    }
  } else if (p === 'wave') {
    g.lineWidth = 2;
    for (let y = 0; y < h + 30; y += 18 * sy) for (let x = (Math.round(y / (18 * sy)) % 2) * 20 * sx; x < w + 40; x += 40 * sx) for (let j = 1; j < 4; j++) {
      g.beginPath(); g.arc(x, y, j * 7 * sx, Math.PI, 0); g.stroke();
    }
  } else if (SYMBOLS[p]) {
    for (let i = 0; i < 42; i++) {
      g.font = `${(14 + rnd() * 26) * sx}px serif`;
      g.fillText(SYMBOLS[p], rnd() * w, rnd() * h);
    }
  }
  g.globalAlpha = 1;
};

/** Gambar dekorasi (badge/emoji) pada satu baris area. */
const drawDecorations = (
  g: CanvasRenderingContext2D,
  items: string[],
  w: number,
  yPos: number,
  scale: number
) => {
  items.forEach((t, i) => {
    const x = ((i + 1) / (items.length + 1)) * w;
    g.save();
    g.translate(x, yPos);
    g.rotate(((i % 3) - 1) * 0.2);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (/^[A-Z]/.test(t)) {
      g.beginPath();
      for (let a = 0; a < 24; a++) {
        const R = (a % 2 ? 20 : 30) * scale;
        const th = (a / 24) * 6.283;
        g.lineTo(Math.cos(th) * R, Math.sin(th) * R);
      }
      g.closePath();
      g.fillStyle = '#ffe14d'; g.fill();
      g.lineWidth = 2.5; g.strokeStyle = '#111'; g.stroke();
      g.fillStyle = '#d7142a';
      g.font = `${Math.max(9, Math.min(18, 95 / t.length) * scale)}px ${FONT_FAMILY.h}`;
      g.fillText(t, 0, 1);
    } else {
      g.font = `${Math.max(14, 26 * scale)}px serif`;
      g.fillText(t, 0, 0);
    }
    g.restore();
  });
};

/**
 * Gambar latar bertema katalog yang **menyesuaikan area foto layout**.
 * `area.top` = padding atas, `area.photoBottom` = akhir baris foto terakhir.
 * Judul & watermark ditempatkan pada band bawah; dekorasi pada band atas.
 */
export const drawCatalogBackground = (
  g: CanvasRenderingContext2D,
  f: CatalogFrameData,
  w: number,
  h: number,
  area?: CatalogArea
) => {
  const top = area?.top ?? 40;
  const photoBottom = area?.photoBottom ?? h - 160;
  const scale = w / 300;

  g.save();

  // 1. Gradien dasar
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, f.c1);
  gr.addColorStop(1, f.c2);
  g.fillStyle = gr;
  g.fillRect(0, 0, w, h);

  // 2. Pola
  let seed = f.name.length * 977 + f.category;
  for (let i = 0; i < f.name.length; i++) seed += f.name.charCodeAt(i);
  const rnd = makeRng(seed || 1);
  g.save();
  drawPattern(g, f, w, h, rnd);
  g.restore();

  // 3. Border luar
  g.lineWidth = 10;
  g.strokeStyle = f.borderColor;
  g.strokeRect(5, 5, w - 10, h - 10);

  // 4. Dekorasi pada band atas (di atas foto pertama)
  const deco = f.decorations.split(' ').filter(Boolean);
  const topBand = Math.max(top - 8, 20);
  const topScale = Math.min(scale, topBand / 46);
  const topItems = deco.slice(0, 4);
  if (topItems.length) drawDecorations(g, topItems, w, topBand / 2 + 4, topScale);

  // 5. Judul di band bawah (antara foto terakhir & tepi bawah),
  //    dengan area bawah disisihkan untuk watermark.
  const bandTop = photoBottom;
  const bandH = h - bandTop;
  const watermarkReserve = Math.min(64, bandH * 0.45);
  const titleAreaTop = bandTop + bandH * 0.12;
  const titleAreaH = Math.max(bandH - watermarkReserve - bandH * 0.12, 20);
  const titleY = titleAreaTop + titleAreaH / 2;

  g.fillStyle = f.textColor;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.4)';
  g.shadowBlur = 6;
  let size = (f.font === 'm' ? 22 : 44) * scale;
  // Batasi ukuran agar tidak melebihi lebar maupun tinggi band judul.
  size = Math.min(size, titleAreaH * 0.92);
  do {
    g.font = `${size}px ${FONT_FAMILY[f.font]}`;
    size -= 2;
  } while (g.measureText(f.title).width > w - 70 && size > 10);
  g.fillText(f.title, w / 2, titleY);
  g.shadowBlur = 0;

  g.restore();
};