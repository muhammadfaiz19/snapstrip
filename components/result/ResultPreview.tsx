import React from 'react';
import { motion } from 'framer-motion';

interface ResultPreviewProps {
  image: string | null;
}

export const ResultPreview = ({ image }: ResultPreviewProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative flex items-center justify-center p-2 sm:p-4"
    >
      {image ? (
        <div className="relative p-1 bg-white rounded-xl shadow-2xl transition-transform duration-700 hover:scale-[1.02] transform-gpu">
          <img 
            src={image} 
            alt="SnapStrip Result" 
            className="max-h-[60vh] sm:max-h-[70vh] lg:max-h-[75vh] w-auto h-full rounded shadow-sm border border-neutral-100"
          />
        </div>
      ) : (
        <div className="w-64 h-[70vh] bg-neutral-50 rounded-3xl border-4 border-dashed border-neutral-200 animate-pulse flex items-center justify-center">
          <p className="text-neutral-400 font-bold uppercase tracking-widest text-[10px]">Belum ada foto</p>
        </div>
      )}
      
      {/* Dynamic Glow */}
      <div className="absolute -inset-10 bg-primary/10 blur-[80px] -z-10 opacity-60" />
    </motion.div>
  );
};
