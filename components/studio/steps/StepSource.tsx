import React from 'react';
import { FiUpload, FiCamera, FiCheck } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useEditorStore } from '@/store/useEditorStore';
import { CaptureSource } from '@/types';

const SOURCES: { id: CaptureSource; label: string; description: string; icon: React.ReactNode }[] = [
  {
    id: 'upload',
    label: 'Upload dari Galeri',
    description: 'Pilih foto yang sudah ada di perangkatmu',
    icon: <FiUpload className="w-6 h-6" />,
  },
  {
    id: 'camera',
    label: 'Ambil pakai Kamera',
    description: 'Jepret langsung dari kamera perangkat',
    icon: <FiCamera className="w-6 h-6" />,
  },
];

/** Step 2: memilih satu sumber foto (upload atau kamera). */
export const StepSource = () => {
  const { captureSource, setCaptureSource, images, selectedImages, removeImage, setSelectedImages } =
    useEditorStore();

  const handleSelect = (source: CaptureSource) => {
    if (source === captureSource) return;
    // Ganti sumber = mulai bersih agar tetap satu jenis per sesi.
    images.forEach((img) => removeImage(img.id));
    setSelectedImages([]);
    setCaptureSource(source);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-base sm:text-lg font-bold">Sumber Foto</h2>
        <p className="text-xs text-neutral-400">Pilih satu cara untuk mengisi strip-mu</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {SOURCES.map((source) => {
          const isActive = captureSource === source.id;
          return (
            <motion.button
              key={source.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(source.id)}
              className={`flex items-center gap-4 p-4 rounded-3xl border-2 transition-all text-left ${
                isActive
                  ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5'
                  : 'border-neutral-100 bg-white hover:bg-neutral-50'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                  isActive ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-neutral-100 text-neutral-400'
                }`}
              >
                {source.icon}
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <span className={`font-bold ${isActive ? 'text-primary' : 'text-neutral-900'}`}>
                  {source.label}
                </span>
                <span className="text-[10px] text-neutral-400 font-medium leading-snug">
                  {source.description}
                </span>
              </div>
              {isActive && (
                <motion.div
                  layoutId="source-active"
                  className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shrink-0"
                >
                  <FiCheck className="w-3.5 h-3.5" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {selectedImages.length > 0 && (
        <p className="text-[10px] text-amber-500 font-medium text-center">
          Ganti sumber akan mengosongkan foto yang sudah dipilih.
        </p>
      )}
    </div>
  );
};