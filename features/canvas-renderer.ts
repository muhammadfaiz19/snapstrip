import { ImageItem, TextItem, StickerItem, FrameItem, LayoutType } from '@/types';
import { FILTERS } from '@/lib/constants';

export const getLayoutDimensions = (layout: LayoutType) => {
  const paddingX = 40;
  const paddingTop = 40;
  const paddingBottom = 120;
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

export const renderPhotoStrip = async (
  canvas: HTMLCanvasElement,
  images: ImageItem[],
  filterName: string,
  frame: FrameItem | null,
  layout: LayoutType,
  texts: TextItem[],
  stickers: StickerItem[]
): Promise<void> => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dims = getLayoutDimensions(layout);
  canvas.width = dims.width;
  canvas.height = dims.height;

  // Clear canvas
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, dims.width, dims.height);

  // 1. Draw Background / Frame base
  const drawFrameBG = () => {
    switch(frame?.id) {
      case 'minimal-black': ctx.fillStyle = '#171717'; break;
      case 'soft-gray': ctx.fillStyle = '#f5f5f5'; break;
      case 'cute-pink': ctx.fillStyle = '#fdf2f8'; break;
      case 'pastel-blue': ctx.fillStyle = '#eff6ff'; break;
      case 'lavender': ctx.fillStyle = '#f5f3ff'; break;
      case 'mint-green': ctx.fillStyle = '#ecfdf5'; break;
      case 'vintage-paper': ctx.fillStyle = '#fffaf0'; break;
      case 'sepia-board': ctx.fillStyle = '#dcd0c0'; break;
      case 'sunset-blur': {
        const g = ctx.createLinearGradient(0, 0, dims.width, dims.height);
        g.addColorStop(0, '#fdba74'); g.addColorStop(1, '#fb7185');
        ctx.fillStyle = g;
        break;
      }
      case 'ocean-deep': {
        const g = ctx.createLinearGradient(0, 0, dims.width, dims.height);
        g.addColorStop(0, '#22d3ee'); g.addColorStop(1, '#2563eb');
        ctx.fillStyle = g;
        break;
      }
      case 'midnight-neon': {
        const g = ctx.createLinearGradient(0, 0, dims.width, dims.height);
        g.addColorStop(0, '#312e81'); g.addColorStop(1, '#9333ea');
        ctx.fillStyle = g;
        break;
      }
      case 'matcha-latte': {
        const g = ctx.createLinearGradient(0, 0, dims.width, dims.height);
        g.addColorStop(0, '#d9f99d'); g.addColorStop(1, '#34d399');
        ctx.fillStyle = g;
        break;
      }
      default: ctx.fillStyle = '#ffffff';
    }
    ctx.fillRect(0, 0, dims.width, dims.height);
  };
  drawFrameBG();

  // 2. Draw Images
  const filterString = FILTERS.find(f => f.name === filterName)?.filter || 'none';
  
  for (let i = 0; i < dims.slotsCount; i++) {
    const col = i % dims.cols;
    const row = Math.floor(i / dims.cols);
    
    const x = dims.paddingX + (col * (dims.slotWidth + dims.slotGap));
    const y = dims.paddingTop + (row * (dims.slotHeight + dims.slotGap));
    
    // Draw slots background (placeholders)
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(x, y, dims.slotWidth, dims.slotHeight);

    // If image exists for this slot
    if (images[i]) {
      const img = new Image();
      img.src = images[i].src;
      
      await new Promise((resolve) => {
        img.onload = () => {
          ctx.save();
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(x, y, dims.slotWidth, dims.slotHeight, 8);
          } else {
            ctx.rect(x, y, dims.slotWidth, dims.slotHeight);
          }
          ctx.clip();
          
          ctx.filter = filterString;
          const imgRatio = img.width / img.height;
          const slotRatio = dims.slotWidth / dims.slotHeight;
          
          let drawWidth, drawHeight, drawX, drawY;
          if (imgRatio > slotRatio) {
            drawHeight = dims.slotHeight;
            drawWidth = img.width * (dims.slotHeight / img.height);
            drawX = x - (drawWidth - dims.slotWidth) / 2;
            drawY = y;
          } else {
            drawWidth = dims.slotWidth;
            drawHeight = img.height * (dims.slotWidth / img.width);
            drawX = x;
            drawY = y - (drawHeight - dims.slotHeight) / 2;
          }
          ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
          ctx.restore();
          resolve(true);
        };
        img.onerror = () => resolve(false);
      });
    }
  }

  // 3. Draw Stickers
  ctx.filter = 'none';
  for (const sticker of stickers) {
    ctx.font = `${sticker.size * 2}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sticker.emoji, (sticker.x / 100) * dims.width, (sticker.y / 100) * dims.height);
  }

  // 4. Draw Texts
  for (const text of texts) {
    ctx.font = `${text.fontSize * 2}px ${text.fontFamily}`;
    ctx.fillStyle = text.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text.content, (text.x / 100) * dims.width, (text.y / 100) * dims.height);
  }

  // 5. Draw Frame Overlay (Final Layer)
  if (frame?.id === 'polaroid') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 20;
    ctx.strokeRect(10, 10, dims.width - 20, dims.height - 20);
  }
};
