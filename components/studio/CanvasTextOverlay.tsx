import React, { useState, useRef, useEffect } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { FiTrash2, FiCheck, FiType, FiDroplet, FiMove, FiMinus, FiPlus } from 'react-icons/fi';

export const CanvasTextOverlay = () => {
  const { texts, updateText, removeText, setIsAdjusting } = useEditorStore();
  const [activeTextId, setActiveTextId] = useState<string | null>(null);
  const [showFontMenu, setShowFontMenu] = useState(false);
  const [containerWidth, setContainerWidth] = useState(400);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const activePointers = useRef<Map<number, { x: number, y: number }>>(new Map());
  const initialDist = useRef<number | null>(null);
  const initialSize = useRef<number>(60);

  // Sync container width for scaling
  useEffect(() => {
    if (!containerRef.current) return;
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };
    
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const scaleFactor = containerWidth / 800;

  const fonts = [
    'Plus Jakarta Sans', 'Inter', 'Playfair Display', 'Bebas Neue', 
    'Satisfy', 'Montserrat', 'Permanent Marker', 'Space Mono'
  ];

  const handleDrag = (id: string, info: PanInfo) => {
    if (!containerRef.current) return;
    const sensitivity = 0.6;
    const text = texts.find(t => t.id === id);
    if (!text) return;

    // Allow dragging outside (range -20% to 120%)
    updateText(id, {
      x: Math.max(-20, Math.min(120, text.x + info.delta.x * sensitivity)),
      y: Math.max(-20, Math.min(120, text.y + info.delta.y * sensitivity))
    });
  };

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 z-30 pointer-events-none"
      style={{ overflow: 'hidden' }} // Clip text content to canvas bounds
    >
      {/* Selection Backdrop */}
      <AnimatePresence>
        {activeTextId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/10 z-40 pointer-events-auto backdrop-blur-[1px]"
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
              touchAction: 'none' // CRITICAL for mobile dragging
            }}
          >
            {/* Hit Area & Display */}
            <motion.div
              className={`relative cursor-move group select-none flex items-center justify-center min-w-[120px] min-h-[60px] px-8 transition-all ${isActive ? 'ring-2 ring-primary ring-offset-4 ring-offset-transparent rounded-2xl bg-white/20 backdrop-blur-md shadow-2xl' : 'hover:bg-black/5 rounded-xl'}`}
              onPointerDown={(e) => {
                e.stopPropagation();
                // We don't use setPointerCapture here to allow Framer Motion pan to work better
                
                if (!isActive) {
                  setActiveTextId(text.id);
                  setIsAdjusting(true);
                }

                if (activePointers.current.size === 0) {
                   // Add current pointer
                   activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
                }
              }}
              onPointerMove={(e) => {
                if (activePointers.current.has(e.pointerId)) {
                  activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
                }
              }}
              onPointerUp={(e) => {
                activePointers.current.delete(e.pointerId);
                initialDist.current = null;
              }}
              onPanStart={() => setIsAdjusting(true)}
              onPan={(e, info) => {
                if (isActive) {
                  handleDrag(text.id, info);
                }
              }}
            >
              <span
                style={{
                  fontFamily: `"${text.fontFamily}", sans-serif`,
                  fontSize: `${text.fontSize * scaleFactor}px`,
                  color: text.color,
                  opacity: text.opacity ?? 1,
                  whiteSpace: 'nowrap',
                  lineHeight: 1,
                  display: 'block',
                  pointerEvents: 'none',
                  textShadow: isActive ? 'none' : '0 2px 10px rgba(0,0,0,0.1)'
                }}
              >
                {text.content}
              </span>

              {/* Move Handle Icon when active */}
              {isActive && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white p-1.5 rounded-full shadow-lg scale-110">
                  <FiMove className="w-3.5 h-3.5" />
                </div>
              )}

              {/* Active Indicator Handles for Mobile - Larger for better visibility */}
              {isActive && (
                <>
                  <div className="absolute -top-1 -left-1 w-3 h-3 bg-primary rounded-full ring-2 ring-white shadow-sm" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full ring-2 ring-white shadow-sm" />
                  <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-primary rounded-full ring-2 ring-white shadow-sm" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary rounded-full ring-2 ring-white shadow-sm" />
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
                  className={`absolute left-1/2 -translate-x-1/2 flex flex-col gap-2 z-60 pointer-events-auto ${isNearBottom ? 'bottom-full mb-8' : 'top-full mt-8'}`}
                >
                  <div className="bg-white/95 backdrop-blur-2xl border border-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.25)] rounded-[2rem] p-3 flex items-center gap-2 min-w-max">
                    {/* Font Selector */}
                    <div className="relative">
                      <button 
                        onClick={() => setShowFontMenu(!showFontMenu)}
                        className={`p-3 rounded-2xl transition-all flex items-center gap-2 ${showFontMenu ? 'bg-primary text-white' : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'}`}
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
                            className={`absolute left-0 bg-white rounded-3xl shadow-2xl border border-neutral-100 py-3 overflow-hidden min-w-[160px] z-70 ${isNearBottom ? 'top-full mt-3' : 'bottom-full mb-3'}`}
                          >
                            <div className="max-h-56 overflow-y-auto no-scrollbar">
                              {fonts.map(f => (
                                <button
                                  key={f}
                                  onClick={() => {
                                    updateText(text.id, { fontFamily: f });
                                    setShowFontMenu(false);
                                  }}
                                  className={`w-full px-5 py-3 text-left text-xs font-bold hover:bg-primary/5 hover:text-primary transition-colors ${text.fontFamily === f ? 'text-primary bg-primary/5' : 'text-neutral-500'}`}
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

                    <div className="w-px h-8 bg-neutral-100 mx-1" />

                    {/* Size Controls */}
                    <div className="flex items-center gap-1 bg-neutral-50 rounded-2xl p-1.5">
                      <button 
                        onClick={() => updateText(text.id, { fontSize: Math.max(8, text.fontSize - 4) })}
                        className="w-10 h-10 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-xl text-neutral-600 transition-all active:scale-90"
                      >
                        <FiMinus className="w-4 h-4" />
                      </button>
                      <span className="text-[12px] font-black text-primary w-10 text-center">{text.fontSize}</span>
                      <button 
                        onClick={() => updateText(text.id, { fontSize: Math.min(200, text.fontSize + 4) })}
                        className="w-10 h-10 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-xl text-neutral-600 transition-all active:scale-90"
                      >
                        <FiPlus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="w-px h-8 bg-neutral-100 mx-1" />

                    {/* Opacity Slider */}
                    <div className="flex items-center gap-3 px-3">
                       <FiDroplet className="w-4 h-4 text-neutral-400" />
                       <input 
                         type="range"
                         min="0.1"
                         max="1"
                         step="0.05"
                         value={text.opacity ?? 1}
                         onChange={(e) => updateText(text.id, { opacity: parseFloat(e.target.value) })}
                         className="w-24 h-2 bg-neutral-100 rounded-full appearance-none accent-primary cursor-pointer"
                       />
                    </div>

                    <div className="w-px h-8 bg-neutral-100 mx-1" />

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => { removeText(text.id); setIsAdjusting(false); }}
                        className="w-11 h-11 flex items-center justify-center hover:bg-red-50 text-neutral-400 hover:text-red-500 rounded-2xl transition-all active:scale-90"
                      >
                        <FiTrash2 className="w-4.5 h-4.5" />
                      </button>
                      <button 
                        onClick={() => { setActiveTextId(null); setIsAdjusting(false); }}
                        className="w-11 h-11 flex items-center justify-center bg-primary text-white rounded-2xl shadow-lg shadow-primary/30 hover:scale-105 active:scale-90 transition-all"
                      >
                        <FiCheck className="w-4.5 h-4.5" />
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
