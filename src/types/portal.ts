export type Lang = 'en' | 'bn';

export interface FeedBanner {
  id: string;
  category: string;
  badge?: string;
  title: string;
  titleBn?: string;
  subtitle: string;
  subtitleBn?: string;
  ctaLabel: string;
  ctaLabelBn?: string;
  url: string;
}

export interface FeedItem {
  id: string;
  revision: number;
  category: 'update' | 'feature' | 'news' | 'other' | string;
  versionTag?: string;
  isPinned?: boolean;
  publishedAt: string;
  url: string;
  title: string;
  titleBn?: string;
  summary: string;
  summaryBn?: string;
}

export interface FeedData {
  siteName: string;
  feedRevision: number;
  updatedAt: string;
  latestBanner?: FeedBanner;
  items: FeedItem[];
}

export interface StickerItem {
  id: string;
  captionText: string;
  titleBn: string;
  badgeEmoji: string;
  fallbackText: string;
  imageUrl: string;
  webpUrl: string;
  format: string;
  sizePx: number;
  transparent: boolean;
  character?: string;
}

export interface StickerPack {
  packId: string;
  titleEn: string;
  titleBn: string;
  icon: string;
  stickers: StickerItem[];
}

export interface StickersManifest {
  packVersion: number;
  packs: StickerPack[];
}

export interface EmoCharacterTheme {
  id: string;
  name: string;
  nameBn: string;
  primary: string;
  accent: string;
  particle: string;
  traitEn: string;
  traitBn: string;
  favoriteProp: string;
}

export interface WallpaperItem {
  id: string;
  title: string;
  titleBn: string;
  category: 'anime' | 'neon' | 'amoled' | 'nature' | 'minimal' | string;
  videoUrl: string;
  thumbnailUrl: string;
  durationSec: number;
  fileSizeKb: number;
  accentColor: string;
  secondaryColor: string;
  keyTintColor: string;
  keyTextColor: string;
  recommendedKeyStyle: string;
  recommendedKeyOpacity: number;
  recommendedDimOpacity: number;
  isNew?: boolean;
}

export interface WallpapersManifest {
  schemaVersion: number;
  updatedAt: string;
  baseUrl: string;
  categories: string[];
  wallpapers: WallpaperItem[];
}

export interface PhotoWallpaperItem {
  id: string;
  title: string;
  titleBn: string;
  category: 'dark_art' | 'anime' | 'scenic' | 'amoled' | 'minimal' | string;
  imageUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  fileSizeKb: number;
  accentColor: string;
  secondaryColor: string;
  keyTintColor: string;
  keyTextColor: string;
  recommendedKeyStyle: string;
  recommendedKeyOpacity: number;
  recommendedDimOpacity: number;
  focusPosition?: 'top' | 'center' | 'bottom';
  isNew?: boolean;
}

export interface PhotoWallpapersManifest {
  schemaVersion: number;
  updatedAt: string;
  baseUrl: string;
  uploadFolder?: string;
  categories: string[];
  photos: PhotoWallpaperItem[];
}

