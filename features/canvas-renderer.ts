import { ImageItem, TextItem, StickerItem, FrameItem, LayoutType } from '@/types';
import { FILTERS } from '@/lib/constants';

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

  // Set canvas dimensions (High quality, portrait aspect ratio for strip)
  const width = 800;
  const height = layout === '2-photo' ? 1200 : layout === '3-photo' ? 1800 : 2400;
  
  canvas.width = width;
  canvas.height = height;

  // Clear canvas
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  // 1. Draw Background / Frame base
  if (frame?.id === 'minimal-black') {
      ctx.fillStyle = '#171717';
      ctx.fillRect(0, 0, width, height);
  } else if (frame?.id === 'cute-pink') {
      ctx.fillStyle = '#fdf2f8';
      ctx.fillRect(0, 0, width, height);
  } else if (frame?.id === 'vintage-paper') {
      ctx.fillStyle = '#fffaf0';
      ctx.fillRect(0, 0, width, height);
  }

  // Calculate layout slots
  const slotsCount = layout === '2-photo' ? 2 : layout === '3-photo' ? 3 : 4;
  const padding = 60;
  const slotGap = 40;
  const availableHeight = height - (padding * 2) - (slotGap * (slotsCount - 1));
  const slotWidth = width - (padding * 2);
  const slotHeight = availableHeight / slotsCount;

  // 2. Draw Images
  const filterString = FILTERS.find(f => f.name === filterName)?.filter || 'none';
  
  for (let i = 0; i < slotsCount; i++) {
    const x = padding;
    const y = padding + (i * (slotHeight + slotGap));
    
    // Draw slots background (placeholders)
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(x, y, slotWidth, slotHeight);

    // If image exists for this slot
    if (images[i]) {
      const img = new Image();
      img.src = images[i].src;
      
      await new Promise((resolve) => {
        img.onload = () => {
          ctx.save();
          
          // Create clipping region for current slot
          ctx.beginPath();
          ctx.rect(x, y, slotWidth, slotHeight);
          ctx.clip();
          
          // Apply filter
          ctx.filter = filterString;
          
          // Calculate Aspect Fit (Cover)
          const imgRatio = img.width / img.height;
          const slotRatio = slotWidth / slotHeight;
          
          let drawWidth, drawHeight, drawX, drawY;
          
          if (imgRatio > slotRatio) {
            drawHeight = slotHeight;
            drawWidth = img.width * (slotHeight / img.height);
            drawX = x - (drawWidth - slotWidth) / 2;
            drawY = y;
          } else {
            drawWidth = slotWidth;
            drawHeight = img.height * (slotWidth / img.width);
            drawX = x;
            drawY = y - (drawHeight - slotHeight) / 2;
          }
          
          ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
          
          ctx.restore();
          resolve(true);
        };
      });
    }
  }

  // 3. Draw Stickers
  for (const sticker of stickers) {
    ctx.font = `${sticker.size * 2}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.filter = 'none';
    ctx.fillText(
      sticker.emoji, 
      (sticker.x / 100) * width, 
      (sticker.y / 100) * height
    );
  }

  // 4. Draw Texts
  for (const text of texts) {
    ctx.font = `${text.fontSize * 2}px ${text.fontFamily}`;
    ctx.fillStyle = text.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.filter = 'none';
    ctx.fillText(
      text.content, 
      (text.x / 100) * width, 
      (text.y / 100) * height
    );
  }

  // 5. Draw Frame Overlay (Final Layer)
  // In a real app, we'd draw PNG overlays here.
  // For demo, we'll draw simple border frames.
  ctx.filter = 'none';
  ctx.strokeStyle = '#ffffff00';
  if (frame?.id === 'polaroid') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 20;
    ctx.strokeRect(0, 0, width, height);
  }
};
