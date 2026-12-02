"use client";

import { CameraProvider } from '@/context/CameraContext';
import { StudioWizard } from '@/components/studio/StudioWizard';

export default function StudioPage() {
  return (
    <CameraProvider>
      <StudioWizard />
    </CameraProvider>
  );
}