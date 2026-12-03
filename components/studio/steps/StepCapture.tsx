"use client";

import React, { useCallback, useEffect, useRef } from 'react';
import { FiCheckCircle, FiCamera, FiClock, FiPower, FiX } from 'react-icons/fi';
import { useEditorStore } from '@/store/useEditorStore';
import { useCameraContext } from '@/context/CameraContext';
import { LAYOUTS } from '@/lib/constants';
import { ImageUploader } from '@/components/studio/ImageUploader';
import { Button } from '@/components/ui/Button';

const generateId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

/** Progress "N / total" foto terisi. */
const SlotProgress = ({ filled, total }: { filled: number; total: number }) => {
  const done = filled >= total;
  return (
    <div
      className={`flex items-center justify-between px-4 py-3 rounded-2xl border ${
        done ? 'bg-green-50 border-green-100 text-green-600' : 'bg-primary/5 border-primary/10 text-primary'
      }`}
    >
      <div className="flex items-center gap-2 text-xs font-bold">
        <FiCheckCircle className="w-4 h-4" />
        {done ? 'Semua foto terisi!' : 'Foto terpilih'}
      </div>
      <span className="text-sm font-black tabular-nums">
        {Math.min(filled, total)} / {total}
      </span>
    </div>
  );
};

/** Step 3: mengisi foto sesuai jumlah slot, tergantung sumber yang dipilih. */
export const StepCapture = () => {
  const { captureSource, selectedImages, toggleImageSelection, layoutType } = useEditorStore();
  const slotsCount = LAYOUTS.find((l) => l.id === layoutType)?.slots || 4;

  if (captureSource === 'camera') {
    return (
      <div className="space-y-4">
        <SlotProgress filled={selectedImages.length} total={slotsCount} />
        <CameraSession slotsCount={slotsCount} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SlotProgress filled={selectedImages.length} total={slotsCount} />
      <ImageUploader />
    </div>
  );
};

/** Kontrol sesi kamera: pilih durasi → mulai → auto-jepret sampai slot penuh. */
const CameraSession = ({ slotsCount }: { slotsCount: number }) => {
  const camera = useCameraContext();
  const { selectedImages, addImage, toggleImageSelection, setMobilePanel } = useEditorStore();

  const running = camera.isSessionRunning;
  const setRunning = camera.setIsSessionRunning;
  const targetRef = useRef(0);
  const capturedRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loopRef = useRef<() => void>(() => {});

  const remaining = Math.max(slotsCount - selectedImages.length, 0);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const stopSession = useCallback(() => {
    setRunning(false);
    targetRef.current = 0;
    clearTimer();
  }, [setRunning]);

  useEffect(() => () => clearTimer(), []);

  // Satu siklus: countdown (jika ada) → jepret → jadwalkan berikutnya.
  loopRef.current = () => {
    camera.handleCaptureClick((photo: string) => {
      const id = generateId('snap');
      addImage({ id, src: photo, name: `Snap ${new Date().toLocaleTimeString()}` });
      toggleImageSelection(id);
      capturedRef.current += 1;

      if (capturedRef.current < targetRef.current) {
        timerRef.current = setTimeout(() => loopRef.current(), 800);
      } else {
        // Sesi selesai → buka lagi panel agar user bisa cek hasil & tekan Lanjut.
        setMobilePanel('open');
        setRunning(false);
      }
    });
  };

  const startSession = () => {
    if (remaining <= 0 || running) return;
    targetRef.current = remaining;
    capturedRef.current = 0;
    // Tutup panel bawah dulu — sebelum countdown pertama berjalan — supaya
    // layar kamera bersih saat sesi otomatis berjalan.
    setMobilePanel('peek');
    setRunning(true);
    loopRef.current();
  };

  const handleStartCamera = async () => {
    const granted = await camera.requestPermission();
    if (granted) await camera.startCamera();
  };

  const isActive = camera.status === 'active';

  return (
    <div className="space-y-5">
      {/* Status / power */}
      {!isActive && (
        <div className="p-4 bg-white border border-neutral-100 rounded-3xl shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-neutral-300" />
            Kamera belum aktif
          </div>
          <Button onClick={handleStartCamera} className="w-full h-12 rounded-2xl">
            <FiPower className="mr-2 w-4 h-4" /> Nyalakan Kamera
          </Button>
        </div>
      )}

      {/* Pilih durasi countdown */}
      <div className="space-y-2">
        <label className="text-xs font-black uppercase tracking-widest text-neutral-400 flex items-center gap-2">
          <FiClock /> Hitung Mundur
        </label>
        <div className="grid grid-cols-4 gap-2">
          {[0, 3, 5, 10].map((t) => (
            <button
              key={t}
              onClick={() => camera.setSelectedCountdown(t)}
              disabled={running || camera.isCounting}
              className={`h-12 rounded-xl text-xs font-bold transition-all border ${
                camera.selectedCountdown === t
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105'
                  : 'bg-white text-neutral-500 border-neutral-100 hover:border-neutral-200'
              } disabled:opacity-50`}
            >
              {t === 0 ? 'MATI' : `${t} dtk`}
            </button>
          ))}
        </div>
      </div>

      {/* Aksi utama */}
      {running ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-primary/5 border border-primary/10">
            <span className="text-xs font-bold text-primary flex items-center gap-2">
              <FiCamera className="w-4 h-4 animate-pulse" />
              Mengambil foto {Math.min(capturedRef.current + 1, targetRef.current)} dari {targetRef.current}
            </span>
          </div>
          <Button variant="outline" onClick={stopSession} className="w-full h-12 rounded-2xl">
            <FiX className="mr-2 w-4 h-4" /> Batal
          </Button>
        </div>
      ) : (
        <Button
          onClick={startSession}
          disabled={!isActive || remaining <= 0}
          className="w-full h-14 rounded-2xl text-base shadow-xl shadow-primary/20"
        >
          <FiCamera className="mr-2 w-5 h-5" />
          {remaining > 0 ? `Mulai Sesi (${remaining} foto)` : 'Foto sudah lengkap'}
        </Button>
      )}

      <p className="text-[10px] text-neutral-400 text-center leading-relaxed">
        Tekan sekali, kamera akan hitung mundur & menjepret otomatis sampai semua slot terisi.
      </p>
    </div>
  );
};