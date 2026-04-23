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
import Image from 'next/image';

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
    <div className="min-h-screen bg-neutral-50 flex flex-col lg:flex-row overflow-hidden">
      {/* Sidebar (Desktop Only) */}
      <aside className="hidden lg:flex w-80 bg-white border-r border-neutral-200 flex-col z-20 shadow-none">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold font-jakarta text-primary">
            <Image 
              src="/logo.webp" 
              alt="SnapStrip Logo" 
              width={24} 
              height={24} 
              className="rounded-md"
            />
            <span>SnapStrip<span className="text-accent">.</span> Studio</span>
          </Link>
        </div>

        <div className="flex flex-col overflow-y-auto no-scrollbar p-4 gap-1">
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

        <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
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

        <div className="p-6 border-t border-neutral-100">
          <Link href="/result">
             <Button className="w-full" disabled={selectedImages.length === 0}>
                Generate Result
             </Button>
          </Link>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 bg-white/80 backdrop-blur-md border-b border-neutral-100 flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold font-jakarta text-primary">
          <Image 
            src="/logo.webp" 
            alt="SnapStrip Logo" 
            width={24} 
            height={24} 
            className="rounded-md"
          />
          <span>SnapStrip<span className="text-accent">.</span></span>
        </Link>
        <Link href="/result">
          <Button size="sm" className="rounded-xl px-4 py-2" disabled={selectedImages.length === 0}>
             Generate
          </Button>
        </Link>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col lg:flex-row mt-16 lg:mt-0 overflow-hidden">
        {/* Canvas Section */}
        <div className="h-[50vh] sm:h-[55vh] lg:h-screen lg:flex-1 relative flex items-center justify-center p-4 lg:p-12 bg-neutral-100/50">
            <div className="relative w-full h-full flex items-center justify-center scale-90 sm:scale-100 transition-transform">
                <PhotoStripCanvas />
            </div>
        </div>
        
        {/* Mobile Controls Panel */}
        <div className="lg:hidden flex flex-col bg-white border-t border-neutral-200 z-30 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
           {/* Tab Bar (Bottom) */}
           <div className="flex overflow-x-auto no-scrollbar border-b border-neutral-100 px-4 py-2 gap-1 bg-white">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={`flex flex-col items-center gap-1 min-w-[72px] px-3 py-2 rounded-xl transition-all ${
                    activeTab === tab.id 
                      ? 'bg-primary/5 text-primary' 
                      : 'text-neutral-400'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
                </button>
              ))}
           </div>

           {/* Active Tool Content */}
           <div className="h-[30vh] sm:h-[35vh] overflow-y-auto no-scrollbar p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full pb-10"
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
        </div>
      </main>
    </div>
  );
}
