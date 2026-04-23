import { useRef, useEffect, useCallback } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { renderPhotoStrip } from '@/features/canvas-renderer';

export const useCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, selectedFilter, selectedFrame, layoutType, texts, stickers, setFinalImage } = useEditorStore();

  const updateCanvas = useCallback(async () => {
    if (canvasRef.current) {
      await renderPhotoStrip(
        canvasRef.current,
        images,
        selectedFilter,
        selectedFrame,
        layoutType,
        texts,
        stickers
      );
      
      // Update global store with dataURL for the result page
      const dataURL = canvasRef.current.toDataURL('image/png');
      setFinalImage(dataURL);
    }
  }, [images, selectedFilter, selectedFrame, layoutType, texts, stickers, setFinalImage]);

  useEffect(() => {
    updateCanvas();
  }, [updateCanvas]);

  return { canvasRef, updateCanvas };
};
