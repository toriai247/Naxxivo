import {Check, Copy, RotateCcw} from 'lucide-react';
import {
  type CSSProperties,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import '../BanglaKeysDemo.css';
import {usePortal} from '../context/PortalContext';
import {
  type LanguageMode,
  type PanelMode,
  type KeySpec,
  resolveKeyboardRows,
} from '../data/keyboardLayout';
import {convertPhonetic} from '../data/keyboardPhonetic';
import {getSuggestions} from '../data/keyboardSuggestions';
import {
  HERO_FEATURED_THEME_IDS,
  KEYBOARD_THEMES,
  type KeyboardThemePreset,
  getThemeById,
} from '../data/keyboardThemes';
import {
  EmoCharacterCanvas,
  type EmoInteractionSignal,
  type EmoMood,
  type EmoPropKind,
} from './EmoCharacterCanvas';
import {type EffectIntensity, KeyEffectsCanvas, type KeyTapPulse} from './KeyEffectsCanvas';

interface VirtualPhoneKeyboardProps {
  compact?: boolean;
  showThemeStrip?: boolean;
  allThemesInStrip?: boolean;
  showPresets?: boolean;
  languageMode?: LanguageMode;
  onLanguageModeChange?: (mode: LanguageMode) => void;
  numberRow?: boolean;
  bnDigits?: boolean;
  effectIntensity?: EffectIntensity;
  forcedEmoMood?: EmoMood;
  forcedEmoProp?: EmoPropKind;
  initialRomanPrompt?: string;
}

const QUICK_PHRASES = [
  {labelEn: 'Ami Bangla Bhalobashi', roman: 'ami bangla bhalobashi '},
  {labelEn: 'Kopa Mama!', roman: 'kopa mama! '},
  {labelEn: 'Kemon achen?', roman: 'kemon achen? '},
];

const LANG_ORDER: LanguageMode[] = ['avro', 'probhat', 'english'];

const LANG_LABEL: Record<LanguageMode, {en: string; bn: string}> = {
  avro: {en: 'Avro Phonetic', bn: 'অভ্র ফনেটিক'},
  probhat: {en: 'Probhat Fixed', bn: 'প্রভাত বাংলা'},
  english: {en: 'English QWERTY', bn: 'ইংরেজি'},
};

export function VirtualPhoneKeyboard({
  compact = false,
  showThemeStrip = true,
  allThemesInStrip = false,
  showPresets = false,
  languageMode: controlledLangMode,
  onLanguageModeChange,
  numberRow = false,
  bnDigits = true,
  effectIntensity = 'normal',
  forcedEmoMood,
  forcedEmoProp,
  initialRomanPrompt = '',
}: VirtualPhoneKeyboardProps) {
  const {t, activeThemeId, setActiveThemeId} = usePortal();
  const resolvedTheme: KeyboardThemePreset = getThemeById(activeThemeId);

  const [internalLangMode, setInternalLangMode] = useState<LanguageMode>('avro');
  const langMode = controlledLangMode ?? internalLangMode;
  const setLangMode = useCallback(
    (next: LanguageMode) => {
      if (onLanguageModeChange) onLanguageModeChange(next);
      else setInternalLangMode(next);
    },
    [onLanguageModeChange]
  );

  const [panelMode, setPanelMode] = useState<PanelMode>('letters');
  const [committed, setCommitted] = useState(() =>
    initialRomanPrompt ? convertPhonetic(initialRomanPrompt) : ''
  );
  const [buf, setBuf] = useState('');
  const [shiftOn, setShiftOn] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [pressedKeyId, setPressedKeyId] = useState<string | null>(null);
  const [longPressTarget, setLongPressTarget] = useState<{
    keyId: string;
    options: string[];
  } | null>(null);
  const [tapPulse, setTapPulse] = useState<KeyTapPulse | null>(null);
  const [emoSignal, setEmoSignal] = useState<EmoInteractionSignal>({
    seq: 0,
    gazeX: 0,
    gazeY: 0,
  });

  const toastTimer = useRef<number | null>(null);
  const longPressTimer = useRef<number | null>(null);
  const rowsContainerRef = useRef<HTMLDivElement | null>(null);
  const longPressTriggeredRef = useRef(false);
  const tapIdRef = useRef(1);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 1500);
  }, []);

  const isBangla = langMode !== 'english';
  const rows = useMemo(
    () =>
      resolveKeyboardRows({
        languageMode: langMode,
        panel: panelMode,
        numberRow,
        bnDigits,
      }),
    [langMode, panelMode, numberRow, bnDigits]
  );

  const preview = langMode === 'avro' ? convertPhonetic(buf) : buf;
  const displayText = committed + preview;

  const suggestions = useMemo(
    () => getSuggestions(buf, isBangla),
    [buf, isBangla]
  );

  const emitKeyVisuals = useCallback(
    (el: HTMLElement | null, keyOut: string, isAccent: boolean) => {
      let xRatio = 0.5;
      let yRatio = 0.5;
      let wRatio = 0.1;
      let hRatio = 0.24;

      if (el && rowsContainerRef.current) {
        const containerRect = rowsContainerRef.current.getBoundingClientRect();
        const keyRect = el.getBoundingClientRect();
        if (containerRect.width > 0 && containerRect.height > 0) {
          xRatio = (keyRect.left - containerRect.left) / containerRect.width;
          yRatio = (keyRect.top - containerRect.top) / containerRect.height;
          wRatio = keyRect.width / containerRect.width;
          hRatio = keyRect.height / containerRect.height;
        }
      }

      const id = tapIdRef.current++;
      setTapPulse({id, xRatio, yRatio, wRatio, hRatio, isAccent});

      // Trigger EMO gaze + mood reaction matching `EmoFrameAnimator.kt`
      const normX = (xRatio + wRatio * 0.5 - 0.5) * 2;
      const normY = (yRatio + hRatio * 0.5 - 0.5) * 2;
      let mood: EmoMood | undefined;
      let prop: EmoPropKind | undefined;
      let particleBurst: EmoInteractionSignal['particleBurst'];

      if (keyOut === '!') {
        mood = 'giggle';
        particleBurst = 'sparkles';
      } else if (keyOut === '?') {
        mood = 'curious';
      } else if (['♪', '♫', '~', '*'].includes(keyOut)) {
        mood = 'music';
        prop = 'headphones';
        particleBurst = 'music';
      } else if (['@', '#', '$', '%'].includes(keyOut)) {
        mood = 'wink';
      }

      setEmoSignal({
        seq: id,
        gazeX: normX,
        gazeY: normY,
        mood,
        prop,
        particleBurst,
        hop: true,
      });
    },
    []
  );

  const commitWord = useCallback(
    (trailing: string) => {
      const resolved = langMode === 'avro' ? convertPhonetic(buf) : buf;
      setCommitted((c) => c + resolved + trailing);
      setBuf('');
      if (/love|bhalobash|ভালোবাসি|happy|খুশি|kopa/i.test(resolved)) {
        setEmoSignal((s) => ({
          ...s,
          seq: tapIdRef.current++,
          mood: 'giggle',
          particleBurst: 'hearts',
          hop: true,
        }));
      }
    },
    [buf, langMode]
  );

  const handleChar = useCallback(
    (rawChar: string, explicitChar = false) => {
      if (langMode === 'avro' && /^[a-zA-Z]$/.test(rawChar)) {
        const ch = explicitChar ? rawChar : shiftOn ? rawChar.toUpperCase() : rawChar.toLowerCase();
        setBuf((b) => b + ch);
        if (shiftOn) setShiftOn(false);
        return;
      }
      if (langMode === 'probhat' && /[\u0980-\u09FF]/.test(rawChar)) {
        setBuf((b) => b + rawChar);
        if (shiftOn) setShiftOn(false);
        return;
      }
      const out = shiftOn && langMode === 'english' && !explicitChar ? rawChar.toUpperCase() : rawChar;
      commitWord(out);
      if (shiftOn) setShiftOn(false);
    },
    [commitWord, langMode, shiftOn]
  );

  const handleKey = useCallback(
    (key: KeySpec, el: HTMLElement | null) => {
      const resolvedLabel =
        shiftOn && (!key.type || key.type === 'char')
          ? key.shiftLabel ?? key.label.toUpperCase()
          : key.label;

      const isAccent =
        key.type === 'enter' || (key.type === 'shift' && shiftOn);
      emitKeyVisuals(el, resolvedLabel, isAccent);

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
          commitWord('\n');
          setEmoSignal((s) => ({
            ...s,
            seq: tapIdRef.current++,
            mood: 'happy',
            particleBurst: 'hearts',
            hop: true,
          }));
          return;
        case 'lang': {
          if (buf.length > 0) commitWord('');
          const next = LANG_ORDER[(LANG_ORDER.indexOf(langMode) + 1) % LANG_ORDER.length];
          setLangMode(next);
          setPanelMode('letters');
          setShiftOn(false);
          showToast(t(LANG_LABEL[next].en, LANG_LABEL[next].bn));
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
          setEmoSignal((s) => ({
            ...s,
            seq: tapIdRef.current++,
            mood: 'giggle',
            particleBurst: 'hearts',
            hop: true,
          }));
          showToast(t('Use Sticker Studio for 30 HD Banglish stickers 🙂', '৩০টি স্টিকারের জন্য স্টিকার স্টুডিও দেখুন 🙂'));
          return;
        case 'mic':
          setEmoSignal((s) => ({
            ...s,
            seq: tapIdRef.current++,
            mood: 'music',
            prop: 'mic',
            particleBurst: 'music',
            hop: true,
          }));
          showToast(t('EMO Jarvis live voice runs on Android 🎤', 'আসল অ্যান্ড্রয়েড অ্যাপে জার্ভিস ভয়েস চলে 🎤'));
          return;
        default:
          handleChar(resolvedLabel);
      }
    },
    [buf.length, commitWord, emitKeyVisuals, handleChar, langMode, setLangMode, shiftOn, showToast, t]
  );

  const handlePhysicalKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Backspace') {
      e.preventDefault();
      handleKey({label: '⌫', weight: 1.5, type: 'backspace'}, null);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleKey({label: '⏎', weight: 1.45, type: 'enter'}, null);
    } else if (e.key === ' ') {
      e.preventDefault();
      handleKey({label: '', weight: 3, type: 'space'}, null);
    } else if (e.key.length === 1) {
      e.preventDefault();
      emitKeyVisuals(null, e.key, false);
      handleChar(e.key, true);
    }
  };

  const applySuggestionPill = (word: string) => {
    setCommitted((c) => {
      const needsSpace = c.length > 0 && !/[\s\n]$/.test(c);
      return `${c}${needsSpace ? ' ' : ''}${word} `;
    });
    setBuf('');
    setEmoSignal((s) => ({
      ...s,
      seq: tapIdRef.current++,
      mood: 'happy',
      particleBurst: 'sparkles',
      hop: true,
    }));
  };

  const handleCopyText = () => {
    if (!displayText) return;
    navigator.clipboard?.writeText(displayText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const stripThemes = useMemo(() => {
    if (allThemesInStrip) return KEYBOARD_THEMES;
    return HERO_FEATURED_THEME_IDS.map((id) => getThemeById(id));
  }, [allThemesInStrip]);

  const hasEmoBackdrop = Boolean(resolvedTheme.emoForm);

  const styleVars: Record<string, string> = {
    '--bk-bg': resolvedTheme.bgTop
      ? `linear-gradient(${resolvedTheme.bgTop}, ${resolvedTheme.bgBottom || resolvedTheme.bg})`
      : resolvedTheme.bg,
    '--bk-kb-bg': hasEmoBackdrop ? 'transparent' : resolvedTheme.fn,
    '--bk-key': resolvedTheme.key,
    '--bk-key-top': resolvedTheme.keyTop || resolvedTheme.key,
    '--bk-key-bottom': resolvedTheme.keyBottom || resolvedTheme.key,
    '--bk-fn': resolvedTheme.fn,
    '--bk-shadow': resolvedTheme.shadow,
    '--bk-text': resolvedTheme.text,
    '--bk-hint': resolvedTheme.hint,
    '--bk-press': resolvedTheme.press,
    '--bk-accent': resolvedTheme.accent,
    '--bk-on-accent': resolvedTheme.onAccent,
    '--bk-popup': resolvedTheme.popup,
    '--bk-border': resolvedTheme.border || 'transparent',
    '--bk-border-dp': `${resolvedTheme.borderDp}px`,
    '--bk-radius': `${resolvedTheme.radius}px`,
    '--bk-shadow-dp': `${resolvedTheme.shadowDp}px`,
    '--bk-pill': resolvedTheme.pill || resolvedTheme.key,
    '--bk-pill-stroke': resolvedTheme.pillStroke || resolvedTheme.border || 'transparent',
    '--bk-badge-bg': resolvedTheme.badgeBg || resolvedTheme.popup,
    '--bk-badge-stroke': resolvedTheme.badgeStroke || resolvedTheme.accent,
    '--bk-badge-text': resolvedTheme.badgeText || resolvedTheme.text,
  };

  return (
    <div className="bk-wrap">
      {showThemeStrip && (
        <div
          className="bk-theme-strip"
          role="radiogroup"
          aria-label={t('Keyboard theme selector', 'কিবোর্ড থিম বাছুন')}
        >
          {stripThemes.map((item) => {
            const active = item.id === resolvedTheme.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={'bk-theme-chip' + (active ? ' active' : '')}
                onClick={() => setActiveThemeId(item.id)}
                title={t(item.name, item.nameBn)}
                style={{
                  background: item.bg,
                  color: item.text,
                  borderColor: item.accent,
                }}
              >
                <span>{item.emoji}</span>
                <span className="bk-theme-name">{item.name}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className={`bk-phone${compact ? ' bk-phone-compact' : ''}`}>
        <div className="bk-notch" />
        <div
          className="bk-screen"
          style={styleVars as CSSProperties}
          tabIndex={0}
          onKeyDown={handlePhysicalKeyDown}
          aria-label={t(
            'Interactive virtual phone keyboard area. Click keys or use your physical keyboard to type.',
            'ইন্টারঅ্যাক্টিভ ভার্চুয়াল ফোন কিবোর্ড। কী ট্যাপ করে বা ফিজিক্যাল কিবোর্ডে টাইপ করুন।'
          )}
        >
          <div className="bk-statusbar">
            <span>
              {isBangla ? '৯:৪১ · ' : '9:41 · '}
              {t(LANG_LABEL[langMode].en, LANG_LABEL[langMode].bn)}
            </span>
            <span>EMO · {resolvedTheme.name}</span>
          </div>

          <div className="bk-textarea">
            {displayText ? (
              <span>{displayText}</span>
            ) : (
              <span className="bk-placeholder">
                {langMode === 'avro'
                  ? t('Tap keys or type "ami bangla"…', 'এখানে টাইপ করুন ("ami bangla")…')
                  : langMode === 'probhat'
                    ? t('Probhat fixed Bangla layout ready…', 'প্রভাত ফিক্সড বাংলা লেআউট প্রস্তুত…')
                    : t('Type in English or tap 🌐 for Bangla…', 'ইংরেজিতে লিখুন বা 🌐 চেপে বাংলায় যান…')}
              </span>
            )}
            <span className="bk-caret" />
          </div>

          <div className={`bk-keyboard style-${resolvedTheme.style}`}>
            {/* Living 60fps EMO Character behind translucent glass keys */}
            {resolvedTheme.emoForm && (
              <div className="bk-emo-backdrop">
                <EmoCharacterCanvas
                  form={resolvedTheme.emoForm}
                  accentColor={resolvedTheme.accent}
                  signal={emoSignal}
                  forcedMood={forcedEmoMood}
                  forcedProp={forcedEmoProp}
                  onPet={() => showToast(`${resolvedTheme.emoji} ${t('EMO happy!', 'EMO খুশি!')}`)}
                />
              </div>
            )}

            <div className="bk-keyboard-foreground">
              {/* Suggestion + Composing Strip */}
              <div className="bk-suggestion-strip">
                <div className="flex items-center gap-1 min-w-0 overflow-x-auto no-scrollbar">
                  {buf.length > 0 && (
                    <span className="bk-composing">{preview}</span>
                  )}
                  {suggestions.map((word) => (
                    <button
                      key={word}
                      type="button"
                      className="bk-word-pill"
                      onClick={() => applySuggestionPill(word)}
                    >
                      {word}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {displayText.length > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={handleCopyText}
                        title={t('Copy typed text', 'লেখা কপি করুন')}
                        className="inline-flex h-6 items-center gap-1 rounded px-1.5 text-[10px] font-semibold cursor-pointer"
                        style={{
                          background: resolvedTheme.pill || resolvedTheme.key,
                          color: resolvedTheme.text,
                          border: `1px solid ${resolvedTheme.border || 'transparent'}`,
                        }}
                      >
                        {copied ? <Check className="h-2.5 w-2.5" /> : <Copy className="h-2.5 w-2.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCommitted('');
                          setBuf('');
                        }}
                        title={t('Clear text', 'মুছে ফেলুন')}
                        className="inline-flex h-6 items-center justify-center rounded px-1.5 text-[10px] cursor-pointer"
                        style={{
                          background: resolvedTheme.pill || resolvedTheme.key,
                          color: resolvedTheme.hint,
                          border: `1px solid ${resolvedTheme.border || 'transparent'}`,
                        }}
                      >
                        <RotateCcw className="h-2.5 w-2.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Rows + KeyEffects Canvas Overlay */}
              <div
                ref={rowsContainerRef}
                className={`bk-rows-wrap ${rows.length >= 5 ? 'bk-rows-5' : ''}`}
              >
                <KeyEffectsCanvas
                  kind={resolvedTheme.effect}
                  accentColor={resolvedTheme.accent}
                  intensity={effectIntensity}
                  pulse={tapPulse}
                />

                {rows.map((row, ri) => (
                  <div className="bk-row" key={ri}>
                    {row.keys.map((k, ki) => {
                      if (k.spacer) {
                        return <div key={ki} style={{flex: k.weight}} />;
                      }

                      const keyId = `${panelMode}-${langMode}-${ri}-${ki}`;
                      const isChar = !k.type || k.type === 'char';
                      const fn = !isChar && k.type !== 'space';
                      const isSpace = k.type === 'space';
                      const label =
                        k.type === 'shift'
                          ? '⇧'
                          : k.type === 'backspace'
                            ? '⌫'
                            : isChar && shiftOn
                              ? k.shiftLabel ?? k.label.toUpperCase()
                              : k.label;

                      const shownAlt =
                        isChar && !(shiftOn && k.shiftLabel)
                          ? k.alt
                          : shiftOn && k.extras?.[0]
                            ? k.extras[0]
                            : undefined;

                      const isPressed = pressedKeyId === keyId;
                      const showLongPress = longPressTarget?.keyId === keyId;

                      return (
                        <button
                          key={ki}
                          type="button"
                          className={
                            'bk-key' +
                            (fn ? ' bk-key-fn' : '') +
                            (isSpace ? ' bk-key-space' : '') +
                            (shownAlt ? ' bk-key-with-alt' : '') +
                            ((k.type === 'shift' && shiftOn) || k.type === 'enter'
                              ? ' active'
                              : '')
                          }
                          style={{
                            flex: k.weight,
                            fontFamily: resolvedTheme.mono
                              ? '"JetBrains Mono", "Courier New", monospace'
                              : undefined,
                          }}
                          onPointerDown={(e) => {
                            longPressTriggeredRef.current = false;
                            setPressedKeyId(keyId);
                            setLongPressTarget(null);
                            if (longPressTimer.current) window.clearTimeout(longPressTimer.current);

                            if (isChar && (k.alt || (k.extras && k.extras.length > 0))) {
                              const opts = Array.from(
                                new Set([
                                  ...(k.alt ? [k.alt] : []),
                                  ...(k.extras ?? []),
                                ])
                              );
                              if (opts.length > 0) {
                                longPressTimer.current = window.setTimeout(() => {
                                  longPressTriggeredRef.current = true;
                                  setPressedKeyId(null);
                                  setLongPressTarget({keyId, options: opts});
                                }, 360);
                              }
                            }
                            e.currentTarget.focus({preventScroll: true});
                          }}
                          onPointerUp={(e) => {
                            if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
                            setPressedKeyId(null);
                            if (!longPressTriggeredRef.current) {
                              handleKey(k, e.currentTarget);
                            }
                          }}
                          onPointerLeave={() => {
                            if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
                            setPressedKeyId(null);
                          }}
                        >
                          {shownAlt && <span className="bk-key-alt">{shownAlt}</span>}
                          <span>{label}</span>

                          {/* Pressed Pop-up Bubble (from drawPopups) */}
                          {isPressed && isChar && !showLongPress && (
                            <span className="bk-key-popup">{label}</span>
                          )}

                          {/* Long-press Extras Picker */}
                          {showLongPress && longPressTarget && (
                            <div
                              className="bk-longpress-bar"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {longPressTarget.options.map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  className="bk-longpress-opt"
                                  onClick={(ev) => {
                                    ev.stopPropagation();
                                    handleChar(opt, true);
                                    setLongPressTarget(null);
                                  }}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {toast && <div className="bk-toast">{toast}</div>}
        </div>
      </div>

      {showPresets && (
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-md pt-1">
          {QUICK_PHRASES.map((phrase) => (
            <button
              key={phrase.roman}
              type="button"
              onClick={() => {
                setLangMode('avro');
                setPanelMode('letters');
                setBuf('');
                setCommitted((c) => (c ? `${c.trimEnd()} ` : '') + convertPhonetic(phrase.roman));
                setEmoSignal((s) => ({
                  ...s,
                  seq: tapIdRef.current++,
                  mood: 'happy',
                  particleBurst: 'hearts',
                  hop: true,
                }));
              }}
              className="rounded-lg border border-purple-200 bg-white/90 px-2.5 py-1.5 text-xs font-medium text-[#4C1D95] hover:border-[#7C3AED] hover:bg-purple-50 dark:border-purple-800/70 dark:bg-[#19132E] dark:text-purple-200 dark:hover:border-[#36D1FF] transition-colors cursor-pointer whitespace-nowrap"
            >
              + {phrase.labelEn}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
