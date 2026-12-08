import {Check, Sparkles, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import {usePortal} from '../context/PortalContext';
import {COMPARISON_ROWS} from '../data/emoContent';

const UNIQUENESS_PILLARS = [
  {
    num: '01',
    titleEn: 'A Living Pet Synced Across Every Surface',
    titleBn: 'প্রতিটি স্ক্রিনে জীবন্ত কম্প্যানিয়ন',
    descEn:
      'Most keyboards use static wallpapers. EMO Keys syncs your chosen character across App Home, Keyboard Visor, Free-Roam Overlay, and My EMO Moods stickers.',
    descBn:
      'সাধারণ কিবোর্ডে শুধু স্থির ছবি থাকে; EMO Keys-এ আপনার ক্যারেক্টার হোম, কিবোর্ড, ফ্রি-রোম ও স্টিকার সব জায়গায় সিঙ্ক হয়।',
  },
  {
    num: '02',
    titleEn: 'Free On-Device + Anime Stickers Without Bloat',
    titleBn: 'ব্লোট ছাড়াই অফলাইন ও অ্যানিমে স্টিকার',
    descEn:
      'No separate sticker maker app or paid subscription needed. Send 512px transparent stickers directly in chats or auto Banglish captions.',
    descBn:
      'আলাদা স্টিকার অ্যাপ ছাড়াই চ্যাটে সরাসরি ৫১২px ট্রান্সপারেন্ট স্টিকার বা বাংলিশ ক্যাপশন পাঠান।',
  },
  {
    num: '03',
    titleEn: 'Copy a TikTok Link → Save Straight From Your Keys',
    titleBn: 'TikTok লিংক কপি করে কিবোর্ড থেকেই সেভ',
    descEn:
      'Skip pop-up ad downloader websites. EMO Keys detects links immediately, shows live % progress on EMO’s visor, and saves clean HD media to Gallery.',
    descBn:
      'বিরক্তিকর অ্যাড-ভরা ওয়েবসাইটে না গিয়েই লাইভ % প্রোগ্রেসসহ গ্যালারিতে ওয়াটারমার্ক-ফ্রি HD সেভ।',
  },
  {
    num: '04',
    titleEn: 'Invisible AES Steganography Messaging',
    titleBn: 'সাধারণ টেক্সটের ভেতরে গোপন AES মেসেজ',
    descEn:
      'Wrap AES-encrypted private messages inside innocent everyday Bangla or English sentences. Only trusted contacts with EMO Keys reveal the decode banner.',
    descBn:
      'স্বাভাবিক বাংলা-ইংরেজি বাক্যের ভেতরে AES এনক্রিপ্টেড কথা পাঠান—শুধু বিশ্বস্ত কন্টাক্ট ডিকোড করতে পারবে।',
  },
  {
    num: '05',
    titleEn: 'Locked Keyboard Height — Zero Chat UI Jumps',
    titleBn: 'স্থির কিবোর্ড হাইট — চ্যাট স্ক্রিন লাফায় না',
    descEn:
      'Switch smoothly between Typing, Emoji, Stickers, Copypad, Cursor Edit Pad, and Bangla/English Numpad inside one steady, predictable height.',
    descBn:
      'টাইপিং, ইমোজি, স্টিকার, কপিপ্যাড ও নাম্বার প্যাড বদলালেও কিবোর্ডের উচ্চতা একই থাকে।',
  },
];

export function VsPage() {
  const {t} = usePortal();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <header className="border-b border-purple-200/80 dark:border-purple-900/50 pb-8">
        <p className="text-xs font-semibold tracking-wider text-[#059669] dark:text-[#22E58A] uppercase">
          {t('Keno Best · Side-by-Side Comparison', 'কেন সেরা · পাশাপাশি তুলনা')}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white">
          {t('Others Keyboard vs EMO Keys v3.5+', 'অন্যান্য কিবোর্ড বনাম EMO Keys v3.5+')}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#4A3D6B] dark:text-slate-300">
          {t(
            'Why Bangla & English typists prefer EMO Keys over standard keyboards like Gboard or Ridmik: all-in-one utility, living companion, and zero cloud tracking.',
            'সাধারণ কিবোর্ডের তুলনায় বাংলা ও ইংরেজি টাইপিস্টরা কেন EMO Keys পছন্দ করেন—এক অ্যাপেই সব সুবিধা ও পূর্ণ প্রাইভেসি।'
          )}
        </p>
      </header>

      {/* Comparison Table */}
      <section className="glass-panel overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-purple-200/80 bg-purple-50/90 text-xs uppercase tracking-wider text-[#524670] dark:border-purple-900/50 dark:bg-[#17122B] dark:text-slate-400">
                <th className="px-5 py-4 font-semibold">{t('Capability', 'সুবিধা')}</th>
                <th className="px-5 py-4 font-semibold">{t('Standard Keyboards (Gboard / Ridmik)', 'সাধারণ কিবোর্ড')}</th>
                <th className="px-5 py-4 font-semibold text-[#6D28D9] dark:text-[#36D1FF]">EMO Keys (v3.5+)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-200/70 dark:divide-purple-900/50">
              {COMPARISON_ROWS.map((row, idx) => (
                <tr key={idx} className="hover:bg-purple-50/60 dark:hover:bg-[#17122B]/40">
                  <td className="px-5 py-4 font-semibold text-[#1A1033] dark:text-white">
                    {t(row.capabilityEn, row.capabilityBn)}
                  </td>
                  <td className="px-5 py-4 text-[#524670] dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      {row.othersEn.toLowerCase().includes('not') && <X className="h-3.5 w-3.5 text-rose-500 dark:text-rose-400 shrink-0" />}
                      <span>{t(row.othersEn, row.othersBn)}</span>
                    </span>
                  </td>
                  <td className="px-5 py-4 font-medium text-[#059669] dark:text-[#22E58A]">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="h-4 w-4 shrink-0" />
                      <span>{t(row.emoEn, row.emoBn)}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Keno Best — 5 Uniqueness Pillars */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#7C3AED] dark:text-[#36D1FF]" />
          <h2 className="font-display text-2xl font-bold text-[#1A1033] dark:text-white">
            {t('Keno Best — 5 Things Only EMO Keys Does Together', 'কেন সেরা — ৫টি অনন্য বৈশিষ্ট্য')}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {UNIQUENESS_PILLARS.map((p) => (
            <article key={p.num} className="glass-panel rounded-2xl p-6">
              <span className="font-mono-num text-xs font-bold text-[#6D28D9] dark:text-[#36D1FF]">{p.num}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#1A1033] dark:text-white">
                {t(p.titleEn, p.titleBn)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A3D6B] dark:text-slate-300">
                {t(p.descEn, p.descBn)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/try"
          className="rounded-xl bg-[#7C3AED] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#6D28D9] dark:bg-[#36D1FF] dark:text-slate-950 dark:hover:bg-[#62dcff]"
        >
          {t('Try Virtual Keyboard →', 'ভার্চুয়াল কিবোর্ড ট্রাই করুন →')}
        </Link>
        <Link
          to="/how-to-use"
          className="rounded-xl border border-purple-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#3B1E78] hover:border-[#7C3AED] dark:border-purple-800/70 dark:bg-[#17122B] dark:text-white dark:hover:border-slate-500"
        >
          {t('30-Second Setup Guide', '৩০ সেকেন্ড সেটআপ গাইড')}
        </Link>
      </div>
    </div>
  );
}
