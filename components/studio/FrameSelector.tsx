import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FRAMES } from '@/lib/constants';
import { FrameCategory, FrameItem, CatalogFrameData } from '@/types';
import { useEditorStore } from '@/store/useEditorStore';
import { drawCatalogBackground } from '@/features/catalog-frame';
import { ScrollRow } from '@/components/ui/ScrollRow';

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

/** Thumbnail canvas untuk frame katalog. */
const CatalogThumb = ({ data }: { data: CatalogFrameData }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const g = c.getContext('2d');
    if (g) drawCatalogBackground(g, data, c.width, c.height);
  }, [data]);
  return <canvas ref={ref} width={150} height={150} className="w-full h-full rounded-xl" />;
};

export const FrameSelector = () => {
  const { selectedFrame, setSelectedFrame } = useEditorStore();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [customColor, setCustomColor] = useState(selectedFrame?.customColor || '#f5f0ff');

  const categories = Array.from(new Set(FRAMES.map((f) => f.category)));

  const selectFrame = (frame: FrameItem) => {
    if (frame.id === 'custom-color') {
      setSelectedFrame({ ...frame, customColor });
    } else {
      setSelectedFrame(frame);
    }
  };

  const changeCustomColor = (color: string) => {
    setCustomColor(color);
    if (selectedFrame?.id === 'custom-color') {
      setSelectedFrame({ ...selectedFrame, customColor: color });
    }
  };

  const renderThumb = (frame: FrameItem) => {
    if (frame.catalog) return <CatalogThumb data={frame.catalog} />;
    if (frame.id === 'custom-color') {
      return (
        <div className="relative w-full h-full rounded-xl overflow-hidden border border-neutral-100" style={{ backgroundColor: customColor }}>
          <input
            type="color"
            value={customColor}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => changeCustomColor(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            aria-label="Pilih warna custom"
          />
        </div>
      );
    }
    return <div className={`w-full h-full rounded-xl border border-neutral-100 ${frame.thumbnail}`} />;
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-base sm:text-lg font-bold">Pilih Bingkai</h2>
        <p className="text-xs text-neutral-400">Personalisasi tema strip fotomu</p>
      </div>

      {/* Category Pills - scroll native + drag/wheel/panah */}
      <ScrollRow>
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-all shrink-0 active:scale-95 ${
            activeCategory === null ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-neutral-100 text-neutral-500'
          }`}
        >
          Semua
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-all shrink-0 active:scale-95 ${
              activeCategory === cat ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-neutral-100 text-neutral-500'
            }`}
          >
            {CATEGORY_LABELS[cat as FrameCategory]?.label || cat}
          </button>
        ))}
      </ScrollRow>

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
                      onClick={() => selectFrame(frame)}
                      aria-label={frame.name}
                      title={frame.name}
                      className={`relative group aspect-square rounded-2xl overflow-hidden border-2 transition-all p-1.5 active:scale-95 ${
                        selectedFrame?.id === frame.id
                          ? 'border-primary bg-primary/5 ring-4 ring-primary/5'
                          : 'border-neutral-100 bg-white'
                      }`}
                    >
                      {renderThumb(frame)}
                      {selectedFrame?.id === frame.id && (
                        <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center border-2 border-white shadow pointer-events-none">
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