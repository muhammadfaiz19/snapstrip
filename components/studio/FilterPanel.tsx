import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useEditorStore } from '@/store/useEditorStore';
import { FILTERS } from '@/lib/constants';
import { ScrollRow } from '@/components/ui/ScrollRow';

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

  // Use the first image as a preview if available, otherwise a placeholder
  const previewImage = images.length > 0 ? images[0].src : 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&q=80';

  const filteredFilters = useMemo(() => {
    if (activeCat === 'all') return FILTERS;
    return FILTERS.filter((f) => filterCategoryMap[f.name] === activeCat);
  }, [activeCat]);

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-base sm:text-lg font-bold">Pilih Filter</h2>
        <p className="text-xs text-neutral-400">{FILTERS.length} filter tersedia</p>
      </div>

      {/* Category Pills - scroll native + drag/wheel/panah */}
      <ScrollRow>
        {FILTER_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCat(cat.id)}
            className={`px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-all shrink-0 active:scale-95 ${
              activeCat === cat.id
                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                : 'bg-neutral-100 text-neutral-500'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </ScrollRow>

      {/* Filters Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCat}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2 sm:gap-3"
        >
          {filteredFilters.map((filter) => (
            <button
              key={filter.name}
              onClick={() => setSelectedFilter(filter.name)}
              className={`flex flex-col gap-1.5 p-1.5 rounded-2xl border-2 transition-all active:scale-95 ${
                selectedFilter === filter.name
                  ? 'border-primary bg-primary/5'
                  : 'border-transparent bg-white'
              }`}
            >
              <div
                className="aspect-square rounded-xl overflow-hidden bg-neutral-100 relative"
                style={{ filter: filter.filter }}
              >
                <Image src={previewImage} alt={filter.label} fill className="object-cover" unoptimized />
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
              <span
                className={`text-[10px] font-bold truncate text-center ${
                  selectedFilter === filter.name ? 'text-primary' : 'text-neutral-500'
                }`}
              >
                {filter.label}
              </span>
            </button>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};