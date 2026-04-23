import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { FRAMES } from '@/lib/constants';
import { motion } from 'framer-motion';

export const FrameSelector = () => {
  const { selectedFrame, setSelectedFrame } = useEditorStore();

  const categories = Array.from(new Set(FRAMES.map(f => f.category)));

  return (
    <div className="space-y-4 sm:space-y-6 pb-20">
      <div className="space-y-1">
        <h2 className="text-base sm:text-lg font-bold">Pilih Bingkai</h2>
        <p className="text-xs text-neutral-400">Personalisasi tema strip fotomu</p>
      </div>

      <div className="space-y-8">
        {categories.map((category) => (
          <div key={category} className="space-y-3">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">
              {category === 'minimal' ? 'Minimalis' : 
               category === 'cute' ? 'Lucu' : 
               category === 'gradient' ? 'Gradasi' : 
               category === 'vintage' ? 'Klasik' : 
               category === 'retro' ? 'Retro' : 
               category === 'polaroid' ? 'Polaroid' : category}
            </h3>
            <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
              {FRAMES.filter(f => f.category === category).map((frame) => (
                <motion.button
                  key={frame.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedFrame(frame)}
                  className={`relative group aspect-[4/5] rounded-3xl overflow-hidden border-2 transition-all p-3 ${
                    selectedFrame?.id === frame.id
                      ? 'border-primary bg-primary/5 ring-4 ring-primary/5'
                      : 'border-neutral-100 bg-white hover:border-neutral-200'
                  }`}
                >
                  <div className={`w-full h-full rounded-2xl border border-neutral-100 shadow-inner group-hover:scale-[1.02] transition-transform ${frame.thumbnail}`} />
                  
                  <div className={`absolute inset-x-0 bottom-0 p-3 pt-6 bg-gradient-to-t from-white via-white/80 to-transparent transition-opacity ${
                    selectedFrame?.id === frame.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                    <span className={`text-[10px] font-black uppercase tracking-wider block truncate text-center ${
                      selectedFrame?.id === frame.id ? 'text-primary' : 'text-neutral-900'
                    }`}>
                      {frame.name}
                    </span>
                  </div>

                  {selectedFrame?.id === frame.id && (
                    <motion.div 
                      layoutId="frame-active"
                      className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(255,100,100,0.5)]" 
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
