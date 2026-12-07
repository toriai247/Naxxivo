import {Check, Copy, ExternalLink, RefreshCw} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {usePortal} from '../context/PortalContext';

export function Footer() {
  const {
    t,
    feed,
    feedStatus,
    stickersManifest,
    stickersStatus,
    wallpapersManifest,
    wallpapersStatus,
    refreshFeeds,
  } = usePortal();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [inspectTarget, setInspectTarget] = useState<'feed' | 'stickers' | 'wallpapers' | null>(null);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#080B13] py-12 text-sm text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Live JSON Feed & Sticker API Inspector */}
        <div className="rounded-xl border border-slate-800 bg-[#0F1523] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="font-display text-base font-bold text-white">
                {t(
                  'Live App Sync Endpoints (/feed.json, /stickers.json & /wallpapers.json)',
                  'লাইভ অ্যাপ সিঙ্ক এন্ডপয়েন্ট (/feed.json, /stickers.json ও /wallpapers.json)'
                )}
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                {t(
                  'Fetched automatically by EMO Keys Android with CORS and byte-range streaming enabled on Vercel.',
                  'EMO Keys অ্যান্ড্রয়েড অ্যাপ স্বয়ংক্রিয়ভাবে Vercel থেকে সিঙ্ক করে।'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={refreshFeeds}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-[#36D1FF]/60 hover:text-[#36D1FF] transition-colors whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {t('Re-test Endpoints', 'আবার টেস্ট করুন')}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* /feed.json */}
            <div className="rounded-lg border border-slate-800/90 bg-[#0B0F19] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-num text-xs font-semibold text-[#36D1FF]">/feed.json</span>
                <span
                  className={`font-mono-num text-xs font-semibold ${
                    feedStatus?.ok ? 'text-[#22E58A]' : 'text-amber-400'
                  }`}
                >
                  {feedStatus?.ok
                    ? `HTTP ${feedStatus.status} · ${feedStatus.latencyMs}ms · Rev ${feed?.feedRevision ?? '-'}`
                    : t('Checking...', 'যাচাই হচ্ছে...')}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                {t(
                  `${feed?.items.length ?? 0} feed items · Updated ${feed?.updatedAt?.slice(0, 10) ?? '-'}`,
                  `${feed?.items.length ?? 0}টি আইটেম · আপডেট ${feed?.updatedAt?.slice(0, 10) ?? '-'}`
                )}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('feed', `${origin}/feed.json`)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
                >
                  {copiedKey === 'feed' ? <Check className="h-3.5 w-3.5 text-[#22E58A]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedKey === 'feed' ? t('Copied', 'কপি হয়েছে') : t('Copy URL', 'URL কপি')}
                </button>
                <button
                  type="button"
                  onClick={() => setInspectTarget(inspectTarget === 'feed' ? null : 'feed')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-[#36D1FF]/60 cursor-pointer"
                >
                  {inspectTarget === 'feed' ? t('Hide JSON', 'লুকান') : t('Inspect JSON', 'JSON দেখুন')}
                </button>
                <a
                  href="/feed.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#36D1FF] hover:underline"
                >
                  {t('Open raw', 'ওপেন')} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* /stickers.json */}
            <div className="rounded-lg border border-slate-800/90 bg-[#0B0F19] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-num text-xs font-semibold text-[#7C5CFF]">/stickers.json</span>
                <span
                  className={`font-mono-num text-xs font-semibold ${
                    stickersStatus?.ok ? 'text-[#22E58A]' : 'text-amber-400'
                  }`}
                >
                  {stickersStatus?.ok
                    ? `HTTP ${stickersStatus.status} · ${stickersStatus.latencyMs}ms · v${stickersManifest?.packVersion ?? 1}`
                    : t('Checking...', 'যাচাই হচ্ছে...')}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                {t(
                  `${stickersManifest?.packs.length ?? 0} anime packs · ${
                    stickersManifest?.packs.reduce((sum, p) => sum + p.stickers.length, 0) ?? 0
                  } transparent 512px stickers`,
                  `${stickersManifest?.packs.length ?? 0}টি অ্যানিমে প্যাক · ${
                    stickersManifest?.packs.reduce((sum, p) => sum + p.stickers.length, 0) ?? 0
                  }টি ৫১২px স্টিকার`
                )}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('stickers', `${origin}/stickers.json`)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
                >
                  {copiedKey === 'stickers' ? <Check className="h-3.5 w-3.5 text-[#22E58A]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedKey === 'stickers' ? t('Copied', 'কপি হয়েছে') : t('Copy URL', 'URL কপি')}
                </button>
                <button
                  type="button"
                  onClick={() => setInspectTarget(inspectTarget === 'stickers' ? null : 'stickers')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-[#7C5CFF]/60 cursor-pointer"
                >
                  {inspectTarget === 'stickers' ? t('Hide JSON', 'লুকান') : t('Inspect JSON', 'JSON দেখুন')}
                </button>
                <a
                  href="/stickers.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#36D1FF] hover:underline"
                >
                  {t('Open raw', 'ওপেন')} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
            {/* /wallpapers.json */}
            <div className="rounded-lg border border-slate-800/90 bg-[#0B0F19] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-num text-xs font-semibold text-[#22E58A]">/wallpapers.json</span>
                <span
                  className={`font-mono-num text-xs font-semibold ${
                    wallpapersStatus?.ok ? 'text-[#22E58A]' : 'text-amber-400'
                  }`}
                >
                  {wallpapersStatus?.ok
                    ? `HTTP ${wallpapersStatus.status} · ${wallpapersStatus.latencyMs}ms · v${wallpapersManifest?.schemaVersion ?? 1}`
                    : t('Checking...', 'যাচাই হচ্ছে...')}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                {t(
                  `${wallpapersManifest?.wallpapers.length ?? 0} HD video loops · Auto key tint presets`,
                  `${wallpapersManifest?.wallpapers.length ?? 0}টি HD ভিডিও লুপ · অটো কী-থিম প্রিসেট`
                )}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('wallpapers', `${origin}/wallpapers.json`)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
                >
                  {copiedKey === 'wallpapers' ? <Check className="h-3.5 w-3.5 text-[#22E58A]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedKey === 'wallpapers' ? t('Copied', 'কপি হয়েছে') : t('Copy URL', 'URL কপি')}
                </button>
                <button
                  type="button"
                  onClick={() => setInspectTarget(inspectTarget === 'wallpapers' ? null : 'wallpapers')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-[#22E58A]/60 cursor-pointer"
                >
                  {inspectTarget === 'wallpapers' ? t('Hide JSON', 'লুকান') : t('Inspect JSON', 'JSON দেখুন')}
                </button>
                <a
                  href="/wallpapers.json"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#36D1FF] hover:underline"
                >
                  {t('Open raw', 'ওপেন')} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {inspectTarget && (
            <pre className="mt-4 max-h-72 overflow-auto rounded-lg border border-slate-800 bg-[#070A11] p-4 font-mono-num text-xs text-slate-300">
              {JSON.stringify(
                inspectTarget === 'feed'
                  ? feed
                  : inspectTarget === 'stickers'
                    ? stickersManifest
                    : wallpapersManifest,
                null,
                2
              )}
            </pre>
          )}
        </div>

        {/* Bottom Copyright & Navigation */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-semibold text-white">EMO Keys — Smart Bangla &amp; English Keyboard</p>
            <p className="mt-1 text-xs text-slate-500">
              {t(
                '100% on-device keystrokes · Zero cloud keylogging · Built for Vercel clean URLs.',
                '১০০% অফলাইন কীস্ট্রোক · কোনো ক্লাউড লগিং নেই · Vercel হোস্টিং।'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-300">
            <Link to="/features" className="hover:text-[#36D1FF]">{t('Features', 'ফিচার')}</Link>
            <Link to="/update" className="hover:text-[#36D1FF]">{t('Updates', 'আপডেট')}</Link>
            <Link to="/stickers" className="hover:text-[#36D1FF]">{t('Stickers', 'স্টিকার')}</Link>
            <Link to="/wallpapers" className="hover:text-[#36D1FF]">{t('Wallpapers', 'ওয়ালপেপার')}</Link>
            <Link to="/jarvis" className="hover:text-[#36D1FF]">{t('Jarvis AI', 'জার্ভিস AI')}</Link>
            <Link to="/vs" className="hover:text-[#36D1FF]">{t('Compare', 'তুলনা')}</Link>
            <Link to="/how-to-use" className="hover:text-[#36D1FF]">{t('How to Use', 'ব্যবহারবিধি')}</Link>
            <Link to="/news" className="hover:text-[#36D1FF]">{t('News', 'সংবাদ')}</Link>
            <Link to="/others" className="hover:text-[#36D1FF]">{t('Privacy & FAQ', 'প্রাইভেসি ও FAQ')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
