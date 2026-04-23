import React, { useState } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { FiTrash2, FiMaximize, FiMove, FiGrid, FiRefreshCcw } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const STICKERS = [
  '🌟', '⭐', '💖', '🎉', '🎂', '🦋', '🌸', '✨', '🌈', '🔥', 
  '💜', '🎀', '👑', '💫', '🌙', '🎨', '🍕', '🍦', '🍩', '🥑',
  '🐶', '🐱', '🦄', '🍀', '🍓', '🍒', '🎈', '📷', '🎬', '🎯',
  '🧸', '🌻', '🍭', '🍿', '🎸', '🎮', '🛸', '🚀', '💎', '💌'
];

const STICKER_PRESETS = [
  {
    name: 'Sparkle Corners',
    icon: '✨',
    stickers: [
      { emoji: '✨', x: 10, y: 5, size: 80 },
      { emoji: '✨', x: 90, y: 4, size: 80 },
      { emoji: '✨', x: 12, y: 92, size: 80 },
      { emoji: '✨', x: 88, y: 93, size: 80 },
    ]
  },
  {
    name: 'Bingkai Cinta',
    icon: '💖',
    stickers: [
      { emoji: '💖', x: 50, y: 5, size: 100 },
      { emoji: '💖', x: 50, y: 95, size: 100 },
      { emoji: '💜', x: 12, y: 50, size: 70 },
      { emoji: '💜', x: 88, y: 50, size: 70 },
    ]
  },
  {
    name: 'Langit Berbintang',
    icon: '🌙',
    stickers: [
      { emoji: '🌙', x: 50, y: 10, size: 120 },
      { emoji: '⭐', x: 20, y: 18, size: 60 },
      { emoji: '⭐', x: 80, y: 18, size: 60 },
      { emoji: '💫', x: 30, y: 90, size: 90 },
      { emoji: '💫', x: 70, y: 90, size: 90 },
    ]
  },
  {
    name: 'Taman Bunga',
    icon: '🌸',
    stickers: [
      { emoji: '🌸', x: 15, y: 94, size: 80 },
      { emoji: '🌸', x: 35, y: 94, size: 80 },
      { emoji: '🌸', x: 50, y: 94, size: 90 },
      { emoji: '🌸', x: 65, y: 94, size: 80 },
      { emoji: '🌸', x: 85, y: 94, size: 80 },
    ]
  },
  {
    name: 'Foodie Vibes',
    icon: '🍕',
    stickers: [
      { emoji: '🍕', x: 18, y: 92, size: 110 },
      { emoji: '🍦', x: 50, y: 92, size: 110 },
      { emoji: '🍩', x: 82, y: 92, size: 110 },
    ]
  }
];

