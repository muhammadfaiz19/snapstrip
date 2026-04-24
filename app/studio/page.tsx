"use client";

import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUpload, FiCamera, FiEdit3, FiImage, FiGrid, 
  FiType, FiSmile, FiZoomIn, FiZoomOut, 
  FiRefreshCw, FiClock, FiPower 
} from 'react-icons/fi';
import { ImageUploader } from '@/components/studio/ImageUploader';
import { CameraCapture } from '@/components/studio/CameraCapture';
import { FilterPanel } from '@/components/studio/FilterPanel';
import { FrameSelector } from '@/components/studio/FrameSelector';
import { LayoutSelector } from '@/components/studio/LayoutSelector';
import { TextEditor } from '@/components/studio/TextEditor';
import { StickerPanel } from '@/components/studio/StickerPanel';
import { PhotoStripCanvas } from '@/components/studio/PhotoStripCanvas';
import { LAYOUTS } from '@/lib/constants';
import { useEditorStore } from '@/store/useEditorStore';
import { CameraProvider, useCameraContext } from '@/context/CameraContext';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import { BottomSheet } from '@/components/ui/BottomSheet';

type Tab = 'upload' | 'camera' | 'filter' | 'frame' | 'layout' | 'text' | 'sticker';

function StudioContent() {
  const [activeTab, setActiveTab] = useState<Tab>('upload');
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const { selectedImages, addImage, toggleImageSelection, layoutType, isAdjusting } = useEditorStore();
  
  const slotsCount = LAYOUTS.find(l => l.id === layoutType)?.slots || 4;
  
  const camera = useCameraContext();

  const handleCaptureClick = useCallback((photo: string) => {
    const newId = `snap-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    addImage({
      id: newId,
      src: photo,
      name: `Snap ${new Date().toLocaleTimeString()}`,
    });

    if (selectedImages.length < slotsCount) {
      toggleImageSelection(newId);
    }
  }, [addImage, toggleImageSelection, selectedImages.length, slotsCount]);

  const onCaptureTrigger = () => {
    camera.handleCaptureClick(handleCaptureClick);
  };

  const handleTabClick = (tabId: Tab) => {
    if (activeTab === tabId) {
      setIsSheetOpen(prev => !prev);
    } else {
      setActiveTab(tabId);
      setIsSheetOpen(true);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.deltaY < 0) {
      zoomIn();
    } else {
      zoomOut();
    }
  };

  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 0.2, 3));
  const zoomOut = () => setZoomLevel(prev => Math.max(prev - 0.2, 0.4));
  const resetZoom = () => setZoomLevel(1);

  const toggleCamera = async () => {
    if (camera.status === 'active') {
      camera.stopCamera();
    } else {
      const granted = await camera.requestPermission();
      if (granted) {
        await camera.startCamera();
      }
    }
  };

  const handleSwitchCamera = async () => {
    const devices = await camera.getDevices();
    if (devices.length > 1) {
      const currentIndex = devices.findIndex((d: MediaDeviceInfo) => d.deviceId === camera.activeDeviceId);
      const nextIndex = (currentIndex + 1) % devices.length;
      camera.switchCamera(devices[nextIndex].deviceId);
    } else {
      await camera.requestPermission();
      const updatedDevices = await camera.getDevices();
      if (updatedDevices.length > 1) {
        const nextIndex = (updatedDevices.findIndex((d: MediaDeviceInfo) => d.deviceId === camera.activeDeviceId) + 1) % updatedDevices.length;
        camera.switchCamera(updatedDevices[nextIndex].deviceId);
      }
    }
  };

  const tabs = [
    { id: 'upload', icon: <FiUpload />, label: 'Unggah' },
    { id: 'camera', icon: <FiCamera />, label: 'Kamera' },
    { id: 'filter', icon: <FiEdit3 />, label: 'Filter' },
    { id: 'frame', icon: <FiImage />, label: 'Bingkai' },
    { id: 'layout', icon: <FiGrid />, label: 'Layout' },
    { id: 'text', icon: <FiType />, label: 'Teks' },
    { id: 'sticker', icon: <FiSmile />, label: 'Stiker' },
  ];

  return (
    <div className="h-screen bg-neutral-50 flex flex-col lg:flex-row overflow-hidden font-jakarta">
      {/* Sidebar (Desktop Only) */}
      <aside className="hidden lg:flex w-80 bg-white border-r border-neutral-200 flex-col z-20 shrink-0 h-full">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between shrink-0">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold font-jakarta text-primary">
            <Image 
              src="/logo.png" 
              alt="SnapStrip Logo" 
              width={24} 
              height={24} 
              className="rounded-md"
              unoptimized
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
              {activeTab === 'camera' && <CameraCapture variant="controls" />}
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
                Buat Foto Strip
             </Button>
          </Link>
        </div>
      </aside>

      {/* Mobile Components Header */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 bg-white/80 backdrop-blur-md border-b border-neutral-100 flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold font-jakarta text-primary">
          <Image 
            src="/logo.png" 
            alt="SnapStrip Logo" 
            width={24} 
            height={24} 
            className="rounded-md"
            unoptimized
          />
          <span>SnapStrip<span className="text-accent">.</span></span>
        </Link>
        <Link href="/result">
          <Button size="sm" className="rounded-xl px-4 py-2" disabled={selectedImages.length === 0}>
             Selesai
          </Button>
        </Link>
      </header>

      {/* Main Content Area */}
      <main 
        onWheel={handleWheel}
        className="flex-1 relative mt-16 lg:mt-0 overflow-hidden mb-[72px] lg:mb-0 bg-[#f0f0f0]"
      >
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <div className={`absolute right-4 lg:right-8 z-30 flex flex-col gap-2 ${activeTab === 'camera' ? 'top-20 lg:top-8' : 'top-4 lg:top-8'}`}>
          <button onClick={zoomIn} className="p-3 bg-white shadow-xl border border-neutral-200 rounded-2xl text-neutral-600 hover:text-primary transition-all">
            <FiZoomIn className="w-5 h-5" />
          </button>
          <button onClick={zoomOut} className="p-3 bg-white shadow-xl border border-neutral-200 rounded-2xl text-neutral-600 hover:text-primary transition-all">
            <FiZoomOut className="w-5 h-5" />
          </button>
          <button onClick={resetZoom} className="p-3 bg-white shadow-xl border border-neutral-200 rounded-2xl text-primary font-black text-[10px] transition-all">
            PAS
          </button>
        </div>

        {/* DRAGGABLE VIEWPORT */}
        <motion.div 
          drag={!isAdjusting}
          dragMomentum={false}
          className="absolute inset-0 z-10 flex items-center justify-center cursor-grab active:cursor-grabbing outline-none"
        >
          <div 
            className="transition-transform duration-300 ease-out flex items-center justify-center"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            <div className="relative pointer-events-auto">
              {activeTab === 'camera' ? (
                <div className="w-[85vw] lg:w-full lg:max-w-md aspect-3/4 shadow-2xl rounded-4xl overflow-hidden ring-8 ring-white relative">
                   <CameraCapture variant="fullscreen" />
                </div>
              ) : (
                <div className="shadow-2xl shadow-black/10">
                   <PhotoStripCanvas />
                </div>
              )}
            </div>
          </div>
        </motion.div>
        
        {/* Mobile Camera Controls Overlay */}
        {activeTab === 'camera' && (
          <div className="lg:hidden absolute bottom-24 left-1/2 -translate-x-1/2 z-40 flex items-center gap-4 w-full px-6 justify-center">
             <div className="bg-white/80 backdrop-blur-lg p-2 rounded-full shadow-2xl flex items-center gap-3 border border-white/50 ring-1 ring-black/5">
                <button 
                  onClick={() => setIsSheetOpen(true)}
                  className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 active:scale-90 transition-transform"
                >
                  <FiClock />
                </button>
                
                <button 
                  onClick={onCaptureTrigger}
                  disabled={camera.status !== 'active' || camera.isCounting}
                  className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                    camera.status === 'active' 
                      ? 'bg-primary text-white shadow-xl shadow-primary/30 ring-4 ring-primary/20' 
                      : 'bg-neutral-200 text-neutral-400'
                  } active:scale-95 disabled:opacity-50`}
                >
                  <FiCamera className="w-8 h-8" />
                </button>

                <button 
                  onClick={handleSwitchCamera}
                  className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 active:rotate-180 transition-all duration-500"
                >
                  <FiRefreshCw />
                </button>
             </div>

             <button 
                onClick={toggleCamera}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all border ${
                  camera.status === 'active' 
                    ? 'bg-white text-red-500 border-red-100' 
                    : 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                } active:scale-95 shadow-xl`}
              >
                <FiPower />
              </button>
          </div>
        )}

        {/* Mobile Components Bottom Sheet */}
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
                {activeTab === 'camera' && <CameraCapture variant="controls" />}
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
           <div className="flex overflow-x-auto no-scrollbar px-2 py-2 scroll-smooth">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id as Tab)}
                  className={`flex flex-col items-center gap-1 min-w-[72px] py-1 rounded-xl transition-all shrink-0 ${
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

export default function StudioPage() {
  return (
    <CameraProvider>
      <StudioContent />
    </CameraProvider>
  );
}
