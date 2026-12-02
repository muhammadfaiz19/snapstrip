import React from 'react';
import {
  FiArrowLeft, FiArrowRight, FiRefreshCw, FiTrash2, FiImage,
} from 'react-icons/fi';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { useEditorStore } from '@/store/useEditorStore';

/** Step 4: review foto, retake per-foto / ulang semua, dan atur urutan via tombol. */
export const StepReview = () => {
  const {
    images, selectedImages, setSelectedImages,
    removeImage, setCurrentStep, reorderSelectedImages,
  } = useEditorStore();

  const retakeOne = (id: string) => {
    removeImage(id);
    setCurrentStep(2);
  };

  const retakeAll = () => {
    images.forEach((img) => removeImage(img.id));
    setSelectedImages([]);
    setCurrentStep(2);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-base sm:text-lg font-bold">Cek Foto</h2>
          <p className="text-xs text-neutral-400">Atur urutan, retake yang kurang pas</p>
        </div>
        <button
          onClick={retakeAll}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider bg-red-50 text-red-500 hover:bg-red-100 transition-all active:scale-95 shrink-0"
        >
          <FiTrash2 className="w-3.5 h-3.5" /> Ulang Semua
        </button>
      </div>

      {selectedImages.length > 0 ? (
        <div className="space-y-2.5">
          <AnimatePresence mode="popLayout">
            {selectedImages.map((id, index) => {
              const image = images.find((img) => img.id === id);
              if (!image) return null;
              const isFirst = index === 0;
              const isLast = index === selectedImages.length - 1;
              return (
                <motion.div
                  key={id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center gap-3 p-2.5 bg-white border border-neutral-100 rounded-2xl shadow-sm"
                >
                  <div className="relative w-12 h-16 rounded-xl overflow-hidden shrink-0 ring-2 ring-primary/20">
                    <Image src={image.src} alt={`Foto ${index + 1}`} fill className="object-cover" />
                    <div className="absolute top-1 left-1 bg-primary text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-white">
                      {index + 1}
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-sm font-bold text-neutral-800">Foto {index + 1}</span>
                    <span className="text-[10px] text-neutral-400 truncate">{image.name}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <IconBtn onClick={() => reorderSelectedImages(index, index - 1)} disabled={isFirst} label="Geser ke kiri">
                      <FiArrowLeft className="w-4 h-4" />
                    </IconBtn>
                    <IconBtn onClick={() => reorderSelectedImages(index, index + 1)} disabled={isLast} label="Geser ke kanan">
                      <FiArrowRight className="w-4 h-4" />
                    </IconBtn>
                    <IconBtn onClick={() => retakeOne(id)} label="Retake">
                      <FiRefreshCw className="w-4 h-4" />
                    </IconBtn>
                    <IconBtn onClick={() => removeImage(id)} label="Hapus" danger>
                      <FiTrash2 className="w-4 h-4" />
                    </IconBtn>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-12 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-primary/20 rounded-2xl bg-white/50">
          <FiImage className="w-8 h-8 text-primary/30" />
          <p className="text-xs text-neutral-400 font-medium">Belum ada foto</p>
        </div>
      )}

      {selectedImages.length > 0 && (
        <p className="text-[10px] text-neutral-400 text-center">
          Pakai <FiArrowLeft className="inline w-3 h-3" /> <FiArrowRight className="inline w-3 h-3" /> untuk mengatur urutan.
        </p>
      )}
    </div>
  );
};

const IconBtn = ({
  onClick, disabled, label, danger, children,
}: {
  onClick: () => void;
  disabled?: boolean;
  label: string;
  danger?: boolean;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    title={label}
    aria-label={label}
    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-90 disabled:opacity-30 disabled:pointer-events-none ${
      danger
        ? 'bg-red-50 text-red-500 hover:bg-red-100'
        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
    }`}
  >
    {children}
  </button>
);