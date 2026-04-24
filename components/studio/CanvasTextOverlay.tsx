import React, { useState, useRef, useEffect } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiCheck, FiType, FiDroplet, FiMinus, FiPlus, FiChevronDown } from 'react-icons/fi';

export const CanvasTextOverlay = () => {
  const { texts, updateText, removeText, setIsAdjusting } = useEditorStore();
  const [activeTextId, setActiveTextId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showFontMenu, setShowFontMenu] = useState(false);
  const [containerWidth, setContainerWidth] = useState(400);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const dragInfo = useRef<{
    startX: number;
    startY: number;
    initialTextX: number;
    initialTextY: number;
    initialWidth?: number;
    isDragging: boolean;
    isResizing?: 'left' | 'right';
  } | null>(null);

  const pinchInfo = useRef<{
    initialDist: number;
    initialSize: number;
  } | null>(null);

  const activePointers = useRef<Map<number, { x: number, y: number }>>(new Map());

  // Sync container width
  useEffect(() => {
    if (!containerRef.current) return;
    const update = () => setContainerWidth(containerRef.current?.clientWidth || 400);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const scaleFactor = containerWidth / 800;
  const fonts = ['Plus Jakarta Sans', 'Inter', 'Playfair Display', 'Bebas Neue', 'Satisfy', 'Montserrat', 'Permanent Marker', 'Space Mono'];

  const handlePointerDown = (e: React.PointerEvent, id: string, resize?: 'left' | 'right') => {
    if (editingId === id && !resize) return;
    
    const text = texts.find(t => t.id === id);
    if (!text) return;

    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.current.size === 1) {
      setActiveTextId(id);
      setIsAdjusting(true);
      dragInfo.current = {
        startX: e.clientX,
        startY: e.clientY,
        initialTextX: text.x,
        initialTextY: text.y,
        initialWidth: text.width || 200,
        isDragging: !resize,
        isResizing: resize
      };
    } else if (activePointers.current.size === 2) {
      dragInfo.current = null;
      const pts = Array.from(activePointers.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchInfo.current = {
        initialDist: dist,
        initialSize: text.fontSize
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent, id: string) => {
    if (activeTextId !== id) return;
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.current.size === 1) {
       if (dragInfo.current?.isDragging) {
          const dx = ((e.clientX - dragInfo.current.startX) / containerWidth) * 100;
          const dy = ((e.clientY - dragInfo.current.startY) / (containerWidth * 1.5)) * 100;
          updateText(id, {
            x: dragInfo.current.initialTextX + dx,
            y: dragInfo.current.initialTextY + dy
          });
       } else if (dragInfo.current?.isResizing) {
          const dx = (e.clientX - dragInfo.current.startX) * 2; // Double sensitivity for width
          const multiplier = dragInfo.current.isResizing === 'right' ? 1 : -1;
          const newWidth = Math.max(50, (dragInfo.current.initialWidth || 200) + (dx * multiplier));
          updateText(id, { width: newWidth });
       }
    } else if (activePointers.current.size === 2 && pinchInfo.current) {
      const pts = Array.from(activePointers.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const scale = dist / pinchInfo.current.initialDist;
      updateText(id, { fontSize: Math.max(10, Math.min(300, Math.round(pinchInfo.current.initialSize * scale))) });
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    activePointers.current.delete(e.pointerId);
    if (activePointers.current.size < 2) pinchInfo.current = null;
    if (activePointers.current.size === 0) dragInfo.current = null;
  };

  return (
    <div ref={containerRef} className="absolute inset-0 z-30 pointer-events-none rounded-sm">
      <AnimatePresence>
        {activeTextId && (
          <div 
            className="fixed inset-0 bg-black/[0.01] z-40 pointer-events-auto"
            onClick={() => { setActiveTextId(null); setEditingId(null); setIsAdjusting(false); setShowFontMenu(false); }}
          />
        )}
      </AnimatePresence>

      {texts.map((text) => {
        const isActive = activeTextId === text.id;
        const isEditing = editingId === text.id;
        const isNearBottom = text.y > 60;
        const currentWidth = (text.width || 200) * scaleFactor;
        
        return (
          <div
            key={text.id}
            className={`absolute pointer-events-auto ${isActive ? 'z-50' : 'z-20'}`}
            style={{
              left: `${text.x}%`,
              top: `${text.y}%`,
              transform: 'translate(-50%, -50%)',
              touchAction: 'none',
              width: `${currentWidth}px`,
            }}
          >
            <div
              onPointerDown={(e) => handlePointerDown(e, text.id)}
              onPointerMove={(e) => handlePointerMove(e, text.id)}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onDoubleClick={() => { setEditingId(text.id); setIsAdjusting(true); }}
              className={`relative cursor-move flex items-center justify-center p-2 transition-all ${isActive ? 'ring-2 ring-primary rounded-sm bg-white/5 backdrop-blur-[1px]' : 'hover:ring-1 hover:ring-primary/20 rounded-sm'}`}
            >
              {isEditing ? (
                <textarea
                  autoFocus
                  value={text.content}
                  onChange={(e) => updateText(text.id, { content: e.target.value })}
                  onBlur={() => setEditingId(null)}
                  className="bg-transparent border-none outline-none text-center resize-none overflow-hidden w-full"
                  rows={text.content.split('\n').length}
                  style={{
                    fontFamily: `"${text.fontFamily}", sans-serif`,
                    fontSize: `${text.fontSize * scaleFactor}px`,
                    color: text.color,
                    opacity: text.opacity ?? 1,
                  }}
                />
              ) : (
                <span style={{
                  fontFamily: `"${text.fontFamily}", sans-serif`,
                  fontSize: `${text.fontSize * scaleFactor}px`,
                  color: text.color,
                  opacity: text.opacity ?? 1,
                  lineHeight: 1.2,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  textAlign: 'center',
                  display: 'block',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  width: '100%',
                }}>
                  {text.content}
                </span>
              )}
              
              {/* Canva Side Width Handles */}
              {isActive && !isEditing && (
                <>
                  {/* Side Pill Handles */}
                  <div 
                    className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-white border border-primary rounded-full cursor-ew-resize z-20" 
                    onPointerDown={(e) => handlePointerDown(e, text.id, 'left')}
                  />
                  <div 
                    className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-white border border-primary rounded-full cursor-ew-resize z-20" 
                    onPointerDown={(e) => handlePointerDown(e, text.id, 'right')}
                  />
                  
                  {/* Corner Handles */}
                  <div className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-primary rounded-full" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-white border border-primary rounded-full" />
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border border-primary rounded-full" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border border-primary rounded-full" />
                </>
              )}
            </div>

            <AnimatePresence>
              {isActive && !isEditing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                  className={`fixed bottom-6 left-1/2 -translate-x-1/2 w-[94vw] max-w-sm z-60 pointer-events-auto lg:absolute lg:bottom-auto lg:top-full lg:mt-6 lg:w-max ${isNearBottom && 'lg:top-auto lg:bottom-full lg:mb-6'}`}
                >
                  <div className="bg-white/95 backdrop-blur-xl shadow-xl border border-neutral-100 rounded-2xl p-2 flex flex-col gap-2">
                    <div className="flex items-center gap-1">
                       <div className="relative flex-1">
                        <button onClick={() => setShowFontMenu(!showFontMenu)} className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[11px] font-bold ${showFontMenu ? 'bg-primary/10 text-primary' : 'bg-neutral-50 text-neutral-700'}`}>
                          <span className="truncate w-24 text-left">{text.fontFamily}</span>
                          <FiChevronDown className="w-3 h-3" />
                        </button>
                        {showFontMenu && (
                          <div className="absolute bottom-full mb-2 left-0 bg-white rounded-xl shadow-2xl border border-neutral-100 py-2 min-w-[200px] max-h-56 overflow-y-auto no-scrollbar z-70">
                            {fonts.map(f => (
                              <button key={f} onClick={() => { updateText(text.id, { fontFamily: f }); setShowFontMenu(false); }} className={`w-full px-4 py-3 text-left text-xs ${text.fontFamily === f ? 'bg-primary/5 text-primary font-bold' : 'text-neutral-600'}`} style={{ fontFamily: f }}>{f}</button>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => { removeText(text.id); setIsAdjusting(false); }} className="p-2 text-neutral-400 hover:text-red-500"><FiTrash2 /></button>
                        <button onClick={() => { setActiveTextId(null); setIsAdjusting(false); }} className="w-9 h-9 flex items-center justify-center bg-primary text-white rounded-xl shadow-lg"><FiCheck /></button>
                      </div>
                    </div>
                    <div className="h-px bg-neutral-100 w-full" />
                    <div className="flex items-center gap-3 px-1">
                       <div className="flex items-center gap-0.5 bg-neutral-50 rounded-xl px-1">
                        <button onClick={() => updateText(text.id, { fontSize: Math.max(10, text.fontSize - 2) })} className="p-2 text-neutral-400"><FiMinus /></button>
                        <span className="w-8 text-center text-[11px] font-black text-primary">{text.fontSize}</span>
                        <button onClick={() => updateText(text.id, { fontSize: Math.min(300, text.fontSize + 2) })} className="p-2 text-neutral-400"><FiPlus /></button>
                      </div>
                      <div className="relative group shrink-0">
                        <input type="color" value={text.color} onChange={(e) => updateText(text.id, { color: e.target.value })} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                        <div className="w-8 h-8 rounded-xl border-2 border-white shadow-sm ring-1 ring-neutral-100" style={{ backgroundColor: text.color }} />
                      </div>
                      <div className="flex-1 flex items-center gap-2">
                        <FiDroplet className="w-4 h-4 text-neutral-300" />
                        <input type="range" min="0.1" max="1" step="0.1" value={text.opacity ?? 1} onChange={(e) => updateText(text.id, { opacity: parseFloat(e.target.value) })} className="flex-1 h-1 accent-primary appearance-none bg-neutral-100 rounded-full" />
                      </div>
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
