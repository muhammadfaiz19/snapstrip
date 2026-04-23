import React, { useState } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';
import { FiPlus, FiTrash2, FiType } from 'react-icons/fi';

const FONTS = [
  'Inter', 'Outfit', 'Playfair Display', 'Dancing Script', 'Pacifico', 'Bangers', 'Roboto Mono'
];

export const TextEditor = () => {
  const { texts, addText, removeText, updateText } = useEditorStore();
  const [newText, setNewText] = useState('');

  const handleAddText = () => {
    if (!newText.trim()) return;
    addText({
      id: Math.random().toString(36).substr(2, 9),
      content: newText,
      fontFamily: 'Inter',
      fontSize: 40,
      color: '#000000',
      x: 50,
      y: 50
    });
    setNewText('');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold">Add Text</h2>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddText()}
          placeholder="Type something..."
          className="flex-1 px-4 py-3 bg-white border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
        />
        <Button onClick={handleAddText} size="sm" className="rounded-xl aspect-square p-0 shrink-0">
          <FiPlus className="w-6 h-6" />
        </Button>
      </div>

      <div className="space-y-4">
        {texts.map((text) => (
          <div key={text.id} className="p-4 bg-white border border-neutral-100 rounded-2xl shadow-sm space-y-3">
             <div className="flex items-center justify-between">
                <span className="font-bold flex items-center gap-2">
                   <FiType className="text-primary" /> {text.content}
                </span>
                <button 
                  onClick={() => removeText(text.id)}
                  className="text-neutral-400 hover:text-red-500 transition-colors"
                >
                  <FiTrash2 />
                </button>
             </div>
             
             <div className="flex flex-wrap gap-2">
               <select 
                 value={text.fontFamily}
                 onChange={(e) => updateText(text.id, { fontFamily: e.target.value })}
                 className="text-xs border border-neutral-100 rounded-lg px-2 py-1 outline-none"
               >
                 {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
               </select>
               
               <input 
                 type="color"
                 value={text.color}
                 onChange={(e) => updateText(text.id, { color: e.target.value })}
                 className="w-10 h-6 border-none p-0 bg-transparent cursor-pointer"
               />
               
               <input 
                 type="range"
                 min="10"
                 max="150"
                 value={text.fontSize}
                 onChange={(e) => updateText(text.id, { fontSize: parseInt(e.target.value) })}
                 className="w-24"
               />
             </div>
          </div>
        ))}
      </div>

      {texts.length === 0 && (
        <div className="text-center py-12 text-neutral-400">
           <FiType className="w-12 h-12 mx-auto mb-2 opacity-20" />
           <p className="text-sm">Click "Add" to put text on your strip</p>
        </div>
      )}
    </div>
  );
};
