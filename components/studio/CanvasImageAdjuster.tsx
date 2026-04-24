import React, { useState, useRef } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { getLayoutDimensions } from '@/features/canvas-renderer';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiRefreshCw, FiMove, FiZoomIn, FiMaximize, FiMinus, FiPlus } from 'react-icons/fi';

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
      {/* Background overlay saat edit aktif */}
      <AnimatePresence>
        {activeSlotIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40 pointer-events-auto backdrop-blur-sm"
            onClick={() => {
              setActiveSlotIndex(null);
              setIsAdjusting(false);
            }}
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
                   <div className="bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-xl text-primary">
                      <FiMaximize className="w-4 h-4" />
                   </div>
                </div>
              </button>
            ) : (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute inset-0"
              >
                {/* Border aktif */}
                <div className="absolute inset-0 border-4 border-primary rounded-sm pointer-events-none z-10 shadow-[0_0_40px_rgba(124,58,237,0.4)] ring-[2000px] ring-black/20" />
                
                {/* Interaction Surface (Pan & Pinch) */}
                <div
                  className="absolute inset-0 touch-none cursor-move overflow-visible"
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
                          cropZoom: Math.max(1, Math.min(4, initialZoom.current * ratio))
                        });
                      } else if (activePointers.current.size === 1) {
                        // Single Finger Pan
                        const dx = (moveEvent.clientX - startX) * 0.7;
                        const dy = (moveEvent.clientY - startY) * 0.7;
                        updateImageCrop(image.id, {
                          cropOffsetX: Math.max(-150, Math.min(150, initialOffsetX + dx)),
                          cropOffsetY: Math.max(-150, Math.min(150, initialOffsetY + dy)),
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
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                     <FiMove className="w-12 h-12 text-white" />
                  </div>
                </div>

                {/* MODAL CONTROLS - FIXED AT BOTTOM ON MOBILE */}
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[90vw] max-w-lg z-[60] pointer-events-auto lg:absolute lg:bottom-auto lg:top-full lg:mt-10 lg:w-max lg:-translate-x-0 lg:left-0 lg:right-0 lg:flex lg:justify-center">
                  <div className="bg-white/95 backdrop-blur-3xl border border-neutral-100 shadow-[0_30px_70px_rgba(0,0,0,0.3)] rounded-[2.5rem] p-4 flex flex-col sm:flex-row items-center gap-4">
                    
                    {/* Zoom Control Group */}
                    <div className="flex items-center gap-2 bg-neutral-50 rounded-2xl p-2 w-full sm:w-auto">
                      <button 
                        onClick={() => updateImageCrop(image.id, { cropZoom: Math.max(1, (image.cropZoom ?? 1) - 0.2) })}
                        className="w-12 h-12 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-xl text-neutral-600 transition-all active:scale-75"
                      >
                        <FiMinus className="w-5 h-5" />
                      </button>
                      <div className="flex flex-col items-center px-4 min-w-[60px]">
                        <span className="text-[14px] font-black text-primary leading-none">{(image.cropZoom ?? 1).toFixed(1)}x</span>
                        <span className="text-[8px] font-black uppercase text-neutral-400 mt-1">ZOOM</span>
                      </div>
                      <button 
                        onClick={() => updateImageCrop(image.id, { cropZoom: Math.min(4, (image.cropZoom ?? 1) + 0.2) })}
                        className="w-12 h-12 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-xl text-neutral-600 transition-all active:scale-75"
                      >
                        <FiPlus className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="w-px h-10 bg-neutral-100 hidden sm:block" />
                    
                    {/* Actions Group */}
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          updateImageCrop(image.id, { cropOffsetX: 0, cropOffsetY: 0, cropZoom: 1 });
                        }}
                        className="w-14 h-14 flex items-center justify-center bg-neutral-50 text-neutral-500 rounded-2xl transition-all active:rotate-180 duration-500"
                        title="Reset"
                      >
                        <FiRefreshCw className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          setActiveSlotIndex(null); 
                          setIsAdjusting(false);
                        }}
                        className="flex-1 sm:flex-none h-14 px-10 flex items-center justify-center bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 font-black tracking-widest text-xs uppercase"
                      >
                        <FiCheck className="w-5 h-5 mr-2" />
                        Selesai
                      </button>
                    </div>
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
