import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { LAYOUTS } from '@/lib/constants';
import { LayoutType } from '@/types';

export const LayoutSelector = () => {
  const { layoutType, setLayoutType } = useEditorStore();

  return (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-base sm:text-lg font-bold">Choose Layout</h2>
      
      <div className="grid grid-cols-1 gap-3 sm:gap-4">
        {LAYOUTS.map((layout) => (
          <button
            key={layout.id}
            onClick={() => setLayoutType(layout.id as LayoutType)}
            className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
              layoutType === layout.id
                ? 'border-primary bg-primary/5'
                : 'border-neutral-100 bg-white hover:bg-neutral-50'
            }`}
          >
            <div className="flex flex-col gap-1 w-12 shrink-0">
               {Array.from({ length: layout.slots }).map((_, i) => (
                 <div key={i} className={`h-2 rounded-full ${layoutType === layout.id ? 'bg-primary' : 'bg-neutral-200'}`} />
               ))}
            </div>
            <div className="flex flex-col items-start">
              <span className={`font-bold ${layoutType === layout.id ? 'text-primary' : 'text-neutral-900'}`}>
                {layout.label}
              </span>
              <span className="text-xs text-neutral-400">Fits {layout.slots} photos vertically</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
