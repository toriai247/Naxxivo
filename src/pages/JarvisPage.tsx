import {CheckCircle2, Globe, Mic, ShieldAlert, Smartphone, Volume2} from 'lucide-react';
import {useState} from 'react';
import {usePortal} from '../context/PortalContext';

interface VoiceScenario {
  id: string;
  langTag: string;
  prompt: string;
  jarvisReplyEn: string;
  jarvisReplyBn: string;
  verifiedAction: string;
  needsAccessibility?: boolean;
  needsPreSendConfirm?: boolean;
}

const SCENARIOS: VoiceScenario[] = [
  {
    id: 'youtube',
    langTag: 'Banglish',
    prompt: '"Hey EMO, YouTube-e lofi beats chalao"',
    jarvisReplyEn: 'Opening YouTube and searching lofi beats now...',
    jarvisReplyBn: 'YouTube খুলে lofi beats প্লে করছি...',
    verifiedAction: 'Intent verified -> com.google.android.youtube (Action: SEARCH_AND_PLAY)',
  },
  {
    id: 'whatsapp',
    langTag: 'Bangla',
    prompt: '"হেই ইমো, রহিমকে WhatsApp-এ বলো আমি ১০ মিনিটে আসছি"',
    jarvisReplyEn: 'Drafted message for Rahim: "আমি ১০ মিনিটে আসছি". Say "Send" to confirm.',
    jarvisReplyBn: 'রহিমের জন্য মেসেজ প্রস্তুত: "আমি ১০ মিনিটে আসছি"। পাঠাতে "Send" বলুন।',
    verifiedAction: 'Pre-send confirmation guard active · No silent send without user confirmation',
    needsPreSendConfirm: true,
  },
  {
    id: 'screen-read',
    langTag: 'English',
    prompt: '"Hey EMO, read what is on this screen and summarize"',
    jarvisReplyEn: 'Screen context scanned locally. Reading summary aloud — speak anytime to interrupt.',
    jarvisReplyBn: 'স্ক্রিনের লেখা পড়ে সারাংশ শোনাচ্ছি—মাঝপথে থামাতে কথা বলুন।',
    verifiedAction: 'Accessibility screen-read verified · Real-time Barge-In armed',
    needsAccessibility: true,
  },
];

