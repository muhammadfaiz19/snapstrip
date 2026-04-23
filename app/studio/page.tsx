"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUpload, FiCamera, FiEdit3, FiImage, FiGrid, FiType, FiSmile, FiZoomIn, FiZoomOut, FiMaximize, FiNavigation } from 'react-icons/fi';
import { ImageUploader } from '@/components/studio/ImageUploader';
import { CameraCapture } from '@/components/studio/CameraCapture';
import { FilterPanel } from '@/components/studio/FilterPanel';
import { FrameSelector } from '@/components/studio/FrameSelector';
import { LayoutSelector } from '@/components/studio/LayoutSelector';
import { TextEditor } from '@/components/studio/TextEditor';
import { StickerPanel } from '@/components/studio/StickerPanel';
import { PhotoStripCanvas } from '@/components/studio/PhotoStripCanvas';
import { useEditorStore } from '@/store/useEditorStore';
import { useCamera } from '@/hooks/useCamera';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import { BottomSheet } from '@/components/ui/BottomSheet';

type Tab = 'upload' | 'camera' | 'filter' | 'frame' | 'layout' | 'text' | 'sticker';

export default function StudioPage() {
  const [activeTab, setActiveTab] = useState<Tab>('upload');
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const { selectedImages } = useEditorStore();
  
  // Lift camera state to parent to sync controls and preview
  const camera = useCamera();

  const handleTabClick = (tabId: Tab) => {
    if (activeTab === tabId) {
      setIsSheetOpen(prev => !prev);
    } else {
      setActiveTab(tabId);
      setIsSheetOpen(true);
    }
  };

  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 0.2, 3));
  const zoomOut = () => setZoomLevel(prev => Math.max(prev - 0.2, 0.4));
  const resetZoom = () => setZoomLevel(1);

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
    <div className="h-screen bg-neutral-50 flex flex-col lg:flex-row overflow-hidden font-jakarta">
      {/* Sidebar (Desktop Only) */}
      <aside className="hidden lg:flex w-80 bg-white border-r border-neutral-200 flex-col z-20 shrink-0 h-full">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between shrink-0">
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

        <div className="flex flex-col overflow-y-auto no-scrollbar p-4 gap-1 border-b border-neutral-50 shrink-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap lg:w-full ${
                activeTab === tab.id 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20 translate-x-1' 
                  : 'text-neutral-500 hover:bg-neutral-50 hover:text-primary'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 no-scrollbar h-full bg-neutral-50/30">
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
              {activeTab === 'camera' && <CameraCapture camera={camera} variant="controls" />}
              {activeTab === 'filter' && <FilterPanel />}
              {activeTab === 'frame' && <FrameSelector />}
              {activeTab === 'layout' && <LayoutSelector />}
              {activeTab === 'text' && <TextEditor />}
              {activeTab === 'sticker' && <StickerPanel />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="p-6 border-t border-neutral-100 bg-white shrink-0">
          <Link href="/result" className="block group">
             <Button className="w-full h-14 rounded-2xl text-base shadow-xl shadow-primary/20" disabled={selectedImages.length === 0}>
                Generate Result
             </Button>
          </Link>
        </div>
      </aside>

      {/* Mobile Components Header */}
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

      {/* Main Content Area - INFINITE PANNABLE WORKSPACE */}
      <main className="flex-1 relative mt-16 lg:mt-0 overflow-hidden mb-[72px] lg:mb-0 bg-[#f0f0f0]">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        {/* Zoom Controls Overlay */}
        <div className="absolute top-4 lg:top-8 right-4 lg:right-8 z-30 flex flex-col gap-2">
          <button onClick={zoomIn} className="p-3 bg-white shadow-xl border border-neutral-200 rounded-2xl text-neutral-600 hover:text-primary transition-all">
            <FiZoomIn className="w-5 h-5" />
          </button>
          <button onClick={zoomOut} className="p-3 bg-white shadow-xl border border-neutral-200 rounded-2xl text-neutral-600 hover:text-primary transition-all">
            <FiZoomOut className="w-5 h-5" />
          </button>
          <button onClick={resetZoom} className="p-3 bg-white shadow-xl border border-neutral-200 rounded-2xl text-primary font-black text-[10px] transition-all">
            FIT
          </button>
        </div>

        {/* UI Hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none bg-white/80 backdrop-blur px-5 py-2.5 rounded-full border border-neutral-200 shadow-sm text-[11px] font-bold text-neutral-500 flex items-center gap-2">
           <FiNavigation className="rotate-45" /> Grab background to pan • Use buttons to zoom
        </div>

        {/* DRAGGABLE VIEWPORT */}
        <motion.div 
          drag
          dragMomentum={false}
          className="absolute inset-0 z-10 flex items-center justify-center cursor-grab active:cursor-grabbing outline-none"
        >
          {/* Inner content wrapper for scaling since dragging an inset-0 doesn't strictly "pan" the same way, but it moves the whole visual center */}
          <div 
            className="transition-transform duration-300 ease-out"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            <div className="relative pointer-events-auto">
              {activeTab === 'camera' ? (
                <div className="w-full max-w-md aspect-3/4 shadow-2xl rounded-4xl overflow-hidden ring-8 ring-white">
                   <CameraCapture camera={camera} variant="fullscreen" />
                </div>
              ) : (
                <div className="shadow-2xl shadow-black/10">
                  <PhotoStripCanvas />
                </div>
              )}
            </div>
          </div>
        </motion.div>
        
        {/* Mobile Components (Keep Same) */}
        <BottomSheet isOpen={isSheetOpen} onClose={() => setIsSheetOpen(false)}>
           <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="h-full"
              >
                {activeTab === 'upload' && <ImageUploader />}
                {activeTab === 'camera' && <CameraCapture camera={camera} variant="controls" />}
                {activeTab === 'filter' && <FilterPanel />}
                {activeTab === 'frame' && <FrameSelector />}
                {activeTab === 'layout' && <LayoutSelector />}
                {activeTab === 'text' && <TextEditor />}
                {activeTab === 'sticker' && <StickerPanel />}
              </motion.div>
           </AnimatePresence>
        </BottomSheet>

        {/* Mobile Fixed Bottom Tab Bar */}
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-neutral-100 safe-area-bottom shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
           <div className="flex justify-around px-2 py-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id as Tab)}
                  className={`flex flex-col items-center gap-1 min-w-[64px] py-1 rounded-xl transition-all ${
                    activeTab === tab.id ? 'text-primary font-bold' : 'text-neutral-400'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span className="text-[9px] uppercase tracking-wider">{tab.label}</span>
                </button>
              ))}
           </div>
        </div>
      </main>
    </div>
  );
}
