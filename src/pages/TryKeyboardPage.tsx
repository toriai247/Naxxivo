import {ArrowRight, Film, Keyboard, Sparkles} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {
  EmoCharacterCanvas,
  type EmoMood,
  type EmoPropKind,
} from '../components/EmoCharacterCanvas';
import type {EffectIntensity} from '../components/KeyEffectsCanvas';
import {VirtualPhoneKeyboard} from '../components/VirtualPhoneKeyboard';
import {usePortal} from '../context/PortalContext';
import type {LanguageMode} from '../data/keyboardLayout';
import {
  EMO_CHARACTERS,
  KEYBOARD_THEMES,
  type KeyboardThemePreset,
  getThemeById,
} from '../data/keyboardThemes';

const PHONETIC_CHEATSHEET = [
  {roman: 'ami bangla bhalobashi', bangla: 'আমি বাংলা ভালোবাসি'},
  {roman: 'khub sundor keyboard', bangla: 'খুব সুন্দর কিবোর্ড'},
  {roman: 'kopa mama, kemon achen?', bangla: 'কোপা মামা, কেমন আছেন?'},
  {roman: 'bangladesh zindabad', bangla: 'বাংলাদেশ যিন্দাবাদ'},
  {roman: 't`` / OI / OU / kkh', bangla: 'ৎ / ঐ / ঔ / ক্ষ'},
];

type ThemeFilter = 'all' | KeyboardThemePreset['category'];

const THEME_TABS: Array<{id: ThemeFilter; en: string; bn: string}> = [
  {id: 'all', en: 'All 26', bn: 'সবগুলো (২৬)'},
  {id: 'emo', en: '9 EMO Buddies', bn: '৯টি EMO ক্যারেক্টার'},
  {id: 'glass', en: 'Frosted Glass', bn: 'গ্লাস'},
  {id: 'gamer', en: 'Pixel & Neon', bn: 'পিক্সেল ও নিয়ন'},
  {id: 'dark', en: 'Dark', bn: 'ডার্ক'},
  {id: 'light', en: 'Light Ink', bn: 'লাইট'},
];

const MOOD_CONTROLS: Array<{id: EmoMood; label: string; prop?: EmoPropKind}> = [
  {id: 'happy', label: '😊 Happy'},
  {id: 'giggle', label: '😆 Giggle'},
  {id: 'music', label: '🎧 Beat Drop', prop: 'headphones'},
  {id: 'wink', label: '😉 Wink'},
  {id: 'curious', label: '🤨 Curious'},
  {id: 'angry', label: '😠 Fierce'},
];

const INTENSITY_OPTIONS: Array<{id: EffectIntensity; en: string; bn: string}> = [
  {id: 'off', en: 'Off', bn: 'বন্ধ'},
  {id: 'light', en: 'Light', bn: 'হালকা'},
  {id: 'normal', en: 'Normal', bn: 'নরমাল'},
  {id: 'rich', en: 'Rich', bn: 'রিচ'},
];

