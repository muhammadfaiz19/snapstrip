import { useRef, useEffect, useCallback } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { renderPhotoStrip } from '@/features/canvas-renderer';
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
        showWatermark
      );
    }
  }, [images, selectedImages, slotsCount, selectedFilter, selectedFrame, layoutType, texts, stickers, showWatermark]);

  useEffect(() => {
    updateCanvas();
  }, [updateCanvas]);

  // Debounced final image update for result page
  useEffect(() => {
    const timer = setTimeout(() => {
      if (canvasRef.current) {
        const dataURL = canvasRef.current.toDataURL('image/png');
        setFinalImage(dataURL);
      }
    }, 500); // 500ms debounce
    return () => clearTimeout(timer);
  }, [images, selectedFilter, selectedFrame, layoutType, texts, stickers, showWatermark, setFinalImage]);

  return { canvasRef, updateCanvas };
};
