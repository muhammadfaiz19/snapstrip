import React, { useRef, useCallback } from 'react';
import { FiPlus, FiTrash2, FiCommand, FiImage } from 'react-icons/fi';
import { useEditorStore } from '@/store/useEditorStore';
import { LAYOUTS } from '@/lib/constants';
import { motion, Reorder, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const generateId = (prefix: string) => 
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const ImageUploader = () => {
  const { 
    images, 
    addImage, 
    removeImage, 
    selectedImages, 
    toggleImageSelection, 
    layoutType,
    setSelectedImages
  } = useEditorStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const slotsCount = LAYOUTS.find(l => l.id === layoutType)?.slots || 4;

  const onAddImage = useCallback((src: string, name: string, file?: File) => {
    const newId = generateId('img');
    addImage({ id: newId, src, name, file });
    
    // Auto-select if we haven't reached slotsCount
    if (selectedImages.length < slotsCount) {
      toggleImageSelection(newId);
    }
  }, [addImage, toggleImageSelection, selectedImages.length, slotsCount]);

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      Array.from(e.target.files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
             onAddImage(event.target.result as string, file.name, file);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  }, [onAddImage]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-bold">Atur Foto</h2>
        <div className="flex flex-col items-end">
          <span className="text-[10px] sm:text-xs font-bold text-primary italic">Urutan Mempengaruhi Strip</span>
          <span className="text-[10px] sm:text-xs text-neutral-400">{selectedImages.length} / {slotsCount} Terpilih</span>
        </div>
      </div>

      {/* Selected Strip Preview & Reorder */}
      <div className="bg-primary/5 p-4 rounded-3xl border border-primary/10 relative">
        <div className="absolute top-0 right-0 p-3 opacity-10">
          <FiCommand className="w-8 h-8 text-primary" />
        </div>
        
        <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Urutan Strip Aktif
        </p>

        <AnimatePresence mode="popLayout">
          {selectedImages.length > 0 ? (
            <Reorder.Group 
              axis="x" 
              values={selectedImages} 
              onReorder={setSelectedImages}
              className="flex gap-3 overflow-x-auto pb-4 pt-1 px-1 -mx-1 touch-pan-x"
            >
              {selectedImages.map((id, index) => {
                const image = images.find(img => img.id === id);
                if (!image) return null;
                return (
                  <Reorder.Item 
                    key={id} 
                    value={id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="relative group shrink-0"
                  >
                    <div className="relative w-14 h-20 sm:w-20 sm:h-28 rounded-xl overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing ring-2 ring-primary ring-offset-2 ring-offset-white">
                      <Image 
                        src={image.src} 
                        alt="Selected" 
                        fill 
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/10 group-active:bg-black/0 transition-colors" />
                      <div className="absolute top-1.5 left-1.5 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-lg border-2 border-white">
                        {index + 1}
                      </div>
                    </div>
                  </Reorder.Item>
                );
              })}
              <div className="w-10 shrink-0" />
            </Reorder.Group>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-8 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-primary/20 rounded-2xl bg-white/50"
            >
              <FiImage className="w-8 h-8 text-primary/30" />
              <p className="text-xs text-neutral-400 font-medium">Pilih foto dari galeri di bawah</p>
            </motion.div>
          )}
        </AnimatePresence>
        
        {selectedImages.length > 1 && (
          <p className="text-[9px] text-primary/60 text-center mt-2 font-medium italic">
            Tekan lama untuk geser & atur urutan
          </p>
        )}
      </div>

      <button
        onClick={() => fileInputRef.current?.click()}
        className="w-full h-20 border-2 border-dashed border-neutral-200 rounded-2xl flex flex-col items-center justify-center gap-1 hover:border-primary/50 hover:bg-primary/5 transition-all text-neutral-400 hover:text-primary active:scale-95 group"
      >
        <FiPlus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
        <span className="text-xs font-medium">Unggah Foto Lagi</span>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInputChange}
          multiple
          accept="image/*"
          className="hidden"
        />
      </button>

      <div className="flex items-center justify-between pt-2">
        <h3 className="text-sm font-black text-neutral-800 uppercase tracking-widest">Koleksi Galeri</h3>
        <span className="text-[10px] font-bold text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">{images.length} Foto</span>
      </div>

      <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2 sm:gap-3 pb-24">
        {images.map((image) => {
          const selectedIndex = selectedImages.indexOf(image.id);
          const isSelected = selectedIndex !== -1;
          const isShowing = selectedIndex < slotsCount && isSelected;
          
          return (
            <motion.div
              key={image.id}
              layoutId={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => toggleImageSelection(image.id)}
              className={`group relative aspect-3/4 bg-neutral-100 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                isSelected 
                  ? isShowing ? 'border-primary ring-4 ring-primary/10' : 'border-amber-400 ring-4 ring-amber-100'
                  : 'border-neutral-100 hover:border-neutral-200'
              }`}
            >
              <Image 
                src={image.src} 
                alt={image.name} 
                fill
                className={`object-cover transition-transform duration-700 ${isSelected ? 'scale-105 contrast-[1.05]' : 'group-hover:scale-110 filter grayscale-[0.2]'}`}
              />
              
              {/* Overlays */}
              <div className={`absolute inset-0 transition-opacity duration-300 ${isSelected ? 'bg-primary/10' : 'bg-black/0 group-hover:bg-black/5'}`} />

              {/* Selection Badge */}
              {isSelected && (
                <div className={`absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center shadow-xl border-2 border-white animate-in zoom-in duration-300 ${isShowing ? 'bg-primary' : 'bg-amber-400'}`}>
                  <span className="text-[11px] font-bold text-white">{selectedIndex + 1}</span>
                </div>
              )}

              {!isSelected && selectedImages.length < slotsCount && (
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="opacity-0 group-hover:opacity-100 bg-white/95 p-2 rounded-full shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      <FiPlus className="text-primary w-5 h-5" />
                   </div>
                </div>
              )}

              {/* Delete Button */}
              <button 
                onClick={(e) => { e.stopPropagation(); removeImage(image.id); }}
                className="absolute bottom-3 right-3 p-2.5 bg-white/90 backdrop-blur-sm text-neutral-400 hover:text-red-500 hover:bg-white rounded-xl transition-all shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
