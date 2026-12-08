import {Check, Layers} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {usePortal} from '../context/PortalContext';
import {CORE_FEATURES, EMO_THEMES} from '../data/emoContent';

export function FeaturesPage() {
  const {t, feed} = usePortal();
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(CORE_FEATURES.map((f) => f.category)))];
  const visibleFeatures =
    selectedCat === 'All'
      ? CORE_FEATURES
      : CORE_FEATURES.filter((f) => f.category === selectedCat);

  const feedFeatures = (feed?.items ?? []).filter((item) => item.category === 'feature');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <header className="border-b border-purple-200/80 dark:border-purple-900/50 pb-8">
        <p className="text-xs font-semibold tracking-wider text-[#6D28D9] dark:text-[#36D1FF] uppercase">
          {t('Core & New Capabilities', 'মূল ও নতুন ফিচারসমূহ')}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white">
          {t('All EMO Keys v3.5+ Features', 'EMO Keys v3.5+-এর সব ফিচার')}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#4A3D6B] dark:text-slate-300">
          {t(
            'Avro Phonetic & Probhat Bangla typing, Live Video Keyboard Wallpapers with auto key tinting, Virtual Phone live demo, EMO Jarvis Barge-In voice AI, 512px Anime & EMO stickers, TikTok HD saver, 9 living companion themes, Secret AES Vault, and AFK Auto-Chat.',
            'অভ্র ফনেটিক ও প্রভাত বাংলা, অটো কী-থিমসহ লাইভ ভিডিও ওয়ালপেপার, ভার্চুয়াল ফোন ডেমো, EMO Jarvis ভয়েস AI, ৫১২px অ্যানিমে ও ইমো স্টিকার, TikTok HD সেভার, ৯টি লাইভ থিম এবং সিক্রেট AES ভল্ট।'
          )}
        </p>
      </header>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              selectedCat === cat
                ? 'bg-[#7C3AED] text-white dark:bg-[#36D1FF] dark:text-slate-950'
                : 'border border-purple-200 bg-white/90 text-[#4A3D6B] hover:border-[#7C3AED] dark:border-purple-900/60 dark:bg-[#17122B] dark:text-slate-300 dark:hover:border-slate-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleFeatures.map((feat) => (
          <article key={feat.id} className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
                  {t(feat.category, feat.categoryBn)}
                </span>
                <span className="font-mono-num text-[#6E608F] dark:text-slate-400">{feat.tag}</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-[#1A1033] dark:text-white">
                {t(feat.titleEn, feat.titleBn)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A3D6B] dark:text-slate-300">
                {t(feat.summaryEn, feat.summaryBn)}
              </p>
              <ul className="mt-4 space-y-2 border-t border-purple-200/70 dark:border-purple-900/50 pt-4">
                {(t('en', 'bn') === 'bn' ? feat.bulletsBn : feat.bulletsEn).map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#4A3D6B] dark:text-slate-300">
                    <Check className="h-4 w-4 shrink-0 text-[#059669] dark:text-[#22E58A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            {feat.linkTo && (
              <div className="mt-5 pt-3 border-t border-purple-200/70 dark:border-purple-900/50">
                <Link to={feat.linkTo} className="text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF] hover:underline">
                  {t('Deep Dive →', 'বিস্তারিত দেখুন →')}
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* 9 HD EMO Companion Themes */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-[#7C3AED] dark:text-[#7C5CFF]" />
          <h2 className="font-display text-2xl font-bold text-[#1A1033] dark:text-white">
            {t('9 Living HD EMO Companion Themes', '৯টি জীবন্ত HD EMO কম্প্যানিয়ন থিম')}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EMO_THEMES.map((theme) => (
            <div key={theme.id} className="glass-panel rounded-xl p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-4 w-4 rounded-full border border-purple-300/60 dark:border-white/30"
                    style={{backgroundColor: theme.primary}}
                  />
                  <h3 className="font-display text-base font-bold text-[#1A1033] dark:text-white">
                    {t(theme.name, theme.nameBn)}
                  </h3>
                </div>
                <span className="font-mono-num text-xs text-[#524670] dark:text-slate-400">{theme.particle}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4A3D6B] dark:text-slate-300">
                {t(theme.traitEn, theme.traitBn)}
              </p>
              <p className="mt-2 text-[11px] text-[#6E608F] dark:text-slate-400">
                {t('Favorite Prop:', 'প্রিয় প্রপ:')}{' '}
                <span className="font-semibold text-[#1A1033] dark:text-slate-200">{theme.favoriteProp}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Live /feed.json Feature Entries */}
      {feedFeatures.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#1A1033] dark:text-white">
            {t('Featured in /feed.json', '/feed.json-এ প্রকাশিত ফিচার')}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {feedFeatures.map((item) => (
              <article key={item.id} id={item.id} className="glass-panel rounded-xl p-5">
                <div className="flex items-center gap-2 text-xs text-[#524670] dark:text-slate-400">
                  <span className="font-semibold text-[#059669] dark:text-[#22E58A]">{item.versionTag || 'FEATURE'}</span>
                  <span>·</span>
                  <time className="font-mono-num" dateTime={item.publishedAt}>{item.publishedAt}</time>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#1A1033] dark:text-white">
                  {t(item.title, item.titleBn)}
                </h3>
                <p className="mt-1.5 text-sm text-[#4A3D6B] dark:text-slate-300">{t(item.summary, item.summaryBn)}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
