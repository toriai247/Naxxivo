import {Check, Copy, Lock, Shield} from 'lucide-react';
import {useState} from 'react';
import {usePortal} from '../context/PortalContext';

const PERMISSIONS = [
  {
    perm: 'Keyboard Input (IME)',
    requiredEn: 'Required for typing',
    requiredBn: 'টাইপিংয়ের জন্য আবশ্যক',
    purposeEn: '100% local Bangla/English typing. Password fields pause suggestions, learning & clipboard recording automatically.',
    purposeBn: '১০০% অফলাইন টাইপিং। পাসওয়ার্ড বক্সে সাজেশন ও ক্লিপবোর্ড সেভ অটো বন্ধ থাকে।',
  },
  {
    perm: 'RECORD_AUDIO (Microphone)',
    requiredEn: 'Optional · Voice & Jarvis',
    requiredBn: 'ঐচ্ছিক · ভয়েস ও জার্ভিস',
    purposeEn: 'Only requested if you tap Voice Typing or activate "Hey EMO" Jarvis hands-free mode.',
    purposeBn: 'শুধুমাত্র ভয়েস টাইপিং বা "Hey EMO" জার্ভিস ব্যবহার করলেই চাওয়া হয়।',
  },
  {
    perm: 'SYSTEM_ALERT_WINDOW',
    requiredEn: 'Optional · Free-Roam Pet',
    requiredBn: 'ঐচ্ছিক · ফ্রি-রোম পেট',
    purposeEn: 'Lets your EMO companion step outside the keyboard and walk across other apps with drag/flick physics.',
    purposeBn: 'কিবোর্ডের বাইরে স্ক্রিনজুড়ে EMO-কে ঘোরানোর জন্য প্রয়োজন।',
  },
  {
    perm: 'BIND_ACCESSIBILITY_SERVICE',
    requiredEn: 'Optional · Jarvis Screen & App Actions',
    requiredBn: 'ঐচ্ছিক · স্ক্রিন রিডিং ও অটোমেশন',
    purposeEn: 'Used only when you explicitly ask Jarvis to read screen text or execute verified UI taps. Never collects keystrokes.',
    purposeBn: 'শুধুমাত্র জার্ভিসকে স্ক্রিন পড়তে বা অ্যাপ টাস্ক করতে বললে ব্যবহৃত হয়।',
  },
];

export function OthersPage() {
  const {t, feed} = usePortal();
  const [copied, setCopied] = useState(false);

  const otherItems = (feed?.items ?? []).filter((item) => item.category === 'other');
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const copyFeedUrl = () => {
    navigator.clipboard?.writeText(`${origin}/feed.json`).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <header className="border-b border-purple-200/80 dark:border-purple-900/50 pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#059669] dark:text-[#22E58A]">
          <Shield className="h-4 w-4" />
          <span>{t('Privacy Policy · Permissions · Domain FAQ', 'প্রাইভেসি পলিসি · পারমিশন · ডোমেইন FAQ')}</span>
        </div>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white">
          {t('Privacy, Permissions & Helpful Notices', 'প্রাইভেসি, পারমিশন ও প্রয়োজনীয় তথ্য')}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#4A3D6B] dark:text-slate-300">
          {t(
            'Transparent breakdown of EMO Keys zero-cloud typing policy, optional Android permissions, saved media paths, and Vercel feed configuration.',
            'EMO Keys-এর শূন্য-ক্লাউড প্রাইভেসি নীতি, ঐচ্ছিক অ্যান্ড্রয়েড পারমিশন, গ্যালারি ফোল্ডার ও Vercel ফিড সেটআপ গাইড।'
          )}
        </p>
      </header>

      {/* Privacy Policy Guarantee */}
      <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <Lock className="h-5 w-5 text-[#059669] dark:text-[#22E58A]" />
          <h2 className="font-display text-xl font-bold text-[#1A1033] dark:text-white">
            {t('Privacy Guarantee (Zero Cloud Keylogging)', 'প্রাইভেসি গ্যারান্টি (কোনো কীলগিং নেই)')}
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-[#4A3D6B] dark:text-slate-300">
          {t(
            'EMO Keys processes Bangla Avro, Probhat, English predictions, Copypad notes, and on-device stickers locally on your phone. We never upload your typed messages to any server, never sell analytics, and never display full-screen ad popups.',
            'বাংলা অভ্র, প্রভাত, ইংরেজি সাজেশন, কপিপ্যাড নোট ও অফলাইন স্টিকার সবকিছু আপনার ফোনেই প্রসেস হয়। কোনো টাইপ করা লেখা সার্ভারে আপলোড হয় না এবং বিরক্তিকর অ্যাড পপআপ নেই।'
          )}
        </p>
      </section>

      {/* Permissions Transparency */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#1A1033] dark:text-white">
          {t('Permissions Transparency', 'পারমিশন স্বচ্ছতা')}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PERMISSIONS.map((p) => (
            <div key={p.perm} className="glass-panel rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-num text-xs font-bold text-[#6D28D9] dark:text-[#36D1FF]">{p.perm}</span>
                <span className="text-[11px] font-semibold text-[#524670] dark:text-slate-400">
                  {t(p.requiredEn, p.requiredBn)}
                </span>
              </div>
              <p className="text-sm text-[#4A3D6B] dark:text-slate-300 leading-relaxed">
                {t(p.purposeEn, p.purposeBn)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Domain Settings Guide */}
      <section className="glass-panel rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#1A1033] dark:text-white">
          {t('Vercel Domain Settings for EMO Keys App', 'EMO Keys অ্যাপের জন্য Vercel ডোমেইন সেটিংস')}
        </h2>
        <p className="text-sm text-[#4A3D6B] dark:text-slate-300 leading-relaxed">
          {t(
            'To connect the Android keyboard to this Vercel deployment, copy the feed URL below and paste it into EMO Control Center → Feed Domain:',
            'অ্যান্ড্রয়েড কিবোর্ডকে এই Vercel ওয়েবসাইটের সাথে যুক্ত করতে নিচের ফিড লিংকটি কপি করে EMO Control Center → Feed Domain-এ পেস্ট করুন:'
          )}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <code className="rounded-lg border border-purple-200 dark:border-purple-900/60 bg-[#F5F0FF] dark:bg-[#0D0A1B] px-3.5 py-2 font-mono-num text-xs text-[#6D28D9] dark:text-[#36D1FF]">
            {origin}/feed.json
          </code>
          <button
            type="button"
            onClick={copyFeedUrl}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff] cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? t('Copied', 'কপি হয়েছে') : t('Copy Feed URL', 'ফিড লিংক কপি')}
          </button>
        </div>
      </section>

      {/* /feed.json "other" items */}
      {otherItems.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#1A1033] dark:text-white">
            {t('Guides & FAQs from /feed.json', '/feed.json থেকে গাইড ও FAQ')}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {otherItems.map((item) => (
              <article key={item.id} id={item.id} className="glass-panel rounded-xl p-5">
                <div className="flex items-center gap-2 text-xs text-[#524670] dark:text-slate-400">
                  <span className="font-semibold text-[#6D28D9] dark:text-[#36D1FF]">{item.versionTag || 'FAQ'}</span>
                  <span>·</span>
                  <time className="font-mono-num" dateTime={item.publishedAt}>{item.publishedAt}</time>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#1A1033] dark:text-white">
                  {t(item.title, item.titleBn)}
                </h3>
                <p className="mt-1.5 text-sm text-[#4A3D6B] dark:text-slate-300 leading-relaxed">
                  {t(item.summary, item.summaryBn)}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
