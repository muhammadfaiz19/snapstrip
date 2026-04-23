export interface ImageItem {
  id: string;
  src: string;        // object URL or data URL
  file?: File;
  name: string;
}

export interface TextItem {
  id: string;
  content: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  x: number;
  y: number;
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
}

export type LayoutType = '2-photo' | '3-photo' | '4-photo';

export type FrameCategory =
  | 'minimal'
  | 'cute'
  | 'vintage'
  | 'birthday'
  | 'wedding'
  | 'kawaii'
  | 'polaroid';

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
  | 'dreamy-glow';
