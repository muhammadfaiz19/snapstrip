import { FilterName, FrameItem } from '@/types';

export const FILTERS: { name: FilterName; label: string; filter: string }[] = [
  // === NATURAL / BASIC ===
  { name: 'none', label: 'Asli', filter: 'none' },
  { name: 'grayscale', label: 'Hitam Putih', filter: 'grayscale(100%)' },
  { name: 'sepia', label: 'Klasik', filter: 'sepia(100%)' },
  { name: 'contrast', label: 'Tegas', filter: 'contrast(1.4)' },
  { name: 'high-key', label: 'High Key', filter: 'brightness(1.3) contrast(0.9) saturate(0.9)' },

  // === WARM / GOLDEN (Skin Friendly) ===
  { name: 'warm-tone', label: 'Hangat', filter: 'sepia(15%) saturate(1.2) brightness(1.05)' },
  { name: 'golden-hour', label: 'Golden Hour', filter: 'sepia(25%) saturate(1.4) brightness(1.1) contrast(1.05)' },
  { name: 'autumn-warm', label: 'Autumn', filter: 'sepia(30%) saturate(1.15) brightness(1.0) contrast(1.1)' },
  { name: 'sunset-kiss', label: 'Sunset Kiss', filter: 'sepia(20%) saturate(1.5) brightness(1.05) contrast(1.05)' },
  { name: 'peach-glow', label: 'Peach Glow', filter: 'sepia(10%) saturate(1.3) brightness(1.1) contrast(1.05)' },
  { name: 'deep-mocha', label: 'Mocha', filter: 'sepia(40%) contrast(1.1) brightness(0.9) saturate(0.85)' },

  // === COOL / BLUE (Skin Friendly - Avoid Green Skin) ===
  { name: 'cool-tone', label: 'Dingin', filter: 'saturate(0.85) brightness(1.05) contrast(1.05) hue-rotate(-5deg)' },
  { name: 'arctic-frost', label: 'Arctic Frost', filter: 'brightness(1.1) contrast(1.05) saturate(0.7) hue-rotate(-10deg)' },
  { name: 'blue-steel', label: 'Blue Steel', filter: 'brightness(0.95) contrast(1.2) saturate(0.8) sepia(5%)' },
  { name: 'winter-cold', label: 'Winter Cold', filter: 'brightness(1.05) contrast(1.0) saturate(0.75) sepia(5%)' },
  { name: 'moody-blue', label: 'Moody Blue', filter: 'brightness(0.95) contrast(1.1) saturate(0.85) sepia(10%)' },
  { name: 'tokyo-night', label: 'Tokyo Night', filter: 'brightness(0.9) contrast(1.2) saturate(1.1) sepia(10%)' },

  // === VINTAGE / FILM ===
  { name: 'vintage', label: 'Jadul', filter: 'sepia(30%) contrast(1.1) brightness(0.95)' },
  { name: 'kodak-chrome', label: 'Kodak Chrome', filter: 'sepia(20%) contrast(1.2) saturate(1.3) brightness(1.05)' },
  { name: 'faded-film', label: 'Faded Film', filter: 'brightness(1.1) contrast(0.9) saturate(0.8) sepia(10%)' },
  { name: 'lofi-vibes', label: 'Lo-Fi', filter: 'contrast(0.9) brightness(1.05) saturate(1.3) sepia(5%)' },
  { name: 'noir-classic', label: 'Noir Classic', filter: 'grayscale(100%) contrast(1.3) brightness(0.9)' },

  // === CINEMATIC / DRAMATIC ===
  { name: 'cinematic', label: 'Sinematik', filter: 'contrast(1.2) brightness(0.9) saturate(0.8)' },
  { name: 'midnight-drama', label: 'Midnight', filter: 'brightness(0.8) contrast(1.3) saturate(0.7) sepia(10%)' },
  { name: 'chrome-noir', label: 'Chrome Noir', filter: 'grayscale(50%) contrast(1.2) brightness(0.95) sepia(5%)' },
  { name: 'noir-cyan', label: 'Cold Noir', filter: 'grayscale(100%) brightness(0.95) contrast(1.15) sepia(5%)' },

  // === SOFT / CUTE / AESTHETIC ===
  { name: 'dreamy-glow', label: 'Dreamy', filter: 'brightness(1.08) blur(0.3px) saturate(1.1)' },
  { name: 'soft-pastel', label: 'Soft Pastel', filter: 'brightness(1.1) saturate(0.8) contrast(0.95)' },
  { name: 'pink-aesthetic', label: 'Pinky', filter: 'sepia(10%) saturate(1.2) contrast(1.02) brightness(1.05)' },
  { name: 'rose-tint', label: 'Rose Tint', filter: 'sepia(15%) saturate(1.3) contrast(1.05) brightness(1.05)' },
  { name: 'candy-pop', label: 'Candy Pop', filter: 'brightness(1.1) saturate(1.5) contrast(1.05)' },
  { name: 'lavender-haze', label: 'Lavender', filter: 'sepia(5%) saturate(1.1) contrast(1.0) brightness(1.08)' },
  { name: 'romantic-blur', label: 'Romantic', filter: 'brightness(1.1) blur(0.2px) saturate(1.15) sepia(5%)' },

  // === FRESH / NATURE ===
  { name: 'emerald-haze', label: 'Emerald', filter: 'saturate(0.7) brightness(1.05) contrast(1.1) sepia(5%)' },
  { name: 'fresh-mint', label: 'Fresh Mint', filter: 'saturate(0.8) brightness(1.1) contrast(1.05) sepia(5%)' },
  { name: 'summer-bright', label: 'Summer', filter: 'brightness(1.15) saturate(1.3) contrast(1.05)' },

  // === BEAUTY & GLOW (Skin Friendly) ===
  { name: 'natural-beauty', label: 'Beauty Natural', filter: 'brightness(1.05) saturate(1.1) contrast(1.02)' },
  { name: 'soft-beauty', label: 'Beauty Soft', filter: 'brightness(1.1) saturate(1.05) contrast(0.95)' },
  { name: 'porcelain', label: 'Porcelain', filter: 'brightness(1.2) saturate(0.9) contrast(1.05) hue-rotate(-5deg)' },
  { name: 'soft-glow', label: 'Soft Glow', filter: 'brightness(1.1) blur(0.4px) saturate(1.1) contrast(0.95)' },
  
  // === LIGHTING & ATMOSPHERE ===
  { name: 'sun-light', label: 'Sunlight', filter: 'sepia(10%) saturate(1.4) brightness(1.1) contrast(1.05)' },
  { name: 'moon-light', label: 'Moonlight', filter: 'hue-rotate(-15deg) brightness(0.9) contrast(1.2) saturate(0.8)' },
  
  // === VIGNETTE (Special handling in renderer) ===
  { name: 'vignette-black', label: 'Vignette Dark', filter: 'none' },
  { name: 'vignette-white', label: 'Vignette Light', filter: 'none' },
  { name: 'light-leak', label: 'Light Leak', filter: 'contrast(1.1) saturate(1.2)' },

  // === SNAPSHOT / PHOTOBOX VIBES ===
  { name: 'studio-white', label: 'Studio White', filter: 'brightness(1.15) contrast(1.1) saturate(0.9)' },
  { name: 'retro-90s', label: 'Retro 90s', filter: 'saturate(1.5) contrast(1.1) sepia(10%)' },
  { name: 'muted-vibes', label: 'Muted', filter: 'saturate(0.6) contrast(1.2) brightness(1.05)' },
  { name: 'insta-film', label: 'Insta Film', filter: 'hue-rotate(10deg) saturate(1.2) contrast(0.9) brightness(1.1)' },
  { name: 'dramatic-bw', label: 'Dramatic BW', filter: 'grayscale(100%) contrast(1.8) brightness(0.9)' },
  { name: 'blue-berry', label: 'Blueberry', filter: 'hue-rotate(-10deg) saturate(1.4) contrast(1.1)' },
  { name: 'japanese-clean', label: 'JP Clean', filter: 'brightness(1.1) contrast(0.9) saturate(1.1) sepia(5%)' },
  { name: 'film-grain', label: 'Film Grain', filter: 'contrast(1.1)' },
];

