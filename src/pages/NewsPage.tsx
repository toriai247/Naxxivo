import {Megaphone} from 'lucide-react';
import {Link} from 'react-router-dom';
import {usePortal} from '../context/PortalContext';

export function NewsPage() {
  const {t, feed, feedLoading} = usePortal();
  const newsItems = (feed?.items ?? []).filter((item) => item.category === 'news');

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <header className="border-b border-purple-200/80 dark:border-purple-900/50 pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
          <Megaphone className="h-4 w-4" />
          <span>{t('Announcements & Tips', 'ঘোষণা ও টিপস')}</span>
        </div>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white">
          {t('Community News & Release Notes', 'কমিউনিটি নিউজ ও রিলিজ নোট')}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#4A3D6B] dark:text-slate-300">
          {t(
            'Official updates on Vercel hosting migration, privacy engineering, and community milestones synced from /feed.json.',
            'Vercel হোস্টিং মাইগ্রেশন, প্রাইভেসি সুরক্ষা ও কমিউনিটি মাইলফলকের অফিশিয়াল খবর।'
          )}
        </p>
      </header>

      {feedLoading && !feed ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[1, 2].map((i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white/70 dark:bg-[#141026]/60" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {newsItems.map((item) => (
            <article key={item.id} id={item.id} className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#524670] dark:text-slate-400">
                  <span className="font-semibold text-[#6D28D9] dark:text-[#36D1FF]">{item.versionTag || 'NEWS'}</span>
                  <span>·</span>
                  <time className="font-mono-num" dateTime={item.publishedAt}>{item.publishedAt}</time>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-[#1A1033] dark:text-white">
                  {t(item.title, item.titleBn)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4A3D6B] dark:text-slate-300">
                  {t(item.summary, item.summaryBn)}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-purple-200/70 dark:border-purple-900/50 flex items-center justify-between text-xs text-[#6E608F] dark:text-slate-500">
                <span className="font-mono-num">#{item.id}</span>
                <span className="font-mono-num">rev {item.revision}</span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Helpful Tip Card */}
      <section className="glass-panel rounded-2xl p-6 space-y-3">
        <h2 className="font-display text-lg font-bold text-[#1A1033] dark:text-white">
          {t('Update Feed Domain Inside EMO Keys', 'EMO Keys অ্যাপে নতুন Vercel ডোমেইন সেট করুন')}
        </h2>
        <p className="text-sm leading-relaxed text-[#4A3D6B] dark:text-slate-300">
          {t(
            'Open EMO Keys → Control Center → Web Feed Settings and set your Vercel site URL. The app checks /feed.json every 6 hours or immediately when you tap Sync Now.',
            'EMO Keys → Control Center → Web Feed Settings-এ গিয়ে আপনার নতুন Vercel ডোমেইন সেভ করুন। প্রতি ৬ ঘণ্টায় অথবা Sync Now চাপলেই /feed.json সিঙ্ক হবে।'
          )}
        </p>
        <Link to="/others" className="inline-block text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF] hover:underline">
          {t('View Feed Settings & Permissions Guide →', 'ফিড সেটিংস ও পারমিশন গাইড দেখুন →')}
        </Link>
      </section>
    </div>
  );
}
