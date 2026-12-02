"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowLeft, FiArrowRight, FiCheck, FiX, FiZoomIn, FiZoomOut,
} from 'react-icons/fi';
import { useEditorStore } from '@/store/useEditorStore';
import { useCameraContext } from '@/context/CameraContext';
import { LAYOUTS, STUDIO_STEPS, STUDIO_STEP_COUNT } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { PhotoStripCanvas } from '@/components/studio/PhotoStripCanvas';
import { CameraCapture } from '@/components/studio/CameraCapture';
import { StepLayout } from '@/components/studio/steps/StepLayout';
import { StepSource } from '@/components/studio/steps/StepSource';
import { StepCapture } from '@/components/studio/steps/StepCapture';
import { StepReview } from '@/components/studio/steps/StepReview';
import { StepStyle } from '@/components/studio/steps/StepStyle';

const STEP_COMPONENTS = [StepLayout, StepSource, StepCapture, StepReview, StepStyle];

export const StudioWizard = () => {
  const router = useRouter();
  const camera = useCameraContext();
  const {
    currentStep, setCurrentStep, captureSource,
    layoutType, selectedImages,
  } = useEditorStore();

  const [zoom, setZoom] = useState(1);
  const slotsCount = LAYOUTS.find((l) => l.id === layoutType)?.slots || 4;
  const isCameraStep = currentStep === 2 && captureSource === 'camera';
  const ActiveStep = STEP_COMPONENTS[currentStep];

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

      {/* ===== Body ===== */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* Stage */}
        <main className="flex-1 relative overflow-hidden bg-[#f0f0f0] mb-[46vh] lg:mb-0">
          <div
            className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}
          />

          {!isCameraStep && (
            <div className="absolute right-3 lg:right-6 top-3 lg:top-6 z-30 flex flex-col gap-2">
              <ZoomButton onClick={() => setZoom((z) => Math.min(z + 0.2, 2))}><FiZoomIn className="w-5 h-5" /></ZoomButton>
              <ZoomButton onClick={() => setZoom((z) => Math.max(z - 0.2, 0.6))}><FiZoomOut className="w-5 h-5" /></ZoomButton>
            </div>
          )}

          {isCameraStep ? (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="w-[80vw] max-w-sm lg:max-w-md aspect-3/4 shadow-2xl rounded-4xl overflow-hidden ring-8 ring-white relative">
                <CameraCapture variant="fullscreen" />
              </div>
            </div>
          ) : (
            <div
              className="absolute inset-0 flex items-center justify-center p-4 transition-transform duration-300 ease-out"
              style={{ transform: `scale(${zoom})` }}
            >
              <div className="shadow-2xl shadow-black/10">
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

      {/* ===== Mobile Bottom Panel ===== */}
      <section className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-neutral-100 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.08)] flex flex-col max-h-[46vh]">
        <div className="flex justify-center pt-2.5 pb-1 shrink-0">
          <div className="w-10 h-1 bg-neutral-300 rounded-full" />
        </div>
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-3 min-h-0">{renderStepContent()}</div>
        <div className="p-4 border-t border-neutral-100 bg-white shrink-0 safe-area-bottom">{renderNav()}</div>
      </section>
    </div>
  );
};

const ZoomButton = ({ onClick, children }: { onClick: () => void; children: React.ReactNode }) => (
  <button
    onClick={onClick}
    className="p-3 bg-white shadow-xl border border-neutral-200 rounded-2xl text-neutral-600 hover:text-primary transition-all active:scale-95"
  >
    {children}
  </button>
);