export function TryKeyboardPage() {
  const {t, activeThemeId, setActiveThemeId} = usePortal();
  const activeTheme = getThemeById(activeThemeId);

  const [themeTab, setThemeTab] = useState<ThemeFilter>('all');
  const [langMode, setLangMode] = useState<LanguageMode>('avro');
  const [numberRow, setNumberRow] = useState(false);
  const [effectIntensity, setEffectIntensity] = useState<EffectIntensity>('normal');
  const [forcedMood, setForcedMood] = useState<EmoMood | undefined>(undefined);
  const [forcedProp, setForcedProp] = useState<EmoPropKind | undefined>(undefined);

  const visibleThemes =
    themeTab === 'all'
      ? KEYBOARD_THEMES
      : KEYBOARD_THEMES.filter((x) => x.category === themeTab);

  const activeCharacter =
    EMO_CHARACTERS.find((c) => c.themeId === activeTheme.id) ?? EMO_CHARACTERS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <header className="border-b border-purple-200/80 dark:border-purple-900/50 pb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
            <Keyboard className="h-4 w-4" />
            <span>
              {t(
                'Exact Android Engine · 26 Themes · 9 Living EMO Buddies',
                'আসল অ্যান্ড্রয়েড ইঞ্জিন · ২৬টি থিম · ৯টি জীবন্ত EMO ক্যারেক্টার'
              )}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white [text-wrap:balance]">
            {t('Try EMO BanglaKeys Virtual Phone', 'ভার্চুয়াল ফোনে EMO BanglaKeys ট্রাই করুন')}
          </h1>
          <p className="max-w-2xl text-base text-[#4A3D6B] dark:text-slate-300">
            {t(
              'Experience the real Kotlin canvas companions, Avro Phonetic, Probhat Fixed, English, ?123 symbols, long-press key variants, and all 6 key press effects.',
              'ব্রাউজারেই দেখুন ৯টি জীবন্ত Canvas EMO ক্যারেক্টার, অভ্র ফনেটিক, প্রভাত বাংলা, ?১২৩ চিহ্ন প্যানেল, লং-প্রেস অপশন ও সব ৬টি কী-প্রেস ইফেক্ট।'
            )}
          </p>
        </div>

        <Link
          to="/wallpapers"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7C3AED] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff] transition-colors whitespace-nowrap shrink-0"
        >
          <Film className="h-4 w-4" />
          {t('Try Typing on Live Wallpapers', 'লাইভ ওয়ালপেপারে টাইপ করুন')}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      {/* Main Split Playground */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        {/* Left: Virtual Phone */}
        <div className="lg:col-span-5 flex flex-col items-center space-y-4">
          <VirtualPhoneKeyboard
            showThemeStrip={false}
            showPresets
            languageMode={langMode}
            onLanguageModeChange={setLangMode}
            numberRow={numberRow}
            effectIntensity={effectIntensity}
            forcedEmoMood={forcedMood}
            forcedEmoProp={forcedProp}
            initialRomanPrompt="ami bangla likhi "
          />
          <p className="text-center text-xs text-[#524670] dark:text-slate-400 max-w-sm">
            {t(
              'Tip: Hold any letter key briefly for superscript alternates, or tap 🌐 to cycle Avro → Probhat → English.',
              'টিপস: বাড়তি অক্ষরের জন্য কী ধরে রাখুন অথবা 🌐 চেপে অভ্র → প্রভাত → ইংরেজি বদলান।'
            )}
          </p>
        </div>

        {/* Right: Controls + 26 Theme Picker + Cheatsheet */}
        <div className="lg:col-span-7 space-y-6">
          {/* Layout & Effects Controls */}
          <section className="glass-panel rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
                  {t('Selected Theme & Physics', 'নির্বাচিত থিম ও ইফেক্ট')}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#1A1033] dark:text-white">
                  {activeTheme.emoji} {t(activeTheme.name, activeTheme.nameBn)}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-num">
                <span className="rounded-lg border border-purple-200 dark:border-purple-800 px-2.5 py-1 font-semibold text-[#4A3D6B] dark:text-slate-300">
                  style: {activeTheme.style}
                </span>
                <span className="rounded-lg border border-purple-200 dark:border-purple-800 px-2.5 py-1 font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
                  fx: {activeTheme.effect}
                </span>
              </div>
            </div>

            {/* Layout Mode + Number Row + Effect Intensity */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-1">
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-[#524670] dark:text-slate-400">
                  {t('Keyboard Layout', 'কিবোর্ড লেআউট')}
                </span>
                <div className="flex rounded-xl border border-purple-200 dark:border-purple-800/70 bg-white/80 dark:bg-[#140F26] p-1 gap-1">
                  {(['avro', 'probhat', 'english'] as LanguageMode[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setLangMode(m)}
                      className={`flex-1 rounded-lg py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        langMode === m
                          ? 'bg-[#7C3AED] text-white dark:bg-[#36D1FF] dark:text-slate-950'
                          : 'text-[#4A3D6B] dark:text-slate-300'
                      }`}
                    >
                      {m === 'avro' ? 'অভ্র' : m === 'probhat' ? 'প্রভাত' : 'EN'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-[#524670] dark:text-slate-400">
                  {t('Key Effect Intensity', 'কী ইফেক্ট মাত্রা')}
                </span>
                <div className="flex rounded-xl border border-purple-200 dark:border-purple-800/70 bg-white/80 dark:bg-[#140F26] p-1 gap-1">
                  {INTENSITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setEffectIntensity(opt.id)}
                      className={`flex-1 rounded-lg py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        effectIntensity === opt.id
                          ? 'bg-[#7C3AED] text-white dark:bg-[#7C5CFF]'
                          : 'text-[#4A3D6B] dark:text-slate-300'
                      }`}
                    >
                      {t(opt.en, opt.bn)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-[#524670] dark:text-slate-400">
                  {t('Top Number Row', 'সংখ্যা সারি')}
                </span>
                <button
                  type="button"
                  onClick={() => setNumberRow((v) => !v)}
                  className={`w-full h-[38px] rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                    numberRow || langMode === 'probhat'
                      ? 'border-[#7C3AED] bg-[#7C3AED] text-white dark:border-[#36D1FF] dark:bg-[#36D1FF] dark:text-slate-950'
                      : 'border-purple-200 dark:border-purple-800/70 bg-white/80 dark:bg-[#140F26] text-[#4A3D6B] dark:text-slate-300'
                  }`}
                >
                  {langMode === 'probhat'
                    ? t('Always On (Probhat)', 'প্রভাতে চালু আছে')
                    : numberRow
                      ? t('1–0 Row: ON', 'সংখ্যা সারি: চালু')
                      : t('1–0 Row: OFF', 'সংখ্যা সারি: বন্ধ')}
                </button>
              </div>
            </div>

            {/* Category Filter + 26 Theme Grid */}
            <div className="space-y-3 pt-2 border-t border-purple-200/70 dark:border-purple-900/50">
              <div className="flex flex-wrap gap-1.5">
                {THEME_TABS.map((tab) => {
                  const active = themeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setThemeTab(tab.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#7C3AED] text-white dark:bg-[#7C5CFF]'
                          : 'border border-purple-200 bg-white/85 text-[#4A3D6B] hover:border-[#7C3AED] dark:border-purple-900/60 dark:bg-[#151028] dark:text-slate-300'
                      }`}
                    >
                      {t(tab.en, tab.bn)}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-60 overflow-y-auto pr-1">
                {visibleThemes.map((item) => {
                  const active = item.id === activeTheme.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveThemeId(item.id);
                        setForcedMood(undefined);
                        setForcedProp(undefined);
                      }}
                      className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'ring-2 ring-[#7C3AED] dark:ring-[#36D1FF] scale-[1.01]'
                          : 'opacity-85 hover:opacity-100'
                      }`}
                      style={{
                        background: item.bgTop
                          ? `linear-gradient(${item.bgTop}, ${item.bgBottom || item.bg})`
                          : item.bg,
                        color: item.text,
                        borderColor: active ? item.accent : item.border || item.accent,
                      }}
                    >
                      <span className="shrink-0">{item.emoji}</span>
                      <span className="truncate">{t(item.name, item.nameBn)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active EMO Mood Tester */}
            {activeTheme.emoForm && (
              <div className="pt-2 border-t border-purple-200/70 dark:border-purple-900/50 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
                    {t(
                      `Test ${activeCharacter.name} Expression & Stage Prop`,
                      `${activeCharacter.nameBn}-এর এক্সপ্রেশন টেস্ট করুন`
                    )}
                  </span>
                  {forcedMood && (
                    <button
                      type="button"
                      onClick={() => {
                        setForcedMood(undefined);
                        setForcedProp(undefined);
                      }}
                      className="text-[11px] font-semibold text-[#6D28D9] dark:text-[#36D1FF] hover:underline cursor-pointer"
                    >
                      {t('Auto Reactive', 'অটো রিয়্যাক্ট')}
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MOOD_CONTROLS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setForcedMood(m.id);
                        setForcedProp(m.prop);
                      }}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        forcedMood === m.id
                          ? 'bg-[#7C3AED] text-white border-[#7C3AED] dark:bg-[#36D1FF] dark:text-slate-950 dark:border-[#36D1FF]'
                          : 'border-purple-200 dark:border-purple-800/70 bg-white/80 dark:bg-[#151028] text-[#4A3D6B] dark:text-slate-300'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Bangla Phonetic Cheat Sheet */}
          <section className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#7C3AED] dark:text-[#36D1FF]" />
              <h2 className="font-display text-lg font-bold text-[#1A1033] dark:text-white">
                {t('Bangla Phonetic Quick Examples', 'বাংলা ফনেটিক টাইপিং উদাহরণ')}
              </h2>
            </div>
            <div className="divide-y divide-purple-200/70 dark:divide-purple-900/50 rounded-xl border border-purple-200/80 dark:border-purple-900/60 bg-white/75 dark:bg-[#120E24]">
              {PHONETIC_CHEATSHEET.map((item) => (
                <div
                  key={item.roman}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
                >
                  <code className="font-mono-num font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
                    {item.roman}
                  </code>
                  <span className="font-semibold text-[#1A1033] dark:text-white">{item.bangla}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* 9 Living EMO Companions Interactive Gallery */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-purple-200/80 dark:border-purple-900/50 pb-4">
          <div>
            <p className="text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
              {t('60fps Vector Companions', '৬০fps ভেক্টর কম্প্যানিয়ন')}
            </p>
            <h2 className="font-display text-2xl font-bold text-[#1A1033] dark:text-white">
              {t('All 9 Living EMO Characters', 'সবগুলো ৯টি জীবন্ত EMO ক্যারেক্টার')}
            </h2>
          </div>
          <p className="text-xs text-[#524670] dark:text-slate-400">
            {t(
              'Tap any companion to pet them or activate their keyboard theme above.',
              'যেকোনো ক্যারেক্টারে ট্যাপ করে আদর করুন বা ওপরের কিবোর্ডে ব্যবহার করুন।'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EMO_CHARACTERS.map((char) => {
            const themeObj = getThemeById(char.themeId);
            const selected = activeTheme.id === char.themeId;
            return (
              <div
                key={char.form}
                className={`glass-panel overflow-hidden rounded-2xl transition-all ${
                  selected ? 'ring-2 ring-[#7C3AED] dark:ring-[#36D1FF]' : ''
                }`}
              >
                <div
                  className="relative h-44 w-full"
                  style={{
                    background: themeObj.bgTop
                      ? `linear-gradient(${themeObj.bgTop}, ${themeObj.bgBottom || themeObj.bg})`
                      : themeObj.bg,
                  }}
                >
                  <EmoCharacterCanvas
                    form={char.form}
                    accentColor={char.accentHex}
                    interactive
                    scale={0.96}
                  />
                  <span
                    className="pointer-events-none absolute left-3 top-3 rounded-lg px-2 py-0.5 text-[10px] font-bold backdrop-blur-md"
                    style={{
                      background: themeObj.isLightSurface
                        ? 'rgba(255,255,255,0.82)'
                        : 'rgba(12, 8, 24, 0.72)',
                      color: themeObj.isLightSurface ? '#281E3E' : '#F6F1FF',
                      border: `1px solid ${char.accentHex}66`,
                    }}
                  >
                    {t(char.abilityName, char.abilityNameBn)}
                  </span>
                </div>

                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[#1A1033] dark:text-white truncate">
                      {themeObj.emoji} {t(char.name, char.nameBn)}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#524670] dark:text-slate-400 line-clamp-2">
                      {t(char.tagline, char.taglineBn)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveThemeId(char.themeId);
                      setForcedMood(undefined);
                      setForcedProp(undefined);
                      window.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className={`rounded-xl px-3 py-2 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#7C3AED] text-white dark:bg-[#36D1FF] dark:text-slate-950'
                        : 'border border-purple-200 dark:border-purple-800 bg-white dark:bg-[#17122B] text-[#5B21B6] dark:text-purple-200 hover:border-[#7C3AED]'
                    }`}
                  >
                    {selected ? t('Active', 'সক্রিয়') : t('Try Theme', 'ট্রাই করুন')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
