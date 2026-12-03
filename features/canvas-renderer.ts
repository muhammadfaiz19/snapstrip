import { ImageItem, TextItem, StickerItem, FrameItem, LayoutType } from '@/types';
import { FILTERS } from '@/lib/constants';
import { drawCatalogBackground } from '@/features/catalog-frame';

export const getLayoutDimensions = (layout: LayoutType) => {
  const paddingX = 40;
  const paddingTop = 40;
  const paddingBottom = 160; // Increased to accommodate watermark/logo
  const slotGap = 30;
  const width = 800;
  
  let slotsCount = 4;
  let cols = 1;
  let slotAspectRatio = 3/2; // 3:2 landscape photos

  switch (layout) {
    case '1-photo': slotsCount = 1; slotAspectRatio = 4/3; break;
    case '2-photo': slotsCount = 2; slotAspectRatio = 3/2; break;
    case '3-photo': slotsCount = 3; slotAspectRatio = 3/2; break;
    case '4-photo': slotsCount = 4; slotAspectRatio = 3/2; break;
    case '6-photo-strip': slotsCount = 6; slotAspectRatio = 3/2; break;
    case 'grid-2x2': slotsCount = 4; cols = 2; slotAspectRatio = 1; break;
    case 'grid-2x3': slotsCount = 6; cols = 2; slotAspectRatio = 3/2; break;
    case 'grid-3x2': slotsCount = 6; cols = 3; slotAspectRatio = 4/3; break;
    case 'wide-strip-3': slotsCount = 3; slotAspectRatio = 16/9; break;
  }

  const rows = Math.ceil(slotsCount / cols);
  const slotWidth = (width - (paddingX * 2) - (slotGap * (cols - 1))) / cols;
  const slotHeight = slotWidth / slotAspectRatio;
  const height = paddingTop + (rows * slotHeight) + ((rows - 1) * slotGap) + paddingBottom;

  return { width, height, slotsCount, cols, slotWidth, slotHeight, paddingX, paddingTop, slotGap };
};

// Simple image cache to prevent reloading during real-time updates
const imageCache = new Map<string, HTMLImageElement>();

const loadImage = (src: string): Promise<HTMLImageElement> => {
  if (imageCache.has(src)) return Promise.resolve(imageCache.get(src)!);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      imageCache.set(src, img);
      resolve(img);
    };
    img.onerror = reject;
  });
};

/**
 * Cover-fit satu foto ke slot + zoom, mengembalikan ukuran gambar final
 * dan batas geser (maxShift) per sumbu. Satu sumber kebenaran untuk
 * renderer & adjuster supaya clamp-nya konsisten.
 */
export const computeImageCover = (
  imgWidth: number,
  imgHeight: number,
  slotWidth: number,
  slotHeight: number,
  zoom: number
) => {
  const imgRatio = imgWidth / imgHeight;
  const slotRatio = slotWidth / slotHeight;
  const dw = imgRatio > slotRatio ? imgWidth * (slotHeight / imgHeight) : slotWidth;
  const dh = imgRatio > slotRatio ? slotHeight : imgHeight * (slotWidth / imgWidth);
  const zoomedW = dw * zoom;
  const zoomedH = dh * zoom;
  return {
    zoomedW,
    zoomedH,
    maxShiftX: (zoomedW - slotWidth) / 2,
    maxShiftY: (zoomedH - slotHeight) / 2,
  };
};

/** Natural size gambar dari cache renderer (tanpa reload). */
export const getImageNaturalSize = async (
  src: string
): Promise<{ width: number; height: number }> => {
  const img = await loadImage(src);
  return { width: img.width, height: img.height };
};

/** Clamp offset persen adjuster ke [-100, 100] (100 = tepi sejajar slot). */
export const clampCropOffset = (value: number): number =>
  Math.max(-100, Math.min(100, value));

