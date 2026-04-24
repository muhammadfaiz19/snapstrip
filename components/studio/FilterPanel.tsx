import React, { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useEditorStore } from '@/store/useEditorStore';
import { FILTERS } from '@/lib/constants';
import { motion, AnimatePresence } from 'framer-motion';

const FILTER_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'basic', label: 'Natural' },
  { id: 'warm', label: 'Warm' },
  { id: 'cool', label: 'Cool' },
  { id: 'film', label: 'Film' },
  { id: 'drama', label: 'Drama' },
  { id: 'cute', label: 'Cute' },
  { id: 'nature', label: 'Fresh' },
  { id: 'studio', label: 'Studio' },
  { id: 'special', label: 'Special FX' },
];

// Map filter names to categories
const filterCategoryMap: Record<string, string> = {
  'none': 'basic', 'grayscale': 'basic', 'sepia': 'basic', 'contrast': 'basic', 'high-key': 'basic',
  'warm-tone': 'warm', 'golden-hour': 'warm', 'autumn-warm': 'warm', 'sunset-kiss': 'warm', 'peach-glow': 'warm', 'deep-mocha': 'warm',
  'cool-tone': 'cool', 'arctic-frost': 'cool', 'blue-steel': 'cool', 'winter-cold': 'cool', 'moody-blue': 'cool', 'tokyo-night': 'cool',
  'vintage': 'film', 'kodak-chrome': 'film', 'faded-film': 'film', 'lofi-vibes': 'film', 'noir-classic': 'film',
  'cinematic': 'drama', 'midnight-drama': 'drama', 'chrome-noir': 'drama', 'noir-cyan': 'drama',
  'dreamy-glow': 'cute', 'soft-pastel': 'cute', 'pink-aesthetic': 'cute', 'rose-tint': 'cute', 'candy-pop': 'cute', 'lavender-haze': 'cute', 'romantic-blur': 'cute', 'natural-beauty': 'cute', 'soft-beauty': 'cute', 'porcelain': 'cute', 'soft-glow': 'cute',
  'emerald-haze': 'nature', 'fresh-mint': 'nature', 'summer-bright': 'nature',
  'studio-white': 'studio', 'retro-90s': 'studio', 'muted-vibes': 'studio', 'insta-film': 'studio', 'dramatic-bw': 'studio', 'blue-berry': 'studio', 'japanese-clean': 'studio',
  'sun-light': 'special', 'moon-light': 'special', 'vignette-black': 'special', 'vignette-white': 'special', 'light-leak': 'special', 'film-grain': 'special',
};

export const FilterPanel = () => {
  const { selectedFilter, setSelectedFilter, images } = useEditorStore();
  const [activeCat, setActiveCat] = useState('all');
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use the first image as a preview if available, otherwise a placeholder
  const previewImage = images.length > 0 ? images[0].src : 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&q=80';

  useEffect(() => {
    if (scrollRef.current && containerRef.current) {
      const scrollWidth = scrollRef.current.scrollWidth;
      const containerWidth = containerRef.current.offsetWidth;
      setDragConstraints({ left: -(scrollWidth - containerWidth), right: 0 });
    }
  }, []);

  const filteredFilters = useMemo(() => {
    if (activeCat === 'all') return FILTERS;
    return FILTERS.filter(f => filterCategoryMap[f.name] === activeCat);
  }, [activeCat]);

  return (
    <div className="flex flex-col h-full max-h-[80vh] lg:max-h-none overflow-hidden">
      <div className="space-y-1 shrink-0 mb-4">
        <h2 className="text-base sm:text-lg font-bold">Pilih Filter</h2>
        <p className="text-xs text-neutral-400">{FILTERS.length} filter tersedia</p>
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
          {FILTER_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                activeCat === cat.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200'
              }`}
            >
              <span>{cat.label}</span>
            </button>
          ))}
        </motion.div>
      </div>
      
      {/* Filters Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 lg:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-3 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-2 gap-2 sm:gap-3"
          >
            {filteredFilters.map((filter) => (
              <motion.button
                key={filter.name}
                onClick={() => setSelectedFilter(filter.name)}
                whileTap={{ scale: 0.95 }}
                className={`flex flex-col gap-1.5 p-1.5 rounded-2xl border-2 transition-all ${
                  selectedFilter === filter.name
                    ? 'border-primary bg-primary/5'
                    : 'border-transparent bg-white hover:bg-neutral-50'
                }`}
              >
                <div 
                  className="aspect-square rounded-xl overflow-hidden bg-neutral-100 relative"
                  style={{ filter: filter.filter }}
                >
                  <Image 
                    src={previewImage} 
                    alt={filter.label} 
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  {/* Special FX Overlays */}
                  {filter.name === 'vignette-black' && (
                    <div className="absolute inset-0 bg-[radial-gradient(transparent_0%,rgba(0,0,0,0.6)_100%)]" />
                  )}
                  {filter.name === 'vignette-white' && (
                    <div className="absolute inset-0 bg-[radial-gradient(transparent_0%,rgba(255,255,255,0.6)_100%)]" />
                  )}
                  {filter.name === 'light-leak' && (
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 via-transparent to-pink-500/20" />
                  )}
                </div>
                <span className={`text-[10px] font-bold truncate text-center ${
                  selectedFilter === filter.name ? 'text-primary' : 'text-neutral-500'
                }`}>
                  {filter.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
