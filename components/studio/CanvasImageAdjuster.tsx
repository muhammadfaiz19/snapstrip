// language: TSX · file: components/studio/CanvasImageAdjuster.tsx · runtime: Next.js App Router (React 19), browser
// *Overlay adjust per slot dengan UX presisi:
// *  - drag 1:1 sadar skala layar & zoom (computeImageCover) — tidak ada overshoot
// *  - offset di-clamp [-100, 100] = tepi foto tidak pernah melewati slot (bug kepotong)
// *  - zoom punya smoothing rAF (lerp karet): pinch, tombol +/-, wheel, dan slider
// *    semua lewat satu animateZoomTo() — tidak ada lompatan mendadak
// *  - toolbar mobile dipin ke bottom layar (inset-x-4 bottom-5) sehingga tombol
// *    Selesai SELALU terlihat; desktop tetap mendingin di atas/bawah slot
import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useEditorStore } from '@/store/useEditorStore';
import {
  getLayoutDimensions,
  computeImageCover,
  getImageNaturalSize,
} from '@/features/canvas-renderer';
import { motion } from 'framer-motion';
import { FiRefreshCw, FiMove, FiMaximize, FiMinus, FiPlus } from 'react-icons/fi';
import type { ImageItem } from '@/types';

const ZOOM_MIN = 1;
const ZOOM_MAX = 5;
const ZOOM_STEP = 0.1;
/** Faktor lerp per frame — kecil = lembut, besar = responsif. 0.28 terasa karet tapi nggak nge-lag. */
const ZOOM_EASE = 0.28;
/** Konvergensi sebelum animasi zoom dihentikan. */
const ZOOM_EPSILON = 0.004;

const clamp01 = (v: number) => Math.max(-1, Math.min(1, v));

interface DragInfo {
  startX: number;
  startY: number;
  initialOffsetX: number;
  initialOffsetY: number;
  natW: number;
  natH: number;
}

