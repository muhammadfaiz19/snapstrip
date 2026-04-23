"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiCamera, FiPower, FiSettings, FiAlertTriangle, 
  FiLock, FiClock, FiUpload, FiArrowUp, FiRefreshCw
} from 'react-icons/fi';
import { useCamera } from '@/hooks/useCamera';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';

const generateId = (prefix: string) => 
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

interface CameraCaptureProps {
  variant?: 'default' | 'fullscreen' | 'controls';
  camera?: ReturnType<typeof useCamera>;
}

export const CameraCapture = ({ variant = 'default', camera: externalCamera }: CameraCaptureProps) => {
  // Use external camera state if provided, otherwise initialize local instance
  const localCamera = useCamera();
  const camera = externalCamera || localCamera;

  const { 
    videoRef, status, error, devices, activeDeviceId, stream,
    requestPermission, startCamera, stopCamera, switchCamera, capturePhoto, retryCamera
  } = camera;
  
  const { addImage } = useEditorStore();
  const [photoCount, setPhotoCount] = useState(0);
  const [showFlash, setShowFlash] = useState(false);
  const [lastPhoto, setLastPhoto] = useState<string | null>(null);

  // Sync stream to video element when it mounts
  useEffect(() => {
    if (status === 'active' && stream && videoRef.current) {
      const video = videoRef.current;
      // Only set srcObject if it's different to avoid flickering/restarts
      if (video.srcObject !== stream) {
        video.srcObject = stream;
        video.play().catch(err => console.error("Video play failed:", err));
      }
    }
  }, [status, stream, videoRef]);

  const handleStart = async () => {
    const granted = await requestPermission();
    if (granted) {
      await startCamera();
    }
  };

  const handleCapture = React.useCallback(() => {
    if (status !== 'active') return;

    // Blitz effect
    setShowFlash(true);
    setTimeout(() => setShowFlash(false), 200);

    const photo = capturePhoto();
    if (photo) {
      setPhotoCount(prev => prev + 1);
      setLastPhoto(photo);
      setTimeout(() => setLastPhoto(null), 3000);

      addImage({
        id: generateId('snap'),
        src: photo,
        name: `Snap ${new Date().toLocaleTimeString()}`,
      });
    }
  }, [status, capturePhoto, addImage]);

  if (variant === 'controls') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="text-lg font-bold">Camera Controls</h2>
           <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
             status === 'active' ? 'bg-green-50 text-green-600' : 'bg-neutral-100 text-neutral-400'
           }`}>
             <div className={`w-2 h-2 rounded-full ${status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-neutral-300'}`} />
             {status === 'active' ? 'Camera ON' : 'Camera OFF'}
           </div>
        </div>

        <div className="p-6 bg-white border border-neutral-100 rounded-4xl shadow-sm space-y-6">
           <div className="flex flex-col gap-4">
              <label className="text-xs font-black uppercase tracking-widest text-neutral-400">
                Camera Device
              </label>
              <div className="relative group">
                <select 
                  value={activeDeviceId}
                  onChange={(e) => switchCamera(e.target.value)}
                  className="w-full h-14 bg-neutral-50 border border-neutral-200 rounded-2xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer"
                  disabled={status !== 'active' || devices.length <= 1}
                >
                  {devices.length > 0 ? devices.map((device) => (
                    <option key={device.deviceId} value={device.deviceId}>
                      {device.label || `Camera ${device.deviceId.slice(0, 5)}`}
                    </option>
                  )) : <option>No camera found</option>}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                  <FiRefreshCw className="w-4 h-4" />
                </div>
              </div>
           </div>

           <div className="grid grid-cols-2 gap-3">
              <Button 
                onClick={status === 'active' ? stopCamera : handleStart}
                variant={status === 'active' ? 'outline' : 'primary'}
                className="h-16 rounded-2xl flex flex-col items-center justify-center gap-1 group"
              >
                <FiPower className={`w-6 h-6 ${status === 'active' ? 'text-red-500' : 'text-white'}`} />
                <span className="text-[10px] font-black uppercase tracking-widest">
                  {status === 'active' ? 'Turn Off' : 'Turn On'}
                </span>
              </Button>

              <Button 
                onClick={handleCapture}
                disabled={status !== 'active'}
                className="h-16 rounded-2xl flex flex-col items-center justify-center gap-1"
              >
                <FiCamera className="w-6 h-6" />
                <span className="text-[10px] font-black uppercase tracking-widest">Capture</span>
              </Button>
           </div>
        </div>

        <p className="text-[11px] text-neutral-400 italic text-center px-4">
          Enable your camera to see the live preview on the main canvas area.
        </p>
      </div>
    );
  }

  if (status === 'error' && error) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center min-h-[280px] sm:min-h-[400px] text-center p-6 sm:p-8 bg-white rounded-4xl sm:rounded-4xl border border-neutral-100 shadow-xl"
      >
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4 sm:mb-6">
           {error.type === 'permission-denied' ? <FiLock className="w-8 h-8 sm:w-10 sm:h-10" /> : 
            error.type === 'timeout' ? <FiClock className="w-8 h-8 sm:w-10 sm:h-10" /> : 
            <FiAlertTriangle className="w-8 h-8 sm:w-10 sm:h-10" />}
        </div>
        
        <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-2">{error.message}</h3>
        <p className="text-neutral-500 text-xs sm:text-sm mb-6 sm:mb-8 max-w-xs leading-relaxed">
          {error.helpText}
        </p>

        <div className="flex flex-col gap-3 w-full max-w-[200px] sm:max-w-[240px]">
          <Button onClick={retryCamera} className="w-full h-11 sm:h-12 rounded-xl sm:rounded-2xl shadow-lg shadow-primary/20 text-sm">
            Coba Lagi
          </Button>
          <Button variant="ghost" onClick={() => window.location.hash = '#upload'} className="w-full text-neutral-400 text-xs sm:text-sm">
            <FiUpload className="mr-2" /> Gunakan Upload
          </Button>
        </div>
      </motion.div>
    );
  }

  if (status === 'requesting') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[280px] sm:min-h-[400px] text-center p-6 sm:p-8 bg-white rounded-4xl sm:rounded-4xl border border-neutral-100 shadow-xl relative overflow-hidden">
        <div className="absolute top-8 animate-bounce text-primary">
          <FiArrowUp className="w-6 h-6 sm:w-8 sm:h-8" />
        </div>
        <div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4 sm:mb-6" />
        <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-2">Mengaktifkan Kamera</h3>
        <p className="text-neutral-500 text-xs sm:text-sm max-w-xs">
          Silakan izinkan akses kamera pada prompt browser di bagian atas layar Anda.
        </p>
      </div>
    );
  }

  if (status === 'idle') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center min-h-[280px] sm:min-h-[400px] text-center p-6 sm:p-12 bg-linear-to-br from-white to-neutral-50 rounded-4xl sm:rounded-4xl border border-neutral-100 shadow-xl"
      >
        <div className="relative mb-6 sm:mb-8">
          <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping" />
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-white text-primary rounded-full flex items-center justify-center shadow-lg border border-neutral-50">
             <FiCamera className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-neutral-900 mb-2 sm:mb-3">Siap Berpose?</h3>
        <p className="text-neutral-500 text-xs sm:text-sm mb-8 sm:mb-10 max-w-xs leading-relaxed">
          Aktifkan kamera untuk mulai mengambil foto photostrip aesthetic Anda secara langsung.
        </p>
        <Button size="lg" onClick={handleStart} className="px-10 sm:px-12 h-14 sm:h-16 rounded-[1.25rem] sm:rounded-3xl shadow-xl shadow-primary/20 hover:scale-105 transition-transform text-sm sm:text-base">
          Buka Kamera
        </Button>
      </motion.div>
    );
  }

  if (variant === 'fullscreen') {
    return (
      <div className="w-full h-full relative bg-neutral-900 rounded-4xl overflow-hidden shadow-2xl">
        <AnimatePresence>
          {showFlash && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white z-50 pointer-events-none"
            />
          )}
        </AnimatePresence>

        <video
          ref={videoRef}
          autoPlay playsInline muted
          className="w-full h-full object-cover scale-x-[-1]"
        />

        <AnimatePresence>
          {lastPhoto && (
            <motion.div 
              initial={{ x: 20, opacity: 0, scale: 0.8 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: 20, opacity: 0, scale: 0.8 }}
              className="absolute bottom-6 right-6 w-16 h-20 rounded-xl border-2 border-white shadow-2xl overflow-hidden z-40 bg-white"
            >
              <Image 
                src={lastPhoto} 
                alt="Last Snapshot" 
                fill
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute top-6 left-6 flex flex-col gap-2 pointer-events-none text-white">
           <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-black flex items-center gap-1.5 border border-white/20">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" /> Live
           </div>
           {photoCount > 0 && (
             <div className="px-3 py-1 bg-primary/80 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-black border border-white/20">
                Snaps: {photoCount}
             </div>
           )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
          <h2 className="text-sm sm:text-lg font-bold tracking-tight text-neutral-900">Live Camera</h2>
        </div>
        
        {devices.length > 1 && (
          <div className="flex items-center gap-2 bg-neutral-100/80 backdrop-blur-md pl-3 pr-1 py-1 rounded-xl border border-neutral-200">
            <FiSettings className="w-3 h-3 text-neutral-400" />
            <select 
              value={activeDeviceId}
              onChange={(e) => switchCamera(e.target.value)}
              className="bg-transparent text-[10px] font-bold outline-none text-neutral-600 cursor-pointer pr-5 h-8"
            >
              {devices.map((device) => (
                <option key={device.deviceId} value={device.deviceId}>
                  {device.label || `Camera ${device.deviceId.slice(0, 5)}`}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      
      <div className="relative aspect-3/4 max-h-[45vh] sm:max-h-[60vh] bg-neutral-900 rounded-4xl sm:rounded-4xl overflow-hidden ring-4 sm:ring-8 ring-white shadow-2xl group border-2 sm:border-4 border-neutral-100 mx-auto">
        <AnimatePresence>
          {showFlash && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white z-50 pointer-events-none"
            />
          )}
        </AnimatePresence>

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover scale-x-[-1]"
        />

        <AnimatePresence>
          {lastPhoto && (
            <motion.div 
              initial={{ x: 20, opacity: 0, scale: 0.8 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: 20, opacity: 0, scale: 0.8 }}
              className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-16 sm:w-16 sm:h-20 rounded-xl border-2 border-white shadow-2xl overflow-hidden z-40 bg-white"
            >
              <Image 
                src={lastPhoto} 
                alt="Last Snapshot" 
                fill
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-col gap-2 pointer-events-none text-white">
           <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-black flex items-center gap-1.5 border border-white/20">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" /> Live
           </div>
           {photoCount > 0 && (
             <div className="px-3 py-1 bg-primary/80 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-black border border-white/20">
                Snaps: {photoCount}
             </div>
           )}
        </div>
      </div>

      <div className="flex gap-3 sm:gap-4">
        <Button 
          className="flex-1 h-14 sm:h-16 rounded-[1.25rem] sm:rounded-[1.5rem] text-base sm:text-lg shadow-xl shadow-primary/20 active:scale-95 transition-transform" 
          onClick={handleCapture}
        >
          <FiCamera className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
          Ambil Foto
        </Button>
        <button 
          onClick={stopCamera}
          className="p-4 sm:p-5 rounded-[1.25rem] sm:rounded-[1.5rem] bg-white border-2 border-neutral-100 text-neutral-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100 transition-all shadow-lg active:scale-95"
          title="Matikan Kamera"
        >
          <FiPower className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>
      </div>

      <p className="text-[10px] sm:text-[11px] text-neutral-400 text-center italic leading-relaxed">
        &quot;Hasil foto otomatis masuk ke galeri. Pilih pencahayaan terbaik untuk hasil maksimal!&quot;
      </p>
    </div>
  );
};
