import {
  ArrowBigUp,
  Check,
  ChevronUp,
  Copy,
  Delete,
  Download,
  Eye,
  EyeOff,
  Film,
  FolderOpen,
  Globe,
  Image as ImageIcon,
  Maximize2,
  Mic,
  RotateCcw,
  Search,
  Smile,
  Sparkles,
  X,
} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {KeyEffectsCanvas, type KeyTapPulse} from '../components/KeyEffectsCanvas';
import {usePortal} from '../context/PortalContext';
import {
  type KeySpec,
  type LanguageMode,
  type PanelMode,
  resolveKeyboardRows,
} from '../data/keyboardLayout';
import {convertPhonetic} from '../data/keyboardPhonetic';
import {getSuggestions} from '../data/keyboardSuggestions';
import {LIVE_KEY_PRESETS} from '../data/keyboardThemes';
import type {PhotoWallpaperItem, WallpaperItem} from '../types/portal';

const CATEGORY_LABELS: Record<string, {en: string; bn: string}> = {
  all: {en: 'All', bn: 'সবগুলো'},
  anime: {en: 'Anime', bn: 'অ্যানিমে'},
  dark_art: {en: 'Dark Art', bn: 'ডার্ক আর্ট'},
  scenic: {en: 'Scenic', bn: 'দৃশ্যপট'},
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
type FocusAlign = 'top' | 'center' | 'bottom';

export interface UnifiedWallpaperStageItem {
  id: string;
  kind: 'video' | 'photo';
  title: string;
  titleBn: string;
  category: string;
  mediaUrl: string;
  thumbnailUrl: string;
  fileSizeKb: number;
  durationSec?: number;
  width?: number;
  height?: number;
  accentColor: string;
  secondaryColor: string;
  keyTintColor: string;
  keyTextColor: string;
  recommendedKeyStyle: string;
  recommendedKeyOpacity: number;
  recommendedDimOpacity: number;
  focusPosition?: FocusAlign;
  isNew?: boolean;
}

function fromVideoItem(wp: WallpaperItem): UnifiedWallpaperStageItem {
  return {
    id: wp.id,
    kind: 'video',
    title: wp.title,
    titleBn: wp.titleBn,
    category: wp.category,
    mediaUrl: wp.videoUrl,
    thumbnailUrl: wp.thumbnailUrl,
    fileSizeKb: wp.fileSizeKb,
    durationSec: wp.durationSec,
    accentColor: wp.accentColor,
    secondaryColor: wp.secondaryColor,
    keyTintColor: wp.keyTintColor,
    keyTextColor: wp.keyTextColor,
    recommendedKeyStyle: wp.recommendedKeyStyle,
    recommendedKeyOpacity: wp.recommendedKeyOpacity,
    recommendedDimOpacity: wp.recommendedDimOpacity,
    isNew: wp.isNew,
  };
}

function fromPhotoItem(p: PhotoWallpaperItem): UnifiedWallpaperStageItem {
  return {
    id: p.id,
    kind: 'photo',
    title: p.title,
    titleBn: p.titleBn,
    category: p.category,
    mediaUrl: p.imageUrl,
    thumbnailUrl: p.thumbnailUrl,
    fileSizeKb: p.fileSizeKb,
    width: p.width,
    height: p.height,
    accentColor: p.accentColor,
    secondaryColor: p.secondaryColor,
    keyTintColor: p.keyTintColor,
    keyTextColor: p.keyTextColor,
    recommendedKeyStyle: p.recommendedKeyStyle,
    recommendedKeyOpacity: p.recommendedKeyOpacity,
    recommendedDimOpacity: p.recommendedDimOpacity,
    focusPosition: p.focusPosition ?? 'center',
    isNew: p.isNew,
  };
}

function defaultPresetForWallpaper(wp: {recommendedKeyStyle: string}): PresetKey {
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

function formatSize(kb: number, kind: 'video' | 'photo'): string {
  if (kind === 'photo' && kb < 1024) {
    return `${kb} KB HD`;
  }
  return `${(kb / 1024).toFixed(1)} MB HD`;
}

const LANG_ORDER: LanguageMode[] = ['english', 'avro', 'probhat'];

interface LiveWallpaperKeyboardCardProps {
  wallpaper: UnifiedWallpaperStageItem;
  showKeyboard: boolean;
  compact?: boolean;
  pauseVideo?: boolean;
  onExpand?: () => void;
  onCloseModal?: () => void;
}

function LiveWallpaperKeyboardStage({
  wallpaper,
  showKeyboard,
  compact = true,
  pauseVideo = false,
  onExpand,
  onCloseModal,
}: LiveWallpaperKeyboardCardProps) {
  const {t} = usePortal();
  const [langMode, setLangMode] = useState<LanguageMode>('english');
  const [panelMode, setPanelMode] = useState<PanelMode>('letters');
  const [presetKey, setPresetKey] = useState<PresetKey>(() => defaultPresetForWallpaper(wallpaper));
  const [customKeyOpacity, setCustomKeyOpacity] = useState<number>(wallpaper.recommendedKeyOpacity);
  const [customDimOpacity, setCustomDimOpacity] = useState<number>(wallpaper.recommendedDimOpacity);
  const [focusAlign, setFocusAlign] = useState<FocusAlign>(wallpaper.focusPosition ?? 'center');
  const [committed, setCommitted] = useState('');
  const [buf, setBuf] = useState('');
  const [shiftOn, setShiftOn] = useState(true);
  const [pressedKeyId, setPressedKeyId] = useState<string | null>(null);
  const [hintToast, setHintToast] = useState<string | null>(null);
  const [tapPulse, setTapPulse] = useState<KeyTapPulse | null>(null);
  const [isVisible, setIsVisible] = useState(!compact);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const rowsWrapRef = useRef<HTMLDivElement | null>(null);
  const tapIdRef = useRef(1);

  useEffect(() => {
    setPresetKey(defaultPresetForWallpaper(wallpaper));
    setCustomKeyOpacity(wallpaper.recommendedKeyOpacity);
    setCustomDimOpacity(wallpaper.recommendedDimOpacity);
    setFocusAlign(wallpaper.focusPosition ?? 'center');
  }, [wallpaper]);

  useEffect(() => {
    if (!compact || wallpaper.kind !== 'video') {
      setIsVisible(true);
      return;
    }
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsVisible(entry.isIntersecting);
      },
      {threshold: 0.12, rootMargin: '100px 0px'}
    );
    io.observe(el);
    return () => io.disconnect();
  }, [compact, wallpaper.kind]);

  useEffect(() => {
    if (wallpaper.kind !== 'video') return;
    const video = videoRef.current;
    if (!video) return;

    const syncPlayback = () => {
      const hidden = typeof document !== 'undefined' && document.hidden;
      const shouldPlay = !hidden && !pauseVideo && (!compact || isVisible);
      if (shouldPlay) {
        if (video.paused) {
          video.play().catch(() => {});
        }
      } else if (!video.paused) {
        video.pause();
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [isVisible, pauseVideo, compact, wallpaper.mediaUrl, wallpaper.kind]);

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
        numberRow: true,
        bnDigits: isBangla,
      }),
    [langMode, panelMode, isBangla]
  );

  const preview = langMode === 'avro' ? convertPhonetic(buf) : buf;
  const typedText = committed + preview;

  const stripSuggestions = useMemo(() => {
    if (!buf && !committed) {
      return isBangla ? ['কেমন', 'আছো', 'কিবোর্ড'] : ['keyboard', 'kore', 'website'];
    }
    return getSuggestions(buf, isBangla).slice(0, 4);
  }, [buf, committed, isBangla]);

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

  const cycleLanguage = () => {
    if (buf.length > 0) commitWord('');
    const next = LANG_ORDER[(LANG_ORDER.indexOf(langMode) + 1) % LANG_ORDER.length];
    setLangMode(next);
    setPanelMode('letters');
    setShiftOn(next === 'english');
    flashHint(
      next === 'avro'
        ? 'অভ্র ফনেটিক'
        : next === 'probhat'
          ? 'বাংলা (প্রভাত)'
          : 'English'
    );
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
        flashHint(t('Search / Send ✓', 'পাঠানো হয়েছে ✓'));
        return;
      case 'lang':
        cycleLanguage();
        return;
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
        setShiftOn(langMode === 'english');
        return;
      case 'emoji':
        flashHint(t('Sticker Studio has 30 HD stickers', 'স্টিকার স্টুডিওতে ৩০টি স্টিকার'));
        return;
      case 'mic':
        flashHint(t('Jarvis voice ready', 'জার্ভিস ভয়েস রেডি'));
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
  const baseOpacity = compact
    ? presetKey === defaultPresetForWallpaper(wallpaper)
      ? Math.max(0.24, Math.min(wallpaper.recommendedKeyOpacity, 0.44))
      : Math.min(preset.keyAlpha, 0.44)
    : customKeyOpacity;

  const isNeon = presetKey === 'neon';
  const isClear = presetKey === 'transparent';
  const is3D = presetKey === 'threed';

  const charBg = hexToRgba(wallpaper.keyTintColor, isClear ? Math.min(baseOpacity, 0.2) : baseOpacity);
  const fnBg = hexToRgba(
    wallpaper.keyTintColor,
    isClear ? Math.min(baseOpacity + 0.08, 0.28) : Math.min(baseOpacity + 0.12, 0.62)
  );
  const dimAlpha = compact ? Math.min(wallpaper.recommendedDimOpacity, 0.22) : customDimOpacity;
  const objectPosClass =
    focusAlign === 'top' ? 'object-top' : focusAlign === 'bottom' ? 'object-bottom' : 'object-center';
  const borderColor = isNeon
    ? hexToRgba(wallpaper.accentColor, 0.85)
    : isClear
      ? 'rgba(255,255,255,0.36)'
      : 'rgba(255,255,255,0.28)';

  const renderKeyContent = (k: KeySpec, label: string) => {
    const iconCls = compact ? 'h-3 w-3' : 'h-4 w-4';
    switch (k.type) {
      case 'shift':
        return <ArrowBigUp className={`${iconCls} fill-current`} />;
      case 'backspace':
        return <Delete className={iconCls} />;
      case 'lang':
        return <Globe className={iconCls} />;
      case 'emoji':
        return <Smile className={iconCls} />;
      case 'mic':
        return <Mic className={iconCls} />;
      case 'enter':
        return <Search className={iconCls} />;
      default:
        return <span>{label}</span>;
    }
  };

  return (
    <div ref={stageRef} className="flex flex-col bg-[#080710]">
      {/* App Input Bar ABOVE keyboard (mirrors real Android app bar above 118% video keyboard) */}
      {showKeyboard && (
        <div
          className={`flex items-center justify-between gap-2 border-b border-white/10 bg-[#0C0B14] ${
            compact ? 'px-2.5 py-1.5' : 'px-3.5 py-2.5'
          }`}
        >
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1">
            <Search className={`${compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} shrink-0 text-slate-400`} />
            <div className={`min-w-0 flex-1 truncate ${compact ? 'text-[11px]' : 'text-xs sm:text-sm'} text-white`}>
              {typedText ? (
                <span>
                  {committed}
                  {preview && (
                    <span
                      className="underline decoration-dotted font-semibold"
                      style={{color: wallpaper.accentColor}}
                    >
                      {preview}
                    </span>
                  )}
                </span>
              ) : (
                <span className="text-slate-400">
                  {isBangla
                    ? t('Tap keys below to type বাংলা…', 'নিচের কিবোর্ডে বাংলা টাইপ করুন…')
                    : t('Search or type here…', 'এখানে টাইপ করে দেখুন…')}
                </span>
              )}
            </div>
            {typedText && (
              <button
                type="button"
                onClick={() => {
                  setCommitted('');
                  setBuf('');
                }}
                aria-label={t('Clear typed preview', 'লেখা মুছুন')}
                className="shrink-0 text-slate-400 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={cycleLanguage}
              className={`rounded-full border border-white/15 bg-white/[0.07] font-bold text-slate-100 hover:border-white/40 cursor-pointer ${
                compact ? 'px-2 py-0.5 text-[9.5px]' : 'px-2.5 py-1 text-[11px]'
              }`}
              style={{color: wallpaper.accentColor}}
              title={t('Switch English / Avro / Probhat', 'ভাষা পরিবর্তন করুন')}
            >
              {langMode === 'english' ? 'EN' : langMode === 'avro' ? 'অভ্র' : 'প্রভাত'}
            </button>
            {onExpand && (
              <button
                type="button"
                onClick={onExpand}
                aria-label={t(`Expand ${wallpaper.title}`, `${wallpaper.titleBn} বড় করে দেখুন`)}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-slate-200 hover:text-white cursor-pointer"
              >
                <Maximize2 className="h-3 w-3" />
              </button>
            )}
            {onCloseModal && (
              <button
                type="button"
                onClick={onCloseModal}
                aria-label={t('Close preview', 'বন্ধ করুন')}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-slate-200 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Full-bleed 118%-height Keyboard Aspect Container (crops left/right sides cleanly like phone) */}
      <div className="relative aspect-[10/9] w-full overflow-hidden bg-[#080612]">
        {wallpaper.kind === 'video' ? (
          <video
            ref={videoRef}
            src={wallpaper.mediaUrl}
            poster={wallpaper.thumbnailUrl}
            autoPlay={!compact}
            loop
            muted
            playsInline
            preload={compact ? 'metadata' : 'auto'}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <img
            src={compact ? wallpaper.thumbnailUrl : wallpaper.mediaUrl}
            alt={t(wallpaper.title, wallpaper.titleBn)}
            loading={compact ? 'lazy' : 'eager'}
            className={`h-full w-full object-cover ${objectPosClass}`}
          />
        )}

        {!showKeyboard && (
          <div className="absolute right-2.5 top-2.5 z-20 flex items-center gap-1.5">
            {onExpand && (
              <button
                type="button"
                onClick={onExpand}
                aria-label={t(`Expand ${wallpaper.title}`, `${wallpaper.titleBn} বড় করে দেখুন`)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950/75 text-slate-100 backdrop-blur-md hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            )}
            {onCloseModal && (
              <button
                type="button"
                onClick={onCloseModal}
                aria-label={t('Close preview', 'বন্ধ করুন')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/80 text-white hover:bg-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        )}

        {showKeyboard && (
          <div
            className={`absolute inset-0 flex flex-col justify-between ${
              compact ? 'px-1.5 pt-1.5 pb-1.5' : 'px-2.5 pt-2.5 pb-2.5 sm:px-3 sm:pt-3 sm:pb-3'
            }`}
            style={{
              backgroundColor: `rgba(6, 7, 16, ${dimAlpha})`,
            }}
          >
            {hintToast && (
              <div
                className="pointer-events-none absolute left-1/2 top-9 z-30 -translate-x-1/2 rounded-full px-3 py-0.5 text-[10px] font-bold shadow-lg backdrop-blur-md"
                style={{
                  backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.94),
                  color: wallpaper.keyTextColor,
                  border: `1px solid ${wallpaper.accentColor}`,
                }}
              >
                {hintToast}
              </div>
            )}

            {/* Top Android Strip: ^ | Mic | AI | AFK | Suggestion Pills */}
            <div
              className={`relative z-20 flex items-center gap-1 overflow-x-auto no-scrollbar ${
                compact ? 'h-[26px] mb-1' : 'h-[34px] mb-1.5'
              }`}
            >
              <button
                type="button"
                onClick={() => flashHint(t('EMO Toolbar', 'EMO টুলবার'))}
                aria-label="Toolbar"
                className={`flex shrink-0 items-center justify-center rounded-full cursor-pointer ${
                  compact ? 'h-[22px] w-[22px]' : 'h-[28px] w-[28px]'
                }`}
                style={{
                  backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.62),
                  border: `1px solid ${borderColor}`,
                  color: wallpaper.keyTextColor,
                }}
              >
                <ChevronUp className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
              </button>

              <button
                type="button"
                onClick={() => flashHint(t('Jarvis Voice ready', 'জার্ভিস ভয়েস'))}
                aria-label="Voice"
                className={`flex shrink-0 items-center justify-center rounded-full cursor-pointer ${
                  compact ? 'h-[22px] w-[22px]' : 'h-[28px] w-[28px]'
                }`}
                style={{
                  backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.62),
                  border: `1px solid ${borderColor}`,
                  color: wallpaper.keyTextColor,
                }}
              >
                <Mic className={compact ? 'h-2.5 w-2.5' : 'h-3.5 w-3.5'} />
              </button>

              <button
                type="button"
                onClick={() => flashHint(t('EMO Jarvis AI Compose', 'EMO জার্ভিস AI'))}
                className={`flex shrink-0 items-center gap-0.5 rounded-full font-bold cursor-pointer ${
                  compact ? 'h-[22px] px-1.5 text-[9px]' : 'h-[28px] px-2.5 text-[11px]'
                }`}
                style={{
                  backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.68),
                  border: `1.2px solid ${wallpaper.accentColor}`,
                  color: '#FFFFFF',
                }}
              >
                <Sparkles className={compact ? 'h-2.5 w-2.5' : 'h-3 w-3'} style={{color: wallpaper.accentColor}} />
                <span>AI</span>
              </button>

              <button
                type="button"
                onClick={() => flashHint(t('AFK Auto-Reply Mode', 'AFK অটো-রিপ্লাই'))}
                className={`flex shrink-0 items-center rounded-full font-semibold cursor-pointer ${
                  compact ? 'h-[22px] px-1.5 text-[8.5px]' : 'h-[28px] px-2.5 text-[10.5px]'
                }`}
                style={{
                  backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.60),
                  border: `1px solid ${borderColor}`,
                  color: 'rgba(255,255,255,0.82)',
                }}
              >
                AFK
              </button>

              {stripSuggestions.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => {
                    setCommitted((c) => (c ? `${c.trimEnd()} ` : '') + w + ' ');
                    setBuf('');
                  }}
                  className={`flex shrink-0 items-center rounded-full font-medium whitespace-nowrap cursor-pointer ${
                    compact ? 'h-[22px] px-2 text-[9px]' : 'h-[28px] px-3 text-[11px]'
                  }`}
                  style={{
                    backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.66),
                    border: `1px solid ${borderColor}`,
                    color: wallpaper.keyTextColor,
                  }}
                >
                  {w}
                </button>
              ))}
            </div>

            {/* Full-Height 5-Row Keyboard Matrix + KeyEffectsCanvas */}
            <div
              ref={rowsWrapRef}
              className={`relative flex-1 flex flex-col ${compact ? 'gap-[3px]' : 'gap-1 sm:gap-1.5'}`}
            >
              {(!compact || tapPulse !== null) && (
                <KeyEffectsCanvas
                  kind={isNeon ? 'neon_pulse' : 'ripple'}
                  accentColor={wallpaper.accentColor}
                  intensity="normal"
                  pulse={tapPulse}
                />
              )}

              {rows.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className={`relative z-10 flex flex-1 min-h-0 ${compact ? 'gap-[3px]' : 'gap-1 sm:gap-1.5'}`}
                >
                  {row.keys.map((k, ki) => {
                    if (k.spacer) {
                      return <div key={ki} style={{flex: k.weight * 0.45}} />;
                    }
                    const keyId = `${rowIdx}-${ki}`;
                    const isChar = !k.type || k.type === 'char';
                    const isFn = !isChar && k.type !== 'space';
                    const isShiftActive = k.type === 'shift' && shiftOn;
                    const isEnter = k.type === 'enter';
                    const isAccentKey = isShiftActive || isEnter;

                    const displayLabel =
                      isChar && shiftOn ? k.shiftLabel ?? k.label.toUpperCase() : k.label;
                    const showCornerAlt =
                      isChar &&
                      k.alt &&
                      !(rowIdx === 0 && !isBangla) &&
                      !(rowIdx === 1 && langMode !== 'probhat');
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
                        className={`relative flex h-full items-center justify-center font-semibold select-none transition-transform active:scale-95 cursor-pointer ${
                          compact || isClear ? '' : 'backdrop-blur-[2px]'
                        } ${
                          compact
                            ? k.type === 'space'
                              ? 'text-[9.5px]'
                              : k.type === 'symbols' || k.type === 'abc' || k.type === 'symbols2'
                                ? 'text-[9px]'
                                : 'text-[12px]'
                            : k.type === 'space'
                              ? 'text-xs'
                              : k.type === 'symbols' || k.type === 'abc' || k.type === 'symbols2'
                                ? 'text-[11px]'
                                : 'text-sm sm:text-[15px]'
                        }`}
                        style={{
                          flex: k.weight,
                          backgroundColor: isAccentKey
                            ? hexToRgba(wallpaper.accentColor, 0.92)
                            : isFn
                              ? fnBg
                              : charBg,
                          color: isAccentKey ? '#FFFFFF' : wallpaper.keyTextColor,
                          border: `${isNeon ? '1.35px' : '1px'} solid ${
                            isAccentKey ? wallpaper.accentColor : borderColor
                          }`,
                          boxShadow: isNeon
                            ? `0 0 6px ${hexToRgba(wallpaper.accentColor, 0.35)}`
                            : is3D
                              ? '0 2.5px 0 rgba(0,0,0,0.45)'
                              : 'inset 0 1px 0 rgba(255,255,255,0.12)',
                          borderRadius: `${compact ? Math.min(preset.radius, 7) : Math.max(preset.radius, 8)}px`,
                        }}
                      >
                        {showCornerAlt && (
                          <span
                            className={`pointer-events-none absolute opacity-75 font-medium ${
                              compact ? 'right-1 top-0.5 text-[7px]' : 'right-1.5 top-0.5 text-[8.5px]'
                            }`}
                            style={{color: wallpaper.keyTextColor}}
                          >
                            {k.alt}
                          </span>
                        )}
                        <span className={showCornerAlt ? 'pt-1' : undefined}>
                          {renderKeyContent(k, displayLabel)}
                        </span>

                        {isPressed && isChar && (
                          <span
                            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-30 flex h-8 min-w-[28px] items-center justify-center rounded-lg px-2 text-sm font-bold shadow-lg"
                            style={{
                              backgroundColor: hexToRgba(wallpaper.keyTintColor, 0.96),
                              color: wallpaper.keyTextColor,
                              border: `1px solid ${wallpaper.accentColor}`,
                            }}
                          >
                            {displayLabel}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Expanded Preset + Photo Customizer Controls */}
      {!compact && showKeyboard && (
        <div className="space-y-2.5 border-t border-white/10 bg-[#0C0B14] px-3.5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-slate-300">
              {t('Key Style Preset:', 'কী স্টাইল প্রিসেট:')}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {(Object.keys(LIVE_KEY_PRESETS) as PresetKey[]).map((pk) => (
                <button
                  key={pk}
                  type="button"
                  onClick={() => setPresetKey(pk)}
                  className="rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      presetKey === pk ? wallpaper.accentColor : 'rgba(255,255,255,0.08)',
                    color: presetKey === pk ? '#090612' : '#E2E8F0',
                  }}
                >
                  {t(LIVE_KEY_PRESETS[pk].label, LIVE_KEY_PRESETS[pk].labelBn)}
                </button>
              ))}
            </div>
          </div>

          {wallpaper.kind === 'photo' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1.5 border-t border-white/10 text-[11px] text-slate-300">
              <div className="flex items-center justify-between gap-2">
                <span>{t('Framing:', 'ফ্রেম:')}</span>
                <div className="flex items-center gap-1">
                  {(['top', 'center', 'bottom'] as FocusAlign[]).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => setFocusAlign(pos)}
                      className="rounded px-2 py-0.5 text-[10px] font-bold uppercase cursor-pointer"
                      style={{
                        backgroundColor:
                          focusAlign === pos ? wallpaper.accentColor : 'rgba(255,255,255,0.08)',
                        color: focusAlign === pos ? '#090612' : '#E2E8F0',
                      }}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between gap-2">
                <span className="shrink-0">
                  {t('Key Opacity:', 'কী অপাসিটি:')}{' '}
                  <strong className="font-mono-num">{Math.round(customKeyOpacity * 100)}%</strong>
                </span>
                <input
                  type="range"
                  min={15}
                  max={70}
                  value={Math.round(customKeyOpacity * 100)}
                  onChange={(e) => setCustomKeyOpacity(Number(e.target.value) / 100)}
                  className="w-24 accent-[#7C5CFF] cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-2">
                <span className="shrink-0">
                  {t('Photo Dim:', 'ডিম:')}{' '}
                  <strong className="font-mono-num">{Math.round(customDimOpacity * 100)}%</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={50}
                  value={Math.round(customDimOpacity * 100)}
                  onChange={(e) => setCustomDimOpacity(Number(e.target.value) / 100)}
                  className="w-24 accent-[#7C5CFF] cursor-pointer"
                />
              </label>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function WallpapersPage() {
  const {
    t,
    wallpapersManifest,
    wallpapersLoading,
    wallpapersError,
    photoWallpapersManifest,
    photoWallpapersLoading,
    photoWallpapersError,
  } = usePortal();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab: 'video' | 'photo' = searchParams.get('tab') === 'photos' ? 'photo' : 'video';

  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [overlayMap, setOverlayMap] = useState<Record<string, boolean>>({});
  const [globalOverlay, setGlobalOverlay] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedItem, setExpandedItem] = useState<UnifiedWallpaperStageItem | null>(null);

  const switchTab = (next: 'video' | 'photo') => {
    setCategory('all');
    setQuery('');
    if (next === 'photo') {
      setSearchParams({tab: 'photos'});
    } else {
      setSearchParams({});
    }
  };

  const videoItems = useMemo(
    () => (wallpapersManifest?.wallpapers ?? []).map(fromVideoItem),
    [wallpapersManifest]
  );
  const photoItems = useMemo(
    () => (photoWallpapersManifest?.photos ?? []).map(fromPhotoItem),
    [photoWallpapersManifest]
  );

  const currentItems = activeTab === 'photo' ? photoItems : videoItems;
  const currentCategories =
    activeTab === 'photo'
      ? photoWallpapersManifest?.categories ?? ['all', 'dark_art', 'anime', 'scenic', 'amoled', 'minimal']
      : wallpapersManifest?.categories ?? ['all', 'anime', 'neon', 'amoled', 'nature', 'minimal'];
  const isLoading =
    activeTab === 'photo'
      ? photoWallpapersLoading && !photoWallpapersManifest
      : wallpapersLoading && !wallpapersManifest;
  const loadError = activeTab === 'photo' ? photoWallpapersError : wallpapersError;
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const manifestUrl = activeTab === 'photo' ? '/photo-wallpapers.json' : '/wallpapers.json';

  const filtered = currentItems.filter((item) => {
    const matchesCat = category === 'all' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.titleBn.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.recommendedKeyStyle.toLowerCase().includes(q);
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
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <header className="flex flex-col gap-6 border-b border-purple-200/80 dark:border-purple-900/50 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
            {activeTab === 'photo' ? (
              <ImageIcon className="h-4 w-4" />
            ) : (
              <Film className="h-4 w-4" />
            )}
            <span>
              {activeTab === 'photo'
                ? t(
                    `HD Photo Wallpapers · 118% Height Android Keyboard Preview · ${photoItems.length} Photos`,
                    `HD ফটো ওয়ালপেপার · অরিজিনাল ১১৮% উচ্চতার কিবোর্ড প্রিভিউ · ${photoItems.length}টি ফটো`
                  )
                : t(
                    `H.264 Looping MP4 · 118% Height Android Keyboard Preview · ${videoItems.length} Wallpapers`,
                    `H.264 লুপিং MP4 · অরিজিনাল ১১৮% উচ্চতার কিবোর্ড প্রিভিউ · ${videoItems.length}টি ওয়ালপেপার`
                  )}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white [text-wrap:balance]">
            {activeTab === 'photo'
              ? t('HD Photo Keyboard Wallpapers', 'HD ফটো কিবোর্ড ওয়ালপেপার')
              : t('Live Keyboard Video Wallpapers', 'লাইভ কিবোর্ড ভিডিও ওয়ালপেপার')}
          </h1>
          <p className="max-w-2xl text-base text-[#4A3D6B] dark:text-slate-300">
            {activeTab === 'photo'
              ? t(
                  'Test translucent 118%-height Android keys directly on high-contrast HD photo art—adjust key opacity, background dim, and framing live.',
                  'হাই-কন্ট্রাস্ট HD ফটো ওয়ালপেপারের ওপর সরাসরি অরিজিনাল কিবোর্ডে টাইপ করুন এবং কী অপাসিটি, ডিম ও ফ্রেমিং লাইভ কাস্টমাইজ করুন।'
                )
              : t(
                  'Tap directly on the full-height translucent Android keyboard over every HD video loop—complete with AI toolbar, 5-row number bar, Avro Phonetic, Probhat Bangla, and ?123 symbols.',
                  'যেকোনো ভিডিওর ওপর সরাসরি ১১৮% উচ্চতার ট্রান্সলুসেন্ট অরিজিনাল কিবোর্ডে AI টুলবার, নাম্বার রো, অভ্র ফনেটিক, প্রভাত বাংলা ও ?১২৩ চিহ্ন টেস্ট করুন।'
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
            onClick={() => handleCopy('manifest-json', `${origin}${manifestUrl}`)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#36D1FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedId === 'manifest-json' ? (
              <Check className="h-4 w-4 text-[#059669] dark:text-[#22E58A]" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copiedId === 'manifest-json'
              ? t(`Copied ${manifestUrl}`, 'কপি হয়েছে')
              : t(`Copy ${manifestUrl}`, `${manifestUrl} লিংক কপি`)}
          </button>
        </div>
      </header>

      {/* Studio Mode Switcher: Live Videos vs HD Photos */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="inline-flex rounded-2xl border border-purple-200/80 dark:border-purple-800/70 bg-white/90 dark:bg-[#141026] p-1.5 gap-1.5"
          role="tablist"
          aria-label={t('Wallpaper format switcher', 'ওয়ালপেপার ধরন')}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'video'}
            onClick={() => switchTab('video')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'video'
                ? 'bg-[#7C3AED] text-white dark:bg-[#36D1FF] dark:text-slate-950'
                : 'text-[#4A3D6B] hover:text-[#1A1033] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Film className="h-4 w-4" />
            <span>{t(`Live Video Wallpapers (${videoItems.length})`, `লাইভ ভিডিও (${videoItems.length})`)}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'photo'}
            onClick={() => switchTab('photo')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'photo'
                ? 'bg-[#7C3AED] text-white dark:bg-[#36D1FF] dark:text-slate-950'
                : 'text-[#4A3D6B] hover:text-[#1A1033] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>{t(`Photo Wallpapers (${photoItems.length})`, `ফটো ওয়ালপেপার (${photoItems.length})`)}</span>
            <span className="rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
              {t('NEW', 'নতুন')}
            </span>
          </button>
        </div>

        {activeTab === 'photo' && (
          <div className="inline-flex items-center gap-2 rounded-xl border border-purple-200/80 dark:border-purple-900/60 bg-white/85 dark:bg-[#141026] px-3.5 py-2 text-xs text-[#4A3D6B] dark:text-slate-300">
            <FolderOpen className="h-4 w-4 text-[#7C3AED] dark:text-[#36D1FF] shrink-0" />
            <span>
              {t('Photo Folder:', 'ফটো ফোল্ডার:')}{' '}
              <code className="font-mono-num font-bold text-[#1A1033] dark:text-white">
                public/photo-wallpapers/
              </code>
            </span>
          </div>
        )}
      </div>

      {/* Category Filters & Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Wallpaper categories">
          {currentCategories.map((cat) => {
            const label = CATEGORY_LABELS[cat] ?? {en: cat, bn: cat};
            const count =
              cat === 'all' ? currentItems.length : currentItems.filter((w) => w.category === cat).length;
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
      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-96 animate-pulse rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white/70 dark:bg-[#141026]/60"
            />
          ))}
        </div>
      ) : loadError && currentItems.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-[#1A1033] dark:text-white">
            {t(`Unable to load ${manifestUrl}`, `${manifestUrl} লোড করা যায়নি`)}
          </p>
          <p className="mt-2 text-sm text-[#524670] dark:text-slate-400">{loadError}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-[#1A1033] dark:text-white">
            {t('No wallpapers match your filter', 'কোনো ওয়ালপেপার পাওয়া যায়নি')}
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
                <LiveWallpaperKeyboardStage
                  wallpaper={wp}
                  showKeyboard={showOverlay}
                  compact
                  pauseVideo={Boolean(expandedItem)}
                  onExpand={() => setExpandedItem(wp)}
                />

                <div className="p-5 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#524670] dark:text-slate-400">
                      <span className="font-semibold text-[#6D28D9] dark:text-[#36D1FF]">{t(catInfo.en, catInfo.bn)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{formatSize(wp.fileSizeKb, wp.kind)}</span>
                      <span aria-hidden="true">·</span>
                      {wp.kind === 'video' && wp.durationSec !== undefined ? (
                        <span className="font-mono-num">{formatDuration(wp.durationSec)}</span>
                      ) : wp.width && wp.height ? (
                        <span className="font-mono-num">{wp.width}×{wp.height}</span>
                      ) : null}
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
                          `${origin || wallpapersManifest?.baseUrl || 'https://www.naxxivo.online'}${wp.mediaUrl}`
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
                      href={wp.mediaUrl}
                      download={wp.kind === 'video' ? `${wp.id}.mp4` : `${wp.id}.jpg`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#EFEAFF] px-3 py-2 text-xs font-semibold text-[#4C1D95] hover:bg-[#7C3AED] hover:text-white dark:bg-[#1E1736] dark:text-white dark:hover:bg-[#36D1FF] dark:hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {wp.kind === 'video' ? t('Save MP4', 'MP4') : t('Save JPG', 'JPG')}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Expanded Phone-Width Modal */}
      {expandedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140D26]/85 p-3 sm:p-4 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={expandedItem.title}
          onClick={() => setExpandedItem(null)}
        >
          <div
            className="glass-panel w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <LiveWallpaperKeyboardStage
              wallpaper={expandedItem}
              showKeyboard={isOverlayOn(expandedItem.id)}
              compact={false}
              onCloseModal={() => setExpandedItem(null)}
            />

            <div className="flex flex-col gap-3 p-4 sm:p-5">
              <div>
                <h2 className="font-display text-lg font-bold text-[#1A1033] dark:text-white">
                  {t(expandedItem.title, expandedItem.titleBn)}
                </h2>
                <p className="mt-0.5 font-mono-num text-xs text-[#524670] dark:text-slate-400">
                  {formatSize(expandedItem.fileSizeKb, expandedItem.kind)} ·{' '}
                  {expandedItem.kind === 'video' && expandedItem.durationSec !== undefined
                    ? `${formatDuration(expandedItem.durationSec)} · `
                    : expandedItem.width && expandedItem.height
                      ? `${expandedItem.width}×${expandedItem.height} · `
                      : ''}
                  {expandedItem.accentColor} / {expandedItem.secondaryColor} ·{' '}
                  {expandedItem.recommendedKeyStyle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleCardOverlay(expandedItem.id)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#36D1FF] whitespace-nowrap cursor-pointer"
                >
                  {isOverlayOn(expandedItem.id) ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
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
                      `${origin || wallpapersManifest?.baseUrl || 'https://www.naxxivo.online'}${expandedItem.mediaUrl}`
                    )
                  }
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#7C5CFF] whitespace-nowrap cursor-pointer"
                >
                  {copiedId === `modal-${expandedItem.id}` ? (
                    <Check className="h-3.5 w-3.5 text-[#059669] dark:text-[#22E58A]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedId === `modal-${expandedItem.id}`
                    ? t('Copied Link', 'কপি হয়েছে')
                    : t('Copy Direct Link', 'ডাইরেক্ট লিংক কপি')}
                </button>
                <a
                  href={expandedItem.mediaUrl}
                  download={expandedItem.kind === 'video' ? `${expandedItem.id}.mp4` : `${expandedItem.id}.jpg`}
                  className="ml-auto inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#7C3AED] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  {expandedItem.kind === 'video'
                    ? t('Download MP4', 'MP4 ডাউনলোড')
                    : t('Download Photo', 'ফটো ডাউনলোড')}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
