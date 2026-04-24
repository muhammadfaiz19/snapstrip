import React, { useState } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';
import { FiPlus, FiTrash2, FiType, FiMaximize, FiMove, FiShield, FiShieldOff } from 'react-icons/fi';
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
      fontFamily: 'Inter',
      fontSize: 60,
      color: '#000000',
      x: 50,
      y: 85 
    });
    setNewText('');
  }, [newText, addText]);

  return (
    <div className="flex flex-col h-full max-h-[80vh] lg:max-h-none overflow-hidden">
      {/* Search/Add Area */}
      <div className="py-2 mb-4 shrink-0 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold">Teks & Branding</h2>
          <button 
            onClick={() => setShowWatermark(!showWatermark)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              showWatermark ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-neutral-100 text-neutral-400 border border-neutral-200'
            }`}
          >
            {showWatermark ? <FiShield className="w-3 h-3" /> : <FiShieldOff className="w-3 h-3" />}
            Watermark: {showWatermark ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddText()}
            placeholder="Tulis sesuatu..."
            className="flex-1 px-4 py-2 sm:py-3 bg-white border border-neutral-200 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-sm shadow-sm"
          />
          <Button onClick={handleAddText} size="sm" className="rounded-2xl shrink-0 h-11 sm:h-12 w-11 sm:w-12 shadow-lg shadow-primary/20 p-0">
            <FiPlus className="w-6 h-6" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 lg:pb-0">
        <AnimatePresence mode="popLayout">
          {texts.map((text) => (
            <motion.div 
              key={text.id} 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-4 bg-white border border-neutral-100 rounded-3xl shadow-sm space-y-5 mb-4"
            >
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                       <FiType className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm truncate max-w-[150px]">{text.content}</span>
                  </div>
                  <button 
                    onClick={() => removeText(text.id)}
                    className="p-2 text-red-400 bg-red-50 hover:bg-red-100 rounded-xl transition-all active:scale-90"
                  >
                    <FiTrash2 className="w-3.5 h-3.5" />
                  </button>
               </div>
               
               <div className="space-y-4">
                 <div className="flex gap-3">
                    <div className="flex-1 space-y-1">
                       <label className="text-[9px] font-black uppercase tracking-widest text-neutral-400 ml-1">Gaya Huruf</label>
                       <select 
                         value={text.fontFamily}
                         onChange={(e) => updateText(text.id, { fontFamily: e.target.value })}
                         className="w-full text-xs font-bold border border-neutral-100 rounded-xl px-3 py-2.5 outline-none bg-neutral-50 h-11 transition-all appearance-none"
                       >
                         {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                       </select>
                    </div>
                    <div className="space-y-1">
                       <label className="text-[9px] font-black uppercase tracking-widest text-neutral-400 ml-1">Warna</label>
                       <div className="relative w-11 h-11">
                          <input 
                            type="color"
                            value={text.color}
                            onChange={(e) => updateText(text.id, { color: e.target.value })}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <div className="w-full h-full rounded-xl border border-neutral-100 p-1" style={{ backgroundColor: text.color }}>
                            <div className="w-full h-full rounded-lg border-2 border-white/30" />
                          </div>
                       </div>
                    </div>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="space-y-2">
                       <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                         <span className="flex items-center gap-1"><FiMaximize /> Ukuran Teks</span>
                         <span className="text-primary font-bold">{text.fontSize}px</span>
                       </div>
                       <input 
                         type="range" min="10" max="250" 
                         value={text.fontSize} 
                         onChange={(e) => updateText(text.id, { fontSize: parseInt(e.target.value) })}
                         className="w-full accent-primary h-1 bg-neutral-100 rounded-lg appearance-none cursor-pointer"
                       />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                          <span className="flex items-center gap-1"><FiMove /> Posisi X</span>
                          <span className="text-primary font-bold">{text.x}%</span>
                        </div>
                        <input 
                          type="range" min="0" max="100" 
                          value={text.x} 
                          onChange={(e) => updateText(text.id, { x: parseInt(e.target.value) })}
                          className="w-full accent-primary h-1 bg-neutral-100 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                          <span className="flex items-center gap-1"><FiMove /> Posisi Y</span>
                          <span className="text-primary font-bold">{text.y}%</span>
                        </div>
                        <input 
                          type="range" min="0" max="100" 
                          value={text.y} 
                          onChange={(e) => updateText(text.id, { y: parseInt(e.target.value) })}
                          className="w-full accent-primary h-1 bg-neutral-100 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                 </div>
               </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {texts.length === 0 && (
          <div className="text-center py-20 opacity-30 border-2 border-dashed border-neutral-100 rounded-3xl mt-2">
             <FiType className="w-12 h-12 mx-auto mb-3" />
             <p className="text-[10px] font-black uppercase tracking-widest leading-relaxed">Belum ada teks tambahan<br/>Tambah judul atau tanggal!</p>
          </div>
        )}
      </div>
    </div>
  );
};
