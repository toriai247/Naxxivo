import JSZip from 'jszip';
import {Check, Copy, Download, Package, Search} from 'lucide-react';
import {useState} from 'react';
import {usePortal} from '../context/PortalContext';

type PreviewBg = 'checker' | 'dark' | 'light';

export function StickersPage() {
  const {t, stickersManifest, stickersLoading} = usePortal();
  const [packFilter, setPackFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [previewBg, setPreviewBg] = useState<PreviewBg>('checker');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [zipLoading, setZipLoading] = useState(false);

  const packs = stickersManifest?.packs ?? [];
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const filteredStickers = packs
    .filter((p) => packFilter === 'all' || p.packId === packFilter)
    .flatMap((p) => p.stickers.map((s) => ({...s, packTitleEn: p.titleEn, packTitleBn: p.titleBn})))
    .filter((s) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        s.captionText.toLowerCase().includes(q) ||
        s.titleBn.toLowerCase().includes(q) ||
        (s.character || '').toLowerCase().includes(q)
      );
    });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  const activePack = packs.find((p) => p.packId === packFilter);
  const totalStickersCount = packs.reduce((sum, p) => sum + p.stickers.length, 0);

  const handleDownloadPackZip = async () => {
    if (!stickersManifest || zipLoading) return;
    setZipLoading(true);
    try {
      const zip = new JSZip();
      const targetPacks = activePack ? [activePack] : stickersManifest.packs;
      const scopedManifest = {
        ...stickersManifest,
        packs: targetPacks,
      };
      zip.file('stickers.json', JSON.stringify(scopedManifest, null, 2));
      const targetStickers = targetPacks.flatMap((p) => p.stickers);
      await Promise.all(
        targetStickers.map(async (st) => {
          const [pngRes, webpRes] = await Promise.all([fetch(st.imageUrl), fetch(st.webpUrl)]);
          if (pngRes.ok) {
            zip.file(`png/${st.id}.png`, await pngRes.blob());
          }
          if (webpRes.ok) {
            zip.file(`webp/${st.id}.webp`, await webpRes.blob());
          }
        })
      );
      const blob = await zip.generateAsync({type: 'blob'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = activePack
        ? `emo-stickers-${activePack.packId}-512px.zip`
        : 'emo-anime-stickers-512px.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setZipLoading(false);
    }
  };

  const bgClass =
    previewBg === 'checker'
      ? 'sticker-checkerboard'
      : previewBg === 'dark'
        ? 'bg-[#080612]'
        : 'bg-white';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <header className="flex flex-col gap-6 border-b border-purple-200/80 dark:border-purple-900/50 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#6D28D9] dark:text-[#A78BFA] uppercase">
            {t(
              `512×512 Transparent PNG & WebP · ${packs.length} Packs · ${totalStickersCount} Stickers`,
              `৫১২×৫১২ ট্রান্সপারেন্ট PNG ও WebP · ${packs.length} প্যাক · ${totalStickersCount} স্টিকার`
            )}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white">
            {t('Anime-Style EMO Sticker Studio', 'অ্যানিমে স্টাইল EMO স্টিকার স্টুডিও')}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#4A3D6B] dark:text-slate-300">
            {t(
              'Die-cut glossy anime EMO stickers with white borders and bold Banglish captions. Works in WhatsApp, Messenger & Telegram via commitContent or /stickers.json import.',
              'সাদা ডাই-কাট বর্ডার ও বাংলিশ ক্যাপশনসহ অ্যানিমে EMO স্টিকার। WhatsApp, Messenger ও Telegram-এ সরাসরি পাঠানো বা প্যাক ZIP ডাউনলোড করুন।'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleDownloadPackZip}
            disabled={zipLoading || stickersLoading}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff] disabled:opacity-50 cursor-pointer"
          >
            <Package className="h-4 w-4" />
            {zipLoading
              ? t('Building ZIP...', 'ZIP তৈরি হচ্ছে...')
              : activePack
                ? t(`Download Pack ZIP (${activePack.stickers.length})`, `এই প্যাক ZIP (${activePack.stickers.length})`)
                : t(`Download All ZIP (${totalStickersCount})`, `সব প্যাক ZIP (${totalStickersCount})`)}
          </button>
          <button
            type="button"
            onClick={() => handleCopy('manifest-url', `${origin}/stickers.json`)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-[#36D1FF] cursor-pointer"
          >
            {copiedId === 'manifest-url' ? <Check className="h-4 w-4 text-[#059669] dark:text-[#22E58A]" /> : <Copy className="h-4 w-4" />}
            {copiedId === 'manifest-url' ? t('Copied /stickers.json', 'কপি হয়েছে') : t('Copy /stickers.json URL', '/stickers.json লিংক কপি')}
          </button>
        </div>
      </header>

      {/* Controls */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPackFilter('all')}
            className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
              packFilter === 'all'
                ? 'bg-[#7C3AED] text-white dark:bg-[#7C5CFF]'
                : 'border border-purple-200 bg-white/90 text-[#4A3D6B] hover:border-[#7C3AED] dark:border-purple-900/60 dark:bg-[#17122B] dark:text-slate-300 dark:hover:border-slate-500'
            }`}
          >
            {t('All Packs', 'সব প্যাক')} ({packs.reduce((s, p) => s + p.stickers.length, 0)})
          </button>
          {packs.map((p) => (
            <button
              key={p.packId}
              type="button"
              onClick={() => setPackFilter(p.packId)}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                packFilter === p.packId
                  ? 'bg-[#7C3AED] text-white dark:bg-[#7C5CFF]'
                  : 'border border-purple-200 bg-white/90 text-[#4A3D6B] hover:border-[#7C3AED] dark:border-purple-900/60 dark:bg-[#17122B] dark:text-slate-300 dark:hover:border-slate-500'
              }`}
            >
              {p.icon} {t(p.titleEn, p.titleBn)} ({p.stickers.length})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Background Tester */}
          <div className="inline-flex rounded-lg border border-purple-200 bg-white p-1 text-xs dark:border-purple-900/60 dark:bg-[#17122B]">
            {(['checker', 'dark', 'light'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPreviewBg(mode)}
                className={`rounded-md px-2.5 py-1 font-medium capitalize cursor-pointer ${
                  previewBg === mode
                    ? 'bg-[#7C3AED] text-white dark:bg-purple-700'
                    : 'text-[#524670] hover:text-[#1A1033] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="relative min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E608F] dark:text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('Search caption or character...', 'ক্যাপশন বা ক্যারেক্টার খুঁজুন...')}
              className="w-full rounded-lg border border-purple-200 bg-white py-2 pl-9 pr-3 text-sm text-[#1A1033] placeholder:text-[#7E6FA1] focus:border-[#7C3AED] focus:outline-none dark:border-purple-900/60 dark:bg-[#17122B] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#36D1FF]"
            />
          </div>
        </div>
      </div>

      {/* Stickers Grid */}
      {stickersLoading && !stickersManifest ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white/70 dark:bg-[#141026]/60" />
          ))}
        </div>
      ) : filteredStickers.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-[#1A1033] dark:text-white">{t('No stickers match your search', 'কোনো স্টিকার পাওয়া যায়নি')}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setPackFilter('all');
            }}
            className="mt-4 rounded-lg border border-purple-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#6D28D9] dark:text-[#36D1FF] cursor-pointer"
          >
            {t('Reset filters', 'ফিল্টার রিসেট করুন')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredStickers.map((st) => (
            <article key={st.id} className="glass-panel overflow-hidden rounded-2xl flex flex-col justify-between">
              <div className={`${bgClass} flex items-center justify-center p-6 transition-colors`}>
                <img
                  src={st.imageUrl}
                  alt={`${st.captionText} — ${st.titleBn}`}
                  referrerPolicy="no-referrer"
                  className="h-40 w-40 object-contain drop-shadow-md transition-transform duration-200 hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-4 space-y-3 border-t border-purple-200/70 dark:border-purple-900/50">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#524670] dark:text-slate-400">
                    <span>{st.character || 'EMO'}</span>
                    <span className="font-mono-num">{st.sizePx}px · PNG/WebP</span>
                  </div>
                  <h2 className="mt-1 font-display text-base font-bold text-[#1A1033] dark:text-white">
                    {st.captionText} {st.badgeEmoji}
                  </h2>
                  <p className="text-xs text-[#524670] dark:text-slate-400">{st.titleBn}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={st.imageUrl}
                    download={`${st.id}.png`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#EFEAFF] px-2.5 py-1.5 text-xs font-semibold text-[#4C1D95] hover:bg-[#7C3AED] hover:text-white dark:bg-[#1E1736] dark:text-white dark:hover:bg-[#36D1FF] dark:hover:text-slate-950 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" /> PNG
                  </a>
                  <a
                    href={st.webpUrl}
                    download={`${st.id}.webp`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#EFEAFF] px-2.5 py-1.5 text-xs font-semibold text-[#4C1D95] hover:bg-[#7C3AED] hover:text-white dark:bg-[#1E1736] dark:text-white dark:hover:bg-[#7C5CFF] transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" /> WebP
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(st.id, st.fallbackText)}
                    className="ml-auto inline-flex items-center gap-1 rounded-lg border border-purple-200 px-2.5 py-1.5 text-xs font-medium text-[#4A3D6B] hover:text-[#1A1033] dark:border-purple-800/70 dark:text-slate-300 dark:hover:text-white cursor-pointer"
                  >
                    {copiedId === st.id ? <Check className="h-3.5 w-3.5 text-[#059669] dark:text-[#22E58A]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedId === st.id ? t('Copied', 'কপি') : t('Caption', 'ক্যাপশন')}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
