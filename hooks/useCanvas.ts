import { useRef, useEffect, useCallback } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { renderPhotoStrip, getLayoutDimensions } from '@/features/canvas-renderer';
import { LAYOUTS } from '@/lib/constants';

export const useCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, selectedImages, selectedFilter, selectedFrame, layoutType, texts, stickers, showWatermark, setFinalImage } = useEditorStore();
  const slotsCount = LAYOUTS.find(l => l.id === layoutType)?.slots || 4;

  const updateCanvas = useCallback(async () => {
    if (canvasRef.current) {
      const displayImages = selectedImages
        .map(id => images.find(img => img.id === id))
        .filter((img): img is NonNullable<typeof img> => !!img)
        .slice(0, slotsCount);
      
      await renderPhotoStrip(
        canvasRef.current,
        displayImages,
        selectedFilter,
        selectedFrame,
        layoutType,
        texts,
        stickers,
        showWatermark,
        true // skipTexts in editor
      );
    }
  }, [images, selectedImages, slotsCount, selectedFilter, selectedFrame, layoutType, texts, stickers, showWatermark]);

  useEffect(() => {
    updateCanvas();
  }, [updateCanvas]);

  // Debounced final image update for result page (using off-screen canvas)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (canvasRef.current) {
        const dims = getLayoutDimensions(layoutType);
        const offscreenCanvas = document.createElement('canvas');
        offscreenCanvas.width = dims.width;
        offscreenCanvas.height = dims.height;

        const displayImages = selectedImages
          .map(id => images.find(img => img.id === id))
          .filter((img): img is NonNullable<typeof img> => !!img)
          .slice(0, slotsCount);

        renderPhotoStrip(
          offscreenCanvas,
          displayImages,
          selectedFilter,
          selectedFrame,
          layoutType,
          texts,
          stickers,
          showWatermark,
          false // Include texts for the final export
        ).then(() => {
          const dataURL = offscreenCanvas.toDataURL('image/png');
          setFinalImage(dataURL);
          offscreenCanvas.remove();
        });
      }
    }, 800); // Slightly longer debounce for final generation
    return () => clearTimeout(timer);
  }, [images, selectedImages, slotsCount, selectedFilter, selectedFrame, layoutType, texts, stickers, showWatermark, setFinalImage]);

  return { canvasRef, updateCanvas };
};