export const CanvasImageAdjuster = () => {
  const { layoutType, images, selectedImages, updateImageCrop, setIsAdjusting } = useEditorStore();
  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);

  // Mirror store supaya handler rAF/pointer/wheel tidak pakai closure basi
  const imagesRef = useRef(images);
  imagesRef.current = images;

  const activePointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragInfo = useRef<DragInfo | null>(null);
  const pinchInfo = useRef<{ initialDist: number; initialZoom: number } | null>(null);
  const zoomAnim = useRef<{
    imageId: string | null;
    current: number;
    target: number;
    raf: number | null;
  }>({ imageId: null, current: 1, target: 1, raf: null });

  const dims = getLayoutDimensions(layoutType);
  const displayImages = selectedImages
    .map(id => images.find(img => img.id === id))
    .filter((img): img is NonNullable<typeof img> => !!img)
    .slice(0, dims.slotsCount);

  const activeImageId =
    activeSlotIndex !== null ? displayImages[activeSlotIndex]?.id ?? null : null;

  /** Zoom live: nilai animasi kalau sedang berjalan, kalau tidak dari store. */
  const getLiveZoom = (imageId: string): number => {
    const a = zoomAnim.current;
    if (a.imageId === imageId && a.raf !== null) return a.current;
    return imagesRef.current.find(img => img.id === imageId)?.cropZoom ?? 1;
  };

  /** Hentikan animasi zoom. commit=true menulis nilai akhir ke store. */
  const stopZoomAnim = (commit: boolean) => {
    const a = zoomAnim.current;
    if (a.raf !== null) {
      cancelAnimationFrame(a.raf);
      a.raf = null;
    }
    if (commit && a.imageId) {
      updateImageCrop(a.imageId, { cropZoom: a.target });
      a.current = a.target;
    }
  };

  /** Animasikan zoom satu foto ke target (dipakai pinch, tombol, wheel, slider). */
  const animateZoomTo = (imageId: string, rawTarget: number) => {
    const a = zoomAnim.current;
    const target = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, rawTarget));

    // Mulai animasi baru → sync baseline dari store (atau dari animasi yang sedang jalan)
    if (a.raf === null || a.imageId !== imageId) {
      a.current = imagesRef.current.find(img => img.id === imageId)?.cropZoom ?? 1;
      a.imageId = imageId;
    }
    a.target = target;

    if (a.raf !== null) return;

    const tick = () => {
      const diff = a.target - a.current;
      if (Math.abs(diff) < ZOOM_EPSILON) {
        a.current = a.target;
        updateImageCrop(a.imageId!, { cropZoom: a.current });
        a.raf = null;
        return;
      }
      a.current += diff * ZOOM_EASE;
      updateImageCrop(a.imageId!, { cropZoom: a.current });
      a.raf = requestAnimationFrame(tick);
    };
    a.raf = requestAnimationFrame(tick);
  };

  // Bersihkan rAF saat komponen lepas
  useEffect(() => () => stopZoomAnim(false), []);

  // Esc untuk menutup adjust — backdrop sengaja pointer-events-none (lihat catatan portal),
  // jadi tap-outside tidak dipakai; jalur tutup = Esc · Selesai · klik slot lain (pindah slot)
  useEffect(() => {
    if (activeSlotIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAdjust();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSlotIndex]);

  // Zoom pakai scroll wheel di slot aktif (desktop) — ikut smoothing yang sama
  useEffect(() => {
    const el = surfaceRef.current;
    const imageId = activeImageId;
    if (!el || !imageId) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      animateZoomTo(imageId, getLiveZoom(imageId) - event.deltaY * 0.0025);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeImageId]);

  /** Skala canvas px per layar px — kunci supaya drag 1:1 dengan kursor. */
  const getCanvasScale = () => {
    const clientWidth = containerRef.current?.clientWidth ?? dims.width;
    return clientWidth > 0 ? dims.width / clientWidth : 1;
  };

  const handlePointerDown = (e: React.PointerEvent, imageId: string) => {
    e.stopPropagation();
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const image = imagesRef.current.find(img => img.id === imageId);
    if (!image) return;

    if (activePointers.current.size === 1) {
      dragInfo.current = null;
      // Natural size dari cache renderer (instant kalau sudah pernah dirender)
      getImageNaturalSize(image.src).then(({ width, height }) => {
        // Gesture bisa saja sudah bubar saat promise resolve
        if (!activePointers.current.has(e.pointerId)) return;
        dragInfo.current = {
          startX: e.clientX,
          startY: e.clientY,
          initialOffsetX: image.cropOffsetX ?? 0,
          initialOffsetY: image.cropOffsetY ?? 0,
          natW: width,
          natH: height,
        };
      });
    } else if (activePointers.current.size === 2) {
      dragInfo.current = null;
      // Commit zoom berjalan dulu supaya baseline pinch baca nilai final
      stopZoomAnim(true);
      const baselineZoom = imagesRef.current.find(img => img.id === imageId)?.cropZoom ?? 1;
      const pts = Array.from(activePointers.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchInfo.current = { initialDist: dist, initialZoom: baselineZoom };
    }
  };

  const handlePointerMove = (e: React.PointerEvent, imageId: string) => {
    if (activePointers.current.size === 0) return;
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.current.size === 1 && dragInfo.current) {
      const d = dragInfo.current;
      // maxShift dihitung ulang dari zoom terkini — drag tetap akurat walau zoom berubah
      const currentZoom = imagesRef.current.find(img => img.id === imageId)?.cropZoom ?? 1;
      const { maxShiftX, maxShiftY } = computeImageCover(
        d.natW,
        d.natH,
        dims.slotWidth,
        dims.slotHeight,
        currentZoom
      );

      // Delta kursor (layar) → satuan canvas → fraksi pan, di-clamp [-1, 1]
      const dxCanvas = (e.clientX - d.startX) * getCanvasScale();
      const dyCanvas = (e.clientY - d.startY) * getCanvasScale();
      const baseX = clamp01(d.initialOffsetX / 100);
      const baseY = clamp01(d.initialOffsetY / 100);
      const fx = maxShiftX > 0 ? clamp01(baseX + dxCanvas / maxShiftX) : baseX;
      const fy = maxShiftY > 0 ? clamp01(baseY + dyCanvas / maxShiftY) : baseY;

      updateImageCrop(imageId, { cropOffsetX: fx * 100, cropOffsetY: fy * 100 });
    } else if (activePointers.current.size === 2 && pinchInfo.current) {
      const pts = Array.from(activePointers.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const scale = dist / pinchInfo.current.initialDist;
      animateZoomTo(imageId, pinchInfo.current.initialZoom * scale);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    activePointers.current.delete(e.pointerId);
    if (activePointers.current.size < 2) pinchInfo.current = null;
    if (activePointers.current.size === 0) dragInfo.current = null;
  };

  const openAdjust = (index: number) => {
    setActiveSlotIndex(index);
    setIsAdjusting(true);
  };

  const closeAdjust = () => {
    stopZoomAnim(true);
    setActiveSlotIndex(null);
    setIsAdjusting(false);
  };

  const stepZoom = (imageId: string, delta: number) => {
    animateZoomTo(imageId, getLiveZoom(imageId) + delta);
  };

  const resetCrop = (imageId: string) => {
    stopZoomAnim(false);
    updateImageCrop(imageId, { cropOffsetX: 0, cropOffsetY: 0, cropZoom: 1 });
  };

  /** Slider zoom: input kontinu, tulis langsung (tanpa lerp — thumb ikut jari). */
  const handleSliderZoom = (imageId: string, value: number) => {
    stopZoomAnim(false);
    updateImageCrop(imageId, { cropZoom: value });
  };

  const activeImage =
    activeSlotIndex !== null ? displayImages[activeSlotIndex] ?? null : null;

  return (
    <div ref={containerRef} className="absolute inset-0 z-20 pointer-events-none">
      {displayImages.map((image, i) => {
        const isActive = activeSlotIndex === i;
        const col = i % dims.cols;
        const row = Math.floor(i / dims.cols);

        const left = ((dims.paddingX + (col * (dims.slotWidth + dims.slotGap))) / dims.width) * 100;
        const top = ((dims.paddingTop + (row * (dims.slotHeight + dims.slotGap))) / dims.height) * 100;
        const width = (dims.slotWidth / dims.width) * 100;
        const height = (dims.slotHeight / dims.height) * 100;

        return (
          <div
            key={`${image.id}-${i}`}
            className={`absolute pointer-events-auto transition-all ${isActive ? 'z-50' : 'z-10'}`}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
            }}
          >
            {!isActive ? (
              <button
                onClick={() => openAdjust(i)}
                className="absolute inset-0 w-full h-full group outline-none"
                aria-label={`Sesuaikan foto ${i + 1}`}
              >
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/40 transition-colors rounded-sm" />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="bg-white/90 p-2 rounded-xl shadow-xl text-primary"><FiMaximize className="w-4 h-4" /></div>
                </div>
              </button>
            ) : (
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute inset-0">
                {/* Visual Focus Ring */}
                <div className="absolute inset-0 border-4 border-primary rounded-sm pointer-events-none z-10 shadow-[0_0_80px_rgba(0,0,0,0.8)] ring-[3000px] ring-black/60" />

                {/* Interaction Surface */}
                <div
                  ref={surfaceRef}
                  className="absolute inset-0 touch-none cursor-move flex flex-col items-center justify-center"
                  onPointerDown={(e) => handlePointerDown(e, image.id)}
                  onPointerMove={(e) => handlePointerMove(e, image.id)}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                >
                  <FiMove className="w-12 h-12 text-white/40 pointer-events-none drop-shadow-md" />
                  <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-white/60 pointer-events-none drop-shadow-md">
                    Geser · Scroll zoom
                  </span>
                </div>

                {/* Live zoom badge di slot */}
                <div className="absolute bottom-2 left-2 z-10 rounded-lg bg-black/60 px-2 py-1 pointer-events-none">
                  <span className="text-[10px] font-black text-white tabular-nums">
                    {(image.cropZoom ?? 1).toFixed(1)}x
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        );
      })}

      {/* ===== UI adjust di-portal ke <body> =====
          Stage studio membungkus canvas dengan transform (fitScale) + overflow.
          Position:fixed di dalam ancestor ber-transform berperilaku seperti absolute
          relatif stage → toolbar melebar keluar slot lalu TERPOTONG (tombol Selesai
          tidak pernah terlihat). Portal = koordinat viewport sebenarnya, selalu
          utuh di semua breakpoint. */}
      {activeSlotIndex !== null && activeImage &&
        createPortal(
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              /* pointer-events-none WAJIB: backdrop ada di <body> (z-90), stage punya
                 transform → stacking context sendiri yang levelnya DI BAWAH z-90.
                 Dengan pointer-events-auto backdrop menimpa seluruh slot sehingga
                 pointerdown tidak pernah sampai ke surface (drag mati total).
                 Jalur tutup: Esc · Selesai · klik slot lain. */
              className="fixed inset-0 bg-black/50 z-[90] pointer-events-none"
            />
            <div className="fixed z-[100] inset-x-4 bottom-5 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[min(92vw,620px)] pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                className="bg-white shadow-[0_30px_90px_rgba(0,0,0,0.4)] border border-neutral-100 rounded-[2rem] p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 w-full"
              >
                {/* Zoom: minus · slider presisi · plus · readout */}
                <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto bg-neutral-50 rounded-2xl px-3 py-2">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => stepZoom(activeImage.id, -ZOOM_STEP)}
                    className="w-10 h-10 shrink-0 flex items-center justify-center bg-white rounded-xl shadow-sm text-neutral-600 active:scale-75 transition-all hover:text-primary"
                  >
                    <FiMinus />
                  </button>
                  <input
                    type="range"
                    min={ZOOM_MIN}
                    max={ZOOM_MAX}
                    step={0.05}
                    value={activeImage.cropZoom ?? 1}
                    onChange={(e) => handleSliderZoom(activeImage.id, parseFloat(e.target.value))}
                    aria-label="Slider zoom"
                    className="flex-1 min-w-0 sm:w-36 sm:flex-none accent-primary cursor-pointer"
                  />
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => stepZoom(activeImage.id, ZOOM_STEP)}
                    className="w-10 h-10 shrink-0 flex items-center justify-center bg-white rounded-xl shadow-sm text-neutral-600 active:scale-75 transition-all hover:text-primary"
                  >
                    <FiPlus />
                  </button>
                  <div className="flex flex-col items-center w-11 shrink-0">
                    <span className="text-sm font-black text-primary leading-none tabular-nums">
                      {(activeImage.cropZoom ?? 1).toFixed(1)}x
                    </span>
                    <span className="text-[8px] font-black uppercase text-neutral-400 mt-1">Zoom</span>
                  </div>
                </div>

                <div className="hidden sm:block w-px h-10 bg-neutral-100" />

                {/* Aksi: reset + Selesai — selalu tampil di bar baris kedua mobile */}
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    aria-label="Reset posisi & zoom"
                    onClick={() => resetCrop(activeImage.id)}
                    className="w-14 h-14 shrink-0 flex items-center justify-center bg-neutral-50 text-neutral-400 rounded-2xl hover:text-primary transition-all active:rotate-180 duration-500"
                  >
                    <FiRefreshCw />
                  </button>
                  <button
                    type="button"
                    onClick={closeAdjust}
                    className="flex-1 sm:flex-none h-14 sm:px-10 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 font-black text-xs uppercase tracking-widest active:scale-95 transition-transform"
                  >
                    Selesai
                  </button>
                </div>
              </motion.div>
            </div>
          </>,
          document.body
        )}
    </div>
  );
};