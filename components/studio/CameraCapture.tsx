import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiCamera, FiPower, FiSettings, FiAlertTriangle, 
  FiLock, FiClock, FiUpload, FiArrowUp 
} from 'react-icons/fi';
import { useCamera } from '@/hooks/useCamera';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';

export const CameraCapture = () => {
  const { 
    videoRef, status, error, devices, activeDeviceId, stream,
    requestPermission, startCamera, stopCamera, switchCamera, capturePhoto, retryCamera
  } = useCamera();
  
  const { addImage } = useEditorStore();
  const [photoCount, setPhotoCount] = useState(0);
  const [showFlash, setShowFlash] = useState(false);
  const [lastPhoto, setLastPhoto] = useState<string | null>(null);

  // Sync stream to video element when it mounts
  useEffect(() => {
    if (status === 'active' && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch(err => console.error("Video play failed:", err));
    }
  }, [status, stream]);

  const handleStart = async () => {
    const granted = await requestPermission();
    if (granted) {
      await startCamera();
    }
  };

  const handleCapture = () => {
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
        id: Math.random().toString(36).substr(2, 9),
        src: photo,
        name: `Snap ${new Date().toLocaleTimeString()}`,
      });
    }
  };

  if (status === 'error' && error) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 bg-white rounded-[2.5rem] border border-neutral-100 shadow-xl"
      >
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
           {error.type === 'permission-denied' ? <FiLock className="w-10 h-10" /> : 
            error.type === 'timeout' ? <FiClock className="w-10 h-10" /> : 
            <FiAlertTriangle className="w-10 h-10" />}
        </div>
        
        <h3 className="text-xl font-bold text-neutral-900 mb-2">{error.message}</h3>
        <p className="text-neutral-500 text-sm mb-8 max-w-xs leading-relaxed">
          {error.helpText}
        </p>

        <div className="flex flex-col gap-3 w-full max-w-[240px]">
          <Button onClick={retryCamera} className="w-full h-12 rounded-2xl shadow-lg shadow-primary/20">
            Coba Lagi
          </Button>
          <Button variant="ghost" onClick={() => window.location.hash = '#upload'} className="w-full text-neutral-400">
            <FiUpload className="mr-2" /> Gunakan Upload
          </Button>
        </div>
      </motion.div>
    );
  }

  if (status === 'requesting') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 bg-white rounded-[2.5rem] border border-neutral-100 shadow-xl relative overflow-hidden">
        <div className="absolute top-8 animate-bounce text-primary">
          <FiArrowUp className="w-8 h-8" />
        </div>
        <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-6" />
        <h3 className="text-xl font-bold text-neutral-900 mb-2">Mengaktifkan Kamera</h3>
        <p className="text-neutral-500 text-sm max-w-xs">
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
        className="flex flex-col items-center justify-center min-h-[400px] text-center p-12 bg-linear-to-br from-white to-neutral-50 rounded-[2.5rem] border border-neutral-100 shadow-xl"
      >
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping" />
          <div className="relative w-24 h-24 bg-white text-primary rounded-full flex items-center justify-center shadow-lg border border-neutral-50">
             <FiCamera className="w-10 h-10" />
          </div>
        </div>
        <h3 className="text-2xl font-black text-neutral-900 mb-3">Siap Berpose?</h3>
        <p className="text-neutral-500 text-sm mb-10 max-w-xs leading-relaxed">
          Aktifkan kamera untuk mulai mengambil foto photostrip aesthetic Anda secara langsung.
        </p>
        <Button size="lg" onClick={handleStart} className="px-12 h-16 rounded-3xl shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
          Buka Kamera
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
          <h2 className="text-lg font-bold tracking-tight text-neutral-900">Live Camera</h2>
        </div>
        
        {devices.length > 1 && (
          <div className="flex items-center gap-2 bg-neutral-100/80 backdrop-blur-md pl-3 pr-1 py-1 rounded-2xl border border-neutral-200">
            <FiSettings className="w-3 h-3 text-neutral-400" />
            <select 
              value={activeDeviceId}
              onChange={(e) => switchCamera(e.target.value)}
              className="bg-transparent text-[10px] font-bold outline-none text-neutral-600 cursor-pointer pr-6"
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
      
      <div className="relative aspect-3/4 max-h-[50vh] sm:max-h-[60vh] bg-neutral-900 rounded-[2.5rem] overflow-hidden ring-8 ring-white shadow-2xl group border-4 border-neutral-100 mx-auto">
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
              className="absolute bottom-6 right-6 w-16 h-20 rounded-xl border-2 border-white shadow-2xl overflow-hidden z-40 bg-white"
            >
              <img src={lastPhoto} alt="Last Snapshot" className="w-full h-full object-cover" />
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

      <div className="flex gap-4">
        <Button 
          className="flex-1 h-16 rounded-[1.5rem] text-lg shadow-xl shadow-primary/20 active:scale-95 transition-transform" 
          onClick={handleCapture}
        >
          <FiCamera className="w-6 h-6 mr-3" />
          Ambil Foto
        </Button>
        <button 
          onClick={stopCamera}
          className="p-5 rounded-[1.5rem] bg-white border-2 border-neutral-100 text-neutral-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100 transition-all shadow-lg active:scale-95"
          title="Matikan Kamera"
        >
          <FiPower className="w-8 h-8" />
        </button>
      </div>

      <p className="text-[11px] text-neutral-400 text-center italic leading-relaxed">
        "Hasil foto otomatis masuk ke galeri. Pilih pencahayaan terbaik untuk hasil maksimal!"
      </p>
    </div>
  );
};
