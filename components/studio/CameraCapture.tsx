"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiCamera, FiPower, FiClock, FiRefreshCw
} from 'react-icons/fi';
import { useCameraContext } from '@/context/CameraContext';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';

const generateId = (prefix: string) => 
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

interface CameraCaptureProps {
  variant?: 'default' | 'fullscreen' | 'controls';
  /** Dipanggil setelah foto berhasil ditambahkan, dengan id foto baru. */
  onPhotoAdded?: (id: string) => void;
}

export const CameraCapture = ({ variant = 'default', onPhotoAdded }: CameraCaptureProps) => {
  const camera = useCameraContext();

  const { 
    videoRef, status, devices, activeDeviceId, stream,
    requestPermission, startCamera, stopCamera, switchCamera,
    selectedCountdown, setSelectedCountdown, currentCountdown, isCounting, handleCaptureClick,
    showFlash, showSuccess, isMirrored
  } = camera;
  
  const { addImage } = useEditorStore();
  const [lastPhoto, setLastPhoto] = useState<string | null>(null);
  
  // Local handler to wrap the shared capture logic with UI effects
  const onCaptureSuccess = useCallback((photo: string) => {
    setLastPhoto(photo);
    setTimeout(() => setLastPhoto(null), 3000);

    const id = generateId('snap');
    addImage({
      id,
      src: photo,
      name: `Snap ${new Date().toLocaleTimeString()}`,
    });
    onPhotoAdded?.(id);
  }, [addImage, onPhotoAdded]);

  const onCaptureClick = () => {
    handleCaptureClick(onCaptureSuccess);
  };

  // Safe play function to handle AbortError silently
  const safePlay = useCallback((video: HTMLVideoElement) => {
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        // AbortError happens when a new load request interrupts play(), which is normal during switching
        if (err.name !== 'AbortError') {
          console.error("Video play failed:", err);
        }
      });
    }
  }, []);

  // Sync video stream reliably
  const videoElementRef = useCallback((node: HTMLVideoElement | null) => {
    if (node) {
      if (videoRef) {
        videoRef.current = node; 
      }
      if (status === 'active' && stream) {
        if (node.srcObject !== stream) {
          node.srcObject = stream;
        }
        safePlay(node);
      }
    }
  }, [status, stream, videoRef, safePlay]);

  useEffect(() => {
    if (status === 'active' && stream && videoRef?.current) {
      const video = videoRef.current;
      if (video.srcObject !== stream) {
        video.srcObject = stream;
        safePlay(video);
      }
    }
  }, [status, stream, videoRef, safePlay]);

  const handleStart = async () => {
    const granted = await requestPermission();
    if (granted) {
      await startCamera();
    }
  };

  if (variant === 'controls') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="text-lg font-bold">Kontrol Kamera</h2>
           <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
             status === 'active' ? 'bg-green-50 text-green-600' : 'bg-neutral-100 text-neutral-400'
           }`}>
             <div className={`w-2 h-2 rounded-full ${status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-neutral-300'}`} />
             {status === 'active' ? 'Kamera AKTIF' : 'Kamera MATI'}
           </div>
        </div>

        <div className="p-6 bg-white border border-neutral-100 rounded-4xl shadow-sm space-y-6">
           <div className="flex flex-col gap-4">
              <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Perangkat Kamera</label>
              <div className="relative group">
                <select 
                  value={activeDeviceId}
                  onChange={(e) => switchCamera(e.target.value)}
                  className="w-full h-14 bg-neutral-50 border border-neutral-200 rounded-2xl px-5 text-sm font-bold outline-none appearance-none cursor-pointer"
                  disabled={status !== 'active' || devices.length <= 1}
                >
                  {devices.length > 0 ? devices.map((device) => (
                    <option key={device.deviceId} value={device.deviceId}>
                      {device.label || `Kamera ${device.deviceId.slice(0, 5)}`}
                    </option>
                  )) : <option>Kamera tidak ditemukan</option>}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                  <FiRefreshCw className="w-4 h-4" />
                </div>
              </div>
           </div>

           <div className="flex flex-col gap-4">
              <label className="text-xs font-black uppercase tracking-widest text-neutral-400 flex items-center gap-2"><FiClock /> Hitung Mundur</label>
              <div className="grid grid-cols-4 gap-2">
                {[0, 3, 5, 10].map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedCountdown(t)}
                    disabled={isCounting}
                    className={`h-11 rounded-xl text-xs font-bold transition-all border ${
                      selectedCountdown === t ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105' : 'bg-white text-neutral-500 border-neutral-100 opacity-60'
                    }`}
                  >
                    {t === 0 ? 'MATI' : `${t} dtk`}
                  </button>
                ))}
              </div>
           </div>

           <div className="grid grid-cols-2 gap-3 pt-2">
              <Button onClick={status === 'active' ? stopCamera : handleStart} variant={status === 'active' ? 'outline' : 'primary'} className="h-20 rounded-3xl flex flex-col items-center justify-center gap-1.5 focus:ring-0">
                <FiPower className={`w-6 h-6 ${status === 'active' ? 'text-red-500' : 'text-neutral-400'}`} />
                <span className="text-[10px] font-black uppercase tracking-widest">{status === 'active' ? 'Matikan' : 'Nyalakan'}</span>
              </Button>
              <Button onClick={onCaptureClick} disabled={status !== 'active' || isCounting} className="h-20 rounded-3xl flex flex-col items-center justify-center gap-1.5 shadow-xl shadow-primary/20 relative focus:ring-0">
                {/* User request: Countdown only in live preview, so we keep the icon here */}
                <FiCamera className="w-6 h-6" />
                <span className="text-[10px] font-black uppercase tracking-widest">{isCounting ? 'Menunggu...' : 'Ambil Foto'}</span>
              </Button>
           </div>
        </div>

        <AnimatePresence>
          {showSuccess && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="p-4 bg-primary/5 text-primary rounded-2xl border border-primary/10 flex items-center justify-center gap-3 text-sm font-bold shadow-lg shadow-primary/5">
              <FiCamera className="w-5 h-5 text-primary" /> Berhasil Diambil! Kamu Cakep Banget!
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (variant === 'fullscreen') {
    return (
      <div className="w-full h-full relative bg-neutral-900 rounded-4xl overflow-hidden shadow-2xl">
        <AnimatePresence>
          {showFlash && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-white z-50 pointer-events-none" />}
        </AnimatePresence>
        <AnimatePresence>
          {showSuccess && (
            <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} className="absolute inset-0 z-40 flex items-center justify-center bg-primary/10 backdrop-blur-xs pointer-events-none">
              <motion.div initial={{ rotate: -15, scale: 0.5 }} animate={{ rotate: 0, scale: 1 }} className="bg-white p-10 rounded-full shadow-[0_20px_50px_rgba(var(--primary-rgb),0.3)] border-4 border-primary/20">
                <FiCamera className="w-20 h-20 text-primary" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {isCounting && (
            <motion.div key={currentCountdown} initial={{ opacity: 0, scale: 2 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
              <span className="text-[14rem] font-black text-white drop-shadow-[0_20px_80px_rgba(0,0,0,0.6)]">{currentCountdown}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <video
          ref={videoElementRef}
          autoPlay playsInline muted
          className={`w-full h-full object-cover ${isMirrored ? 'scale-x-[-1]' : ''}`}
        />

        <AnimatePresence>
          {lastPhoto && (
            <motion.div initial={{ x: 20, opacity: 0, scale: 0.8 }} animate={{ x: 0, opacity: 1, scale: 1 }} exit={{ x: 20, opacity: 0, scale: 0.8 }} className="absolute bottom-6 right-6 w-20 h-24 rounded-2xl border-4 border-white shadow-2xl overflow-hidden z-40 bg-white rotate-3">
              <Image src={lastPhoto} alt="Last Snapshot" fill className="object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <CameraCapture variant="fullscreen" />
       <div className="flex gap-4">
        <Button className="flex-1 h-16 rounded-3xl text-lg shadow-xl shadow-primary/20 active:scale-95" onClick={onCaptureClick} disabled={isCounting || status !== 'active'}>
          {isCounting ? `Siap-siap! ${currentCountdown} dtk...` : 'Ambil Foto'}
        </Button>
       </div>
    </div>
  );
};
