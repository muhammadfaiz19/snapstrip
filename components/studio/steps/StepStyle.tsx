import React, { useState } from 'react';
import { FiImage, FiEdit3, FiType } from 'react-icons/fi';
import { FrameSelector } from '@/components/studio/FrameSelector';
import { FilterPanel } from '@/components/studio/FilterPanel';
import { TextEditor } from '@/components/studio/TextEditor';

type StyleTab = 'frame' | 'filter' | 'text';

const TABS: { id: StyleTab; label: string; icon: React.ReactNode }[] = [
  { id: 'frame', label: 'Bingkai', icon: <FiImage className="w-5 h-5" /> },
  { id: 'filter', label: 'Filter', icon: <FiEdit3 className="w-5 h-5" /> },
  { id: 'text', label: 'Teks', icon: <FiType className="w-5 h-5" /> },
];

/** Step 5: bingkai & filter (digabung) + teks & stiker opsional. */
export const StepStyle = () => {
  const [activeTab, setActiveTab] = useState<StyleTab>('frame');

  return (
    <div className="flex flex-col h-full">
      <div className="shrink-0 mb-4">
        <div className="grid grid-cols-3 gap-2">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 py-3 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all border-2 ${
                  isActive
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                    : 'bg-white text-neutral-500 border-neutral-100 hover:border-neutral-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 min-h-0">
        {activeTab === 'frame' && <FrameSelector />}
        {activeTab === 'filter' && <FilterPanel />}
        {activeTab === 'text' && <TextEditor />}
      </div>
    </div>
  );
};