import {ArrowRight, Cpu, Download, Lock, Mic, ShieldCheck, Smile, Sparkles} from 'lucide-react';
import {Link} from 'react-router-dom';
import {InteractiveKeyboardPreview} from '../components/InteractiveKeyboardPreview';
import {usePortal} from '../context/PortalContext';

export function HomePage() {
  const {t, feed, feedLoading} = usePortal();
  const banner = feed?.latestBanner;

  const highlights = [
    {
      icon: Mic,
      color: 'text-[#36D1FF]',
      titleEn: 'EMO Jarvis Barge-In AI',
      titleBn: 'EMO Jarvis লাইভ ভয়েস AI',
      descEn: 'Continuous Bangla, Banglish & English voice with real-time interruption and verified app automation.',
      descBn: 'বিরতিহীন বাংলা, বাংলিশ ও ইংরেজি ভয়েস—মাঝপথে কথা বললেই থামবে ও অ্যাপ টাস্ক করবে।',
      to: '/jarvis',
      ctaEn: 'Explore Jarvis',
      ctaBn: 'জার্ভিস দেখুন',
    },
    {
      icon: Smile,
      color: 'text-[#7C5CFF]',
      titleEn: '512px Anime & EMO Stickers',
      titleBn: '৫১২px অ্যানিমে ও ইমো স্টিকার',
      descEn: '32+ on-device stickers plus importable transparent PNG/WebP Anime packs with Banglish captions.',
      descBn: '৩২+ অফলাইন স্টিকার ও ইমপোর্টযোগ্য ট্রান্সপারেন্ট অ্যানিমে প্যাক।',
      to: '/stickers',
      ctaEn: 'Open Sticker Studio',
      ctaBn: 'স্টিকার স্টুডিও',
    },
    {
      icon: Download,
      color: 'text-[#22E58A]',
      titleEn: 'TikTok No-Watermark HD Saver',
      titleBn: 'টিকটক ওয়াটারমার্ক-ফ্রি HD সেভার',
      descEn: 'Copy any link to save clean HD videos and photo slideshows directly to your Gallery with live % progress.',
      descBn: 'লিংক কপি করলেই লাইভ % প্রোগ্রেসসহ সরাসরি গ্যালারিতে HD ভিডিও সেভ।',
      to: '/features',
      ctaEn: 'See All Features',
      ctaBn: 'সব ফিচার দেখুন',
    },
    {
      icon: ShieldCheck,
      color: 'text-[#36D1FF]',
      titleEn: '100% On-Device Privacy',
      titleBn: '১০০% অফলাইন প্রাইভেসি',
      descEn: 'Zero cloud keylogging, automatic password field isolation, AES Secret Vault, and zero ad clutter.',
      descBn: 'কোনো ক্লাউড লগিং নেই, পাসওয়ার্ড সুরক্ষা ও সিক্রেট AES ভল্ট।',
      to: '/others',
      ctaEn: 'Privacy & Permissions',
      ctaBn: 'প্রাইভেসি ও FAQ',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero */}
      <section className="pt-10 sm:pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-[#36D1FF]">
                <Sparkles className="h-4 w-4" />
                <span>
                  {banner
                    ? `${banner.badge ?? 'v3.5'} · ${t('Latest Release', 'সর্বশেষ রিলিজ')} · Rev ${feed?.feedRevision ?? 36}`
                    : 'v3.5 Build 35+ · EMO Keys'}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12] [text-wrap:balance]">
                {banner
                  ? t(banner.title, banner.titleBn)
                  : t(
                      'EMO Jarvis Barge-In Voice + Emo Stickers + TikTok HD Saver',
                      'EMO Jarvis লাইভ ভয়েস, ইমো স্টিকার ও TikTok HD সেভার আপডেট!'
                    )}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
                {banner
                  ? t(banner.subtitle, banner.subtitleBn)
                  : t(
                      'The all-in-one Bangla & English Android smart keyboard with a living 9-character EMO companion, continuous AI voice, 512px anime stickers, and 100% on-device privacy.',
                      'অভ্র ফনেটিক, প্রভাত ও ইংরেজি কিবোর্ডের সাথে ৯টি জীবন্ত EMO ক্যারেক্টার, জার্ভিস ভয়েস, অ্যানিমে স্টিকার এবং ১০০% অফলাইন প্রাইভেসি।'
                    )}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={banner?.url || '/update'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#36D1FF] px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-[#62dcff] transition-colors whitespace-nowrap"
                >
                  {banner ? t(banner.ctaLabel, banner.ctaLabelBn) : t("See What's New", 'নতুন আপডেট দেখুন')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/stickers"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#7C5CFF] hover:text-[#36D1FF] transition-colors whitespace-nowrap"
                >
                  {t('Anime Sticker Studio', 'অ্যানিমে স্টিকার স্টুডিও')}
                </Link>
                <Link
                  to="/how-to-use"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                >
                  {t('30s Setup Guide', '৩০ সেকেন্ড সেটআপ')}
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80 pt-6 text-xs">
                <div>
                  <p className="font-mono-num text-lg font-bold text-white">v3.5+</p>
                  <p className="text-slate-400">{t('Build 35 Expanded', 'বিল্ড ৩৫+ আপডেট')}</p>
                </div>
                <div>
                  <p className="font-mono-num text-lg font-bold text-[#36D1FF]">9 HD</p>
                  <p className="text-slate-400">{t('Living EMO Themes', 'জীবন্ত EMO থিম')}</p>
                </div>
                <div>
                  <p className="font-mono-num text-lg font-bold text-[#22E58A]">4.9 ★</p>
                  <p className="text-slate-400">{t('2,100+ Reviews', '২,১০০+ রিভিউ')}</p>
                </div>
                <div>
                  <p className="font-mono-num text-lg font-bold text-[#7C5CFF]">100%</p>
                  <p className="text-slate-400">{t('On-Device Typing', 'অফলাইন টাইপিং')}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <InteractiveKeyboardPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {t('Everything Inside EMO Keys', 'EMO Keys-এর মূল শক্তি')}
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              {t(
                'Built for speed, privacy, and expressive Bangla + English messaging.',
                'দ্রুত টাইপিং, পূর্ণ প্রাইভেসি এবং বাংলা-ইংরেজি স্মার্ট চ্যাটিংয়ের জন্য তৈরি।'
              )}
            </p>
          </div>
          <Link to="/vs" className="text-sm font-semibold text-[#36D1FF] hover:underline">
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
                className="group glass-panel flex flex-col justify-between rounded-2xl p-6 hover:border-[#36D1FF]/50 transition-colors"
              >
                <div>
                  <Icon className={`h-6 w-6 ${h.color}`} />
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {t(h.titleEn, h.titleBn)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {t(h.descEn, h.descBn)}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#36D1FF] group-hover:underline">
                  {t(h.ctaEn, h.ctaBn)} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Live /feed.json Preview Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {t('Live Feed Highlights', 'লাইভ ফিড হাইলাইটস')}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {t(
                'Synced directly from /feed.json for both this portal and EMO Keys Android.',
                'ওয়েবসাইট ও EMO Keys অ্যাপের জন্য সরাসরি /feed.json থেকে সিঙ্ক করা।'
              )}
            </p>
          </div>
          <Link to="/update" className="text-sm font-semibold text-[#36D1FF] hover:underline">
            {t('Full Changelog →', 'সব আপডেট দেখুন →')}
          </Link>
        </div>

        {feedLoading && !feed ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-36 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/50" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {(feed?.items ?? []).slice(0, 4).map((item) => (
              <article
                key={item.id}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 hover:border-slate-600 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                    <span className="font-semibold text-[#36D1FF] uppercase">{item.category}</span>
                    {item.versionTag && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num text-slate-300">{item.versionTag}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <time className="font-mono-num" dateTime={item.publishedAt}>
                      {item.publishedAt}
                    </time>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {t(item.title, item.titleBn)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {t(item.summary, item.summaryBn)}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <Link to={item.url || '/update'} className="font-semibold text-[#36D1FF] hover:underline">
                    {t('Open section →', 'বিস্তারিত →')}
                  </Link>
                  <span className="font-mono-num text-slate-500">rev {item.revision}</span>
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
            <Cpu className="h-5 w-5 text-[#36D1FF] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                {t('PerfRecorder Lag Guard', 'PerfRecorder ল্যাগ সুরক্ষা')}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {t(
                  'Automatic frame-latency guard keeps fast Bangla & English typing smooth even with visual key effects.',
                  'ভিজ্যুয়াল কী-ইফেক্ট চালু থাকলেও দ্রুত টাইপিংয়ে কোনো ল্যাগ হতে দেয় না।'
                )}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Lock className="h-5 w-5 text-[#7C5CFF] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                {t('Secret AES Steganography', 'সিক্রেট AES স্টেনোগ্রাফি')}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {t(
                  'Hide encrypted secrets inside ordinary sentences and decode them automatically above your keyboard.',
                  'সাধারণ বাক্যের ভেতর AES এনক্রিপ্টেড মেসেজ পাঠান এবং কপি করলেই অটো ডিকোড দেখুন।'
                )}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#22E58A] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                {t('Zero Ads · Zero Keylogging', 'অ্যাড-মুক্ত ও শূন্য ডেটা সংগ্রহ')}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {t(
                  'Keystrokes never leave your Android phone and password fields stay strictly isolated.',
                  'টাইপ করা কোনো তথ্য সার্ভারে যায় না এবং পাসওয়ার্ড ফিল্ড সম্পূর্ণ সুরক্ষিত থাকে।'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
