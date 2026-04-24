import React, { useState, useRef } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { getLayoutDimensions } from '@/features/canvas-renderer';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiRefreshCw, FiMove, FiZoomIn, FiMaximize } from 'react-icons/fi';

export const CanvasImageAdjuster = () => {
  const { layoutType, images, selectedImages, updateImageCrop, setIsAdjusting } = useEditorStore();
  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const activePointers = useRef<Map<number, { x: number, y: number }>>(new Map());
  const initialDist = useRef<number | null>(null);
  const initialZoom = useRef<number>(1);

  const dims = getLayoutDimensions(layoutType);

  const displayImages = selectedImages
    .map(id => images.find(img => img.id === id))
    .filter((img): img is NonNullable<typeof img> => !!img)
    .slice(0, dims.slotsCount);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 z-20 pointer-events-none"
    >
      {/* Background redup saat edit aktif */}
      <AnimatePresence>
        {activeSlotIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-40 pointer-events-auto"
            onClick={() => setActiveSlotIndex(null)}
          />
        )}
      </AnimatePresence>

      {displayImages.map((image, i) => {
        const isActive = activeSlotIndex === i;
        const col = i % dims.cols;
        const row = Math.floor(i / dims.cols);
        
        const left = ( (dims.paddingX + (col * (dims.slotWidth + dims.slotGap))) / dims.width) * 100;
        const top = ( (dims.paddingTop + (row * (dims.slotHeight + dims.slotGap))) / dims.height) * 100;
        const width = (dims.slotWidth / dims.width) * 100;
        const height = (dims.slotHeight / dims.height) * 100;

        return (
          <div
            key={`${image.id}-${i}`}
            className={`absolute pointer-events-auto transition-all duration-300 ${isActive ? 'z-50' : 'z-10'}`}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
            }}
          >
            {!isActive ? (
              <button
                onClick={() => {
                  setActiveSlotIndex(i);
                  setIsAdjusting(true);
                }}
                className="absolute inset-0 w-full h-full group outline-none"
              >
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/40 transition-colors rounded-sm" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="bg-white/90 backdrop-blur-sm p-1.5 rounded-lg shadow-lg text-primary">
                      <FiMaximize className="w-3 h-3" />
                   </div>
                </div>
              </button>
            ) : (
              <motion.div
                initial={{ scale: 0.98, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute inset-0"
              >
                {/* Border aktif */}
                <div className="absolute inset-0 border-4 border-primary rounded-sm pointer-events-none z-10 shadow-2xl" />
                
                {/* Interaction Surface (Pan & Pinch) */}
                <div
                  className="absolute inset-0 touch-none cursor-move overflow-visible"
                  onWheel={(e) => {
                    e.stopPropagation();
                    const delta = e.deltaY > 0 ? -0.1 : 0.1;
                    updateImageCrop(image.id, {
                      cropZoom: Math.max(1, Math.min(3, (image.cropZoom ?? 1) + delta))
                    });
                  }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    (e.target as HTMLElement).setPointerCapture(e.pointerId);
                    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

                    if (activePointers.current.size === 2) {
                        const pts = Array.from(activePointers.current.values());
                        initialDist.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                        initialZoom.current = image.cropZoom ?? 1;
                    }

                    const initialOffsetX = image.cropOffsetX ?? 0;
                    const initialOffsetY = image.cropOffsetY ?? 0;
                    const startX = e.clientX;
                    const startY = e.clientY;

                    const onMove = (moveEvent: PointerEvent) => {
                      activePointers.current.set(moveEvent.pointerId, { x: moveEvent.clientX, y: moveEvent.clientY });

                      if (activePointers.current.size === 2 && initialDist.current) {
                        // Pinch Zoom
                        const pts = Array.from(activePointers.current.values());
                        const currentDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                        const ratio = currentDist / initialDist.current;
                        updateImageCrop(image.id, {
                          cropZoom: Math.max(1, Math.min(3, initialZoom.current * ratio))
                        });
                      } else if (activePointers.current.size === 1) {
                        // Single Finger Pan
                        const dx = (moveEvent.clientX - startX) * 0.7;
                        const dy = (moveEvent.clientY - startY) * 0.7;
                        updateImageCrop(image.id, {
                          cropOffsetX: Math.max(-100, Math.min(100, initialOffsetX + dx)),
                          cropOffsetY: Math.max(-100, Math.min(100, initialOffsetY + dy)),
                        });
                      }
                    };

                    const onUp = (upEvent: PointerEvent) => {
                      activePointers.current.delete(upEvent.pointerId);
                      if (activePointers.current.size < 2) {
                        initialDist.current = null;
                      }
                      if (activePointers.current.size === 0) {
                        window.removeEventListener('pointermove', onMove);
                        window.removeEventListener('pointerup', onUp);
                      }
                    };

                    window.addEventListener('pointermove', onMove);
                    window.addEventListener('pointerup', onUp);
                  }}
                >
                  {/* Feedback Visual */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-20">
                     <FiMove className="w-10 h-10 text-white" />
                  </div>
                </div>

                {/* Tombol Kontrol (Kembali ke luar foto) */}
                <div className="absolute -top-14 left-0 right-0 flex items-center justify-between pointer-events-none">
                  <button
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      setActiveSlotIndex(null); 
                      setIsAdjusting(false);
                    }}
                    className="pointer-events-auto bg-primary text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-2xl flex items-center gap-2 active:scale-90 transition-all"
                  >
                    <FiCheck className="w-4 h-4" />
                    Selesai
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); updateImageCrop(image.id, { cropOffsetX: 0, cropOffsetY: 0, cropZoom: 1 }); }}
                      className="pointer-events-auto bg-white text-neutral-500 p-2.5 rounded-full shadow-2xl active:scale-90 transition-all"
                    >
                      <FiRefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Zoom Badge (Bottom outside) */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                   <div className="bg-primary/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-white shadow-xl flex items-center gap-2">
                      <FiZoomIn className="w-3 h-3" />
                      {image.cropZoom?.toFixed(1)}x
                   </div>
                </div>

              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
};
