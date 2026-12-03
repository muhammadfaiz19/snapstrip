"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowLeft, FiArrowRight, FiCheck, FiX, FiZoomIn, FiZoomOut, FiMaximize, FiShield,
} from 'react-icons/fi';
import { useEditorStore } from '@/store/useEditorStore';
import { useCameraContext } from '@/context/CameraContext';
import { LAYOUTS, STUDIO_STEPS, STUDIO_STEP_COUNT } from '@/lib/constants';
import { getLayoutDimensions } from '@/features/canvas-renderer';
import { Button } from '@/components/ui/Button';
import { PhotoStripCanvas } from '@/components/studio/PhotoStripCanvas';
import { CameraCapture } from '@/components/studio/CameraCapture';
import { StepLayout } from '@/components/studio/steps/StepLayout';
import { StepSource } from '@/components/studio/steps/StepSource';
import { StepCapture } from '@/components/studio/steps/StepCapture';
import { StepReview } from '@/components/studio/steps/StepReview';
import { StepStyle } from '@/components/studio/steps/StepStyle';

const STEP_COMPONENTS = [StepLayout, StepSource, StepCapture, StepReview, StepStyle];
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const STAGE_PADDING = 24;

export const StudioWizard = () => {
  const router = useRouter();
  const camera = useCameraContext();
  const {
    currentStep, setCurrentStep, captureSource,
    layoutType, selectedImages, isAdjusting,
    mobilePanel: panel, setMobilePanel: setPanel,
  } = useEditorStore();

  const stageRef = useRef<HTMLElement>(null);
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 });
  const [zoom, setZoom] = useState(1); // 1 = pas layar
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false); // gesture aktif -> matikan transisi
  // Panel dibuka secara default saat studio dimulai (mobile step 1) supaya user
  // langsung tahu ada kontrol di bawah. Saat sesi kamera mulai, step kamera
  // menutupnya via setMobilePanel('peek') sebelum countdown berjalan.

  const slotsCount = LAYOUTS.find((l) => l.id === layoutType)?.slots || 4;
  const isCameraStep = currentStep === 2 && captureSource === 'camera';
  const ActiveStep = STEP_COMPONENTS[currentStep];

  // Ukur stage (ResizeObserver) untuk menghitung ukuran pas.
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Ukuran canvas yang pas di stage (contain).
  const dims = getLayoutDimensions(layoutType);
  const fitScale = Math.min(
    (stageSize.w - STAGE_PADDING * 2) / dims.width,
    (stageSize.h - STAGE_PADDING * 2) / dims.height
  );
  const baseW = dims.width * (fitScale > 0 ? fitScale : 0.1);
  const baseH = dims.height * (fitScale > 0 ? fitScale : 0.1);

  // Batas geser (pan) supaya kanvas tidak lepas dari area.
  const clampPan = useCallback(
    (x: number, y: number, z: number) => {
      const maxX = Math.max((baseW * z - stageSize.w) / 2 + STAGE_PADDING, 0);
      const maxY = Math.max((baseH * z - stageSize.h) / 2 + STAGE_PADDING, 0);
      return {
        x: Math.min(Math.max(x, -maxX), maxX),
        y: Math.min(Math.max(y, -maxY), maxY),
      };
    },
    [baseW, baseH, stageSize.w, stageSize.h]
  );

  const applyZoom = useCallback(
    (next: number) => {
      const z = Math.min(Math.max(next, MIN_ZOOM), MAX_ZOOM);
      setZoom(z);
      setPan((p) => (z <= 1 ? { x: 0, y: 0 } : clampPan(p.x, p.y, z)));
    },
    [clampPan]
  );

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  // Reset tampilan saat layout berubah - pola derived-state (setState saat render
  // yang dikondisikan), bukan effect, agar tidak memicu render berantai.
  const [prevLayoutType, setPrevLayoutType] = useState(layoutType);
  if (layoutType !== prevLayoutType) {
    setPrevLayoutType(layoutType);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  // Nyalakan kamera otomatis saat masuk step kamera, matikan saat keluar.
  useEffect(() => {
    if (isCameraStep && camera.status === 'idle') {
      (async () => {
        const granted = await camera.requestPermission();
        if (granted) await camera.startCamera();
      })();
    }
    if (!isCameraStep && camera.status === 'active') {
      camera.stopCamera();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCameraStep]);

  const canProceed = useCallback(() => {
    switch (currentStep) {
      case 0: return true;
      case 1: return !!captureSource;
      case 2: return selectedImages.length >= slotsCount;
      case 3: return selectedImages.length >= slotsCount;
      default: return true;
    }
  }, [currentStep, captureSource, selectedImages.length, slotsCount]);

  const goNext = () => {
    if (!canProceed()) return;
    if (currentStep >= STUDIO_STEP_COUNT - 1) {
      router.push('/result');
      return;
    }
    setCurrentStep(currentStep + 1);
  };

  const goBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const nextLabel = currentStep >= STUDIO_STEP_COUNT - 1 ? 'Buat Foto Strip' : 'Lanjut';

  const renderNav = () => (
    <div className="flex items-center gap-3">
      {currentStep > 0 && (
        <Button variant="outline" onClick={goBack} className="h-14 rounded-2xl px-5 shrink-0">
          <FiArrowLeft className="w-5 h-5" />
        </Button>
      )}
      <Button
        onClick={goNext}
        disabled={!canProceed()}
        className="flex-1 h-14 rounded-2xl text-base shadow-xl shadow-primary/20"
      >
        {nextLabel}
        {currentStep < STUDIO_STEP_COUNT - 1 && <FiArrowRight className="ml-2 w-5 h-5" />}
      </Button>
    </div>
  );

  const renderStepContent = () => (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2 }}
        className="h-full"
      >
        <ActiveStep />
      </motion.div>
    </AnimatePresence>
  );

  // ===== Gesture: pan (1 pointer) & pinch (2 pointer) =====
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const panStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const pinchStart = useRef({ dist: 0, zoom: 1 });
  const lastTap = useRef(0);

  const onPointerDown = (e: React.PointerEvent) => {
    if (isCameraStep) return;
    setIsInteracting(true);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);

    if (pointers.current.size === 1) {
      panStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinchStart.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), zoom };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (isCameraStep || !pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchStart.current.dist > 0) {
        applyZoom(pinchStart.current.zoom * (dist / pinchStart.current.dist));
      }
      return;
    }

    if (zoom > 1) {
      const dx = e.clientX - panStart.current.x;
      const dy = e.clientY - panStart.current.y;
      setPan(clampPan(panStart.current.panX + dx, panStart.current.panY + dy, zoom));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchStart.current.dist = 0;
    if (pointers.current.size === 0) setIsInteracting(false);
  };

  const onDoubleClick = () => resetView();

  const onStageClick = (e: React.MouseEvent) => {
    // Double-tap untuk "Pas" di perangkat sentuh.
    const now = Date.now();
    if (now - lastTap.current < 300) {
      resetView();
      lastTap.current = 0;
      return;
    }
    lastTap.current = now;
    e.stopPropagation();
  };

  return (
    <div className="h-[100dvh] bg-neutral-50 flex flex-col overflow-hidden font-jakarta">
      {/* ===== Top Header ===== */}
      <header className="shrink-0 bg-white border-b border-neutral-100 z-30">
        <div className="flex items-center justify-between px-4 lg:px-8 h-[60px]">
          <Link href="/" className="flex items-center gap-2 text-base lg:text-xl font-bold text-primary">
            <Image src="/logo.png" alt="SnapStrip Logo" width={24} height={24} className="rounded-md" unoptimized />
            <span>SnapStrip<span className="text-accent">.</span><span className="hidden lg:inline"> Studio</span></span>
          </Link>

          {/* Horizontal Stepper (desktop) */}
          <ol className="hidden lg:flex items-center gap-1">
            {STUDIO_STEPS.map((step, index) => {
              const isActive = index === currentStep;
              const isDone = index < currentStep;
              return (
                <React.Fragment key={step.id}>
                  {index > 0 && <div className={`w-8 h-0.5 rounded-full ${index <= currentStep ? 'bg-primary' : 'bg-neutral-200'}`} />}
                  <li>
                    <button
                      onClick={() => index < currentStep && setCurrentStep(index)}
                      disabled={index > currentStep}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-xl transition-all ${
                        isActive ? 'bg-primary/5' : index > currentStep ? 'opacity-40' : 'hover:bg-neutral-50'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black shrink-0 ${
                          isActive
                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                            : isDone
                            ? 'bg-primary/10 text-primary'
                            : 'bg-neutral-100 text-neutral-400'
                        }`}
                      >
                        {isDone ? <FiCheck className="w-3.5 h-3.5" /> : index + 1}
                      </span>
                      <span className={`text-sm font-bold ${isActive ? 'text-primary' : 'text-neutral-500'}`}>{step.label}</span>
                    </button>
                  </li>
                </React.Fragment>
              );
            })}
          </ol>

          <div className="flex items-center gap-3">
            <span className="lg:hidden text-[10px] font-black uppercase tracking-widest text-neutral-400">
              {currentStep + 1}/{STUDIO_STEP_COUNT}
            </span>
            <Link href="/" className="p-2 text-neutral-400 hover:text-neutral-700 transition-colors" aria-label="Keluar">
              <FiX className="w-5 h-5" />
            </Link>
          </div>
        </div>
        {/* Slim progress bar (mobile) */}
        <div className="lg:hidden h-1 bg-neutral-100">
          <motion.div
            className="h-full bg-primary"
            animate={{ width: `${((currentStep + 1) / STUDIO_STEP_COUNT) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </header>

      {/* Privacy reassurance - foto diproses lokal, tidak diupload */}
      <div className="shrink-0 bg-primary/5 border-b border-primary/10 z-20">
        <p className="flex items-center justify-center gap-1.5 px-4 py-1.5 text-[10px] sm:text-[11px] font-bold text-primary/80 text-center">
          <FiShield className="w-3.5 h-3.5 shrink-0" />
          <span>Foto diproses di browser kamu — tidak diupload ke server.</span>
        </p>
      </div>

      {/* ===== Body ===== */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* Stage */}
        <main
          ref={stageRef}
          className="flex-1 relative overflow-hidden bg-[#f0f0f0] mb-[136px] lg:mb-0"
          style={{ touchAction: isCameraStep ? 'auto' : 'none' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDoubleClick={onDoubleClick}
          onClick={onStageClick}
        >
          <div
            className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}
          />

          {/* Zoom controls */}
          {!isCameraStep && (
            <div className="absolute right-3 lg:right-6 top-3 lg:top-6 z-30 flex items-center gap-1 bg-white/90 backdrop-blur rounded-2xl shadow-lg border border-neutral-200 p-1">
              <button
                onClick={() => applyZoom(zoom - 0.25)}
                aria-label="Zoom out"
                className="p-2 text-neutral-600 hover:text-primary transition-all active:scale-90"
              >
                <FiZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={resetView}
                title="Pas layar"
                className="px-2 py-1 text-[10px] font-black text-primary tabular-nums min-w-[44px]"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                onClick={() => applyZoom(zoom + 0.25)}
                aria-label="Zoom in"
                className="p-2 text-neutral-600 hover:text-primary transition-all active:scale-90"
              >
                <FiZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={resetView}
                aria-label="Pas layar"
                className="p-2 text-neutral-600 hover:text-primary transition-all active:scale-90 border-l border-neutral-200 ml-0.5"
              >
                <FiMaximize className="w-4 h-4" />
              </button>
            </div>
          )}

          {isCameraStep ? (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="w-[80vw] max-w-sm lg:max-w-md aspect-3/4 shadow-2xl rounded-4xl overflow-hidden ring-8 ring-white relative">
                <CameraCapture variant="fullscreen" />
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="shadow-2xl shadow-black/10"
                style={{
                  width: baseW,
                  height: baseH,
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transition: isInteracting ? 'none' : 'transform 200ms ease-out',
                }}
              >
                <PhotoStripCanvas />
              </div>
            </div>
          )}
        </main>

        {/* Desktop Content Panel */}
        <aside className="hidden lg:flex w-[380px] bg-white border-l border-neutral-200 flex-col shrink-0 h-full">
          <div className="flex-1 overflow-y-auto no-scrollbar p-6">{renderStepContent()}</div>
          <div className="p-6 border-t border-neutral-100 bg-white shrink-0">{renderNav()}</div>
        </aside>
      </div>

      {/* ===== Mobile Bottom Panel (peek / open) =====
          Sembunyi sementara saat mode adjust foto - panel peek (z-40, tinggi ~110px)
          dulu menutup toolbar adjuster (bottom-10) sehingga tombol Selesai tidak terlihat. */}
      <section
        className={`lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-neutral-100 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.08)] flex flex-col transition-transform duration-300 ease-out ${
          isAdjusting ? 'translate-y-full pointer-events-none' : 'translate-y-0'
        }`}
        style={{ maxHeight: panel === 'open' ? '52dvh' : 'auto' }}
      >
        <button
          onClick={() => setPanel(panel === 'open' ? 'peek' : 'open')}
          className="shrink-0 pt-2.5 pb-1 flex flex-col items-center gap-1"
          aria-label={panel === 'open' ? 'Tutup panel' : 'Buka panel'}
        >
          <div className="w-10 h-1 bg-neutral-300 rounded-full" />
          <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
            {STUDIO_STEPS[currentStep].title}
          </span>
        </button>

        {/* Konten selalu ter-mount (hanya tinggi 0 saat peek) agar sesi kamera / state tidak mati */}
        <motion.div
          key="content"
          initial={false}
          animate={{
            height: panel === 'open' ? 'auto' : 0,
            opacity: panel === 'open' ? 1 : 0,
          }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="overflow-hidden"
          aria-hidden={panel !== 'open'}
        >
          <div
            className="overflow-y-auto no-scrollbar px-5 pb-3"
            style={{ maxHeight: 'calc(52dvh - 140px)', pointerEvents: panel === 'open' ? 'auto' : 'none' }}
          >
            {renderStepContent()}
          </div>
        </motion.div>

        <div className="p-4 border-t border-neutral-100 bg-white shrink-0 safe-area-bottom">
          {renderNav()}
        </div>
      </section>
    </div>
  );
};