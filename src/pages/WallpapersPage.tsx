import {Check, Copy, Download, Eye, EyeOff, Film, Maximize2, RotateCcw, Search, X} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {KeyEffectsCanvas, type KeyTapPulse} from '../components/KeyEffectsCanvas';
import {usePortal} from '../context/PortalContext';
import {
  type LanguageMode,
  type PanelMode,
  type KeySpec,
  resolveKeyboardRows,
} from '../data/keyboardLayout';
import {convertPhonetic} from '../data/keyboardPhonetic';
import {getSuggestions} from '../data/keyboardSuggestions';
import {LIVE_KEY_PRESETS} from '../data/keyboardThemes';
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
  threed: {en: '3D Key', bn: '৩ডি কী'},
  neon: {en: 'Neon', bn: 'নিয়ন'},
  transparent: {en: 'Clear', bn: 'স্বচ্ছ'},
};

type PresetKey = keyof typeof LIVE_KEY_PRESETS;

function defaultPresetForWallpaper(wp: WallpaperItem): PresetKey {
  if (wp.recommendedKeyStyle === 'amoled_outline' || wp.recommendedKeyStyle === 'neon') {
    return 'neon';
  }
  if (wp.recommendedKeyStyle === 'minimal_matte' || wp.recommendedKeyStyle === 'transparent') {
    return 'transparent';
  }
  if (wp.recommendedKeyStyle === 'threed') {
    return 'threed';
  }
  return 'glass_neon';
}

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

const LANG_ORDER: LanguageMode[] = ['avro', 'probhat', 'english'];

