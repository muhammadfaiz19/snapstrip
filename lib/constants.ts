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
  { id: '2-photo', label: '2 Photos', slots: 2 },
  { id: '3-photo', label: '3 Photos', slots: 3 },
  { id: '4-photo', label: '4 Photos', slots: 4 },
];
