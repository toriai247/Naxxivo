import {CheckCircle2, Clock, Layers, Palette, Sliders, Sparkles, Wand2} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ComingSoonThemePreview} from '../components/ComingSoonThemePreview';
import {usePortal} from '../context/PortalContext';
import {CHANGELOG_RELEASES, UPCOMING_AI_THEME_UPDATE} from '../data/emoContent';

export function UpdatePage() {
  const {t, feed, feedLoading} = usePortal();
  const updateItems = (feed?.items ?? []).filter((item) => item.category === 'update');

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header className="border-b border-purple-200/80 dark:border-purple-900/50 pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
          <Sparkles className="h-4 w-4" />
          <span className="font-mono-num">
            {t(`Feed Revision ${feed?.feedRevision ?? 43}`, `ফিড রিভিশন ${feed?.feedRevision ?? 43}`)}
          </span>
        </div>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white">
          {t('Upcoming & Latest Updates', 'আসন্ন ও সর্বশেষ আপডেট')}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#4A3D6B] dark:text-slate-300">
          {t(
            'Preview the upcoming v3.6 AI Theme Generator Studio alongside v3.5+ Live Video Wallpapers, Virtual Phone keyboard demo, EMO Jarvis Barge-In Voice, and Anime Stickers.',
            'আসন্ন v3.6 AI থিম জেনারেটর স্টুডিওর প্রিভিউ, v3.5+ লাইভ ভিডিও ওয়ালপেপার, ভার্চুয়াল ফোন কিবোর্ড ডেমো, EMO Jarvis ভয়েস ও অ্যানিমে স্টিকার আপডেট।'
          )}
        </p>
      </header>

      {/* COMING SOON: AI Theme Generator Studio */}
      <section
        id="coming-soon"
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-[#7C3AED]/35 dark:border-[#36D1FF]/35 space-y-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED]/12 dark:bg-[#36D1FF]/15 px-3 py-1 text-xs font-bold text-[#6D28D9] dark:text-[#36D1FF]">
            <Clock className="h-3.5 w-3.5" />
            <span>{t(UPCOMING_AI_THEME_UPDATE.badgeEn, UPCOMING_AI_THEME_UPDATE.badgeBn)}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{UPCOMING_AI_THEME_UPDATE.targetVersion}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#22E58A]">
            <Wand2 className="h-3.5 w-3.5" />
            {t('In Active Development', 'শীঘ্রই অ্যাপে আসছে')}
          </span>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A1033] dark:text-white [text-wrap:balance]">
            {t(UPCOMING_AI_THEME_UPDATE.titleEn, UPCOMING_AI_THEME_UPDATE.titleBn)}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#4A3D6B] dark:text-slate-300">
            {t(UPCOMING_AI_THEME_UPDATE.subtitleEn, UPCOMING_AI_THEME_UPDATE.subtitleBn)}
          </p>
        </div>

        {/* Interactive Concept Preview */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#36D1FF]">
              {t('Interactive Procedural Wallpaper Concept Preview', 'ইন্টারেক্টিভ লাইভ ক্যানভাস কনসেপ্ট প্রিভিউ')}
            </p>
            <ComingSoonThemePreview />
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3">
            {UPCOMING_AI_THEME_UPDATE.highlights.map((hl, idx) => {
              const Icons = [Wand2, Layers, Sliders, Palette];
              const Icon = Icons[idx % Icons.length];
              return (
                <div
                  key={hl.titleEn}
                  className="rounded-xl border border-purple-200/80 dark:border-purple-900/60 bg-white/85 dark:bg-[#151028] p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1A1033] dark:text-white">
                    <Icon className="h-4 w-4 text-[#7C3AED] dark:text-[#36D1FF] shrink-0" />
                    <span>{t(hl.titleEn, hl.titleBn)}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A3D6B] dark:text-slate-300">
                    {t(hl.descEn, hl.descBn)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6 AI-Controlled Design Layers */}
        <div className="border-t border-purple-200/70 dark:border-purple-900/50 pt-5 space-y-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#36D1FF]">
            {t('6 Keyboard Layers AI Will Control Automatically', 'AI যে ৬টি লেয়ার নিজে থেকেই ডিজাইন করবে')}
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {UPCOMING_AI_THEME_UPDATE.vocabLayers.map((layer, idx) => (
              <div
                key={layer.nameEn}
                className="rounded-xl border border-purple-200/70 dark:border-purple-900/50 bg-[#FAF7FF] dark:bg-[#120D22] p-3.5"
              >
                <p className="text-xs font-bold text-[#1A1033] dark:text-white">
                  <span className="font-mono-num text-[#7C3AED] dark:text-[#36D1FF] mr-1.5">
                    0{idx + 1}.
                  </span>
                  {t(layer.nameEn, layer.nameBn)}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#524670] dark:text-slate-400">
                  {t(layer.detailEn, layer.detailBn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live /feed.json Update Items */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#1A1033] dark:text-white">
          {t('Live App Update Feed (/feed.json)', 'লাইভ অ্যাপ আপডেট ফিড (/feed.json)')}
        </h2>
        {feedLoading && !feed ? (
          <div className="h-32 animate-pulse rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white/70 dark:bg-[#141026]/60" />
        ) : (
          <div className="space-y-4">
            {updateItems.map((item) => (
              <article key={item.id} id={item.id} className="glass-panel rounded-2xl p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#524670] dark:text-slate-400">
                  <span className="font-semibold text-[#6D28D9] dark:text-[#36D1FF]">{item.versionTag || 'UPDATE'}</span>
                  <span>·</span>
                  <time className="font-mono-num" dateTime={item.publishedAt}>{item.publishedAt}</time>
                  {item.isPinned && (
                    <>
                      <span>·</span>
                      <span className="font-semibold text-[#059669] dark:text-[#22E58A]">{t('Pinned', 'পিন করা')}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#1A1033] dark:text-white">
                  {t(item.title, item.titleBn)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A3D6B] dark:text-slate-300">
                  {t(item.summary, item.summaryBn)}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Detailed Release Timeline */}
      <section className="space-y-6">
        <h2 className="font-display text-xl font-bold text-[#1A1033] dark:text-white">
          {t('Version History Timeline', 'ভার্সন ইতিহাস টাইমলাইন')}
        </h2>
        <div className="space-y-6">
          {CHANGELOG_RELEASES.map((rel) => (
            <article key={rel.version} className="glass-panel rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-200/70 dark:border-purple-900/50 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-num text-sm font-bold text-[#6D28D9] dark:text-[#36D1FF]">{rel.version}</span>
                  <span className="text-xs font-semibold text-[#524670] dark:text-slate-400">· {rel.badge}</span>
                </div>
                <time className="font-mono-num text-xs text-[#524670] dark:text-slate-400" dateTime={rel.date}>
                  {rel.date}
                </time>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#1A1033] dark:text-white">
                {t(rel.titleEn, rel.titleBn)}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {(t('en', 'bn') === 'bn' ? rel.highlightsBn : rel.highlightsEn).map((line, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#4A3D6B] dark:text-slate-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669] dark:text-[#22E58A] mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          to="/try"
          className="rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff]"
        >
          {t('Try Virtual Keyboard →', 'ভার্চুয়াল কিবোর্ড ট্রাই করুন →')}
        </Link>
        <Link
          to="/wallpapers"
          className="rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#22E58A]"
        >
          {t('Explore Live Wallpapers →', 'লাইভ ওয়ালপেপার দেখুন →')}
        </Link>
        <Link
          to="/stickers"
          className="rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#7C5CFF]"
        >
          {t('Open Anime Stickers →', 'অ্যানিমে স্টিকার দেখুন →')}
        </Link>
      </div>
    </div>
  );
}
