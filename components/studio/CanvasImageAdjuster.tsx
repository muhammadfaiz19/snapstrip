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
  const dragInfo = useRef<{
    startX: number;
    startY: number;
    initialOffsetX: number;
    initialOffsetY: number;
  } | null>(null);
  const pinchInfo = useRef<{
    initialDist: number;
    initialZoom: number;
  } | null>(null);

  const dims = getLayoutDimensions(layoutType);
  const displayImages = selectedImages
    .map(id => images.find(img => img.id === id))
    .filter((img): img is NonNullable<typeof img> => !!img)
    .slice(0, dims.slotsCount);

  const handlePointerDown = (e: React.PointerEvent, imageId: string) => {
    e.stopPropagation();
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const image = images.find(img => img.id === imageId);
    if (!image) return;

    if (activePointers.current.size === 1) {
      dragInfo.current = {
        startX: e.clientX,
        startY: e.clientY,
        initialOffsetX: image.cropOffsetX ?? 0,
        initialOffsetY: image.cropOffsetY ?? 0,
      };
    } else if (activePointers.current.size === 2) {
      dragInfo.current = null;
      const pts = Array.from(activePointers.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchInfo.current = {
        initialDist: dist,
        initialZoom: image.cropZoom ?? 1,
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent, imageId: string) => {
    if (activePointers.current.size === 0) return;
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.current.size === 1 && dragInfo.current) {
      const dx = (e.clientX - dragInfo.current.startX) * 0.8;
      const dy = (e.clientY - dragInfo.current.startY) * 0.8;
      updateImageCrop(imageId, {
        cropOffsetX: Math.max(-200, Math.min(200, dragInfo.current.initialOffsetX + dx)),
        cropOffsetY: Math.max(-200, Math.min(200, dragInfo.current.initialOffsetY + dy)),
      });
    } else if (activePointers.current.size === 2 && pinchInfo.current) {
      const pts = Array.from(activePointers.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const scale = dist / pinchInfo.current.initialDist;
      updateImageCrop(imageId, {
        cropZoom: Math.max(1, Math.min(5, pinchInfo.current.initialZoom * scale)),
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    activePointers.current.delete(e.pointerId);
    if (activePointers.current.size < 2) pinchInfo.current = null;
    if (activePointers.current.size === 0) dragInfo.current = null;
  };

  return (
    <div ref={containerRef} className="absolute inset-0 z-20 pointer-events-none">
      <AnimatePresence>
        {activeSlotIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40 pointer-events-auto"
            onClick={() => { setActiveSlotIndex(null); setIsAdjusting(false); }}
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

        // Determine if slot is in bottom half to position toolbar at top
        const isBottomHalf = top > 40;

        return (
          <div
            key={`${image.id}-${i}`}
            className={`absolute pointer-events-auto transition-all ${isActive ? 'z-50' : 'z-10'}`}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
            }}
          >
            {!isActive ? (
              <button
                onClick={() => { setActiveSlotIndex(i); setIsAdjusting(true); }}
                className="absolute inset-0 w-full h-full group outline-none"
              >
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/40 transition-colors rounded-sm" />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="bg-white/90 p-2 rounded-xl shadow-xl text-primary"><FiMaximize className="w-4 h-4" /></div>
                </div>
              </button>
            ) : (
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute inset-0">
                {/* Visual Focus Ring */}
                <div className="absolute inset-0 border-4 border-primary rounded-sm pointer-events-none z-10 shadow-[0_0_80px_rgba(0,0,0,0.8)] ring-[3000px] ring-black/60" />
                
                {/* Interaction Surface */}
                <div
                  className="absolute inset-0 touch-none cursor-move flex items-center justify-center"
                  onPointerDown={(e) => handlePointerDown(e, image.id)}
                  onPointerMove={(e) => handlePointerMove(e, image.id)}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                >
                  <FiMove className="w-12 h-12 text-white/40 pointer-events-none" />
                </div>

                {/* DYNAMIC TOOLBAR POSITIONING */}
                <div 
                  className={`
                    fixed left-1/2 -translate-x-1/2 w-[92vw] max-w-lg z-[60] pointer-events-auto
                    ${isBottomHalf ? 'top-20' : 'bottom-10'}
                    lg:absolute lg:left-0 lg:right-0 lg:translate-x-0 lg:w-max lg:flex lg:justify-center lg:mx-auto
                    ${isBottomHalf ? 'lg:top-auto lg:bottom-full lg:mb-12 lg:mt-0' : 'lg:top-full lg:mt-12 lg:bottom-auto lg:mb-0'}
                  `}
                >
                  <motion.div 
                    initial={{ opacity: 0, y: isBottomHalf ? -20 : 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white shadow-[0_30px_90px_rgba(0,0,0,0.4)] border border-neutral-100 rounded-[2.5rem] p-4 flex flex-col sm:flex-row items-center gap-4"
                  >
                    <div className="flex items-center gap-2 bg-neutral-50 rounded-2xl p-2 w-full sm:w-auto justify-between">
                      <button onClick={() => updateImageCrop(image.id, { cropZoom: Math.max(1, (image.cropZoom ?? 1) - 0.2) })} className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm text-neutral-600 active:scale-75 transition-all"><FiMinus /></button>
                      <div className="flex flex-col items-center px-4">
                        <span className="text-sm font-black text-primary leading-none">{(image.cropZoom ?? 1).toFixed(1)}x</span>
                        <span className="text-[8px] font-black uppercase text-neutral-400 mt-1">ZOOM</span>
                      </div>
                      <button onClick={() => updateImageCrop(image.id, { cropZoom: Math.min(5, (image.cropZoom ?? 1) + 0.2) })} className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm text-neutral-600 active:scale-75 transition-all"><FiPlus /></button>
                    </div>
                    <div className="w-px h-10 bg-neutral-100 hidden sm:block" />
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button onClick={() => updateImageCrop(image.id, { cropOffsetX: 0, cropOffsetY: 0, cropZoom: 1 })} className="w-14 h-14 flex items-center justify-center bg-neutral-50 text-neutral-400 rounded-2xl hover:text-primary transition-all active:rotate-180 duration-500"><FiRefreshCw /></button>
                      <button onClick={() => { setActiveSlotIndex(null); setIsAdjusting(false); }} className="flex-1 sm:flex-none h-14 px-10 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 font-black text-xs uppercase tracking-widest">Selesai</button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
};
