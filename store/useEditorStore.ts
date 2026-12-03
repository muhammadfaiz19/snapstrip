import { create } from 'zustand';
import { ImageItem, TextItem, StickerItem, FrameItem, LayoutType, CaptureSource } from '@/types';

/** State panel bawah mobile: 'peek' (handle saja) | 'open' (konten tampil). */
export type MobilePanelState = 'peek' | 'open';

interface EditorState {
  // Wizard flow
  currentStep: number;
  setCurrentStep: (step: number) => void;
  captureSource: CaptureSource;
  setCaptureSource: (source: CaptureSource) => void;

  // Mobile bottom panel - dibagikan agar step kamera bisa menutup panel
  // saat sesi dimulai (sebelum countdown) tanpa prop drilling.
  mobilePanel: MobilePanelState;
  setMobilePanel: (panel: MobilePanelState) => void;

  // Images
  images: ImageItem[];
  selectedImages: string[];
  addImage: (image: ImageItem) => void;
  removeImage: (id: string) => void;
  reorderImages: (fromIndex: number, toIndex: number) => void;
  setSelectedImages: (ids: string[]) => void;
  toggleImageSelection: (id: string) => void;
  reorderSelectedImages: (fromIndex: number, toIndex: number) => void;
  updateImageCrop: (id: string, updates: { cropOffsetX?: number; cropOffsetY?: number; cropZoom?: number }) => void;

  // Filter
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;

  // Frame
  selectedFrame: FrameItem | null;
  setSelectedFrame: (frame: FrameItem | null) => void;

  // Layout
  layoutType: LayoutType;
  setLayoutType: (layout: LayoutType) => void;

  // Text
  texts: TextItem[];
  addText: (text: TextItem) => void;
  updateText: (id: string, updates: Partial<TextItem>) => void;
  removeText: (id: string) => void;

  // Stickers
  stickers: StickerItem[];
  addSticker: (sticker: StickerItem) => void;
  updateSticker: (id: string, updates: Partial<StickerItem>) => void;
  removeSticker: (id: string) => void;

  // Final Image
  finalImage: string | null;
  setFinalImage: (dataURL: string | null) => void;
  showWatermark: boolean;
  setShowWatermark: (show: boolean) => void;
  isAdjusting: boolean;
  setIsAdjusting: (isAdjusting: boolean) => void;

  // Reset
  resetEditor: () => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  currentStep: 0,
  captureSource: 'upload',
  mobilePanel: 'open',
  images: [],
  selectedImages: [],
  selectedFilter: 'none',
  selectedFrame: null,
  layoutType: '4-photo',
  texts: [],
  stickers: [],
  finalImage: null,
  showWatermark: true,
  isAdjusting: false,

  addImage: (image) => set((state) => ({ 
    images: [...state.images, {
      ...image,
      cropOffsetX: image.cropOffsetX ?? 0,
      cropOffsetY: image.cropOffsetY ?? 0,
      cropZoom: image.cropZoom ?? 1.0,
    }] 
  })),
  removeImage: (id) => set((state) => ({ 
    images: state.images.filter((img) => img.id !== id),
    selectedImages: state.selectedImages.filter((sid) => sid !== id)
  })),
  reorderImages: (fromIndex, toIndex) => set((state) => {
    const newImages = [...state.images];
    const [movedItem] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, movedItem);
    return { images: newImages };
  }),
  setSelectedImages: (ids) => set({ selectedImages: ids }),
  toggleImageSelection: (id) => set((state) => {
    const isSelected = state.selectedImages.includes(id);
    if (isSelected) {
      return { selectedImages: state.selectedImages.filter(sid => sid !== id) };
    } else {
      // Limit based on current layout? Maybe not here, let the UI handle limits.
      return { selectedImages: [...state.selectedImages, id] };
    }
  }),
  reorderSelectedImages: (fromIndex, toIndex) => set((state) => {
    const newSelected = [...state.selectedImages];
    const [movedItem] = newSelected.splice(fromIndex, 1);
    newSelected.splice(toIndex, 0, movedItem);
    return { selectedImages: newSelected };
  }),

  setSelectedFilter: (filter) => set({ selectedFilter: filter }),
  setSelectedFrame: (frame) => set({ selectedFrame: frame }),
  setLayoutType: (layout) => set({ layoutType: layout }),

  addText: (text) => set((state) => ({ 
    texts: [...state.texts, { ...text, opacity: text.opacity ?? 1.0 }] 
  })),
  updateText: (id, updates) => set((state) => ({
    texts: state.texts.map((t) => (t.id === id ? { ...t, ...updates } : t))
  })),
  removeText: (id) => set((state) => ({ texts: state.texts.filter((t) => t.id !== id) })),

  addSticker: (sticker) => set((state) => ({ stickers: [...state.stickers, sticker] })),
  updateSticker: (id, updates) => set((state) => ({
    stickers: state.stickers.map((s) => (s.id === id ? { ...s, ...updates } : s))
  })),
  removeSticker: (id) => set((state) => ({ stickers: state.stickers.filter((s) => s.id !== id) })),
  updateImageCrop: (id, updates) => set((state) => ({
    images: state.images.map((img) => img.id === id ? { ...img, ...updates } : img)
  })),

  setFinalImage: (dataURL) => set({ finalImage: dataURL }),
  setShowWatermark: (show) => set({ showWatermark: show }),
  setIsAdjusting: (isAdjusting) => set({ isAdjusting }),

  setCurrentStep: (step) => set({ currentStep: step }),
  setCaptureSource: (source) => set({ captureSource: source }),
  setMobilePanel: (panel) => set({ mobilePanel: panel }),

  resetEditor: () => set({
    currentStep: 0,
    captureSource: 'upload',
    mobilePanel: 'open',
    images: [],
    selectedImages: [],
    selectedFilter: 'none',
    selectedFrame: null,
    layoutType: '4-photo',
    texts: [],
    stickers: [],
    finalImage: null,
    showWatermark: true,
    isAdjusting: false,
  }),
}));