const generateId = (prefix: string) => 
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const StickerPanel = () => {
  const { stickers, addSticker, updateSticker, removeSticker } = useEditorStore();
  const [activeTab, setActiveTab] = useState<'collection' | 'presets' | 'active'>('collection');

  const handleAddSticker = (emoji: string) => {
    addSticker({
      id: generateId('sticker'),
      emoji: emoji,
      x: 50,
      y: 50,
      size: 100
    });
    setActiveTab('active');
  };

  const applyPreset = (preset: typeof STICKER_PRESETS[0]) => {
    preset.stickers.forEach(s => {
      addSticker({
        id: generateId('preset'),
        ...s
      });
    });
    setActiveTab('active');
  };

  return (
    <div className="flex flex-col h-full max-h-[80vh] lg:max-h-none overflow-hidden">
      {/* Tab Header - Fixed */}
      <div className="flex items-center justify-between py-2 mb-4 shrink-0">
        <h2 className="text-base sm:text-lg font-bold">Stickers</h2>
        <div className="flex bg-neutral-100 p-1 rounded-xl">
          {(['collection', 'presets', 'active'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2 sm:px-3 py-1.5 text-[9px] sm:text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${
                activeTab === tab ? 'bg-white text-primary shadow-sm' : 'text-neutral-400'
              }`}
            >
              {tab === 'collection' ? 'Koleksi' : tab === 'presets' ? 'Preset' : 'Aktif'}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area - Scrollable */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 lg:pb-0">
        <AnimatePresence mode="wait">
          {activeTab === 'collection' && (
            <motion.div
              key="collection"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="grid grid-cols-4 xs:grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2 px-1"
            >
              {STICKERS.map((emoji, index) => (
                <button
                  key={index}
                  onClick={() => handleAddSticker(emoji)}
                  className="aspect-square flex items-center justify-center text-xl sm:text-2xl bg-white border border-neutral-50 hover:bg-white hover:shadow-lg hover:border-neutral-200 rounded-2xl transition-all active:scale-90"
                >
                  {emoji}
                </button>
              ))}
            </motion.div>
          )}

          {activeTab === 'presets' && (
            <motion.div
              key="presets"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3 px-1"
            >
              {STICKER_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => applyPreset(preset)}
                  className="w-full p-3 sm:p-4 bg-white border border-neutral-100 rounded-3xl flex items-center gap-3 sm:gap-4 hover:border-primary/30 transition-all text-left shadow-sm group active:scale-[0.98]"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-xl sm:text-2xl group-hover:scale-110 transition-transform shrink-0">
                    {preset.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs sm:text-sm text-neutral-800 truncate">{preset.name}</h4>
                    <p className="text-[9px] sm:text-[10px] text-neutral-400 font-medium">Susunan {preset.stickers.length} stiker</p>
                  </div>
                  <FiGrid className="text-neutral-300 w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                </button>
              ))}
            </motion.div>
          )}

          {activeTab === 'active' && (
            <motion.div
              key="active"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3 px-1"
            >
              {stickers.length === 0 ? (
                <div className="py-20 text-center space-y-3 opacity-40">
                  <FiRefreshCcw className="w-8 h-8 mx-auto animate-spin-slow" />
                  <p className="text-[10px] font-bold uppercase tracking-widest">Belum ada stiker aktif</p>
                </div>
              ) : (
                stickers.map((s) => (
                  <div key={s.id} className="p-3 sm:p-4 bg-white border border-neutral-100 rounded-3xl shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <span className="text-xl sm:text-2xl">{s.emoji}</span>
                         <span className="text-[10px] font-bold text-neutral-400">Settings</span>
                      </div>
                      <button 
                        onClick={() => removeSticker(s.id)}
                        className="p-2 text-red-400 bg-red-50 hover:bg-red-100 rounded-xl transition-colors active:scale-90"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      {/* Size Slider */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                          <span className="flex items-center gap-1"><FiMaximize /> Ukuran</span>
                          <span className="text-primary font-bold">{s.size}px</span>
                        </div>
                        <input 
                          type="range" min="20" max="300" 
                          value={s.size} 
                          onChange={(e) => updateSticker(s.id, { size: parseInt(e.target.value) })}
                          className="w-full accent-primary h-1 bg-neutral-100 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                      
                      {/* X and Y Sliders */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                            <span className="flex items-center gap-1"><FiMove /> Posisi X</span>
                            <span className="text-primary font-bold">{s.x}%</span>
                          </div>
                          <input 
                            type="range" min="0" max="100" 
                            value={s.x} 
                            onChange={(e) => updateSticker(s.id, { x: parseInt(e.target.value) })}
                            className="w-full accent-primary h-1 bg-neutral-100 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-neutral-400">
                            <span className="flex items-center gap-1"><FiMove /> Posisi Y</span>
                            <span className="text-primary font-bold">{s.y}%</span>
                          </div>
                          <input 
                            type="range" min="0" max="100" 
                            value={s.y} 
                            onChange={(e) => updateSticker(s.id, { y: parseInt(e.target.value) })}
                            className="w-full accent-primary h-1 bg-neutral-100 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
