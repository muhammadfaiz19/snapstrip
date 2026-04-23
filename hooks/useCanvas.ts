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
      // Map selected IDs back to image objects, preserving order of selectedImages
      const displayImages = selectedImages
        .map(id => images.find(img => img.id === id))
        .filter((img): img is NonNullable<typeof img> => !!img)
        .slice(0, slotsCount);

      // If no images are selected, use the first N images as fallback (optional, let's see if user likes it better empty)
      // Actually, let's keep it empty or show placeholders as per renderer logic
      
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
      
      // Update global store with dataURL for the result page
      const dataURL = canvasRef.current.toDataURL('image/png');
      setFinalImage(dataURL);
    }
  }, [images, selectedImages, slotsCount, selectedFilter, selectedFrame, layoutType, texts, stickers, showWatermark, setFinalImage]);

  useEffect(() => {
    updateCanvas();
  }, [updateCanvas]);

  return { canvasRef, updateCanvas };
};
