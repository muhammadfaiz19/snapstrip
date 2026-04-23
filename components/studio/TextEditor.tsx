import React, { useState } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';
import { FiPlus, FiTrash2, FiType } from 'react-icons/fi';

const FONTS = [
  'Inter', 'Outfit', 'Playfair Display', 'Dancing Script', 'Pacifico', 'Bangers', 'Roboto Mono'
];

const generateId = (prefix: string) => 
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const TextEditor = () => {
  const { texts, addText, removeText, updateText } = useEditorStore();
  const [newText, setNewText] = useState('');

  const handleAddText = React.useCallback(() => {
    if (!newText.trim()) return;
    addText({
      id: generateId('txt'),
      content: newText,
      fontFamily: 'Inter',
      fontSize: 40,
      color: '#000000',
      x: 50,
      y: 50
    });
    setNewText('');
  }, [newText, addText]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-base sm:text-lg font-bold">Add Text</h2>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddText()}
          placeholder="Type something..."
          className="flex-1 px-4 py-2 sm:py-3 bg-white border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
        />
        <Button onClick={handleAddText} size="sm" className="rounded-xl aspect-square p-2 sm:p-0 shrink-0 h-10 sm:h-12 w-10 sm:w-12">
          <FiPlus className="w-5 h-5 sm:w-6 sm:h-6" />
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
             
             <div className="flex flex-wrap items-center gap-3">
               <select 
                 value={text.fontFamily}
                 onChange={(e) => updateText(text.id, { fontFamily: e.target.value })}
                 className="text-xs border border-neutral-100 rounded-lg px-3 py-2 outline-none h-11 min-w-[100px] bg-neutral-50"
               >
                 {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
               </select>
               
               <input 
                 type="color"
                 value={text.color}
                 onChange={(e) => updateText(text.id, { color: e.target.value })}
                 className="w-11 h-11 border-none p-1 bg-white border border-neutral-100 rounded-lg cursor-pointer"
               />
               
               <div className="flex-1 min-w-[120px]">
                 <input 
                   type="range"
                   min="10"
                   max="150"
                   value={text.fontSize}
                   onChange={(e) => updateText(text.id, { fontSize: parseInt(e.target.value) })}
                   className="w-full accent-primary"
                 />
               </div>
             </div>
          </div>
        ))}
      </div>

      {texts.length === 0 && (
        <div className="text-center py-12 text-neutral-400">
           <FiType className="w-12 h-12 mx-auto mb-2 opacity-20" />
           <p className="text-sm">Click &quot;Add&quot; to put text on your strip</p>
        </div>
      )}
    </div>
  );
};
