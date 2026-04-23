"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUpload, FiCamera, FiEdit3, FiImage, FiGrid, FiType, FiSmile } from 'react-icons/fi';
import { ImageUploader } from '@/components/studio/ImageUploader';
import { CameraCapture } from '@/components/studio/CameraCapture';
import { FilterPanel } from '@/components/studio/FilterPanel';
import { FrameSelector } from '@/components/studio/FrameSelector';
import { LayoutSelector } from '@/components/studio/LayoutSelector';
import { TextEditor } from '@/components/studio/TextEditor';
import { StickerPanel } from '@/components/studio/StickerPanel';
import { PhotoStripCanvas } from '@/components/studio/PhotoStripCanvas';
import { useEditorStore } from '@/store/useEditorStore';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

type Tab = 'upload' | 'camera' | 'filter' | 'frame' | 'layout' | 'text' | 'sticker';

export default function StudioPage() {
  const [activeTab, setActiveTab] = useState<Tab>('upload');
  const { images, selectedImages } = useEditorStore();

  const tabs = [
    { id: 'upload', icon: <FiUpload />, label: 'Upload' },
    { id: 'camera', icon: <FiCamera />, label: 'Camera' },
    { id: 'filter', icon: <FiEdit3 />, label: 'Filters' },
    { id: 'frame', icon: <FiImage />, label: 'Frames' },
    { id: 'layout', icon: <FiGrid />, label: 'Layout' },
    { id: 'text', icon: <FiType />, label: 'Text' },
    { id: 'sticker', icon: <FiSmile />, label: 'Stickers' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col lg:flex-row">
      {/* Sidebar: Navigation & Tools */}
      <aside className="w-full lg:w-80 bg-white border-r border-neutral-200 flex flex-col z-20 shadow-xl lg:shadow-none">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold font-outfit text-primary">
            SnapStrip<span className="text-accent">.</span> Studio
          </Link>
        </div>

        {/* Tab Navigation (Desktop: Vertical, Mobile: Horizontal Scroll) */}
        <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible no-scrollbar p-2 lg:p-4 gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap lg:w-full ${
                activeTab === tab.id 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-neutral-500 hover:bg-neutral-50 hover:text-primary'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 lg:p-6 no-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === 'upload' && <ImageUploader />}
              {activeTab === 'camera' && <CameraCapture />}
              {activeTab === 'filter' && <FilterPanel />}
              {activeTab === 'frame' && <FrameSelector />}
              {activeTab === 'layout' && <LayoutSelector />}
              {activeTab === 'text' && <TextEditor />}
              {activeTab === 'sticker' && <StickerPanel />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Generate Button (Desktop) */}
        <div className="hidden lg:block p-6 border-t border-neutral-100">
          <Link href="/result">
             <Button className="w-full" disabled={selectedImages.length === 0}>
                Generate Result
             </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content: Canvas Preview */}
      <main className="flex-1 relative flex items-center justify-center p-6 lg:p-12 h-[calc(100vh-80px)] lg:h-screen">
        <div className="relative w-full h-full flex items-center justify-center">
            <PhotoStripCanvas />
        </div>
        
        {/* Generate Button (Mobile Floating) */}
        <div className="lg:hidden fixed bottom-6 right-6 z-30">
          <Link href="/result">
            <Button size="lg" className="rounded-full shadow-2xl" disabled={selectedImages.length === 0}>
               Generate
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
