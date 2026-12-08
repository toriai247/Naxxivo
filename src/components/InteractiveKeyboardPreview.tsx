import {Download, Mic, Smile, Sparkles} from 'lucide-react';
import {useState} from 'react';
import {usePortal} from '../context/PortalContext';
import {EMO_THEMES} from '../data/emoContent';

type PreviewTab = 'typing' | 'stickers' | 'tiktok';

const AVRO_SAMPLES = [
  {roman: 'ami bangla likhi', bangla: 'আমি বাংলা লিখি'},
  {roman: 'kemon achen boss?', bangla: 'কেমন আছেন বস?'},
  {roman: 'oshadharon keyboard!', bangla: 'অসাধারণ কিবোর্ড!'},
];

export function InteractiveKeyboardPreview() {
  const {t, activeThemeId, setActiveThemeId, stickersManifest} = usePortal();
  const [tab, setTab] = useState<PreviewTab>('typing');
  const [sampleIdx, setSampleIdx] = useState(0);
  const [sentSticker, setSentSticker] = useState<string | null>(null);
  const [dlProgress, setDlProgress] = useState<number | null>(null);

  const activeTheme = EMO_THEMES.find((x) => x.id === activeThemeId) || EMO_THEMES[0];
  const sampleStickers = stickersManifest?.packs?.[0]?.stickers.slice(0, 4) ?? [];

  const startTikTokDemo = () => {
    if (dlProgress !== null && dlProgress < 100) return;
    setDlProgress(12);
    let p = 12;
    const timer = window.setInterval(() => {
      p += 22;
      if (p >= 100) {
        setDlProgress(100);
        window.clearInterval(timer);
      } else {
        setDlProgress(p);
      }
    }, 180);
  };

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5">
      {/* 9-Theme Companion Switcher */}
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-purple-200/70 dark:border-purple-900/50 pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="h-9 w-9 shrink-0 rounded-xl flex items-center justify-center border"
            style={{
              background: `linear-gradient(135deg, ${activeTheme.primary}, #1B1038)`,
              borderColor: activeTheme.accent,
            }}
          >
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{backgroundColor: activeTheme.accent}} />
              <span className="h-2 w-2 rounded-full" style={{backgroundColor: activeTheme.accent}} />
            </div>
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#1A1033] dark:text-white">
              {t(activeTheme.name, activeTheme.nameBn)}
            </p>
            <p className="truncate text-xs text-[#524670] dark:text-slate-400">
              {t(activeTheme.traitEn, activeTheme.traitBn)}
            </p>
          </div>
        </div>
        <span className="font-mono-num text-xs font-medium text-[#6D28D9] dark:text-[#36D1FF] shrink-0">
          {activeTheme.particle}
        </span>
      </div>

      {/* Theme Dots */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        {EMO_THEMES.map((theme) => {
          const selected = theme.id === activeTheme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => setActiveThemeId(theme.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                selected
                  ? 'text-white ring-1'
                  : 'bg-purple-50 text-[#524670] hover:text-[#1A1033] border border-purple-200/80 dark:bg-[#17122B] dark:text-slate-400 dark:hover:text-white dark:border-purple-900/60'
              }`}
              style={
                selected
                  ? {backgroundColor: theme.primary, borderColor: theme.accent, boxShadow: `0 0 0 1px ${theme.accent}`}
                  : undefined
              }
            >
              {theme.name}
            </button>
          );
        })}
      </div>

      {/* Mode Tabs */}
      <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-purple-100/80 p-1 border border-purple-200/70 dark:bg-[#0D0A1B] dark:border-purple-900/60">
        <button
          type="button"
          onClick={() => setTab('typing')}
          className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'typing'
              ? 'bg-white text-[#1A1033] shadow-sm dark:bg-[#1E1736] dark:text-white'
              : 'text-[#524670] hover:text-[#1A1033] dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          {t('Avro + Voice', 'অভ্র + ভয়েস')}
        </button>
        <button
          type="button"
          onClick={() => setTab('stickers')}
          className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'stickers'
              ? 'bg-white text-[#1A1033] shadow-sm dark:bg-[#1E1736] dark:text-white'
              : 'text-[#524670] hover:text-[#1A1033] dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <Smile className="h-3.5 w-3.5" />
          {t('Stickers', 'স্টিকার')}
        </button>
        <button
          type="button"
          onClick={() => setTab('tiktok')}
          className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'tiktok'
              ? 'bg-white text-[#1A1033] shadow-sm dark:bg-[#1E1736] dark:text-white'
              : 'text-[#524670] hover:text-[#1A1033] dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <Download className="h-3.5 w-3.5" />
          TikTok HD
        </button>
      </div>

      {/* Interactive Panel */}
      {tab === 'typing' && (
        <div className="space-y-3 rounded-xl border border-purple-200/80 bg-[#FAF7FF] p-3.5 dark:border-purple-900/50 dark:bg-[#0D0A1B]">
          <div className="flex items-center justify-between text-xs text-[#524670] dark:text-slate-400">
            <span>{t('Avro Phonetic Live Preview', 'অভ্র ফনেটিক প্রিভিউ')}</span>
            <button
              type="button"
              onClick={() => setSampleIdx((i) => (i + 1) % AVRO_SAMPLES.length)}
              className="text-[#6D28D9] dark:text-[#36D1FF] font-semibold hover:underline cursor-pointer"
            >
              {t('Next phrase', 'পরের বাক্য')}
            </button>
          </div>
          <div className="rounded-lg border border-purple-200/80 bg-white p-3 dark:border-purple-900/50 dark:bg-[#17122B]">
            <p className="font-mono-num text-xs text-[#6E608F] dark:text-slate-400">
              {AVRO_SAMPLES[sampleIdx].roman}
            </p>
            <p className="mt-1 text-base font-bold text-[#1A1033] dark:text-white">
              {AVRO_SAMPLES[sampleIdx].bangla}
            </p>
          </div>
          <div className="grid grid-cols-6 gap-1.5 text-center font-mono-num text-xs">
            {['ক', 'খ', 'গ', 'ত', 'ন', 'ম'].map((ch) => (
              <div
                key={ch}
                className="rounded-md border border-purple-200/80 bg-white py-2 font-semibold text-[#1A1033] dark:border-purple-900/60 dark:bg-[#17122B] dark:text-slate-200"
              >
                {ch}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-xs text-[#4A3D6B] border border-purple-200/80 dark:bg-[#17122B] dark:text-slate-300 dark:border-purple-900/50">
            <span className="inline-flex items-center gap-1.5">
              <Mic className="h-3.5 w-3.5 text-[#059669] dark:text-[#22E58A]" />
              {t('"Hey EMO" Barge-In Ready', '"Hey EMO" লাইভ ভয়েস প্রস্তুত')}
            </span>
            <span className="font-mono-num font-semibold text-[#059669] dark:text-[#22E58A]">bn-BD / EN</span>
          </div>
        </div>
      )}

      {tab === 'stickers' && (
        <div className="space-y-3 rounded-xl border border-purple-200/80 bg-[#FAF7FF] p-3.5 dark:border-purple-900/50 dark:bg-[#0D0A1B]">
          <div className="flex items-center justify-between text-xs text-[#524670] dark:text-slate-400">
            <span>{t('Tap a 512px Anime Sticker to test', 'টেস্ট করতে যেকোনো স্টিকারে ট্যাপ করুন')}</span>
            {sentSticker && <span className="text-[#059669] dark:text-[#22E58A] font-semibold">{sentSticker}</span>}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {sampleStickers.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setSentSticker(`${st.captionText} ${st.badgeEmoji}`)}
                className="group rounded-xl border border-purple-200/80 bg-white p-2 hover:border-[#7C3AED] dark:border-purple-900/50 dark:bg-[#17122B] dark:hover:border-[#36D1FF]/70 transition-colors cursor-pointer"
              >
                <img
                  src={st.imageUrl}
                  alt={st.captionText}
                  referrerPolicy="no-referrer"
                  className="mx-auto h-14 w-14 object-contain group-hover:scale-105 transition-transform"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'tiktok' && (
        <div className="space-y-3 rounded-xl border border-purple-200/80 bg-[#FAF7FF] p-3.5 dark:border-purple-900/50 dark:bg-[#0D0A1B]">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-purple-200/80 bg-white px-3 py-2.5 dark:border-purple-900/50 dark:bg-[#17122B]">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#1A1033] dark:text-white">
                {t('Copied link: vt.tiktok.com/ZSYk...', 'কপি করা লিংক: vt.tiktok.com/ZSYk...')}
              </p>
              <p className="text-[11px] text-[#524670] dark:text-slate-400">
                {t('No-Watermark HD Video · Movies/EmoKeys TikTok', 'ওয়াটারমার্ক ছাড়া HD · গ্যালারিতে সেভ')}
              </p>
            </div>
            <button
              type="button"
              onClick={startTikTokDemo}
              className="rounded-lg bg-[#7C3AED] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#5cdbff] shrink-0 cursor-pointer"
            >
              {dlProgress === 100 ? t('Saved!', 'সেভ হয়েছে!') : t('Download', 'ডাউনলোড')}
            </button>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-[#524670] dark:text-slate-400 inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-[#6D28D9] dark:text-[#36D1FF]" />
                {t('EMO Visor Board Status', 'EMO ভিসর প্রোগ্রেস')}
              </span>
              <span className="font-mono-num font-bold text-[#059669] dark:text-[#22E58A]">
                {dlProgress === null ? 'Ready' : `${dlProgress}%`}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-purple-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#36D1FF] transition-all duration-200"
                style={{width: `${dlProgress ?? 0}%`}}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