// Bentuk path slot sesuai gaya frame katalog (fallback rounded rect).
const buildSlotPath = (
  ctx: CanvasRenderingContext2D,
  shape: string | undefined,
  x: number,
  y: number,
  w: number,
  h: number
) => {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const radius = 12;
  ctx.beginPath();
  // Bentuk non-persegi hanya dipakai untuk slot yang cukup "kotak"
  // agar foto pada layout lebar tidak terpotong berlebihan.
  const compact = w / h < 1.2;
  if (compact && shape === 'circle') {
    ctx.arc(cx, cy, Math.min(w, h) / 2, 0, Math.PI * 2);
  } else if (compact && shape === 'oval') {
    ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
  } else if (compact && shape === 'arch') {
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + w / 2);
    ctx.arc(cx, y + w / 2, w / 2, Math.PI, 0);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
  } else if (compact && (shape === 'cut' || shape === 'torn')) {
    const c = Math.min(24, w / 6);
    ctx.moveTo(x + c, y);
    ctx.lineTo(x + w - c, y);
    ctx.lineTo(x + w, y + c);
    ctx.lineTo(x + w, y + h - c);
    ctx.lineTo(x + w - c, y + h);
    ctx.lineTo(x + c, y + h);
    ctx.lineTo(x, y + h - c);
    ctx.lineTo(x, y + c);
    ctx.closePath();
  } else if (compact && shape === 'heart') {
    const s = Math.min(w, h * 1.15);
    const hx = cx - s / 2;
    const hy = cy - s * 0.43;
    const hw = s;
    const hh = s * 0.86;
    ctx.moveTo(cx, hy + hh);
    ctx.bezierCurveTo(hx - hw * 0.1, hy + hh * 0.55, hx + hw * 0.02, hy - hh * 0.05, cx, hy + hh * 0.28);
    ctx.bezierCurveTo(hx + hw * 0.98, hy - hh * 0.05, hx + hw * 1.1, hy + hh * 0.55, cx, hy + hh);
    ctx.closePath();
  } else if (shape === 'round') {
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, Math.min(28, w / 6));
    else ctx.rect(x, y, w, h);
  } else if (ctx.roundRect) {
    ctx.roundRect(x, y, w, h, radius);
  } else {
    ctx.rect(x, y, w, h);
  }
};

