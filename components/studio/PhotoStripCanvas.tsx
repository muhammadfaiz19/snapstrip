import React from 'react';
import { useCanvas } from '@/hooks/useCanvas';
import { motion } from 'framer-motion';
import { useEditorStore } from '@/store/useEditorStore';

export const PhotoStripCanvas = () => {
  const { canvasRef } = useCanvas();
  const { layoutType } = useEditorStore();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative shadow-2xl flex items-center justify-center p-4 bg-white rounded-lg border border-neutral-200"
    >
      <div 
        className="relative overflow-hidden" 
        style={{ 
          aspectRatio: layoutType === '2-photo' ? '2/3' : layoutType === '3-photo' ? '2/4.5' : '2/6',
          maxHeight: '75vh',
          width: 'auto'
        }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain"
          style={{ width: 'auto', height: '100%' }}
        />
      </div>

      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 text-xs font-bold text-neutral-400 tracking-widest uppercase py-2 px-4 rounded-full bg-white/50 backdrop-blur-sm border border-white/20 whitespace-nowrap">
        <span>Real-time Preview</span>
        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
      </div>
    </motion.div>
  );
};