function InteractiveOriginalKeyboardOverlay({wallpaper, compact = true}: KeyboardOverlayProps) {
  const {t} = usePortal();
  const [langMode, setLangMode] = useState<LanguageMode>('avro');
  const [panelMode, setPanelMode] = useState<PanelMode>('letters');
  const [presetKey, setPresetKey] = useState<PresetKey>(() => defaultPresetForWallpaper(wallpaper));
  const [committed, setCommitted] = useState('');
  const [buf, setBuf] = useState('');
  const [shiftOn, setShiftOn] = useState(false);
  const [pressedKeyId, setPressedKeyId] = useState<string | null>(null);
  const [hintToast, setHintToast] = useState<string | null>(null);
  const [tapPulse, setTapPulse] = useState<KeyTapPulse | null>(null);

  const timerRef = useRef<number | null>(null);
  const rowsWrapRef = useRef<HTMLDivElement | null>(null);
  const tapIdRef = useRef(1);

  useEffect(() => {
    setPresetKey(defaultPresetForWallpaper(wallpaper));
  }, [wallpaper]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const flashHint = (msg: string) => {
    setHintToast(msg);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setHintToast(null), 1300);
  };

  const isBangla = langMode !== 'english';
  const rows = useMemo(
    () =>
      resolveKeyboardRows({
        languageMode: langMode,
        panel: panelMode,
        numberRow: false,
        bnDigits: true,
      }),
    [langMode, panelMode]
  );

  const preview = langMode === 'avro' ? convertPhonetic(buf) : buf;
  const typedText = committed + preview;
  const suggestions = useMemo(() => getSuggestions(buf, isBangla), [buf, isBangla]);

  const emitTapFx = (el: HTMLElement | null, isAccent: boolean) => {
    if (!el || !rowsWrapRef.current) return;
    const cr = rowsWrapRef.current.getBoundingClientRect();
    const kr = el.getBoundingClientRect();
    if (cr.width <= 0 || cr.height <= 0) return;
    setTapPulse({
      id: tapIdRef.current++,
      xRatio: (kr.left - cr.left) / cr.width,
      yRatio: (kr.top - cr.top) / cr.height,
      wRatio: kr.width / cr.width,
      hRatio: kr.height / cr.height,
      isAccent,
    });
  };

  const commitWord = (trailing: string) => {
    setCommitted((c) => c + (langMode === 'avro' ? convertPhonetic(buf) : buf) + trailing);
    setBuf('');
  };

  const handleKeyPress = (key: KeySpec, el: HTMLElement | null) => {
    emitTapFx(el, key.type === 'enter' || (key.type === 'shift' && shiftOn));
    switch (key.type) {
      case 'shift':
        setShiftOn((v) => !v);
        return;
      case 'backspace':
        if (buf.length > 0) setBuf((b) => b.slice(0, -1));
        else setCommitted((c) => c.slice(0, -1));
        return;
      case 'space':
        commitWord(' ');
        return;
      case 'enter':
        commitWord(' ');
        flashHint(t('Sent line ✓', 'লাইনে পাঠানো হয়েছে ✓'));
        return;
      case 'lang': {
        if (buf.length > 0) commitWord('');
        const next = LANG_ORDER[(LANG_ORDER.indexOf(langMode) + 1) % LANG_ORDER.length];
        setLangMode(next);
        setPanelMode('letters');
        setShiftOn(false);
        flashHint(
          next === 'avro'
            ? 'অভ্র ফনেটিক'
            : next === 'probhat'
              ? 'বাংলা (প্রভাত)'
              : 'English'
        );
        return;
      }
      case 'symbols':
        setPanelMode('symbols');
        setShiftOn(false);
        return;
      case 'symbols2':
        setPanelMode('symbols2');
        setShiftOn(false);
        return;
      case 'abc':
        setPanelMode('letters');
        setShiftOn(false);
        return;
      case 'emoji':
        flashHint('🙂 ' + t('Sticker Studio has 30 stickers', 'স্টিকার স্টুডিওতে ৩০টি স্টিকার'));
        return;
      case 'mic':
        flashHint('🎤 ' + t('Jarvis voice ready', 'জার্ভিস ভয়েস'));
        return;
      default: {
        const raw = shiftOn ? key.shiftLabel ?? key.label.toUpperCase() : key.label;
        if (langMode === 'avro' && /^[a-zA-Z]$/.test(raw)) {
          setBuf((b) => b + raw);
          if (shiftOn) setShiftOn(false);
          return;
        }
        if (langMode === 'probhat' && /[\u0980-\u09FF]/.test(raw)) {
          setBuf((b) => b + raw);
          if (shiftOn) setShiftOn(false);
          return;
        }
        commitWord(shiftOn && langMode === 'english' ? raw.toUpperCase() : raw);
        if (shiftOn) setShiftOn(false);
      }
    }
  };

  const preset = LIVE_KEY_PRESETS[presetKey];
  const baseOpacity =
    presetKey === defaultPresetForWallpaper(wallpaper)
      ? Math.max(0.18, wallpaper.recommendedKeyOpacity)
      : preset.keyAlpha;

  const isNeon = presetKey === 'neon';
  const isClear = presetKey === 'transparent';
  const is3D = presetKey === 'threed';

  const charBg = hexToRgba(wallpaper.keyTintColor, isClear ? 0.22 : baseOpacity);
  const fnBg = hexToRgba(wallpaper.keyTintColor, isClear ? 0.30 : Math.min(baseOpacity + 0.16, 0.82));
  const borderColor = isNeon
    ? hexToRgba(wallpaper.accentColor, 0.82)
    : isClear
      ? 'rgba(255,255,255,0.42)'
      : hexToRgba(wallpaper.accentColor, 0.35);

  return (
    <div
      className={`absolute inset-0 flex flex-col justify-end transition-opacity duration-200 ${
        compact ? 'p-2' : 'p-4 sm:p-5'
      }`}
      style={{
        background: `linear-gradient(to bottom, rgba(6,5,14,${Math.max(preset.dimAlpha * 0.35, 0.06)}) 0%, rgba(6,5,14,${Math.min(preset.dimAlpha + 0.34, 0.72)}) 100%)`,
      }}
    >
      {hintToast && (
        <div
          className="mb-1 self-center rounded-md px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-md"
          style={{
            backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.92),
            color: wallpaper.keyTextColor,
            border: `1px solid ${wallpaper.accentColor}`,
          }}
        >
          {hintToast}
        </div>
      )}

      {/* Top Output & LiveKeyPreset Selector Strip */}
      <div
        className={`mb-1 flex items-center justify-between gap-2 rounded-md px-2 backdrop-blur-md ${
          compact ? 'py-1 text-[10px]' : 'py-1.5 px-3 text-xs sm:text-sm'
        }`}
        style={{
          backgroundColor: hexToRgba(wallpaper.keyTintColor, Math.min(baseOpacity + 0.25, 0.86)),
          color: wallpaper.keyTextColor,
          border: `1px solid ${hexToRgba(wallpaper.accentColor, 0.42)}`,
        }}
      >
        <div className="min-w-0 flex-1 truncate font-medium flex items-center gap-1.5">
          {typedText ? (
            <>
              <span className="truncate">{committed}</span>
              {preview && (
                <span
                  className="rounded px-1 font-semibold underline decoration-dotted shrink-0"
                  style={{color: wallpaper.accentColor}}
                >
                  {preview}
                </span>
              )}
            </>
          ) : (
            <span className="opacity-75 truncate">
              {isBangla ? t('Tap keys to type বাংলা…', 'এখানে বাংলা টাইপ করে দেখুন…') : 'Tap keys to type English…'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {!compact && (
            <div className="hidden sm:flex items-center gap-1 mr-1">
              {(Object.keys(LIVE_KEY_PRESETS) as PresetKey[]).map((pk) => (
                <button
                  key={pk}
                  type="button"
                  onClick={() => setPresetKey(pk)}
                  className="rounded px-1.5 py-0.5 text-[10px] font-bold transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      presetKey === pk ? wallpaper.accentColor : 'rgba(255,255,255,0.08)',
                    color: presetKey === pk ? '#090612' : wallpaper.keyTextColor,
                  }}
                >
                  {t(LIVE_KEY_PRESETS[pk].label, LIVE_KEY_PRESETS[pk].labelBn)}
                </button>
              ))}
            </div>
          )}
          <span
            className="font-mono-num text-[9px] sm:text-[10px] font-bold uppercase"
            style={{color: wallpaper.secondaryColor}}
          >
            {langMode === 'avro' ? 'অভ্র' : langMode === 'probhat' ? 'প্রভাত' : 'EN'}
          </span>
          {typedText && (
            <button
              type="button"
              onClick={() => {
                setCommitted('');
                setBuf('');
              }}
              aria-label={t('Clear typed preview', 'লেখা মুছুন')}
              className="rounded p-0.5 opacity-80 hover:opacity-100 cursor-pointer"
              style={{color: wallpaper.keyTextColor}}
            >
              <RotateCcw className={compact ? 'h-2.5 w-2.5' : 'h-3.5 w-3.5'} />
            </button>
          )}
        </div>
      </div>

      {/* Suggestion Pills Strip (when expanded or typing) */}
      {(!compact || buf.length > 0) && (
        <div className="mb-1 flex items-center gap-1 overflow-x-auto no-scrollbar">
          {suggestions.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => {
                setCommitted((c) => (c ? `${c.trimEnd()} ` : '') + w + ' ');
                setBuf('');
              }}
              className={`rounded-md px-2 font-semibold backdrop-blur-md whitespace-nowrap cursor-pointer ${
                compact ? 'py-0.5 text-[9.5px]' : 'py-1 text-[11px]'
              }`}
              style={{
                backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.72),
                color: wallpaper.keyTextColor,
                border: `1px solid ${hexToRgba(wallpaper.accentColor, 0.35)}`,
              }}
            >
              {w}
            </button>
          ))}
        </div>
      )}

      {/* Original Layout Rows + Live KeyEffectsCanvas */}
      <div
        ref={rowsWrapRef}
        className={`relative ${compact ? 'space-y-[2.5px]' : 'space-y-1.5'}`}
      >
        <KeyEffectsCanvas
          kind={isNeon ? 'neon_pulse' : 'ripple'}
          accentColor={wallpaper.accentColor}
          intensity="normal"
          pulse={tapPulse}
        />

        {rows.map((row, rowIdx) => (
          <div key={rowIdx} className={`relative z-10 flex ${compact ? 'gap-[2.5px]' : 'gap-1 sm:gap-1.5'}`}>
            {row.keys.map((k, ki) => {
              if (k.spacer) {
                return <div key={ki} style={{flex: k.weight}} />;
              }
              const keyId = `${rowIdx}-${ki}`;
              const isChar = !k.type || k.type === 'char';
              const isFn = !isChar && k.type !== 'space';
              const isShiftActive = k.type === 'shift' && shiftOn;
              const isEnter = k.type === 'enter';
              const label =
                k.type === 'shift'
                  ? '⇧'
                  : k.type === 'backspace'
                    ? '⌫'
                    : isChar && shiftOn
                      ? k.shiftLabel ?? k.label.toUpperCase()
                      : k.label;
              const altText = !compact && isChar && !(shiftOn && k.shiftLabel) ? k.alt : undefined;
              const isPressed = pressedKeyId === keyId;

              return (
                <button
                  key={ki}
                  type="button"
                  onPointerDown={() => setPressedKeyId(keyId)}
                  onPointerLeave={() => setPressedKeyId(null)}
                  onClick={(e) => {
                    setPressedKeyId(null);
                    handleKeyPress(k, e.currentTarget);
                  }}
                  className={`relative flex items-center justify-center rounded font-medium select-none transition-transform active:scale-95 cursor-pointer ${
                    isClear ? '' : 'backdrop-blur-md'
                  } ${
                    compact
                      ? rows.length >= 5
                        ? 'h-[17px] text-[8.5px]'
                        : 'h-[20px] text-[9.5px]'
                      : rows.length >= 5
                        ? 'h-6 sm:h-8 text-[11px] sm:text-xs'
                        : 'h-7 sm:h-9 text-xs sm:text-sm'
                  }`}
                  style={{
                    flex: k.weight,
                    backgroundColor:
                      isShiftActive || isEnter
                        ? hexToRgba(wallpaper.accentColor, 0.48)
                        : isFn
                          ? fnBg
                          : charBg,
                    color: wallpaper.keyTextColor,
                    border: `${isNeon ? '1.4px' : '1px'} solid ${isEnter ? wallpaper.accentColor : borderColor}`,
                    boxShadow: isNeon
                      ? `0 0 7px ${hexToRgba(wallpaper.accentColor, 0.35)}`
                      : is3D
                        ? `0 2.5px 0 ${hexToRgba('#000000', 0.45)}`
                        : undefined,
                    borderRadius: `${preset.radius}px`,
                  }}
                >
                  {altText && (
                    <span
                      className="pointer-events-none absolute right-1 top-0.5 text-[7.5px] opacity-75"
                      style={{color: wallpaper.keyTextColor}}
                    >
                      {altText}
                    </span>
                  )}
                  <span className={altText ? 'pt-1' : undefined}>{label}</span>

                  {isPressed && isChar && (
                    <span
                      className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-30 flex h-8 min-w-[28px] items-center justify-center rounded-lg px-2 text-sm font-bold shadow-lg"
                      style={{
                        backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.96),
                        color: wallpaper.keyTextColor,
                        border: `1px solid ${wallpaper.accentColor}`,
                      }}
                    >
                      {label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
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
      <header className="flex flex-col gap-6 border-b border-purple-200/80 dark:border-purple-900/50 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
            <Film className="h-4 w-4" />
            <span>
              {t(
                `H.264 Looping MP4 · Cloned Android Layout & KeyEffects · ${wallpapers.length} Wallpapers`,
                `H.264 লুপিং MP4 · অরিজিনাল কিবোর্ড লেআউট ও কী-ইফেক্ট · ${wallpapers.length}টি ওয়ালপেপার`
              )}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white [text-wrap:balance]">
            {t('Live Keyboard Video Wallpapers', 'লাইভ কিবোর্ড ভিডিও ওয়ালপেপার')}
          </h1>
          <p className="max-w-2xl text-base text-[#4A3D6B] dark:text-slate-300">
            {t(
              'Tap keys directly on any muted HD video loop to test Avro Phonetic, Probhat Bangla, English, ?123 symbols, and Android LiveKeyPresets (Glass, 3D, Neon, Clear).',
              'যেকোনো ভিডিওর ওপর সরাসরি অভ্র ফনেটিক, প্রভাত বাংলা, ইংরেজি, ?১২৩ চিহ্ন এবং ৪টি অরিজিনাল লাইভ-কী স্টাইল (Glass, 3D, Neon, Clear) টেস্ট করুন।'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleAllOverlays}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {globalOverlay ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {globalOverlay
              ? t('Hide All Keyboards', 'সব কিবোর্ড লুকান')
              : t('Preview on Keyboard', 'কিবোর্ডে প্রিভিউ')}
          </button>
          <button
            type="button"
            onClick={() => handleCopy('wallpapers-json', `${origin}/wallpapers.json`)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#36D1FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedId === 'wallpapers-json' ? (
              <Check className="h-4 w-4 text-[#059669] dark:text-[#22E58A]" />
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
                    ? 'bg-[#7C3AED] text-white dark:bg-[#7C5CFF]'
                    : 'border border-purple-200 bg-white/90 text-[#4A3D6B] hover:border-[#7C3AED] dark:border-purple-900/60 dark:bg-[#17122B] dark:text-slate-300 dark:hover:border-slate-500'
                }`}
              >
                {t(label.en, label.bn)} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E608F] dark:text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Search title, style, or mood...', 'নাম বা স্টাইল খুঁজুন...')}
            className="w-full rounded-lg border border-purple-200 bg-white py-2 pl-9 pr-3 text-sm text-[#1A1033] placeholder:text-[#7E6FA1] focus:border-[#7C3AED] focus:outline-none dark:border-purple-900/60 dark:bg-[#17122B] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#36D1FF]"
          />
        </div>
      </div>

      {/* Wallpapers Grid */}
      {wallpapersLoading && !wallpapersManifest ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-80 animate-pulse rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white/70 dark:bg-[#141026]/60"
            />
          ))}
        </div>
      ) : wallpapersError && wallpapers.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-[#1A1033] dark:text-white">
            {t('Unable to load /wallpapers.json', '/wallpapers.json লোড করা যায়নি')}
          </p>
          <p className="mt-2 text-sm text-[#524670] dark:text-slate-400">{wallpapersError}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-[#1A1033] dark:text-white">
            {t('No live wallpapers match your filter', 'কোনো ওয়ালপেপার পাওয়া যায়নি')}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="mt-4 rounded-lg border border-purple-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF] cursor-pointer"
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
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0714]">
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

                  {showOverlay && <InteractiveOriginalKeyboardOverlay wallpaper={wp} compact />}

                  <button
                    type="button"
                    onClick={() => setExpandedItem(wp)}
                    aria-label={t(`Expand ${wp.title}`, `${wp.titleBn} বড় করে দেখুন`)}
                    className="absolute right-2.5 top-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950/75 text-slate-100 backdrop-blur-md hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#524670] dark:text-slate-400">
                      <span className="font-semibold text-[#6D28D9] dark:text-[#36D1FF]">{t(catInfo.en, catInfo.bn)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{formatSizeMb(wp.fileSizeKb)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{formatDuration(wp.durationSec)}</span>
                      {wp.isNew && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#059669] dark:text-[#22E58A]">{t('New', 'নতুন')}</span>
                        </>
                      )}
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-3">
                      <h2 className="font-display text-lg font-bold text-[#1A1033] dark:text-white truncate">
                        {t(wp.title, wp.titleBn)}
                      </h2>
                      <div
                        className="flex items-center gap-1.5 shrink-0"
                        title={`${wp.accentColor} / ${wp.secondaryColor}`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-purple-300/60 dark:border-white/30"
                          style={{backgroundColor: wp.accentColor}}
                          aria-label={`Accent ${wp.accentColor}`}
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-purple-300/60 dark:border-white/30"
                          style={{backgroundColor: wp.secondaryColor}}
                          aria-label={`Secondary ${wp.secondaryColor}`}
                        />
                      </div>
                    </div>

                    <p className="mt-1 text-xs text-[#524670] dark:text-slate-400">
                      {t(
                        `${styleInfo.en} · Key opacity ${Math.round(wp.recommendedKeyOpacity * 100)}%`,
                        `${styleInfo.bn} · কী অপাসিটি ${Math.round(wp.recommendedKeyOpacity * 100)}%`
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-purple-200/70 dark:border-purple-900/50">
                    <button
                      type="button"
                      onClick={() => toggleCardOverlay(wp.id)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        showOverlay
                          ? 'bg-[#7C3AED] text-white dark:bg-[#7C5CFF]'
                          : 'border border-purple-200 bg-white text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-slate-200 dark:hover:border-[#36D1FF]'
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
                      className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3 py-2 text-xs font-medium text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-slate-200 dark:hover:border-[#36D1FF] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === `link-${wp.id}` ? (
                        <Check className="h-3.5 w-3.5 text-[#059669] dark:text-[#22E58A]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === `link-${wp.id}` ? t('Copied', 'কপি') : t('Direct Link', 'ডাইরেক্ট লিংক')}
                    </button>

                    <a
                      href={wp.videoUrl}
                      download={`${wp.id}.mp4`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#EFEAFF] px-3 py-2 text-xs font-semibold text-[#4C1D95] hover:bg-[#7C3AED] hover:text-white dark:bg-[#1E1736] dark:text-white dark:hover:bg-[#36D1FF] dark:hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140D26]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={expandedItem.title}
          onClick={() => setExpandedItem(null)}
        >
          <div
            className="glass-panel w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] sm:aspect-video w-full bg-[#06040D]">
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
                <InteractiveOriginalKeyboardOverlay wallpaper={expandedItem} compact={false} />
              )}
              <button
                type="button"
                onClick={() => setExpandedItem(null)}
                aria-label={t('Close preview', 'বন্ধ করুন')}
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950/80 text-white hover:bg-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-[#1A1033] dark:text-white">
                  {t(expandedItem.title, expandedItem.titleBn)}
                </h2>
                <p className="mt-1 font-mono-num text-xs text-[#524670] dark:text-slate-400">
                  {formatSizeMb(expandedItem.fileSizeKb)} · {formatDuration(expandedItem.durationSec)} ·{' '}
                  {expandedItem.accentColor} / {expandedItem.secondaryColor} ·{' '}
                  {expandedItem.recommendedKeyStyle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleCardOverlay(expandedItem.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#36D1FF] whitespace-nowrap cursor-pointer"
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
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#7C5CFF] whitespace-nowrap cursor-pointer"
                >
                  {copiedId === `modal-${expandedItem.id}` ? (
                    <Check className="h-4 w-4 text-[#059669] dark:text-[#22E58A]" />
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
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff] whitespace-nowrap"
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
