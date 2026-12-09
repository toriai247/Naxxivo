import {
  ArrowRight,
  Check,
  Cpu,
  Download,
  Film,
  Keyboard,
  Lock,
  Mic,
  ShieldCheck,
  Smile,
  Smartphone,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {VirtualPhoneKeyboard} from '../components/VirtualPhoneKeyboard';
import {usePortal} from '../context/PortalContext';

interface ApkReleaseInfo {
  fileName: string;
  downloadName: string;
  version: string;
  sizeLabel: string;
  minAndroid: string;
}

const DEFAULT_APK: ApkReleaseInfo = {
  fileName: 'emo-keys_naxxivo.online.apk',
  downloadName: 'Emo-Keys_naxxivo.online.apk',
  version: 'v3.5+',
  sizeLabel: '13.4 MB',
  minAndroid: 'Android 8.0+',
};

export function HomePage() {
  const {t, feed, feedLoading, wallpapersManifest} = usePortal();
  const banner = feed?.latestBanner;
  const wallpaperCount = wallpapersManifest?.wallpapers.length ?? 37;
  const [apkInfo, setApkInfo] = useState<ApkReleaseInfo>(DEFAULT_APK);
  const [apkStarted, setApkStarted] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/apk/release.json', {cache: 'no-cache'})
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Partial<ApkReleaseInfo> | null) => {
        if (!active || !data?.fileName) return;
        setApkInfo({
          fileName: data.fileName,
          downloadName: data.downloadName || data.fileName,
          version: data.version || DEFAULT_APK.version,
          sizeLabel: data.sizeLabel || DEFAULT_APK.sizeLabel,
          minAndroid: data.minAndroid || DEFAULT_APK.minAndroid,
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleApkClick = () => {
    setApkStarted(true);
    window.setTimeout(() => setApkStarted(false), 3000);
  };

  const highlights = [
    {
      icon: Keyboard,
      color: 'text-[#7C3AED] dark:text-[#36D1FF]',
      titleEn: 'Avro, Probhat & 9 Living EMO Buddies',
      titleBn: 'অভ্র, প্রভাত ও ৯টি জীবন্ত EMO',
      descEn: 'Test real Bangla & English typing across 26 Android themes with 60fps Canvas EMO companions & key effects.',
      descBn: 'ব্রাউজারেই ২৬টি আসল থিম, ৯টি জীবন্ত EMO ক্যারেক্টার ও কী-প্রেস ইফেক্ট সরাসরি ট্রাই করুন।',
      to: '/try',
      ctaEn: 'Open Try Studio',
      ctaBn: 'ট্রাই স্টুডিও খুলুন',
    },
    {
      icon: Film,
      color: 'text-[#0284C7] dark:text-[#36D1FF]',
      titleEn: 'Live Video Wallpapers',
      titleBn: 'লাইভ ভিডিও ওয়ালপেপার',
      descEn: `Type live over ${wallpaperCount} HD looping MP4 keyboard backgrounds with auto-matched glass key tints.`,
      descBn: `অটো কী-কালার ম্যাচিংসহ ${wallpaperCount}টি HD লুপিং ভিডিও ওয়ালপেপারের ওপর সরাসরি টাইপ করে দেখুন।`,
      to: '/wallpapers',
      ctaEn: 'Try Live Wallpapers',
      ctaBn: 'ওয়ালপেপার দেখুন',
    },
    {
      icon: Smile,
      color: 'text-[#7C3AED] dark:text-[#A78BFA]',
      titleEn: '512px Anime & Banglish Stickers',
      titleBn: '৫১২px অ্যানিমে ও বাংলিশ স্টিকার',
      descEn: '30 transparent die-cut stickers across 4 packs including Daily Banglish Slang & Adda vibes.',
      descBn: '৪টি প্যাকে ৩০টি ট্রান্সপারেন্ট স্টিকার—দৈনন্দিন বাংলিশ স্ল্যাং ও আড্ডা প্যাকসহ।',
      to: '/stickers',
      ctaEn: 'Open Sticker Studio',
      ctaBn: 'স্টিকার স্টুডিও',
    },
    {
      icon: Mic,
      color: 'text-[#059669] dark:text-[#22E58A]',
      titleEn: 'EMO Jarvis Barge-In AI',
      titleBn: 'EMO Jarvis লাইভ ভয়েস AI',
      descEn: 'Continuous Bangla, Banglish & English voice with real-time interruption and verified app automation.',
      descBn: 'বিরতিহীন বাংলা, বাংলিশ ও ইংরেজি ভয়েস—মাঝপথে কথা বললেই থামবে ও অ্যাপ টাস্ক করবে।',
      to: '/jarvis',
      ctaEn: 'Explore Jarvis',
      ctaBn: 'জার্ভিস দেখুন',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero with Virtual Phone */}
      <section className="pt-8 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-[#6D28D9] dark:text-[#36D1FF]">
                <Sparkles className="h-4 w-4" />
                <span>
                  {banner
                    ? `${banner.badge ?? 'v3.5+'} · ${t('Latest Release', 'সর্বশেষ রিলিজ')} · Rev ${feed?.feedRevision ?? 39}`
                    : 'v3.5 Build 35+ · EMO Keys'}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1A1033] dark:text-white leading-[1.12] [text-wrap:balance]">
                {banner
                  ? t(banner.title, banner.titleBn)
                  : t(
                      'Bangla & English Smart Keyboard with Living EMO & Live Video Wallpapers',
                      'জীবন্ত EMO কম্প্যানিয়ন ও লাইভ ভিডিও ওয়ালপেপারসহ বাংলা স্মার্ট কিবোর্ড!'
                    )}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A3D6B] dark:text-slate-300">
                {banner
                  ? t(banner.subtitle, banner.subtitleBn)
                  : t(
                      'Type naturally in Avro Phonetic, Probhat, or English with a living 9-character companion, HD looping keyboard wallpapers, 512px Banglish stickers, and 100% on-device privacy.',
                      'অভ্র ফনেটিক, প্রভাত ও ইংরেজি কিবোর্ডের সাথে ৯টি জীবন্ত EMO ক্যারেক্টার, লাইভ ভিডিও ওয়ালপেপার, বাংলিশ স্টিকার এবং ১০০% অফলাইন প্রাইভেসি।'
                    )}
              </p>

              {/* Primary Animated APK Download CTA + Navigation Buttons */}
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`/apk/${apkInfo.fileName}`}
                    download={apkInfo.downloadName}
                    onClick={handleApkClick}
                    className="emo-apk-btn group inline-flex min-h-[50px] items-center gap-3 rounded-2xl bg-gradient-to-r from-[#7C3AED] via-[#6D28D9] to-[#4F46E5] px-5 py-2.5 text-sm font-bold text-white shadow-[0_14px_28px_-10px_rgba(124,58,237,0.55)] hover:shadow-[0_18px_32px_-8px_rgba(124,58,237,0.68)] dark:from-[#36D1FF] dark:via-[#60A5FA] dark:to-[#7C5CFF] dark:text-slate-950 dark:shadow-[0_14px_28px_-10px_rgba(54,209,255,0.45)] whitespace-nowrap"
                  >
                    <span className="emo-apk-sheen" aria-hidden="true" />
                    <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-white/18 dark:bg-slate-950/15">
                      {apkStarted ? (
                        <Check className="h-4 w-4 text-emerald-200 dark:text-slate-950" />
                      ) : (
                        <Download className="emo-apk-arrow h-4 w-4" />
                      )}
                    </span>
                    <span className="relative flex flex-col items-start leading-tight">
                      <span>
                        {apkStarted
                          ? t('Downloading APK…', 'APK ডাউনলোড হচ্ছে…')
                          : t('Download EMO Keys APK', 'EMO Keys APK ডাউনলোড')}
                      </span>
                      <span className="font-mono-num text-[11px] font-medium opacity-85">
                        {apkInfo.version} · {apkInfo.sizeLabel} · {apkInfo.minAndroid}
                      </span>
                    </span>
                  </a>

                  <Link
                    to="/try"
                    className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border border-purple-200 bg-white/95 px-5 py-2.5 text-sm font-bold text-[#3B1E78] hover:border-[#7C3AED] hover:text-[#6D28D9] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#36D1FF] dark:hover:text-[#36D1FF] transition-colors whitespace-nowrap"
                  >
                    {t('Try Keyboard', 'কিবোর্ড ট্রাই করুন')}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#524670] dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-[#059669] dark:text-[#22E58A]">
                    <Smartphone className="h-3.5 w-3.5" />
                    {t('Direct Official Android APK · No Ads', 'অফিশিয়াল অ্যান্ড্রয়েড APK · বিজ্ঞাপন মুক্ত')}
                  </span>
                  <Link to="/wallpapers" className="hover:text-[#6D28D9] dark:hover:text-[#36D1FF] transition-colors">
                    {t('Live Video Wallpapers →', 'লাইভ ভিডিও ওয়ালপেপার →')}
                  </Link>
                  <Link to="/wallpapers?tab=photos" className="hover:text-[#6D28D9] dark:hover:text-[#36D1FF] transition-colors">
                    {t('Photo Wallpapers →', 'ফটো ওয়ালপেপার →')}
                  </Link>
                  <Link to="/stickers" className="hover:text-[#6D28D9] dark:hover:text-[#36D1FF] transition-colors">
                    {t('Anime Sticker Studio →', 'স্টিকার স্টুডিও →')}
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-purple-200/80 dark:border-purple-900/50 pt-6 text-xs">
                <div>
                  <p className="font-mono-num text-lg font-bold text-[#1A1033] dark:text-white">v3.5+</p>
                  <p className="text-[#524670] dark:text-slate-400">{t('Build 35 Expanded', 'বিল্ড ৩৫+ আপডেট')}</p>
                </div>
                <div>
                  <p className="font-mono-num text-lg font-bold text-[#6D28D9] dark:text-[#36D1FF]">{wallpaperCount} HD</p>
                  <p className="text-[#524670] dark:text-slate-400">{t('Video Wallpapers', 'ভিডিও ওয়ালপেপার')}</p>
                </div>
                <div>
                  <p className="font-mono-num text-lg font-bold text-[#059669] dark:text-[#22E58A]">4.9 ★</p>
                  <p className="text-[#524670] dark:text-slate-400">{t('2,100+ Reviews', '২,১০০+ রিভিউ')}</p>
                </div>
                <div>
                  <p className="font-mono-num text-lg font-bold text-[#7C3AED] dark:text-[#A78BFA]">100%</p>
                  <p className="text-[#524670] dark:text-slate-400">{t('On-Device Typing', 'অফলাইন টাইপিং')}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <VirtualPhoneKeyboard compact showThemeStrip />
              <p className="mt-3 text-center text-xs text-[#524670] dark:text-slate-400">
                {t(
                  'Tap keys above to test living EMO characters, KeyEffects, and 26 Android themes.',
                  'উপরের কী ট্যাপ করে জীবন্ত EMO ক্যারেক্টার, কী-ইফেক্ট এবং ২৬টি থিম টেস্ট করুন।'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1033] dark:text-white">
              {t('Everything Inside EMO Keys', 'EMO Keys-এর মূল শক্তি')}
            </h2>
            <p className="mt-1.5 text-sm text-[#524670] dark:text-slate-400">
              {t(
                'Built for speed, privacy, and expressive Bangla + English messaging.',
                'দ্রুত টাইপিং, পূর্ণ প্রাইভেসি এবং বাংলা-ইংরেজি স্মার্ট চ্যাটিংয়ের জন্য তৈরি।'
              )}
            </p>
          </div>
          <Link to="/vs" className="text-sm font-semibold text-[#6D28D9] dark:text-[#36D1FF] hover:underline">
            {t('Compare vs Standard Keyboards →', 'অন্য কিবোর্ডের সাথে তুলনা →')}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <Link
                key={h.to}
                to={h.to}
                className="group glass-panel flex flex-col justify-between rounded-2xl p-6 hover:border-[#7C3AED]/50 dark:hover:border-[#36D1FF]/50 transition-colors"
              >
                <div>
                  <Icon className={`h-6 w-6 ${h.color}`} />
                  <h3 className="mt-4 font-display text-lg font-bold text-[#1A1033] dark:text-white">
                    {t(h.titleEn, h.titleBn)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#524670] dark:text-slate-400">
                    {t(h.descEn, h.descBn)}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF] group-hover:underline">
                  {t(h.ctaEn, h.ctaBn)} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Upcoming Major Update Teaser */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-col md:flex-row md:items-center justify-between gap-5 rounded-2xl border border-[#7C3AED]/30 dark:border-[#36D1FF]/35 p-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6D28D9] dark:text-[#36D1FF]">
              <Wand2 className="h-4 w-4" />
              <span>{t('COMING SOON · v3.6 NEXT MAJOR UPDATE', 'শীঘ্রই আসছে · v3.6 বড় আপডেট')}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1A1033] dark:text-white">
              {t(
                'AI Theme Generator — Full Keyboard Customization Studio',
                'AI থিম জেনারেটর — সম্পূর্ণ কিবোর্ড কাস্টমাইজেশন স্টুডিও'
              )}
            </h2>
            <p className="max-w-3xl text-sm text-[#4A3D6B] dark:text-slate-300">
              {t(
                'Describe any theme in English, Bangla, or Banglish to generate custom palettes, 8 keycap styles, procedural animated canvas wallpapers (Aurora, Neon Grid, Sakura, Starfield, Matrix), follow-up AI edits, and multi-theme 2-column saving.',
                'বাংলা, বাংলিশ বা ইংরেজিতে লিখেই তৈরি করুন নিজস্ব কালার প্যালেট, ৮টি কীক্যাপ স্টাইল, অ্যানিমেটেড ক্যানভাস ওয়ালপেপার (অরোরা, নিয়ন গ্রিড, সাকুরা, স্টারফিল্ড, ম্যাট্রিক্স) ও ২-কলাম থিম লাইব্রেরি।'
              )}
            </p>
          </div>
          <Link
            to="/update#coming-soon"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7C3AED] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff] transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-4 w-4" />
            {t('Preview Coming Soon', 'নতুন আপডেট প্রিভিউ')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Live /feed.json Preview Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1033] dark:text-white">
              {t('Live Feed Highlights', 'লাইভ ফিড হাইলাইটস')}
            </h2>
            <p className="mt-1 text-sm text-[#524670] dark:text-slate-400">
              {t(
                'Synced directly from /feed.json for both this portal and EMO Keys Android.',
                'ওয়েবসাইট ও EMO Keys অ্যাপের জন্য সরাসরি /feed.json থেকে সিঙ্ক করা।'
              )}
            </p>
          </div>
          <Link to="/update" className="text-sm font-semibold text-[#6D28D9] dark:text-[#36D1FF] hover:underline">
            {t('Full Changelog →', 'সব আপডেট দেখুন →')}
          </Link>
        </div>

        {feedLoading && !feed ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white/70 dark:bg-[#141026]/60"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {(feed?.items ?? []).slice(0, 4).map((item) => (
              <article
                key={item.id}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 hover:border-[#7C3AED]/40 dark:hover:border-purple-600/50 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#524670] dark:text-slate-400">
                    <span className="font-semibold text-[#6D28D9] dark:text-[#36D1FF] uppercase">{item.category}</span>
                    {item.versionTag && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num text-[#3B1E78] dark:text-slate-300">{item.versionTag}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <time className="font-mono-num" dateTime={item.publishedAt}>
                      {item.publishedAt}
                    </time>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#1A1033] dark:text-white">
                    {t(item.title, item.titleBn)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A3D6B] dark:text-slate-300">
                    {t(item.summary, item.summaryBn)}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-purple-200/70 dark:border-purple-900/50 flex items-center justify-between text-xs">
                  <Link
                    to={item.url || '/update'}
                    className="font-semibold text-[#6D28D9] dark:text-[#36D1FF] hover:underline"
                  >
                    {t('Open section →', 'বিস্তারিত →')}
                  </Link>
                  <span className="font-mono-num text-[#6E608F] dark:text-slate-500">rev {item.revision}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Trust Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel grid grid-cols-1 gap-6 rounded-2xl p-6 sm:p-8 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <Cpu className="h-5 w-5 text-[#7C3AED] dark:text-[#36D1FF] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#1A1033] dark:text-white">
                {t('PerfRecorder Lag Guard', 'PerfRecorder ল্যাগ সুরক্ষা')}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#524670] dark:text-slate-400">
                {t(
                  'Automatic frame-latency guard keeps fast Bangla & English typing smooth even with visual key effects.',
                  'ভিজ্যুয়াল কী-ইফেক্ট চালু থাকলেও দ্রুত টাইপিংয়ে কোনো ল্যাগ হতে দেয় না।'
                )}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Lock className="h-5 w-5 text-[#6D28D9] dark:text-[#A78BFA] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#1A1033] dark:text-white">
                {t('Secret AES Steganography', 'সিক্রেট AES স্টেনোগ্রাফি')}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#524670] dark:text-slate-400">
                {t(
                  'Hide encrypted secrets inside ordinary sentences and decode them automatically above your keyboard.',
                  'সাধারণ বাক্যের ভেতর AES এনক্রিপ্টেড মেসেজ পাঠান এবং কপি করলেই অটো ডিকোড দেখুন।'
                )}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#059669] dark:text-[#22E58A] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#1A1033] dark:text-white">
                {t('Zero Ads · Zero Keylogging', 'অ্যাড-মুক্ত ও শূন্য ডেটা সংগ্রহ')}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#524670] dark:text-slate-400">
                {t(
                  'Keystrokes never leave your Android phone and password fields stay strictly isolated.',
                  'টাইপ করা কোনো তথ্য সার্ভারে যায় না এবং পাসওয়ার্ড ফিল্ড সম্পূর্ণ সুরক্ষিত থাকে।'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TikTok Quick Highlight Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <Download className="h-5 w-5 text-[#059669] dark:text-[#22E58A] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-base font-bold text-[#1A1033] dark:text-white">
                {t('Built-in TikTok No-Watermark HD Saver', 'কিবোর্ডের ভেতরেই TikTok ওয়াটারমার্ক-ফ্রি HD সেভার')}
              </h3>
              <p className="mt-1 text-xs text-[#524670] dark:text-slate-400">
                {t(
                  'Copy any TikTok link, tap Download from your keyboard suggestion bar, and watch live % progress straight to Gallery.',
                  'লিংক কপি করলেই কিবোর্ডে ডাউনলোড ব্যানার আসবে—লাইভ % প্রোগ্রেসসহ সরাসরি গ্যালারিতে সেভ।'
                )}
              </p>
            </div>
          </div>
          <Link
            to="/features"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-purple-200 dark:border-purple-800/70 bg-white dark:bg-[#19132E] px-4 py-2 text-xs font-bold text-[#6D28D9] dark:text-[#36D1FF] hover:border-[#7C3AED] whitespace-nowrap shrink-0"
          >
            {t('Explore All Features', 'সব ফিচার দেখুন')}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
