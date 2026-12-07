import {Check, Copy, Download, Eye, EyeOff, Film, Maximize2, Search, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {usePortal} from '../context/PortalContext';
import type {WallpaperItem} from '../types/portal';

const CATEGORY_LABELS: Record<string, {en: string; bn: string}> = {
  all: {en: 'All', bn: 'সবগুলো'},
  anime: {en: 'Anime', bn: 'অ্যানিমে'},
  neon: {en: 'Neon', bn: 'নিয়ন'},
  amoled: {en: 'AMOLED', bn: 'অ্যামোলেড'},
  nature: {en: 'Nature', bn: 'প্রকৃতি'},
  minimal: {en: 'Minimal', bn: 'মিনিমাল'},
};

const KEY_STYLE_LABELS: Record<string, {en: string; bn: string}> = {
  glass_neon: {en: 'Glass Neon', bn: 'গ্লাস নিয়ন'},
  amoled_outline: {en: 'AMOLED Outline', bn: 'অ্যামোলেড আউটলাইন'},
  frosted_soft: {en: 'Frosted Soft', bn: 'ফ্রস্টেড সফট'},
  minimal_matte: {en: 'Minimal Matte', bn: 'মিনিমাল ম্যাট'},
};

const KEYBOARD_ROWS = [
  ['ক', 'খ', 'গ', 'ঘ', 'চ', 'জ', 'ত', 'দ', 'ন', 'ম'],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(20, 24, 38, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function formatDuration(sec: number): string {
  const mins = Math.floor(sec / 60);
  const rem = Math.round(sec % 60)
    .toString()
    .padStart(2, '0');
  return `${mins}:${rem}`;
}

function formatSizeMb(kb: number): string {
  return `${(kb / 1024).toFixed(1)} MB HD`;
}

interface KeyboardOverlayProps {
  wallpaper: WallpaperItem;
  compact?: boolean;
}

function SimulatedKeyboardOverlay({wallpaper, compact = true}: KeyboardOverlayProps) {
  const isOutline = wallpaper.recommendedKeyStyle === 'amoled_outline';
  const isMatte = wallpaper.recommendedKeyStyle === 'minimal_matte';
  const keyBg = isOutline
    ? hexToRgba(wallpaper.keyTintColor, Math.min(wallpaper.recommendedKeyOpacity, 0.25))
    : hexToRgba(wallpaper.keyTintColor, wallpaper.recommendedKeyOpacity);

  return (
    <div
      className={`pointer-events-none absolute inset-0 flex flex-col justify-end transition-opacity duration-200 ${
        compact ? 'p-2.5' : 'p-4 sm:p-5'
      }`}
      style={{backgroundColor: `rgba(4, 7, 15, ${wallpaper.recommendedDimOpacity})`}}
    >
      {/* Suggestion Strip */}
      <div
        className={`mb-1.5 flex items-center justify-between rounded-md px-2.5 py-1 text-[10px] font-medium backdrop-blur-md ${
          compact ? '' : 'sm:text-xs sm:py-1.5'
        }`}
        style={{
          backgroundColor: hexToRgba(wallpaper.keyTintColor, Math.min(wallpaper.recommendedKeyOpacity + 0.16, 0.72)),
          color: wallpaper.keyTextColor,
          border: `1px solid ${hexToRgba(wallpaper.accentColor, 0.35)}`,
        }}
      >
        <span>আমি</span>
        <span style={{color: wallpaper.accentColor}}>বাংলা</span>
        <span>লিখি</span>
      </div>

      {/* Key Rows */}
      <div className="space-y-1">
        {KEYBOARD_ROWS.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className="grid gap-1"
            style={{gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))`}}
          >
            {row.map((keyChar) => (
              <div
                key={keyChar}
                className={`flex items-center justify-center rounded font-mono-num font-semibold ${
                  isMatte ? '' : 'backdrop-blur-md'
                } ${compact ? 'h-5 text-[9px]' : 'h-7 sm:h-9 text-xs'}`}
                style={{
                  backgroundColor: keyBg,
                  color: wallpaper.keyTextColor,
                  border: `1px solid ${
                    isOutline
                      ? hexToRgba(wallpaper.accentColor, 0.72)
                      : hexToRgba(wallpaper.accentColor, 0.32)
                  }`,
                }}
              >
                {keyChar}
              </div>
            ))}
          </div>
        ))}

        {/* Bottom Space Row */}
        <div className="grid grid-cols-12 gap-1">
          <div
            className={`col-span-2 flex items-center justify-center rounded font-mono-num font-semibold backdrop-blur-md ${
              compact ? 'h-5 text-[8px]' : 'h-7 sm:h-9 text-[11px]'
            }`}
            style={{
              backgroundColor: keyBg,
              color: wallpaper.secondaryColor,
              border: `1px solid ${hexToRgba(wallpaper.secondaryColor, 0.4)}`,
            }}
          >
            ?123
          </div>
          <div
            className={`col-span-8 flex items-center justify-center rounded font-semibold backdrop-blur-md ${
              compact ? 'h-5 text-[8px]' : 'h-7 sm:h-9 text-[11px]'
            }`}
            style={{
              backgroundColor: keyBg,
              color: wallpaper.keyTextColor,
              border: `1px solid ${hexToRgba(wallpaper.accentColor, 0.42)}`,
            }}
          >
            EMO Keys · বাংলা
          </div>
          <div
            className={`col-span-2 flex items-center justify-center rounded font-semibold ${
              compact ? 'h-5 text-[9px]' : 'h-7 sm:h-9 text-xs'
            }`}
            style={{
              backgroundColor: hexToRgba(wallpaper.accentColor, 0.28),
              color: wallpaper.keyTextColor,
              border: `1px solid ${hexToRgba(wallpaper.accentColor, 0.75)}`,
            }}
          >
            ↵
          </div>
        </div>
      </div>
    </div>
  );
}

export function WallpapersPage() {
  const {t, wallpapersManifest, wallpapersLoading, wallpapersError} = usePortal();
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [overlayMap, setOverlayMap] = useState<Record<string, boolean>>({});
  const [globalOverlay, setGlobalOverlay] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedItem, setExpandedItem] = useState<WallpaperItem | null>(null);

  const categories = wallpapersManifest?.categories ?? ['all', 'anime', 'neon', 'amoled', 'nature', 'minimal'];
  const wallpapers = wallpapersManifest?.wallpapers ?? [];
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const filtered = wallpapers.filter((wp) => {
    const matchesCat = category === 'all' || wp.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      wp.title.toLowerCase().includes(q) ||
      wp.titleBn.toLowerCase().includes(q) ||
      wp.category.toLowerCase().includes(q) ||
      wp.recommendedKeyStyle.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  useEffect(() => {
    if (!expandedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedItem]);

  const isOverlayOn = (id: string) => (id in overlayMap ? overlayMap[id] : globalOverlay);

  const toggleCardOverlay = (id: string) => {
    setOverlayMap((prev) => ({
      ...prev,
      [id]: !(id in prev ? prev[id] : globalOverlay),
    }));
  };

  const toggleAllOverlays = () => {
    const next = !globalOverlay;
    setGlobalOverlay(next);
    setOverlayMap({});
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <header className="flex flex-col gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#36D1FF]">
            <Film className="h-4 w-4" />
            <span>
              {t(
                `H.264 Looping MP4 · Auto Key Theme Sync · ${wallpapers.length} Live Wallpapers`,
                `H.264 লুপিং MP4 · অটো কী-থিম সিঙ্ক · ${wallpapers.length}টি লাইভ ওয়ালপেপার`
              )}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white [text-wrap:balance]">
            {t('Live Keyboard Video Wallpapers', 'লাইভ কিবোর্ড ভিডিও ওয়ালপেপার')}
          </h1>
          <p className="max-w-2xl text-base text-slate-300">
            {t(
              'Lightweight muted HD video loops built for the EMO Keys Android keyboard. Every wallpaper includes matched key tint, accent glow, and glass opacity presets via /wallpapers.json.',
              'EMO Keys অ্যান্ড্রয়েড কিবোর্ডের জন্য সাউন্ডহীন হালকা HD লুপিং ভিডিও। প্রতিটি ওয়ালপেপারের সাথে অটো-ম্যাচড কী কালার ও গ্লাস অপাসিটি প্রিসেট যুক্ত থাকে।'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleAllOverlays}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#36D1FF] px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-[#62dcff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {globalOverlay ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {globalOverlay
              ? t('Hide All Keyboards', 'সব কিবোর্ড লুকান')
              : t('Preview on Keyboard', 'কিবোর্ডে প্রিভিউ')}
          </button>
          <button
            type="button"
            onClick={() => handleCopy('wallpapers-json', `${origin}/wallpapers.json`)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:border-[#7C5CFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedId === 'wallpapers-json' ? (
              <Check className="h-4 w-4 text-[#22E58A]" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copiedId === 'wallpapers-json'
              ? t('Copied /wallpapers.json', 'কপি হয়েছে')
              : t('Copy /wallpapers.json URL', '/wallpapers.json লিংক কপি')}
          </button>
        </div>
      </header>

      {/* Category Filters & Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Wallpaper categories">
          {categories.map((cat) => {
            const label = CATEGORY_LABELS[cat] ?? {en: cat, bn: cat};
            const count =
              cat === 'all' ? wallpapers.length : wallpapers.filter((w) => w.category === cat).length;
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#7C5CFF] text-white'
                    : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600'
                }`}
              >
                {t(label.en, label.bn)} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Search title, style, or mood...', 'নাম বা স্টাইল খুঁজুন...')}
            className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-[#36D1FF] focus:outline-none"
          />
        </div>
      </div>

      {/* Wallpapers Grid */}
      {wallpapersLoading && !wallpapersManifest ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-80 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/50" />
          ))}
        </div>
      ) : wallpapersError && wallpapers.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-white">
            {t('Unable to load /wallpapers.json', '/wallpapers.json লোড করা যায়নি')}
          </p>
          <p className="mt-2 text-sm text-slate-400">{wallpapersError}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-white">
            {t('No live wallpapers match your filter', 'কোনো ওয়ালপেপার পাওয়া যায়নি')}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="mt-4 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-[#36D1FF] cursor-pointer"
          >
            {t('Reset filters', 'ফিল্টার রিসেট করুন')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((wp) => {
            const showOverlay = isOverlayOn(wp.id);
            const catInfo = CATEGORY_LABELS[wp.category] ?? {en: wp.category, bn: wp.category};
            const styleInfo = KEY_STYLE_LABELS[wp.recommendedKeyStyle] ?? {
              en: wp.recommendedKeyStyle,
              bn: wp.recommendedKeyStyle,
            };

            return (
              <article
                key={wp.id}
                className="glass-panel overflow-hidden rounded-2xl flex flex-col justify-between"
              >
                {/* 16:9 Looping Video + Optional Glass Keyboard Overlay */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#060912]">
                  <video
                    src={wp.videoUrl}
                    poster={wp.thumbnailUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />

                  {showOverlay && <SimulatedKeyboardOverlay wallpaper={wp} compact />}

                  {/* Top-Right Expand Button */}
                  <button
                    type="button"
                    onClick={() => setExpandedItem(wp)}
                    aria-label={t(`Expand ${wp.title}`, `${wp.titleBn} বড় করে দেখুন`)}
                    className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950/75 text-slate-200 backdrop-blur-md hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Details & Actions */}
                <div className="p-5 space-y-4">
                  <div>
                    {/* Clean unboxed metadata line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-semibold text-[#36D1FF]">{t(catInfo.en, catInfo.bn)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{formatSizeMb(wp.fileSizeKb)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{formatDuration(wp.durationSec)}</span>
                      {wp.isNew && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#22E58A]">{t('New', 'নতুন')}</span>
                        </>
                      )}
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-3">
                      <h2 className="font-display text-lg font-bold text-white truncate">
                        {t(wp.title, wp.titleBn)}
                      </h2>
                      {/* Suggested Color Swatch Dots */}
                      <div
                        className="flex items-center gap-1.5 shrink-0"
                        title={`${wp.accentColor} / ${wp.secondaryColor}`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/30"
                          style={{backgroundColor: wp.accentColor}}
                          aria-label={`Accent ${wp.accentColor}`}
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/30"
                          style={{backgroundColor: wp.secondaryColor}}
                          aria-label={`Secondary ${wp.secondaryColor}`}
                        />
                      </div>
                    </div>

                    <p className="mt-1 text-xs text-slate-400">
                      {t(
                        `${styleInfo.en} · Key opacity ${Math.round(wp.recommendedKeyOpacity * 100)}%`,
                        `${styleInfo.bn} · কী অপাসিটি ${Math.round(wp.recommendedKeyOpacity * 100)}%`
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => toggleCardOverlay(wp.id)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        showOverlay
                          ? 'bg-[#7C5CFF] text-white'
                          : 'border border-slate-700 bg-slate-900 text-slate-200 hover:border-[#36D1FF]'
                      }`}
                    >
                      {showOverlay ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {showOverlay
                        ? t('Hide Keyboard', 'কিবোর্ড লুকান')
                        : t('Preview on Keyboard', 'কিবোর্ডে প্রিভিউ')}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `link-${wp.id}`,
                          `${origin || wallpapersManifest?.baseUrl || 'https://www.naxxivo.online'}${wp.videoUrl}`
                        )
                      }
                      className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-[#36D1FF] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === `link-${wp.id}` ? (
                        <Check className="h-3.5 w-3.5 text-[#22E58A]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === `link-${wp.id}` ? t('Copied', 'কপি') : t('Direct Link', 'ডাইরেক্ট লিংক')}
                    </button>

                    <a
                      href={wp.videoUrl}
                      download={`${wp.id}.mp4`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-white hover:bg-[#36D1FF] hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {t('Save MP4', 'MP4')}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Expanded Lightbox Modal */}
      {expandedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={expandedItem.title}
          onClick={() => setExpandedItem(null)}
        >
          <div
            className="glass-panel w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full bg-[#050811]">
              <video
                src={expandedItem.videoUrl}
                poster={expandedItem.thumbnailUrl}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
              {isOverlayOn(expandedItem.id) && (
                <SimulatedKeyboardOverlay wallpaper={expandedItem} compact={false} />
              )}
              <button
                type="button"
                onClick={() => setExpandedItem(null)}
                aria-label={t('Close preview', 'বন্ধ করুন')}
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950/80 text-white hover:bg-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  {t(expandedItem.title, expandedItem.titleBn)}
                </h2>
                <p className="mt-1 font-mono-num text-xs text-slate-400">
                  {formatSizeMb(expandedItem.fileSizeKb)} · {formatDuration(expandedItem.durationSec)} ·{' '}
                  {expandedItem.accentColor} / {expandedItem.secondaryColor} ·{' '}
                  {expandedItem.recommendedKeyStyle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleCardOverlay(expandedItem.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#36D1FF] whitespace-nowrap cursor-pointer"
                >
                  {isOverlayOn(expandedItem.id) ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                  {isOverlayOn(expandedItem.id)
                    ? t('Hide Keyboard', 'কিবোর্ড লুকান')
                    : t('Preview on Keyboard', 'কিবোর্ডে প্রিভিউ')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `modal-${expandedItem.id}`,
                      `${origin || wallpapersManifest?.baseUrl || 'https://www.naxxivo.online'}${expandedItem.videoUrl}`
                    )
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#7C5CFF] whitespace-nowrap cursor-pointer"
                >
                  {copiedId === `modal-${expandedItem.id}` ? (
                    <Check className="h-4 w-4 text-[#22E58A]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copiedId === `modal-${expandedItem.id}`
                    ? t('Copied Link', 'কপি হয়েছে')
                    : t('Copy Direct Link', 'ডাইরেক্ট লিংক কপি')}
                </button>
                <a
                  href={expandedItem.videoUrl}
                  download={`${expandedItem.id}.mp4`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#36D1FF] px-4 py-2 text-xs font-bold text-slate-950 hover:bg-[#62dcff] whitespace-nowrap"
                >
                  <Download className="h-4 w-4" />
                  {t('Download MP4', 'MP4 ডাউনলোড')}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
