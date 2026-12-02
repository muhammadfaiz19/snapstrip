import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FRAMES } from '@/lib/constants';
import { FrameCategory } from '@/types';
import { useEditorStore } from '@/store/useEditorStore';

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

  const categories = Array.from(new Set(FRAMES.map((f) => f.category)));

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-base sm:text-lg font-bold">Pilih Bingkai</h2>
        <p className="text-xs text-neutral-400">Personalisasi tema strip fotomu</p>
      </div>

      {/* Category Pills - scroll native (reliable di semua device) */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 py-1">
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-all shrink-0 active:scale-95 ${
            activeCategory === null
              ? 'bg-primary text-white shadow-lg shadow-primary/20'
              : 'bg-neutral-100 text-neutral-500'
          }`}
        >
          Semua
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-all shrink-0 active:scale-95 ${
              activeCategory === cat
                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                : 'bg-neutral-100 text-neutral-500'
            }`}
          >
            {CATEGORY_LABELS[cat as FrameCategory]?.label || cat}
          </button>
        ))}
      </div>

      {/* Frames Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory || 'all'}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-6"
        >
          {categories
            .filter((cat) => !activeCategory || cat === activeCategory)
            .map((category) => (
              <div key={category} className="space-y-3">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1 flex items-center gap-2">
                  <span>{CATEGORY_LABELS[category as FrameCategory]?.label || category}</span>
                  <span className="text-neutral-300">({FRAMES.filter((f) => f.category === category).length})</span>
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 gap-2 sm:gap-3">
                  {FRAMES.filter((f) => f.category === category).map((frame) => (
                    <button
                      key={frame.id}
                      onClick={() => setSelectedFrame(frame)}
                      className={`relative group aspect-square rounded-2xl overflow-hidden border-2 transition-all p-1.5 active:scale-95 ${
                        selectedFrame?.id === frame.id
                          ? 'border-primary bg-primary/5 ring-4 ring-primary/5'
                          : 'border-neutral-100 bg-white'
                      }`}
                    >
                      <div className={`w-full h-full rounded-xl border border-neutral-100 ${frame.thumbnail}`} />
                      {selectedFrame?.id === frame.id && (
                        <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center border-2 border-white shadow">
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="M5 13l4 4L19 7" /></svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};