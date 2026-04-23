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
  // Minimal
  { id: 'minimal-white', name: 'Original White', category: 'minimal', src: '', thumbnail: 'bg-white border-neutral-200' },
  { id: 'minimal-black', name: 'Deep Black', category: 'minimal', src: '', thumbnail: 'bg-neutral-900 border-black' },
  { id: 'soft-gray', name: 'Soft Gray', category: 'minimal', src: '', thumbnail: 'bg-neutral-100 border-neutral-300' },

  // Cute / Kawaii
  { id: 'cute-pink', name: 'Sakura Pink', category: 'cute', src: '', thumbnail: 'bg-pink-100 border-pink-200' },
  { id: 'dotted-pink', name: 'Polka Pink', category: 'cute', src: '', thumbnail: 'bg-pink-50 border-pink-100 bg-[radial-gradient(#fbcfe8_4px,transparent_4px)] [background-size:20px_20px]' },
  { id: 'pastel-blue', name: 'Sky Blue', category: 'cute', src: '', thumbnail: 'bg-blue-100 border-blue-200' },
  { id: 'checkered-blue', name: 'Checkered Blue', category: 'cute', src: '', thumbnail: 'bg-blue-50 [background-image:linear-gradient(45deg,#dbeafe_25%,transparent_25%,transparent_75%,#dbeafe_75%,#dbeafe),linear-gradient(45deg,#dbeafe_25%,transparent_25%,transparent_75%,#dbeafe_75%,#dbeafe)] [background-size:20px_20px] [background-position:0_0,10px_10px]' },
  { id: 'lavender', name: 'Lavender', category: 'cute', src: '', thumbnail: 'bg-purple-100 border-purple-200' },

  // Gradients & Patterns
  { id: 'sunset-blur', name: 'Sunset Glow', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-orange-300 to-rose-400' },
  { id: 'ocean-deep', name: 'Oceanic', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-cyan-400 to-blue-600' },
  { id: 'midnight-neon', name: 'Neon City', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-indigo-900 to-purple-600' },
  { id: 'starry-night', name: 'Starry Night', category: 'gradient', src: '', thumbnail: 'bg-indigo-950 border-indigo-900 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:10px_10px]' },

  // Retro / Vintage
  { id: 'vintage-paper', name: 'Old Paper', category: 'vintage', src: '', thumbnail: 'bg-[#fffaf0] border-[#efe5d1]' },
  { id: 'sepia-board', name: 'Sepia Card', category: 'vintage', src: '', thumbnail: 'bg-[#dcd0c0] border-[#c19a6b]' },
  { id: 'retro-grid', name: '80s Grid', category: 'retro', src: '', thumbnail: 'bg-[#ff00ff]/10 border-[#ff00ff]' },

  // Modern
  { id: 'polaroid', name: 'Classic Polaroid', category: 'polaroid', src: '', thumbnail: 'bg-white shadow-inner flex items-center justify-center after:content-[""] after:w-4 after:h-4 after:bg-neutral-100' },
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
