import { FilterName, FrameItem } from '@/types';

export const FILTERS: { name: FilterName; label: string; filter: string }[] = [
  { name: 'none', label: 'Original', filter: 'none' },
  { name: 'grayscale', label: 'B&W', filter: 'grayscale(100%)' },
  { name: 'sepia', label: 'Sepia', filter: 'sepia(100%)' },
  { name: 'vintage', label: 'Vintage', filter: 'sepia(40%) contrast(1.1) brightness(0.9) hue-rotate(10deg)' },
  { name: 'warm-tone', label: 'Warm', filter: 'sepia(20%) saturate(1.3) brightness(1.05)' },
  { name: 'cool-tone', label: 'Cool', filter: 'hue-rotate(180deg) saturate(0.8) brightness(1.05)' },
  { name: 'cinematic', label: 'Cinematic', filter: 'contrast(1.3) brightness(0.85) saturate(0.7)' },
  { name: 'dreamy-glow', label: 'Dreamy', filter: 'brightness(1.1) blur(0.5px)' },
  { name: 'contrast', label: 'Punchy', filter: 'contrast(1.4)' },
];

export const FRAMES: FrameItem[] = [
  {
    id: 'minimal-white',
    name: 'Minimal White',
    category: 'minimal',
    src: '/frames/minimal-white.png',
    thumbnail: 'bg-white border-neutral-200'
  },
  {
    id: 'minimal-black',
    name: 'Minimal Black',
    category: 'minimal',
    src: '/frames/minimal-black.png',
    thumbnail: 'bg-neutral-900'
  },
  {
    id: 'cute-pink',
    name: 'Cute Pink',
    category: 'cute',
    src: '/frames/cute-pink.png',
    thumbnail: 'bg-pink-100'
  },
  {
    id: 'vintage-paper',
    name: 'Vintage Paper',
    category: 'vintage',
    src: '/frames/vintage-paper.png',
    thumbnail: 'bg-orange-50'
  },
  {
    id: 'polaroid',
    name: 'Classic Polaroid',
    category: 'polaroid',
    src: '/frames/polaroid.png',
    thumbnail: 'bg-white shadow-md'
  }
];

export const LAYOUTS = [
  { id: '1-photo', label: 'Solo Shot', slots: 1, description: 'One large focus photo' },
  { id: '2-photo', label: 'Classic Pair', slots: 2, description: 'Two vertical photos' },
  { id: '3-photo', label: 'Triple Strip', slots: 3, description: 'Traditional three-photo strip' },
  { id: '4-photo', label: 'Quad Strip', slots: 4, description: 'Classic four-photo strip' },
  { id: '6-photo-strip', label: 'Hex Strip', slots: 6, description: 'Long six-photo vertical strip' },
  { id: 'grid-2x2', label: '2x2 Square', slots: 4, description: 'Modern grid layout' },
  { id: 'grid-2x3', label: '2x3 Portrait Grid', slots: 6, description: 'Two columns, three rows' },
  { id: 'grid-3x2', label: '3x2 Landscape Grid', slots: 6, description: 'Three columns, two rows' },
  { id: 'wide-strip-3', label: 'Wide Strip', slots: 3, description: 'Wider layout for landscape feel' },
];
