import React, { useState, useRef, useEffect } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { FRAMES } from '@/lib/constants';
import { motion, AnimatePresence } from 'framer-motion';
import { FrameCategory } from '@/types';

const CATEGORY_LABELS: Record<FrameCategory, { label: string }> = {
  minimal: { label: 'Minimalis' },
  cute: { label: 'Lucu & Kawaii' },
  couple: { label: 'Couple & Romantic' },
  masculine: { label: 'Bold & Maskulin' },
  gradient: { label: 'Gradasi & Pola' },
  nature: { label: 'Alam & Natural' },
  party: { label: 'Party & Fun' },
  vintage: { label: 'Vintage' },
  retro: { label: 'Retro' },
  polaroid: { label: 'Polaroid' },
  modern: { label: 'Modern' },
  seasonal: { label: 'Musiman' },
};

export const FrameSelector = () => {
  const { selectedFrame, setSelectedFrame } = useEditorStore();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const categories = Array.from(new Set(FRAMES.map(f => f.category)));

  useEffect(() => {
    if (scrollRef.current && containerRef.current) {
      const scrollWidth = scrollRef.current.scrollWidth;
      const containerWidth = containerRef.current.offsetWidth;
      setDragConstraints({ left: -(scrollWidth - containerWidth), right: 0 });
    }
  }, [categories.length]);

  return (
    <div className="flex flex-col h-full max-h-[80vh] lg:max-h-none overflow-hidden">
      <div className="space-y-1 shrink-0 mb-4">
        <h2 className="text-base sm:text-lg font-bold">Pilih Bingkai</h2>
        <p className="text-xs text-neutral-400">Personalisasi tema strip fotomu</p>
      </div>

      {/* Category Pills - Interactive Drag Scroll */}
      <div ref={containerRef} className="relative shrink-0 mb-4 -mx-1 px-1 overflow-hidden">
        <motion.div 
          ref={scrollRef}
          drag="x"
          dragConstraints={dragConstraints}
          dragElastic={0.1}
          className="flex gap-2 cursor-grab active:cursor-grabbing no-scrollbar py-1"
          style={{ width: 'max-content' }}
        >
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-all ${
              activeCategory === null ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200'
            }`}
          >
            Semua
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                activeCategory === cat ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200'
              }`}
            >
              <span>{CATEGORY_LABELS[cat as FrameCategory]?.label || cat}</span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Frames Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 lg:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory || 'all'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {categories
              .filter(cat => !activeCategory || cat === activeCategory)
              .map((category) => (
                <div key={category} className="space-y-3">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1 flex items-center gap-2">
                    <span>{CATEGORY_LABELS[category as FrameCategory]?.label || category}</span>
                    <span className="text-neutral-300">({FRAMES.filter(f => f.category === category).length})</span>
                  </h3>
                  <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-2 gap-2 sm:gap-3">
                    {FRAMES.filter(f => f.category === category).map((frame) => (
                      <motion.button
                        key={frame.id}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedFrame(frame)}
                        className={`relative group aspect-square rounded-2xl overflow-hidden border-2 transition-all p-1.5 ${
                          selectedFrame?.id === frame.id
                            ? 'border-primary bg-primary/5 ring-4 ring-primary/5'
                            : 'border-neutral-100 bg-white hover:border-neutral-200'
                        }`}
                      >
                        <div className={`w-full h-full rounded-xl border border-neutral-100 shadow-inner group-hover:scale-[1.02] transition-transform ${frame.thumbnail}`} />
                        
                        <div className={`absolute inset-x-0 bottom-0 p-1.5 pt-5 bg-gradient-to-t from-white via-white/80 to-transparent transition-opacity ${
                          selectedFrame?.id === frame.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}>
                          <span className={`text-[8px] font-black uppercase tracking-wider block truncate text-center ${
                            selectedFrame?.id === frame.id ? 'text-primary' : 'text-neutral-900'
                          }`}>
                            {frame.name}
                          </span>
                        </div>

                        {selectedFrame?.id === frame.id && (
                          <motion.div 
                            layoutId="frame-active"
                            className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(255,100,100,0.5)]" 
                          />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>
              ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