export const renderPhotoStrip = async (
  canvas: HTMLCanvasElement,
  images: ImageItem[],
  filterName: string,
  frame: FrameItem | null,
  layout: LayoutType,
  texts: TextItem[],
  stickers: StickerItem[],
  showWatermark: boolean = true,
  skipTexts: boolean = false
): Promise<void> => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dims = getLayoutDimensions(layout);
  canvas.width = dims.width;
  canvas.height = dims.height;
  const photoBottom = dims.paddingTop + Math.ceil(dims.slotsCount / dims.cols) * dims.slotHeight + (Math.ceil(dims.slotsCount / dims.cols) - 1) * dims.slotGap;
  const catalogArea = { top: dims.paddingTop, photoBottom };

  // Clear & Draw BG
  ctx.clearRect(0, 0, dims.width, dims.height);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, dims.width, dims.height);

  const drawFrameBG = () => {
    ctx.save();
    const w = dims.width, h = dims.height;

    // Helper: fill solid
    const solid = (c: string) => { ctx.fillStyle = c; ctx.fillRect(0, 0, w, h); };
    // Helper: linear gradient
    const grad = (c1: string, c2: string, c3?: string) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, c1);
      if (c3) { g.addColorStop(0.5, c2); g.addColorStop(1, c3); }
      else { g.addColorStop(1, c2); }
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    };
    // Helper: polka dots
    const dots = (bg: string, dotColor: string, spacing: number = 40, radius: number = 3) => {
      solid(bg);
      ctx.fillStyle = dotColor;
      for (let x = 0; x < w; x += spacing) for (let y = 0; y < h; y += spacing) {
        ctx.beginPath(); ctx.arc(x + spacing/2, y + spacing/2, radius, 0, Math.PI * 2); ctx.fill();
      }
    };
    // Helper: checkerboard
    const checkers = (bg: string, checkColor: string, size: number = 40) => {
      solid(bg);
      ctx.fillStyle = checkColor;
      for (let x = 0; x < w; x += size * 2) for (let y = 0; y < h; y += size) {
        ctx.fillRect(x + (y % (size * 2) === 0 ? 0 : size), y, size, size);
      }
    };
    // Helper: horizontal stripes
    const stripes = (bg: string, stripeColor: string, gap: number = 20, thickness: number = 2) => {
      solid(bg);
      ctx.fillStyle = stripeColor;
      for (let y = 0; y < h; y += gap) {
        ctx.fillRect(0, y, w, thickness);
      }
    };

    // Frame katalog prosedural (latar bertema) atau warna custom.
    if (frame?.catalog) {
      drawCatalogBackground(ctx, frame.catalog, w, h, catalogArea);
      ctx.restore();
      return;
    }
    if (frame?.id === 'custom-color') {
      solid(frame.customColor || '#f5f0ff');
      ctx.restore();
      return;
    }

    switch(frame?.id) {
      // === MINIMAL ===
      case 'minimal-black': solid('#171717'); break;
      case 'soft-gray': solid('#f5f5f5'); break;
      case 'warm-cream': solid('#faf5ee'); break;
      case 'slate-modern': solid('#cbd5e1'); break;

      // === CUTE / KAWAII ===
      case 'cute-pink': solid('#fdf2f8'); break;
      case 'dotted-pink': dots('#fdf2f8', '#fbcfe8'); break;
      case 'pastel-blue': solid('#eff6ff'); break;
      case 'checkered-blue': checkers('#eff6ff', '#dbeafe'); break;
      case 'lavender': solid('#f5f3ff'); break;
      case 'dotted-lavender': dots('#f5f3ff', '#c4b5fd'); break;
      case 'peach-cream': solid('#fff7ed'); break;
      case 'mint-candy': solid('#ecfdf5'); break;
      case 'strawberry-milk': solid('#fff1f2'); break;
      case 'baby-yellow': solid('#fefce8'); break;
      case 'checkered-pink': checkers('#fdf2f8', '#fce7f3'); break;
      case 'striped-candy': stripes('#fdf2f8', '#fbcfe8'); break;

      // === COUPLE / ROMANTIC ===
      case 'rose-gold': grad('#fecdd3', '#fde68a'); break;
      case 'blush-love': grad('#fbcfe8', '#fda4af'); break;
      case 'champagne-dream': grad('#fef3c7', '#fde68a'); break;
      case 'valentine-red': solid('#fff1f2'); break;
      case 'dotted-heart': dots('#fff1f2', '#fca5a5'); break;
      case 'twilight-romance': grad('#d8b4fe', '#f9a8d4'); break;
      case 'golden-love': grad('#fde68a', '#fbbf24'); break;

      // === MASCULINE / BOLD ===
      case 'dark-steel': grad('#1f2937', '#111827'); break;
      case 'carbon-fiber': {
        solid('#262626');
        ctx.fillStyle = '#303030';
        for (let x = 0; x < w; x += 10) for (let y = 0; y < h; y += 10) {
          if ((x + y) % 20 === 0) ctx.fillRect(x, y, 5, 5);
        }
        break;
      }
      case 'navy-commander': solid('#172554'); break;
      case 'forest-dark': solid('#022c22'); break;
      case 'crimson-edge': grad('#7f1d1d', '#450a0a'); break;
      case 'smoke-black': grad('#404040', '#171717'); break;
      case 'electric-blue': grad('#1e40af', '#0891b2'); break;

      // === GRADIENTS & PATTERNS ===
      case 'sunset-blur': grad('#fdba74', '#fb7185'); break;
      case 'ocean-deep': grad('#22d3ee', '#2563eb'); break;
      case 'midnight-neon': grad('#312e81', '#9333ea'); break;
      case 'matcha-latte': grad('#d9f99d', '#34d399'); break;
      case 'aurora-borealis': grad('#4ade80', '#22d3ee', '#3b82f6'); break;
      case 'cotton-candy': grad('#f9a8d4', '#c084fc', '#93c5fd'); break;
      case 'fire-ember': grad('#ef4444', '#f97316', '#fde047'); break;
      case 'tropical-vibes': grad('#fde047', '#86efac', '#22d3ee'); break;
      case 'berry-crush': grad('#d946ef', '#7e22ce'); break;
      case 'peachy-sunset': grad('#fed7aa', '#fecdd3', '#f9a8d4'); break;
      case 'cosmic-purple': grad('#7c3aed', '#a855f7', '#e879f9'); break;

      case 'starry-night': {
        solid('#1e1b4b');
        ctx.fillStyle = '#eef2ff';
        // Use seeded random for consistent stars
        for (let i = 0; i < 100; i++) {
          const px = ((i * 7919 + 1) % 1000) / 1000 * w;
          const py = ((i * 6271 + 3) % 1000) / 1000 * h;
          const r = ((i * 3571) % 3) * 0.5 + 1;
          ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
        }
        break;
      }

      // === NATURE ===
      case 'sage-green': solid('#e8ede5'); break;
      case 'earth-tone': solid('#e8ddd0'); break;
      case 'sky-blue': solid('#e0f2fe'); break;
      case 'sand-beach': solid('#f5e6d3'); break;
      case 'forest-green': solid('#dcfce7'); break;

      // === PARTY ===
      case 'neon-party': {
        solid('#0a0a0a');
        // Neon border glow
        ctx.strokeStyle = '#39ff14';
        ctx.lineWidth = 6;
        ctx.shadowColor = '#39ff14';
        ctx.shadowBlur = 20;
        ctx.strokeRect(15, 15, w - 30, h - 30);
        ctx.shadowBlur = 0;
        break;
      }
      case 'disco-vibes': grad('#e879f9', '#fde047', '#22d3ee'); break;
      case 'confetti-white': {
        solid('#ffffff');
        const confettiColors = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
        for (let i = 0; i < 60; i++) {
          const cx = ((i * 8291 + 5) % 1000) / 1000 * w;
          const cy = ((i * 4729 + 7) % 1000) / 1000 * h;
          ctx.fillStyle = confettiColors[i % confettiColors.length];
          ctx.globalAlpha = 0.4;
          ctx.fillRect(cx, cy, 8, 4);
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'birthday-splash': grad('#f9a8d4', '#fde68a', '#93c5fd'); break;

      // === VINTAGE / RETRO ===
      case 'vintage-paper': solid('#fffaf0'); break;
      case 'sepia-board': solid('#dcd0c0'); break;
      case 'retro-grid': {
        solid('#1a1a2e');
        ctx.strokeStyle = '#e91e9c';
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.3;
        for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
        for (let y = 0; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
        ctx.globalAlpha = 1;
        break;
      }
      case 'retro-orange': grad('#fed7aa', '#fbbf24'); break;
      case 'film-strip': {
        solid('#262626');
        // Draw film sprocket holes at top and bottom
        ctx.fillStyle = '#1a1a1a';
        for (let x = 20; x < w; x += 50) {
          ctx.fillRect(x, 5, 20, 15);
          ctx.fillRect(x, h - 20, 20, 15);
        }
        break;
      }

      default: solid('#ffffff');
    }
    ctx.restore();
  };
  drawFrameBG();

  // 2. Draw Images
  const filterString = FILTERS.find(f => f.name === filterName)?.filter || 'none';
  
  for (let i = 0; i < dims.slotsCount; i++) {
    const col = i % dims.cols;
    const row = Math.floor(i / dims.cols);
    const x = dims.paddingX + (col * (dims.slotWidth + dims.slotGap));
    const y = dims.paddingTop + (row * (dims.slotHeight + dims.slotGap));
    
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    if (!frame?.catalog) ctx.fillRect(x, y, dims.slotWidth, dims.slotHeight);

    if (images[i]) {
      try {
        const img = await loadImage(images[i].src);
        ctx.save();
        buildSlotPath(ctx, frame?.catalog?.shape, x, y, dims.slotWidth, dims.slotHeight);
        ctx.clip();
        ctx.filter = filterString;

        // Cover-fit + zoom (satu sumber kebenaran bersama adjuster)
        const zoom = images[i].cropZoom ?? 1.0;
        const { zoomedW, zoomedH, maxShiftX, maxShiftY } = computeImageCover(
          img.width,
          img.height,
          dims.slotWidth,
          dims.slotHeight,
          zoom
        );

        // Posisi awal: gambar di-center ke slot
        let dx = x - maxShiftX;
        let dy = y - maxShiftY;

        // Pan offset - clamp ke [-1, 1] supaya tepi gambar tidak pernah
        // melewati slot (offset > 100 akan bikin celah kosong = bug kepotong)
        const offsetX = clampCropOffset(images[i].cropOffsetX ?? 0) / 100;
        const offsetY = clampCropOffset(images[i].cropOffsetY ?? 0) / 100;

        dx += offsetX * maxShiftX;
        dy += offsetY * maxShiftY;

        ctx.drawImage(img, dx, dy, zoomedW, zoomedH);

        // --- Post-processing (Vignette) ---
        if (filterName === 'vignette-black') {
          const centerX = x + dims.slotWidth / 2;
          const centerY = y + dims.slotHeight / 2;
          const radius = Math.max(dims.slotWidth, dims.slotHeight) * 0.7;
          const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
          grad.addColorStop(0, 'transparent');
          grad.addColorStop(1, 'rgba(0,0,0,0.6)');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, dims.slotWidth, dims.slotHeight);
        } else if (filterName === 'vignette-white') {
          const centerX = x + dims.slotWidth / 2;
          const centerY = y + dims.slotHeight / 2;
          const radius = Math.max(dims.slotWidth, dims.slotHeight) * 0.7;
          const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
          grad.addColorStop(0, 'transparent');
          grad.addColorStop(1, 'rgba(255,255,255,0.6)');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, dims.slotWidth, dims.slotHeight);
        } else if (filterName === 'light-leak') {
          const grad = ctx.createLinearGradient(x, y, x + dims.slotWidth, y + dims.slotHeight);
          grad.addColorStop(0, 'rgba(255, 100, 0, 0.3)');
          grad.addColorStop(0.2, 'rgba(255, 150, 50, 0.1)');
          grad.addColorStop(0.5, 'transparent');
          grad.addColorStop(0.8, 'rgba(255, 50, 200, 0.05)');
          grad.addColorStop(1, 'rgba(255, 100, 0, 0.2)');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, dims.slotWidth, dims.slotHeight);
        } else if (filterName === 'film-grain') {
          ctx.save();
          ctx.globalCompositeOperation = 'overlay';
          ctx.globalAlpha = 0.1;
          const noiseSize = 128;
          const noiseCanvas = document.createElement('canvas');
          noiseCanvas.width = noiseSize;
          noiseCanvas.height = noiseSize;
          const nctx = noiseCanvas.getContext('2d');
          if (nctx) {
            const idata = nctx.createImageData(noiseSize, noiseSize);
            for (let i = 0; i < idata.data.length; i += 4) {
              const v = Math.random() * 255;
              idata.data[i] = v; idata.data[i+1] = v; idata.data[i+2] = v; idata.data[i+3] = 255;
            }
            nctx.putImageData(idata, 0, 0);
            const pattern = ctx.createPattern(noiseCanvas, 'repeat');
            if (pattern) {
              ctx.fillStyle = pattern;
              ctx.fillRect(x, y, dims.slotWidth, dims.slotHeight);
            }
          }
          ctx.restore();
        }

        ctx.restore();
      } catch (err) {
        console.error("Image render fail", err);
      }
    }
  }

  // 2b. Border slot mengikuti warna bingkai katalog
  if (frame?.catalog) {
    ctx.save();
    ctx.filter = 'none';
    ctx.lineWidth = 6;
    ctx.strokeStyle = frame.catalog.borderColor;
    for (let i = 0; i < dims.slotsCount; i++) {
      const col = i % dims.cols;
      const row = Math.floor(i / dims.cols);
      const x = dims.paddingX + col * (dims.slotWidth + dims.slotGap);
      const y = dims.paddingTop + row * (dims.slotHeight + dims.slotGap);
      buildSlotPath(ctx, frame.catalog.shape, x, y, dims.slotWidth, dims.slotHeight);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. Draw Stickers (isolated from filters)
  ctx.save();
  ctx.filter = 'none';
  ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  const emojiFont = '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", sans-serif';
  for (const sticker of stickers) {
    ctx.save();
    ctx.font = `${sticker.size * 1.5}px ${emojiFont}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.2)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.fillText(sticker.emoji, (sticker.x / 100) * dims.width, (sticker.y / 100) * dims.height);
    ctx.restore();
  }
  ctx.restore();

  // 4. Draw Texts
  if (!skipTexts) {
    ctx.save();
    ctx.filter = 'none';
    for (const text of texts) {
      ctx.save();
      ctx.globalAlpha = text.opacity ?? 1.0;
      
      // Ensure font is loaded before drawing
      const fontFamily = text.fontFamily === 'Jakarta Sans' ? 'Plus Jakarta Sans' : text.fontFamily;
      const fontStyle = `${text.fontSize * 1.5}px "${fontFamily}"`;
      
      try {
        await document.fonts.load(fontStyle);
      } catch {
        console.warn("Font load failed:", fontStyle);
      }

      ctx.font = fontStyle;
      ctx.fillStyle = text.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text.content, (text.x / 100) * dims.width, (text.y / 100) * dims.height);
      ctx.restore();
    }
    ctx.restore();
  }

  // 5. Draw Watermark
  if (showWatermark) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    
    // Auto-contrast watermark based on frame brightness
    const darkFrames = [
      'minimal-black', 'midnight-neon', 'starry-night', 'ocean-deep',
      'dark-steel', 'carbon-fiber', 'navy-commander', 'forest-dark',
      'crimson-edge', 'smoke-black', 'electric-blue', 'neon-party',
      'retro-grid', 'film-strip', 'berry-crush', 'cosmic-purple'
    ];
    const isDarkFrame = frame?.isDark ?? darkFrames.includes(frame?.id || '');
    
    // Watermark Text (Subtle Domain)
    // Watermark Text (Subtle Domain) - naikkan pada frame katalog agar tidak menabrak judul
    const watermarkY = frame?.catalog
      ? dims.height - Math.min(30, (dims.height - photoBottom) * 0.18)
      : dims.height - 45;
    ctx.font = frame?.catalog ? '500 16px Inter, sans-serif' : '500 18px Inter, sans-serif';
    ctx.fillStyle = isDarkFrame ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.25)';
    ctx.fillText('snapstrip.empaiss.my.id', dims.width / 2, watermarkY);
    
    ctx.restore();
  }

  // 6. Draw Frame Overlay
  if (frame?.id === 'polaroid') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 20;
    ctx.strokeRect(10, 10, dims.width - 20, dims.height - 20);
  }
};
