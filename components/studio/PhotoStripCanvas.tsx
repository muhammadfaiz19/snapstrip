import React from 'react';
import { useCanvas } from '@/hooks/useCanvas';
import { motion } from 'framer-motion';
import { useEditorStore } from '@/store/useEditorStore';

import { CanvasImageAdjuster } from './CanvasImageAdjuster';
import { CanvasTextOverlay } from './CanvasTextOverlay';

/**
 * Mengisi penuh kotak induk (parent menentukan ukuran & aspect ratio),
 * sehingga tidak pernah overflow keluar dari stage.
 */
export const PhotoStripCanvas = () => {
  const { canvasRef } = useCanvas();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative flex items-center justify-center w-full h-full p-2"
    >
      <div className="relative shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-500 ease-in-out bg-white rounded-sm w-full h-full overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        {/* Interactive Image Adjuster */}
        <CanvasImageAdjuster />
        {/* Interactive Text Editor */}
        <CanvasTextOverlay />
      </div>
    </motion.div>
  );
};