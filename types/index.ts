export interface ImageItem {
  id: string;
  src: string;        // object URL or data URL
  file?: File;
  name: string;
  cropOffsetX?: number;
  cropOffsetY?: number;
  cropZoom?: number;
}

export interface TextItem {
  id: string;
  content: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  x: number;
  y: number;
  opacity?: number;
  width?: number;
}

export interface StickerItem {
  id: string;
  emoji: string;      // emoji character or path to SVG
  x: number;
  y: number;
  size: number;
}

export interface FrameItem {
  id: string;
  name: string;
  category: FrameCategory;
  src: string;         // path to PNG in /public/frames/
  thumbnail: string;
  /** Data frame katalog (renderer prosedural). */
  catalog?: CatalogFrameData;
  /** Frame warna custom (user pilih warna sendiri). */
  customColor?: string;
  /** Latar gelap (untuk auto-contrast watermark). */
  isDark?: boolean;
}

/** Data satu frame dari katalog prosedural. */
export interface CatalogFrameData {
  category: number;
  name: string;
  c1: string;
  c2: string;
  pattern: string;
  patternColor: string;
  shape: string;
  slots: number;
  borderColor: string;
  textColor: string;
  title: string;
  decorations: string;
  font: 'h' | 's' | 'm';
}

export type LayoutType = '1-photo' | '2-photo' | '3-photo' | '4-photo' | '6-photo-strip' | 'grid-2x2' | 'grid-2x3' | 'grid-3x2' | 'wide-strip-3';

/** Sumber foto untuk sesi studio. Satu jenis per sesi. */
export type CaptureSource = 'upload' | 'camera';

/** Tahapan wizard studio, berurutan. */
export type StudioStep = 'layout' | 'source' | 'capture' | 'review' | 'style';

export type FrameCategory =
  | 'minimal'
  | 'cute'
  | 'vintage'
  | 'modern'
  | 'retro'
  | 'seasonal'
  | 'gradient'
  | 'polaroid'
  | 'couple'
  | 'masculine'
  | 'nature'
  | 'party';

export type FilterName =
  | 'none'
  | 'grayscale'
  | 'sepia'
  | 'brightness'
  | 'contrast'
  | 'saturation'
  | 'vintage'
  | 'warm-tone'
  | 'cool-tone'
  | 'cinematic'
  | 'black-and-white'
  | 'blur'
  | 'vignette'
  | 'dreamy-glow'
  | 'moody-blue'
  | 'kodak-chrome'
  | 'noir-cyan'
  | 'soft-pastel'
  | 'high-key'
  | 'pink-aesthetic'
  | 'lofi-vibes'
  | 'emerald-haze'
  | 'golden-hour'
  | 'faded-film'
  | 'tokyo-night'
  | 'rose-tint'
  | 'arctic-frost'
  | 'autumn-warm'
  | 'chrome-noir'
  | 'candy-pop'
  | 'deep-mocha'
  | 'lavender-haze'
  | 'sunset-kiss'
  | 'midnight-drama'
  | 'fresh-mint'
  | 'peach-glow'
  | 'blue-steel'
  | 'noir-classic'
  | 'summer-bright'
  | 'winter-cold'
  | 'romantic-blur'
  | 'soft-beauty'
  | 'porcelain'
  | 'sun-light'
  | 'moon-light'
  | 'vignette-black'
  | 'vignette-white'
  | 'soft-glow'
  | 'light-leak'
  | 'natural-beauty'
  | 'studio-white'
  | 'retro-90s'
  | 'muted-vibes'
  | 'insta-film'
  | 'dramatic-bw'
  | 'blue-berry'
  | 'japanese-clean'
  | 'film-grain';