export const FRAMES: FrameItem[] = [
  // === MINIMAL ===
  { id: 'minimal-white', name: 'Putih Polos', category: 'minimal', src: '', thumbnail: 'bg-white border-neutral-200' },
  { id: 'minimal-black', name: 'Hitam Pekat', category: 'minimal', src: '', thumbnail: 'bg-neutral-900 border-black' },
  { id: 'soft-gray', name: 'Abu Lembut', category: 'minimal', src: '', thumbnail: 'bg-neutral-100 border-neutral-300' },
  { id: 'warm-cream', name: 'Krim Hangat', category: 'minimal', src: '', thumbnail: 'bg-[#faf5ee] border-[#e8dece]' },
  { id: 'slate-modern', name: 'Abu Modern', category: 'minimal', src: '', thumbnail: 'bg-slate-200 border-slate-300' },

  // === CUTE / KAWAII 💖 ===
  { id: 'cute-pink', name: 'Sakura Pink', category: 'cute', src: '', thumbnail: 'bg-pink-100 border-pink-200' },
  { id: 'dotted-pink', name: 'Polkadot Pink', category: 'cute', src: '', thumbnail: 'bg-pink-50 border-pink-100 bg-[radial-gradient(#fbcfe8_4px,transparent_4px)] [background-size:20px_20px]' },
  { id: 'pastel-blue', name: 'Biru Langit', category: 'cute', src: '', thumbnail: 'bg-blue-100 border-blue-200' },
  { id: 'checkered-blue', name: 'Kotak Biru', category: 'cute', src: '', thumbnail: 'bg-blue-50 [background-image:linear-gradient(45deg,#dbeafe_25%,transparent_25%,transparent_75%,#dbeafe_75%,#dbeafe),linear-gradient(45deg,#dbeafe_25%,transparent_25%,transparent_75%,#dbeafe_75%,#dbeafe)] [background-size:20px_20px] [background-position:0_0,10px_10px]' },
  { id: 'lavender', name: 'Lavender', category: 'cute', src: '', thumbnail: 'bg-purple-100 border-purple-200' },
  { id: 'dotted-lavender', name: 'Polkadot Ungu', category: 'cute', src: '', thumbnail: 'bg-purple-50 border-purple-100 bg-[radial-gradient(#c4b5fd_4px,transparent_4px)] [background-size:20px_20px]' },
  { id: 'peach-cream', name: 'Peach Cream', category: 'cute', src: '', thumbnail: 'bg-orange-50 border-orange-200' },
  { id: 'mint-candy', name: 'Mint Candy', category: 'cute', src: '', thumbnail: 'bg-emerald-50 border-emerald-200' },
  { id: 'strawberry-milk', name: 'Strawberry Milk', category: 'cute', src: '', thumbnail: 'bg-rose-50 border-rose-200' },
  { id: 'baby-yellow', name: 'Baby Yellow', category: 'cute', src: '', thumbnail: 'bg-yellow-50 border-yellow-200' },
  { id: 'checkered-pink', name: 'Kotak Pink', category: 'cute', src: '', thumbnail: 'bg-pink-50 [background-image:linear-gradient(45deg,#fce7f3_25%,transparent_25%,transparent_75%,#fce7f3_75%,#fce7f3),linear-gradient(45deg,#fce7f3_25%,transparent_25%,transparent_75%,#fce7f3_75%,#fce7f3)] [background-size:20px_20px] [background-position:0_0,10px_10px]' },
  { id: 'striped-candy', name: 'Garis Candy', category: 'cute', src: '', thumbnail: 'bg-pink-50 [background-image:repeating-linear-gradient(0deg,#fbcfe8_0px,#fbcfe8_2px,transparent_2px,transparent_20px)]' },

  // === COUPLE / ROMANTIC 💑 ===
  { id: 'rose-gold', name: 'Rose Gold', category: 'couple', src: '', thumbnail: 'bg-gradient-to-br from-rose-200 to-amber-200' },
  { id: 'blush-love', name: 'Blush Love', category: 'couple', src: '', thumbnail: 'bg-gradient-to-br from-pink-200 to-rose-300' },
  { id: 'champagne-dream', name: 'Champagne', category: 'couple', src: '', thumbnail: 'bg-gradient-to-br from-amber-100 to-yellow-200' },
  { id: 'valentine-red', name: 'Valentine', category: 'couple', src: '', thumbnail: 'bg-red-50 border-red-200' },
  { id: 'dotted-heart', name: 'Polkadot Cinta', category: 'couple', src: '', thumbnail: 'bg-red-50 border-red-100 bg-[radial-gradient(#fca5a5_4px,transparent_4px)] [background-size:20px_20px]' },
  { id: 'twilight-romance', name: 'Twilight', category: 'couple', src: '', thumbnail: 'bg-gradient-to-br from-purple-300 to-pink-300' },
  { id: 'golden-love', name: 'Golden Love', category: 'couple', src: '', thumbnail: 'bg-gradient-to-br from-yellow-200 to-amber-300' },

  // === MASCULINE / BOLD 🔥 ===
  { id: 'dark-steel', name: 'Dark Steel', category: 'masculine', src: '', thumbnail: 'bg-gradient-to-br from-gray-800 to-gray-900' },
  { id: 'carbon-fiber', name: 'Carbon Fiber', category: 'masculine', src: '', thumbnail: 'bg-neutral-800 border-neutral-700' },
  { id: 'navy-commander', name: 'Navy', category: 'masculine', src: '', thumbnail: 'bg-blue-950 border-blue-900' },
  { id: 'forest-dark', name: 'Forest Dark', category: 'masculine', src: '', thumbnail: 'bg-emerald-950 border-emerald-900' },
  { id: 'crimson-edge', name: 'Crimson Edge', category: 'masculine', src: '', thumbnail: 'bg-gradient-to-br from-red-900 to-red-950' },
  { id: 'smoke-black', name: 'Smoke Black', category: 'masculine', src: '', thumbnail: 'bg-gradient-to-br from-neutral-700 to-neutral-900' },
  { id: 'electric-blue', name: 'Electric Blue', category: 'masculine', src: '', thumbnail: 'bg-gradient-to-br from-blue-800 to-cyan-600' },

  // === GRADIENT & PATTERNS 🎨 ===
  { id: 'sunset-blur', name: 'Sunset Glow', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-orange-300 to-rose-400' },
  { id: 'ocean-deep', name: 'Samudra', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-cyan-400 to-blue-600' },
  { id: 'midnight-neon', name: 'Neon City', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-indigo-900 to-purple-600' },
  { id: 'starry-night', name: 'Bintang Malam', category: 'gradient', src: '', thumbnail: 'bg-indigo-950 border-indigo-900 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:10px_10px]' },
  { id: 'matcha-latte', name: 'Matcha Latte', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-lime-200 to-emerald-400' },
  { id: 'aurora-borealis', name: 'Aurora', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-green-400 via-cyan-400 to-blue-500' },
  { id: 'cotton-candy', name: 'Cotton Candy', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300' },
  { id: 'fire-ember', name: 'Api Bara', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-red-500 via-orange-400 to-yellow-300' },
  { id: 'tropical-vibes', name: 'Tropical', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-yellow-300 via-green-300 to-cyan-400' },
  { id: 'berry-crush', name: 'Berry Crush', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-fuchsia-500 to-purple-700' },
  { id: 'peachy-sunset', name: 'Peach Sunset', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-orange-200 via-rose-200 to-pink-300' },
  { id: 'cosmic-purple', name: 'Cosmic', category: 'gradient', src: '', thumbnail: 'bg-gradient-to-br from-violet-600 via-purple-500 to-fuchsia-400' },

  // === NATURE 🌿 ===
  { id: 'sage-green', name: 'Sage Green', category: 'nature', src: '', thumbnail: 'bg-[#e8ede5] border-[#c5d1be]' },
  { id: 'earth-tone', name: 'Earth Tone', category: 'nature', src: '', thumbnail: 'bg-[#e8ddd0] border-[#c4b5a0]' },
  { id: 'sky-blue', name: 'Sky Blue', category: 'nature', src: '', thumbnail: 'bg-sky-100 border-sky-200' },
  { id: 'sand-beach', name: 'Pantai Pasir', category: 'nature', src: '', thumbnail: 'bg-[#f5e6d3] border-[#d4c4a8]' },
  { id: 'forest-green', name: 'Hutan Hijau', category: 'nature', src: '', thumbnail: 'bg-green-100 border-green-200' },

  // === PARTY / FUN 🎉 ===
  { id: 'neon-party', name: 'Neon Party', category: 'party', src: '', thumbnail: 'bg-black border-[#39ff14]' },
  { id: 'disco-vibes', name: 'Disco', category: 'party', src: '', thumbnail: 'bg-gradient-to-br from-fuchsia-400 via-yellow-300 to-cyan-400' },
  { id: 'confetti-white', name: 'Confetti', category: 'party', src: '', thumbnail: 'bg-white border-neutral-200' },
  { id: 'birthday-splash', name: 'Birthday', category: 'party', src: '', thumbnail: 'bg-gradient-to-br from-pink-300 via-yellow-200 to-blue-300' },

  // === VINTAGE / RETRO 📷 ===
  { id: 'vintage-paper', name: 'Kertas Tua', category: 'vintage', src: '', thumbnail: 'bg-[#fffaf0] border-[#efe5d1]' },
  { id: 'sepia-board', name: 'Klasik Kartu', category: 'vintage', src: '', thumbnail: 'bg-[#dcd0c0] border-[#c19a6b]' },
  { id: 'retro-grid', name: '80s Grid', category: 'retro', src: '', thumbnail: 'bg-[#ff00ff]/10 border-[#ff00ff]' },
  { id: 'retro-orange', name: '70s Retro', category: 'retro', src: '', thumbnail: 'bg-gradient-to-br from-orange-200 to-amber-300' },
  { id: 'film-strip', name: 'Film Strip', category: 'vintage', src: '', thumbnail: 'bg-neutral-800 border-neutral-600' },

  // === POLAROID / MODERN ===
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

/** Urutan langkah wizard studio (berurutan, tidak boleh loncat sembarang). */
export const STUDIO_STEPS = [
  { id: 'layout', label: 'Layout', title: 'Pilih Layout', description: 'Mau berapa foto?' },
  { id: 'source', label: 'Sumber', title: 'Pilih Sumber Foto', description: 'Upload atau kamera?' },
  { id: 'capture', label: 'Isi Foto', title: 'Ambil Foto', description: 'Isi sesuai jumlah slot' },
  { id: 'review', label: 'Review', title: 'Cek & Retake', description: 'Sudah pas belum?' },
  { id: 'style', label: 'Style', title: 'Bingkai & Filter', description: 'Sentuhan akhir' },
] as const;

export const STUDIO_STEP_COUNT = STUDIO_STEPS.length;
