import React, { useState, useRef } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { FiTrash2, FiCheck, FiType, FiDroplet, FiMove, FiMinus, FiPlus } from 'react-icons/fi';

export const CanvasTextOverlay = () => {
  const { texts, updateText, removeText, setIsAdjusting } = useEditorStore();
  const [activeTextId, setActiveTextId] = useState<string | null>(null);
  const [showFontMenu, setShowFontMenu] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Ref for pinch-to-zoom logic
  const activePointers = useRef<Map<number, { x: number, y: number }>>(new Map());
  const initialDist = useRef<number | null>(null);
  const initialSize = useRef<number>(60);

  const fonts = [
    'Plus Jakarta Sans', 'Inter', 'Playfair Display', 'Bebas Neue', 
    'Satisfy', 'Montserrat', 'Permanent Marker', 'Space Mono'
  ];

  const handleDrag = (id: string, info: PanInfo) => {
    if (!containerRef.current) return;
    const sensitivity = 0.6;
    const text = texts.find(t => t.id === id);
    if (!text) return;

    updateText(id, {
      x: Math.max(0, Math.min(100, text.x + info.delta.x * sensitivity)),
      y: Math.max(0, Math.min(100, text.y + info.delta.y * sensitivity))
    });
  };

  // Close menus when clicking outside handled by the Backdrop

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 z-30 pointer-events-none"
    >
      {/* Selection Backdrop */}
      <AnimatePresence>
        {activeTextId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/5 z-40 pointer-events-auto"
            onClick={() => {
              setActiveTextId(null);
              setIsAdjusting(false);
              setShowFontMenu(false);
            }}
          />
        )}
      </AnimatePresence>

      {texts.map((text) => {
        const isActive = activeTextId === text.id;
        const isNearBottom = text.y > 70;
        
        return (
          <div
            key={text.id}
            className={`absolute pointer-events-auto transition-all ${isActive ? 'z-50' : 'z-20'}`}
            style={{
              left: `${text.x}%`,
              top: `${text.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {/* Hit Area & Display */}
            <motion.div
              className={`relative cursor-move group select-none flex items-center justify-center min-w-[100px] min-h-[50px] px-6 ${isActive ? 'ring-2 ring-primary ring-offset-4 ring-offset-transparent rounded-xl bg-white/10 backdrop-blur-[2px]' : ''}`}
              onPointerDown={(e) => {
                e.stopPropagation();
                (e.target as HTMLElement).setPointerCapture(e.pointerId);
                activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
                
                // Select on first touch
                if (!isActive) {
                  setActiveTextId(text.id);
                  setIsAdjusting(true);
                }

                if (activePointers.current.size === 2 && isActive) {
                   const pts = Array.from(activePointers.current.values());
                   initialDist.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                   initialSize.current = text.fontSize;
                }
              }}
              onPointerMove={(e) => {
                if (activePointers.current.has(e.pointerId)) {
                  activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
                  
                  if (activePointers.current.size === 2 && initialDist.current && isActive) {
                    const pts = Array.from(activePointers.current.values());
                    const currentDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                    const ratio = currentDist / initialDist.current;
                    updateText(text.id, { 
                      fontSize: Math.max(10, Math.min(200, Math.round(initialSize.current * ratio))) 
                    });
                  }
                }
              }}
              onPointerUp={(e) => {
                activePointers.current.delete(e.pointerId);
                if (activePointers.current.size < 2) initialDist.current = null;
              }}
              onPan={(e, info) => {
                // ONLY allow dragging if already active
                if (isActive && activePointers.current.size === 1) {
                  handleDrag(text.id, info);
                }
              }}
            >
              <span
                style={{
                  fontFamily: `"${text.fontFamily}", sans-serif`,
                  fontSize: `${text.fontSize}px`,
                  color: text.color,
                  opacity: text.opacity ?? 1,
                  whiteSpace: 'nowrap',
                  lineHeight: 1,
                  display: 'block',
                  pointerEvents: 'none'
                }}
              >
                {text.content}
              </span>

              {/* Move Handle Icon when active */}
              {isActive && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white p-1 rounded-full shadow-lg">
                  <FiMove className="w-3 h-3" />
                </div>
              )}

              {/* Active Indicator Handles for Mobile */}
              {isActive && (
                <>
                  <div className="absolute -top-1 -left-1 w-2 h-2 bg-primary rounded-full" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-primary rounded-full" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-primary rounded-full" />
                </>
              )}
            </motion.div>

            {/* Floating Toolbar */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, y: isNearBottom ? -10 : 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: isNearBottom ? -10 : 10, scale: 0.9 }}
                  className={`absolute left-1/2 -translate-x-1/2 flex flex-col gap-2 z-60 pointer-events-auto ${isNearBottom ? 'bottom-full mb-6' : 'top-full mt-6'}`}
                >
                  <div className="bg-white/95 backdrop-blur-2xl border border-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-3xl p-2.5 flex items-center gap-1.5 min-w-max">
                    {/* Font Selector */}
                    <div className="relative">
                      <button 
                        onClick={() => setShowFontMenu(!showFontMenu)}
                        className={`p-2.5 rounded-2xl transition-all flex items-center gap-2 ${showFontMenu ? 'bg-primary text-white' : 'hover:bg-neutral-50 text-neutral-600'}`}
                      >
                        <FiType className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-tighter w-14 truncate text-left">{text.fontFamily}</span>
                      </button>
                      
                      <AnimatePresence>
                        {showFontMenu && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: isNearBottom ? 10 : -10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: isNearBottom ? 10 : -10 }}
                            className={`absolute left-0 bg-white rounded-2xl shadow-2xl border border-neutral-100 py-2 overflow-hidden min-w-[150px] z-70 ${isNearBottom ? 'top-full mt-2' : 'bottom-full mb-2'}`}
                          >
                            <div className="max-h-48 overflow-y-auto no-scrollbar">
                              {fonts.map(f => (
                                <button
                                  key={f}
                                  onClick={() => {
                                    updateText(text.id, { fontFamily: f });
                                    setShowFontMenu(false);
                                  }}
                                  className={`w-full px-4 py-2.5 text-left text-xs font-bold hover:bg-primary/5 hover:text-primary transition-colors ${text.fontFamily === f ? 'text-primary bg-primary/5' : 'text-neutral-500'}`}
                                  style={{ fontFamily: f }}
                                >
                                  {f}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="w-px h-6 bg-neutral-100 mx-1" />

                    {/* Size Controls */}
                    <div className="flex items-center gap-1 bg-neutral-50 rounded-2xl p-1">
                      <button 
                        onClick={() => updateText(text.id, { fontSize: Math.max(8, text.fontSize - 4) })}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-xl text-neutral-600 transition-all active:scale-90"
                      >
                        <FiMinus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[11px] font-black text-primary w-8 text-center">{text.fontSize}</span>
                      <button 
                        onClick={() => updateText(text.id, { fontSize: Math.min(200, text.fontSize + 4) })}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-xl text-neutral-600 transition-all active:scale-90"
                      >
                        <FiPlus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="w-px h-6 bg-neutral-100 mx-1" />

                    {/* Opacity Slider */}
                    <div className="flex items-center gap-2.5 px-3">
                       <FiDroplet className="w-4 h-4 text-neutral-400" />
                       <input 
                         type="range"
                         min="0.1"
                         max="1"
                         step="0.05"
                         value={text.opacity ?? 1}
                         onChange={(e) => updateText(text.id, { opacity: parseFloat(e.target.value) })}
                         className="w-20 h-1.5 bg-neutral-100 rounded-full appearance-none accent-primary cursor-pointer"
                       />
                    </div>

                    <div className="w-px h-6 bg-neutral-100 mx-1" />

                    {/* Actions */}
                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={() => { removeText(text.id); setIsAdjusting(false); }}
                        className="w-10 h-10 flex items-center justify-center hover:bg-red-50 text-neutral-400 hover:text-red-500 rounded-2xl transition-all active:scale-90"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => { setActiveTextId(null); setIsAdjusting(false); }}
                        className="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-2xl shadow-lg shadow-primary/30 hover:scale-105 active:scale-90 transition-all"
                      >
                        <FiCheck className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
