"use client";

import React, { createContext, useContext, ReactNode } from 'react';
import { useCamera } from '@/hooks/useCamera';

type CameraContextType = ReturnType<typeof useCamera>;

const CameraContext = createContext<CameraContextType | null>(null);

export const CameraProvider = ({ children }: { children: ReactNode }) => {
  const camera = useCamera();
  return (
    <CameraContext.Provider value={camera}>
      {children}
    </CameraContext.Provider>
  );
};

export const useCameraContext = () => {
  const context = useContext(CameraContext);
  if (!context) {
    throw new Error('useCameraContext must be used within a CameraProvider');
  }
  return context;
};
