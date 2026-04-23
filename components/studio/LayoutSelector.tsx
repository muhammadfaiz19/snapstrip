/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { LAYOUTS } from '@/lib/constants';
import { LayoutType } from '@/types';
import { motion } from 'framer-motion';

export const LayoutSelector = () => {
  const { layoutType, setLayoutType } = useEditorStore();

  const getLayoutPreview = (id: string, slots: number) => {
    if (id === 'grid-2x2' || id === 'grid-2x3') {
      const gCols = id === 'grid-2x2' ? 2 : 2;
      return (
        <div className={`grid grid-cols-${gCols} gap-1 w-10`}>
          {Array.from({ length: slots }).map((_, i) => (
            <div key={i} className={`h-4 rounded-sm ${layoutType === id ? 'bg-primary' : 'bg-neutral-200'}`} />
          ))}
        </div>
      );
    }
    
    if (id === 'grid-3x2') {
      return (
        <div className="grid grid-cols-3 gap-0.5 w-12">
          {Array.from({ length: slots }).map((_, i) => (
            <div key={i} className={`h-3 rounded-sm ${layoutType === id ? 'bg-primary' : 'bg-neutral-200'}`} />
          ))}
        </div>
      );
    }
    
    if (id === 'wide-strip-3') {
       return (
        <div className="flex flex-col gap-1 w-14">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`h-2.5 rounded-sm ${layoutType === id ? 'bg-primary' : 'bg-neutral-200'}`} />
          ))}
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-1 w-8 shrink-0">
        {Array.from({ length: slots }).map((_, i) => (
          <div key={i} className={`h-2 rounded-full ${layoutType === id ? 'bg-primary' : 'bg-neutral-200'}`} />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-base sm:text-lg font-bold">Photo Layout</h2>
        <p className="text-xs text-neutral-400">Choose how photos are arranged on the strip</p>
      </div>
      
      <div className="grid grid-cols-1 gap-3 pb-20">
        {LAYOUTS.map((layout) => (
          <motion.button
            key={layout.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => setLayoutType(layout.id as LayoutType)}
            className={`flex items-center gap-4 p-4 rounded-3xl border-2 transition-all text-left ${
              layoutType === layout.id
                ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5'
                : 'border-neutral-100 bg-white hover:bg-neutral-50'
            }`}
          >
            <div className="h-16 flex items-center justify-center bg-neutral-50 rounded-xl p-3 border border-neutral-100">
               {getLayoutPreview(layout.id, layout.slots)}
            </div>
            
            <div className="flex flex-col">
              <span className={`font-bold ${layoutType === layout.id ? 'text-primary' : 'text-neutral-900'}`}>
                {layout.label}
              </span>
              <span className="text-[10px] text-neutral-400 font-medium">
                {(layout as any).description || `Fits ${layout.slots} photos`}
              </span>
            </div>

            {layoutType === layout.id && (
              <motion.div 
                layoutId="active-indicator"
                className="ml-auto w-2 h-2 rounded-full bg-primary"
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};
