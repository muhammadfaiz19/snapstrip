import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { FRAMES } from '@/lib/constants';

export const FrameSelector = () => {
  const { selectedFrame, setSelectedFrame } = useEditorStore();

  const categories = Array.from(new Set(FRAMES.map(f => f.category)));

  return (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-base sm:text-lg font-bold">Select Frame</h2>

      <div className="flex flex-col gap-6 sm:gap-8">
        {categories.map((category) => (
          <div key={category} className="space-y-2 sm:space-y-3">
            <h3 className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-neutral-400">
              {category}
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {FRAMES.filter(f => f.category === category).map((frame) => (
                <button
                  key={frame.id}
                  onClick={() => setSelectedFrame(frame)}
                  className={`relative aspect-3/4 rounded-xl overflow-hidden border-2 transition-all p-2 ${
                    selectedFrame?.id === frame.id
                      ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                      : 'border-neutral-100 bg-white hover:border-neutral-200'
                  }`}
                >
                  <div className={`w-full h-full rounded-md border border-neutral-100 ${frame.thumbnail}`} />
                  <div className="absolute inset-x-0 bottom-0 p-2 bg-white/90 backdrop-blur-sm">
                    <span className={`text-[10px] font-bold block truncate ${
                      selectedFrame?.id === frame.id ? 'text-primary' : 'text-neutral-500'
                    }`}>
                      {frame.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
