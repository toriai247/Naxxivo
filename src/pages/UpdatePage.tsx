import {CheckCircle2, Sparkles} from 'lucide-react';
import {Link} from 'react-router-dom';
import {usePortal} from '../context/PortalContext';
import {CHANGELOG_RELEASES} from '../data/emoContent';

export function UpdatePage() {
  const {t, feed, feedLoading} = usePortal();
  const updateItems = (feed?.items ?? []).filter((item) => item.category === 'update');

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header className="border-b border-purple-200/80 dark:border-purple-900/50 pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
          <Sparkles className="h-4 w-4" />
          <span className="font-mono-num">
            {t(`Feed Revision ${feed?.feedRevision ?? 40}`, `ফিড রিভিশন ${feed?.feedRevision ?? 40}`)}
          </span>
        </div>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white">
          {t('Latest Updates & Changelog', 'সর্বশেষ আপডেট ও চেঞ্জলগ')}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#4A3D6B] dark:text-slate-300">
          {t(
            'Track v3.5 Build 35+, the interactive Virtual Phone keyboard demo, Live Video Keyboard Wallpapers, EMO Jarvis Barge-In Voice, Anime Stickers, and live /feed.json updates.',
            'v3.5 Build 35+, ইন্টারঅ্যাক্টিভ ভার্চুয়াল ফোন কিবোর্ড ডেমো, লাইভ ভিডিও কিবোর্ড ওয়ালপেপার, EMO Jarvis ভয়েস আপগ্রেড, অ্যানিমে স্টিকার ও লাইভ /feed.json আপডেটসমূহ।'
          )}
        </p>
      </header>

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
