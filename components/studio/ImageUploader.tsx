import React, { useRef } from 'react';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import { useEditorStore } from '@/store/useEditorStore';
import { motion } from 'framer-motion';
import Image from 'next/image';

const generateId = (prefix: string) => 
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const ImageUploader = () => {
  const { images, addImage, removeImage } = useEditorStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      Array.from(e.target.files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            addImage({
              id: generateId('img'),
              src: event.target.result as string,
              name: file.name,
              file: file
            });
          }
        };
        reader.readAsDataURL(file);
      });
    }
  }, [addImage]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-bold">Your Photos</h2>
        <span className="text-[10px] sm:text-xs text-neutral-400">{images.length} / 8</span>
      </div>

      {/* Upload Box */}
      <button
        onClick={() => fileInputRef.current?.click()}
        className="w-full aspect-video border-2 border-dashed border-neutral-200 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-primary/50 hover:bg-primary/5 transition-all text-neutral-400 hover:text-primary active:scale-95"
      >
        <div className="p-2 sm:p-3 bg-white rounded-full shadow-sm border border-neutral-100">
          <FiPlus className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <span className="text-xs sm:text-sm font-medium">Add Photos</span>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          multiple
          accept="image/*"
          className="hidden"
        />
      </button>

      {/* Reorderable List */}
      <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2 sm:gap-3 pb-20">
        {images.map((image) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group relative aspect-3/4 bg-neutral-100 rounded-xl overflow-hidden border border-neutral-200"
          >
            <Image 
              src={image.src} 
              alt={image.name} 
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            {/* Overlays */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
               <button 
                 onClick={(e) => { e.stopPropagation(); removeImage(image.id); }}
                 className="p-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-lg active:scale-90"
                 title="Delete Photo"
               >
                 <FiTrash2 className="w-5 h-5" />
               </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
