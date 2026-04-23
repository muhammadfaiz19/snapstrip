import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { FiSmile, FiTrash2 } from 'react-icons/fi';

const STICKERS = [
  '🌟', '⭐', '💖', '🎉', '🎂', '🦋', '🌸', '✨', '🌈', '🔥', 
  '💜', '🎀', '👑', '💫', '🌙', '🎨', '🍕', '🍦', '🍩', '🥑',
  '🐶', '🐱', '🦄', '🍀', '🍓', '🍒', '🎈', '📷', '🎬', '🎯'
];

export const StickerPanel = () => {
  const { stickers, addSticker, removeSticker } = useEditorStore();

  const handleAddSticker = (emoji: string) => {
    addSticker({
      id: Math.random().toString(36).substr(2, 9),
      emoji: emoji,
      x: 50,
      y: 50,
      size: 60
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold">Add Stickers</h2>
      
      <div className="grid grid-cols-5 xs:grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
        {STICKERS.map((emoji, index) => (
          <button
            key={index}
            onClick={() => handleAddSticker(emoji)}
            className="aspect-square flex items-center justify-center text-2xl hover:bg-neutral-100 rounded-xl transition-colors active:scale-90"
          >
            {emoji}
          </button>
        ))}
      </div>

      {stickers.length > 0 && (
         <div className="space-y-4 pt-6 border-t border-neutral-100">
            <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400">
               Active Stickers
            </h3>
            <div className="flex flex-wrap gap-2">
               {stickers.map((s) => (
                 <div key={s.id} className="group relative w-12 h-12 bg-white border border-neutral-100 rounded-xl flex items-center justify-center text-xl shadow-sm">
                    {s.emoji}
                    <button 
                      onClick={() => removeSticker(s.id)}
                      className="absolute -top-1 -right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <FiTrash2 className="w-2 h-2" />
                    </button>
                 </div>
               ))}
            </div>
         </div>
      )}
    </div>
  );
};
