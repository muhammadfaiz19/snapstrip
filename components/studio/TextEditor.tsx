import React, { useState } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';
import { FiPlus, FiTrash2, FiType, FiMaximize, FiMove, FiShield, FiShieldOff, FiDroplet, FiAlignLeft, FiAlignCenter, FiAlignRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const FONTS = [
  'Plus Jakarta Sans', 'Inter', 'Playfair Display', 'Bebas Neue', 
  'Satisfy', 'Montserrat', 'Permanent Marker', 'Space Mono'
];

const generateId = (prefix: string) => 
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const TextEditor = () => {
  const { texts, addText, removeText, updateText, showWatermark, setShowWatermark } = useEditorStore();
  const [newText, setNewText] = useState('');

  const handleAddText = React.useCallback(() => {
    if (!newText.trim()) return;
    addText({
      id: generateId('txt'),
      content: newText,
      fontFamily: 'Plus Jakarta Sans',
      fontSize: 60,
      color: '#000000',
      opacity: 1,
      x: 50,
      y: 85 
    });
    setNewText('');
  }, [newText, addText]);

  return (
    <div className="flex flex-col h-full max-h-[80vh] lg:max-h-none overflow-hidden">
      {/* Search/Add Area */}
      <div className="py-2 mb-6 shrink-0 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold">Teks & Branding</h2>
          <button 
            onClick={() => setShowWatermark(!showWatermark)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              showWatermark ? 'bg-primary/10 text-primary border border-primary/20 shadow-sm' : 'bg-neutral-100 text-neutral-400 border border-neutral-200'
            }`}
          >
            {showWatermark ? <FiShield className="w-3 h-3" /> : <FiShieldOff className="w-3 h-3" />}
            Watermark: {showWatermark ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="relative group">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddText()}
            placeholder="Tulis pesan atau tanggal..."
            className="w-full pl-6 pr-16 py-4 sm:py-5 bg-white border-2 border-neutral-100 rounded-[2rem] focus:ring-8 focus:ring-primary/5 focus:border-primary outline-none transition-all text-sm font-bold shadow-xl shadow-black/5"
          />
          <button 
            onClick={handleAddText}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 active:scale-90 transition-transform"
          >
            <FiPlus className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-32 lg:pb-0 px-1">
        <AnimatePresence mode="popLayout">
          {texts.map((text) => (
            <motion.div 
              key={text.id} 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="p-5 bg-white border border-neutral-100 rounded-[2.5rem] shadow-sm space-y-6 mb-5"
            >
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-50 flex items-center justify-center text-primary border border-neutral-100">
                       <FiType className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-sm truncate max-w-[150px]">{text.content}</span>
                      <span className="text-[10px] text-neutral-400 font-medium">Edit Teks Ini</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeText(text.id)}
                    className="p-3 text-red-400 bg-red-50 hover:bg-red-100 rounded-2xl transition-all active:scale-90"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
               </div>
               
               <div className="space-y-5">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                       <label className="text-[9px] font-black uppercase tracking-widest text-neutral-400 ml-1">Font</label>
                       <select 
                         value={text.fontFamily}
                         onChange={(e) => updateText(text.id, { fontFamily: e.target.value })}
                         className="w-full text-xs font-bold border border-neutral-100 rounded-2xl px-4 py-3 outline-none bg-neutral-50 h-14 transition-all appearance-none cursor-pointer"
                       >
                         {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                       </select>
                    </div>
                    <div className="space-y-1.5">
                       <label className="text-[9px] font-black uppercase tracking-widest text-neutral-400 ml-1">Warna</label>
                       <div className="relative w-full h-14">
                          <input 
                            type="color"
                            value={text.color}
                            onChange={(e) => updateText(text.id, { color: e.target.value })}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <div className="w-full h-full rounded-2xl border border-neutral-100 p-2 flex items-center gap-3 bg-neutral-50">
                            <div className="w-8 h-8 rounded-xl border-2 border-white shadow-sm shrink-0" style={{ backgroundColor: text.color }} />
                            <span className="text-[10px] font-bold text-neutral-500 uppercase">{text.color}</span>
                          </div>
                       </div>
                    </div>
                 </div>
                 
                 <div className="space-y-5">
                    <div className="space-y-3">
                       <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                         <span className="flex items-center gap-2"><FiMaximize /> Ukuran Teks</span>
                         <span className="text-primary font-bold">{text.fontSize}px</span>
                       </div>
                       <input 
                         type="range" min="10" max="300" 
                         value={text.fontSize} 
                         onChange={(e) => updateText(text.id, { fontSize: parseInt(e.target.value) })}
                         className="w-full accent-primary h-2 bg-neutral-100 rounded-full appearance-none cursor-pointer"
                       />
                    </div>

                    <div className="space-y-3">
                       <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                         <span className="flex items-center gap-2"><FiDroplet /> Transparansi</span>
                         <span className="text-primary font-bold">{Math.round((text.opacity ?? 1) * 100)}%</span>
                       </div>
                       <input 
                         type="range" min="0.1" max="1" step="0.05"
                         value={text.opacity ?? 1} 
                         onChange={(e) => updateText(text.id, { opacity: parseFloat(e.target.value) })}
                         className="w-full accent-primary h-2 bg-neutral-100 rounded-full appearance-none cursor-pointer"
                       />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                          <span className="flex items-center gap-2"><FiMove /> Posisi X</span>
                          <span className="text-primary font-bold">{Math.round(text.x)}%</span>
                        </div>
                        <input 
                          type="range" min="-10" max="110" 
                          value={text.x} 
                          onChange={(e) => updateText(text.id, { x: parseInt(e.target.value) })}
                          className="w-full accent-primary h-2 bg-neutral-100 rounded-full appearance-none cursor-pointer"
                        />
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                          <span className="flex items-center gap-2"><FiMove /> Posisi Y</span>
                          <span className="text-primary font-bold">{Math.round(text.y)}%</span>
                        </div>
                        <input 
                          type="range" min="-10" max="110" 
                          value={text.y} 
                          onChange={(e) => updateText(text.id, { y: parseInt(e.target.value) })}
                          className="w-full accent-primary h-2 bg-neutral-100 rounded-full appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                 </div>
               </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {texts.length === 0 && (
          <div className="text-center py-20 opacity-30 border-2 border-dashed border-neutral-200 rounded-[3rem] mt-2 bg-neutral-50/50">
             <FiType className="w-16 h-16 mx-auto mb-4 text-neutral-300" />
             <p className="text-[10px] font-black uppercase tracking-[0.2em] leading-relaxed text-neutral-500">Belum ada teks tambahan<br/>Tambah judul atau tanggal!</p>
          </div>
        )}
      </div>
    </div>
  );
};
