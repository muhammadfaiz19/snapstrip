import React from 'react';
import { useCanvas } from '@/hooks/useCanvas';
import { motion } from 'framer-motion';
import { useEditorStore } from '@/store/useEditorStore';
import { getLayoutDimensions } from '@/features/canvas-renderer';

import { CanvasImageAdjuster } from './CanvasImageAdjuster';
import { CanvasTextOverlay } from './CanvasTextOverlay';

export const PhotoStripCanvas = () => {
  const { canvasRef } = useCanvas();
  const { layoutType } = useEditorStore();

  const dims = getLayoutDimensions(layoutType);
  const aspectRatio = dims.width / dims.height;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative flex items-center justify-center p-2"
    >
      <div 
        className="relative shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-500 ease-in-out bg-white rounded-sm" 
        style={{ 
          aspectRatio: `${aspectRatio}`,
          maxHeight: '75vh',
          height: 'auto',
          width: '100%',
          maxWidth: 'min(500px, 85vw)'
        }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />
        {/* Interactive Image Adjuster */}
        <CanvasImageAdjuster />
        {/* Interactive Text Editor */}
        <CanvasTextOverlay />
      </div>

      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-3 text-[9px] font-black text-neutral-400 tracking-[0.3em] uppercase py-2.5 px-6 rounded-full bg-white shadow-xl border border-neutral-100 whitespace-nowrap">
        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
        <span>Studio Canvas</span>
      </div>
    </motion.div>
  );
};
