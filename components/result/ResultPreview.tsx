import React from 'react';
import { motion } from 'framer-motion';

interface ResultPreviewProps {
  image: string | null;
}

export const ResultPreview = ({ image }: ResultPreviewProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group h-full flex items-center justify-center"
    >
      {image ? (
        <div className="relative p-2 bg-white rounded-lg shadow-[0_20px_50px_rgba(124,58,237,0.3)] transition-transform duration-500 group-hover:scale-[1.02]">
          <img 
            src={image} 
            alt="SnapStrip Result" 
            className="max-h-[70vh] w-auto h-full rounded shadow-sm"
          />
        </div>
      ) : (
        <div className="w-64 h-[70vh] bg-neutral-800 rounded-lg animate-pulse flex items-center justify-center">
          <p className="text-neutral-500 text-sm">No photo generated</p>
        </div>
      )}
      
      {/* Decorative glow */}
      <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 opacity-50 transition-opacity group-hover:opacity-100" />
    </motion.div>
  );
};
