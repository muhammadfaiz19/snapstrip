import { FilterName, FrameItem } from '@/types';

export const FILTERS: { name: FilterName; label: string; filter: string }[] = [
  { name: 'none', label: 'Asli', filter: 'none' },
  { name: 'grayscale', label: 'Hitam Putih', filter: 'grayscale(100%)' },
  { name: 'sepia', label: 'Klasik', filter: 'sepia(100%)' },
  { name: 'vintage', label: 'Jadul', filter: 'sepia(40%) contrast(1.1) brightness(0.9) hue-rotate(10deg)' },
  { name: 'warm-tone', label: 'Hangat', filter: 'sepia(20%) saturate(1.3) brightness(1.05)' },
  { name: 'cool-tone', label: 'Dingin', filter: 'hue-rotate(180deg) saturate(0.8) brightness(1.05)' },
  { name: 'cinematic', label: 'Sinematik', filter: 'contrast(1.3) brightness(0.85) saturate(0.7)' },
  { name: 'dreamy-glow', label: 'Dreamy', filter: 'brightness(1.1) blur(0.5px)' },
  { name: 'contrast', label: 'Tegas', filter: 'contrast(1.4)' },
  { name: 'moody-blue', label: 'Moody Blue', filter: 'brightness(0.9) contrast(1.1) saturate(0.8) hue-rotate(-15deg)' },
  { name: 'kodak-chrome', label: 'Kodak Chrome', filter: 'sepia(25%) contrast(1.2) saturate(1.4) brightness(1.05)' },
  { name: 'noir-cyan', label: 'Cold Noir', filter: 'grayscale(100%) brightness(0.9) contrast(1.2) sepia(10%) hue-rotate(180deg)' },
  { name: 'soft-pastel', label: 'Soft Pastel', filter: 'brightness(1.15) saturate(0.7) contrast(0.9) hue-rotate(10deg)' },
  { name: 'pink-aesthetic', label: 'Pinky', filter: 'sepia(15%) saturate(1.2) hue-rotate(290deg) brightness(1.05)' },
  { name: 'lofi-vibes', label: 'Lo-Fi', filter: 'contrast(0.8) brightness(1.1) saturate(1.5) blur(0.2px) sepia(10%)' },
  { name: 'emerald-haze', label: 'Emerald', filter: 'hue-rotate(80deg) saturate(0.6) brightness(1.1) contrast(1.1)' },
  { name: 'high-key', label: 'High Key', filter: 'brightness(1.4) contrast(0.8) saturate(0.9)' },
];

export const FRAMES: FrameItem[] = [
  // Minimal
  { id: 'minimal-white', name: 'Putih Polos', category: 'minimal', src: '', thumbnail: 'bg-white border-neutral-200' },
  { id: 'minimal-black', name: 'Hitam Pekat', category: 'minimal', src: '', thumbnail: 'bg-neutral-900 border-black' },
  { id: 'soft-gray', name: 'Abu Lembut', category: 'minimal', src: '', thumbnail: 'bg-neutral-100 border-neutral-300' },

  // Cute / Kawaii
  { id: 'cute-pink', name: 'Sakura Pink', category: 'cute', src: '', thumbnail: 'bg-pink-100 border-pink-200' },
  { id: 'dotted-pink', name: 'Polkadot Pink', category: 'cute', src: '', thumbnail: 'bg-pink-50 border-pink-100 bg-[radial-gradient(#fbcfe8_4px,transparent_4px)] [background-size:20px_20px]' },
  { id: 'pastel-blue', name: 'Biru Langit', category: 'cute', src: '', thumbnail: 'bg-blue-100 border-blue-200' },
  { id: 'checkered-blue', name: 'Kotak Biru', category: 'cute', src: '', thumbnail: 'bg-blue-50 [background-image:linear-gradient(45deg,#dbeafe_25%,transparent_25%,transparent_75%,#dbeafe_75%,#dbeafe),linear-gradient(45deg,#dbeafe_25%,transparent_25%,transparent_75%,#dbeafe_75%,#dbeafe)] [background-size:20px_20px] [background-position:0_0,10px_10px]' },
  { id: 'lavender', name: 'Lavender', category: 'cute', src: '', thumbnail: 'bg-purple-100 border-purple-200' },

  // Gradients & Patterns
  { id: 'sunset-blur', name: 'Sunset Glow', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-orange-300 to-rose-400' },
  { id: 'ocean-deep', name: 'Samudra', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-cyan-400 to-blue-600' },
  { id: 'midnight-neon', name: 'Neon City', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-indigo-900 to-purple-600' },
  { id: 'starry-night', name: 'Bintang Malam', category: 'gradient', src: '', thumbnail: 'bg-indigo-950 border-indigo-900 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:10px_10px]' },

  // Retro / Vintage
  { id: 'vintage-paper', name: 'Kertas Tua', category: 'vintage', src: '', thumbnail: 'bg-[#fffaf0] border-[#efe5d1]' },
  { id: 'sepia-board', name: 'Klasik Kartu', category: 'vintage', src: '', thumbnail: 'bg-[#dcd0c0] border-[#c19a6b]' },
  { id: 'retro-grid', name: '80s Grid', category: 'retro', src: '', thumbnail: 'bg-[#ff00ff]/10 border-[#ff00ff]' },

  // Modern
  { id: 'polaroid', name: 'Polaroid Klasik', category: 'polaroid', src: '', thumbnail: 'bg-white shadow-inner flex items-center justify-center after:content-[""] after:w-4 after:h-4 after:bg-neutral-100' },
];

export const LAYOUTS = [
  { id: '1-photo', label: 'Satu Foto', slots: 1, description: 'Satu foto besar' },
  { id: '2-photo', label: 'Foto Berpasangan', slots: 2, description: 'Dua foto vertikal' },
  { id: '3-photo', label: 'Strip Tiga', slots: 3, description: 'Strip foto tradisional isi tiga' },
  { id: '4-photo', label: 'Strip Empat', slots: 4, description: 'Strip foto klasik isi empat' },
  { id: '6-photo-strip', label: 'Strip Panjang', slots: 6, description: 'Strip vertikal panjang isi enam' },
  { id: 'grid-2x2', label: 'Grid Kotak (2x2)', slots: 4, description: 'Layout grid kotak modern' },
  { id: 'grid-2x3', label: 'Grid Portrait (2x3)', slots: 6, description: 'Dua kolom, tiga baris' },
  { id: 'grid-3x2', label: 'Grid Landscape (3x2)', slots: 6, description: 'Tiga kolom, dua baris' },
  { id: 'wide-strip-3', label: 'Strip Lebar', slots: 3, description: 'Layout lebih lebar untuk kesan landscape' },
];
