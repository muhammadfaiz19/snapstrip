import { ImageItem, TextItem, StickerItem, FrameItem, LayoutType } from '@/types';
import { FILTERS } from '@/lib/constants';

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

  // Clear & Draw BG
  ctx.clearRect(0, 0, dims.width, dims.height);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, dims.width, dims.height);

  const drawFrameBG = () => {
    ctx.save();
    switch(frame?.id) {
      case 'minimal-black': ctx.fillStyle = '#171717'; ctx.fillRect(0, 0, dims.width, dims.height); break;
      case 'soft-gray': ctx.fillStyle = '#f5f5f5'; ctx.fillRect(0, 0, dims.width, dims.height); break;
      case 'cute-pink': ctx.fillStyle = '#fdf2f8'; ctx.fillRect(0, 0, dims.width, dims.height); break;
      case 'pastel-blue': ctx.fillStyle = '#eff6ff'; ctx.fillRect(0, 0, dims.width, dims.height); break;
      case 'lavender': ctx.fillStyle = '#f5f3ff'; ctx.fillRect(0, 0, dims.width, dims.height); break;
      case 'mint-green': ctx.fillStyle = '#ecfdf5'; ctx.fillRect(0, 0, dims.width, dims.height); break;
      case 'vintage-paper': ctx.fillStyle = '#fffaf0'; ctx.fillRect(0, 0, dims.width, dims.height); break;
      case 'sepia-board': ctx.fillStyle = '#dcd0c0'; ctx.fillRect(0, 0, dims.width, dims.height); break;
      
      case 'dotted-pink': {
        ctx.fillStyle = '#fdf2f8'; ctx.fillRect(0, 0, dims.width, dims.height);
        ctx.fillStyle = '#fbcfe8';
        for(let x=0; x<dims.width; x+=40) for(let y=0; y<dims.height; y+=40) {
           ctx.beginPath(); ctx.arc(x+20, y+20, 3, 0, Math.PI*2); ctx.fill();
        }
        break;
      }
      case 'starry-night': {
        ctx.fillStyle = '#1e1b4b'; ctx.fillRect(0, 0, dims.width, dims.height);
        ctx.fillStyle = '#eef2ff';
        for(let i=0; i<80; i++) {
           ctx.beginPath(); ctx.arc(Math.random()*dims.width, Math.random()*dims.height, 1.5, 0, Math.PI*2); ctx.fill();
        }
        break;
      }
      case 'checkered-blue': {
        ctx.fillStyle = '#eff6ff'; ctx.fillRect(0, 0, dims.width, dims.height);
        ctx.fillStyle = '#dbeafe';
        const size = 40;
        for(let x=0; x<dims.width; x+=size*2) for(let y=0; y<dims.height; y+=size) {
           ctx.fillRect(x + (y % (size*2) === 0 ? 0 : size), y, size, size);
        }
        break;
      }

      case 'sunset-blur': {
        const g = ctx.createLinearGradient(0, 0, dims.width, dims.height);
        g.addColorStop(0, '#fdba74'); g.addColorStop(1, '#fb7185');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, dims.width, dims.height);
        break;
      }
      case 'ocean-deep': {
        const g = ctx.createLinearGradient(0, 0, dims.width, dims.height);
        g.addColorStop(0, '#22d3ee'); g.addColorStop(1, '#2563eb');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, dims.width, dims.height);
        break;
      }
      case 'midnight-neon': {
        const g = ctx.createLinearGradient(0, 0, dims.width, dims.height);
        g.addColorStop(0, '#312e81'); g.addColorStop(1, '#9333ea');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, dims.width, dims.height);
        break;
      }
      case 'matcha-latte': {
        const g = ctx.createLinearGradient(0, 0, dims.width, dims.height);
        g.addColorStop(0, '#d9f99d'); g.addColorStop(1, '#34d399');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, dims.width, dims.height);
        break;
      }
      default: ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, dims.width, dims.height);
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
    ctx.fillRect(x, y, dims.slotWidth, dims.slotHeight);

    if (images[i]) {
      try {
        const img = await loadImage(images[i].src);
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, dims.slotWidth, dims.slotHeight, 8);
        else ctx.rect(x, y, dims.slotWidth, dims.slotHeight);
        ctx.clip();
        ctx.filter = filterString;

        const imgRatio = img.width / img.height;
        const slotRatio = dims.slotWidth / dims.slotHeight;
        let dw, dh, dx, dy;

        if (imgRatio > slotRatio) {
          dh = dims.slotHeight;
          dw = img.width * (dims.slotHeight / img.height);
          dx = x - (dw - dims.slotWidth) / 2;
          dy = y;
        } else {
          dw = dims.slotWidth;
          dh = img.height * (dims.slotWidth / img.width);
          dx = x;
          dy = y - (dh - dims.slotHeight) / 2;
        }

        // Apply zoom
        const zoom = images[i].cropZoom ?? 1.0;
        const zoomedW = dw * zoom;
        const zoomedH = dh * zoom;

        // Recalculate center offset after zoom
        dx = x - (zoomedW - dims.slotWidth) / 2;
        dy = y - (zoomedH - dims.slotHeight) / 2;

        // Apply pan offset
        const maxShiftX = (zoomedW - dims.slotWidth) / 2;
        const maxShiftY = (zoomedH - dims.slotHeight) / 2;
        const offsetX = images[i].cropOffsetX ?? 0;
        const offsetY = images[i].cropOffsetY ?? 0;

        dx += (offsetX / 100) * maxShiftX;
        dy += (offsetY / 100) * maxShiftY;

        ctx.drawImage(img, dx, dy, zoomedW, zoomedH);
        ctx.restore();
      } catch (err) {
        console.error("Image render fail", err);
      }
    }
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
    const darkFrames = ['minimal-black', 'midnight-neon', 'starry-night', 'ocean-deep'];
    const isDarkFrame = darkFrames.includes(frame?.id || '');
    
    // Watermark Text (Subtle Domain)
    ctx.font = '500 18px Inter, sans-serif';
    ctx.fillStyle = isDarkFrame ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.25)';
    ctx.fillText('snapstrip.empaiss.my.id', dims.width / 2, dims.height - 45);
    
    ctx.restore();
  }

  // 6. Draw Frame Overlay
  if (frame?.id === 'polaroid') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 20;
    ctx.strokeRect(10, 10, dims.width - 20, dims.height - 20);
  }
};