export function JarvisPage() {
  const {t} = usePortal();
  const [activeId, setActiveId] = useState('youtube');
  const [interrupted, setInterrupted] = useState(false);

  const active = SCENARIOS.find((s) => s.id === activeId) || SCENARIOS[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <header className="border-b border-purple-200/80 dark:border-purple-900/50 pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
          <Mic className="h-4 w-4" />
          <span>{t('v3.5 Continuous Voice Upgrade', 'v3.5 বিরতিহীন ভয়েস আপগ্রেড')}</span>
        </div>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white">
          {t('EMO Jarvis AI Voice Assistant', 'EMO Jarvis AI ভয়েস অ্যাসিস্ট্যান্ট')}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#4A3D6B] dark:text-slate-300">
          {t(
            'Continuous hands-free voice with synchronized VAD teardown (zero mic flicker), real-time barge-in interruption, bilingual bn-BD / Banglish / en-US fluency, and verified Android automation.',
            'বিরতিহীন হ্যান্ডস-ফ্রি ভয়েস, মাইক ফ্লিকার-মুক্ত VAD টিয়ারডাউন, রিয়েল-টাইম Barge-In, বাংলা/বাংলিশ/ইংরেজি কথোপকথন ও ভেরিফায়েড অ্যাপ অটোমেশন।'
          )}
        </p>
      </header>

      {/* Interactive Simulator */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#1A1033] dark:text-white">
            {t('Test Voice & Barge-In Scenarios', 'ভয়েস ও Barge-In সিনারিও টেস্ট করুন')}
          </h2>
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setActiveId(sc.id);
                setInterrupted(false);
              }}
              className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                sc.id === activeId
                  ? 'border-[#7C3AED] bg-purple-100/80 dark:border-[#36D1FF] dark:bg-[#36D1FF]/10'
                  : 'border-purple-200/80 bg-white/80 hover:border-[#7C3AED]/60 dark:border-purple-900/60 dark:bg-[#17122B]/70 dark:hover:border-slate-600'
              }`}
            >
              <span className="font-mono-num text-[11px] font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
                {sc.langTag}
              </span>
              <p className="mt-1 text-sm font-semibold text-[#1A1033] dark:text-white">{sc.prompt}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-purple-200/70 dark:border-purple-900/50 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#059669] dark:text-[#22E58A]">
                <Volume2 className="h-4 w-4" />
                {interrupted
                  ? t('Barge-In Triggered — Listening Immediately', 'Barge-In চালু — সাথে সাথে শুনছে')
                  : t('Jarvis Speaking · VAD Armed for Barge-In', 'জার্ভিস বলছে · Barge-In প্রস্তুত')}
              </span>
              <span className="font-mono-num text-xs text-[#6E608F] dark:text-slate-400">bn-BD · en-US</span>
            </div>

            <div className="rounded-xl border border-purple-200/80 bg-purple-50/70 p-4 dark:border-purple-900/50 dark:bg-[#0D0A1B]">
              <p className="text-xs text-[#524670] dark:text-slate-400">{t('Voice Input:', 'ভয়েস ইনপুট:')}</p>
              <p className="mt-1 text-sm font-semibold text-[#1A1033] dark:text-white">{active.prompt}</p>
            </div>

            <div className="rounded-xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 p-4 dark:border-[#7C5CFF]/40 dark:bg-[#7C5CFF]/15">
              <p className="text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">EMO Jarvis:</p>
              <p className="mt-1 text-sm text-[#1A1033] dark:text-slate-100">
                {interrupted
                  ? t(
                      '[TTS halted cleanly in <40ms without mic flicker] Listening to your interruption...',
                      '[৪০ms-এর কম সময়ে কথা থেমেছে] আপনার নতুন কথা শুনছি...'
                    )
                  : t(active.jarvisReplyEn, active.jarvisReplyBn)}
              </p>
            </div>

            <div className="rounded-xl border border-purple-200/80 bg-white/80 p-3.5 text-xs text-[#4A3D6B] space-y-1.5 dark:border-purple-900/50 dark:bg-[#17122B]/80 dark:text-slate-300">
              <p className="font-mono-num font-semibold text-[#059669] dark:text-[#22E58A]">{active.verifiedAction}</p>
              {active.needsPreSendConfirm && (
                <p className="text-[#524670] dark:text-slate-400">
                  {t(
                    'Safety Guard: WhatsApp & SMS drafts always ask before tapping Send.',
                    'সেফটি গার্ড: WhatsApp বা SMS পাঠানোর আগে সবসময় আপনার অনুমতি চায়।'
                  )}
                </p>
              )}
              {active.needsAccessibility && (
                <p className="text-amber-700 dark:text-amber-300">
                  {t(
                    'Honest Fallback: If Accessibility is disabled, Jarvis shows a 1-tap Settings guide instead of pretending to read.',
                    'Accessibility বন্ধ থাকলে জার্ভিস ভুয়া উত্তর না দিয়ে সরাসরি ১-ট্যাপ সেটিংস গাইড দেখায়।'
                  )}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-purple-200/70 dark:border-purple-900/50">
            <button
              type="button"
              onClick={() => setInterrupted((v) => !v)}
              className="rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff] cursor-pointer"
            >
              {interrupted
                ? t('Resume Reply Demo', 'আবার রিপ্লাই দেখুন')
                : t('Simulate Mid-Sentence Barge-In', 'কথার মাঝে Barge-In টেস্ট করুন')}
            </button>
            <span className="text-xs text-[#524670] dark:text-slate-400">
              {t('Rolling conversation memory keeps context across follow-ups.', 'রোলিং মেমোরি আগের কথার প্রসঙ্গ মনে রাখে।')}
            </span>
          </div>
        </div>
      </section>

      {/* Architecture Pillars */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="glass-panel rounded-2xl p-6 space-y-2">
          <CheckCircle2 className="h-5 w-5 text-[#059669] dark:text-[#22E58A]" />
          <h3 className="font-display text-base font-bold text-[#1A1033] dark:text-white">
            {t('Zero Mic-Flicker VAD Teardown', 'মাইক ফ্লিকার-মুক্ত VAD')}
          </h3>
          <p className="text-sm text-[#4A3D6B] dark:text-slate-300 leading-relaxed">
            {t(
              'Synchronized AudioRecord & SpeechRecognizer handoff eliminates rapid start/stop flicker loops on Android.',
              'সঠিক VAD টিয়ারডাউনের কারণে অ্যান্ড্রয়েডে মাইকের অন/অফ ফ্লিকার লুপ আর হয় না।'
            )}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-2">
          <Smartphone className="h-5 w-5 text-[#0284C7] dark:text-[#36D1FF]" />
          <h3 className="font-display text-base font-bold text-[#1A1033] dark:text-white">
            {t('Verified App Automation', 'ভেরিফায়েড অ্যাপ অটোমেশন')}
          </h3>
          <p className="text-sm text-[#4A3D6B] dark:text-slate-300 leading-relaxed">
            {t(
              'Launch apps, search YouTube, open Chrome URLs, adjust settings, or draft WhatsApp/SMS messages with confirmation.',
              'অ্যাপ খোলা, YouTube প্লে, Chrome ব্রাউজ বা কনফার্মেশনসহ WhatsApp মেসেজ ড্রাফট।'
            )}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-2">
          <ShieldAlert className="h-5 w-5 text-[#7C3AED] dark:text-[#A78BFA]" />
          <h3 className="font-display text-base font-bold text-[#1A1033] dark:text-white">
            {t('Honest Accessibility Guide', 'স্বচ্ছ Accessibility গাইড')}
          </h3>
          <p className="text-sm text-[#4A3D6B] dark:text-slate-300 leading-relaxed">
            {t(
              'If screen-reading or gesture automation needs Accessibility permission, Jarvis surfaces a clear 1-tap guide.',
              'প্রয়োজনীয় পারমিশন না থাকলে জার্ভিস স্পষ্টভাবে ১-ট্যাপ সেটিংস বাটন দেখায়।'
            )}
          </p>
        </div>
      </section>

      {/* Bilingual Support Strip */}
      <section className="glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <Globe className="h-5 w-5 text-[#6D28D9] dark:text-[#36D1FF] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-base font-bold text-[#1A1033] dark:text-white">
              {t('Natural Bangla, Banglish & English Detection', 'বাংলা, বাংলিশ ও ইংরেজি অটো শনাক্তকরণ')}
            </h3>
            <p className="mt-1 text-sm text-[#4A3D6B] dark:text-slate-300">
              {t(
                'Mix Bangla and English naturally in one sentence—Jarvis understands bn-BD, en-US, and Banglish without manual toggling.',
                'একই বাক্যে বাংলা ও ইংরেজি মিশিয়ে বললেও জার্ভিস আলাদা সুইচ ছাড়াই বুঝতে পারে।'
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
