import React from 'react';
import Image from 'next/image';
import { useEditorStore } from '@/store/useEditorStore';
import { FILTERS } from '@/lib/constants';
import { motion } from 'framer-motion';

export const FilterPanel = () => {
  const { selectedFilter, setSelectedFilter, images } = useEditorStore();
  
  // Use the first image as a preview if available, otherwise a placeholder
  const previewImage = images.length > 0 ? images[0].src : 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&q=80';

  return (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-base sm:text-lg font-bold">Pilih Filter</h2>
      
      <div className="grid grid-cols-3 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-2 gap-2 sm:gap-4">
        {FILTERS.map((filter) => (
          <motion.button
            key={filter.name}
            onClick={() => setSelectedFilter(filter.name)}
            whileTap={{ scale: 0.95 }}
            className={`flex flex-col gap-2 p-2 rounded-2xl border-2 transition-all ${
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
              />
            </div>
            <span className={`text-xs font-bold ${
              selectedFilter === filter.name ? 'text-primary' : 'text-neutral-500'
            }`}>
              {filter.label}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
