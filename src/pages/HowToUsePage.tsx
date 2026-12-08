import {Link} from 'react-router-dom';
import {InteractiveKeyboardPreview} from '../components/InteractiveKeyboardPreview';
import {usePortal} from '../context/PortalContext';

const STEPS = [
  {
    num: '01',
    titleEn: 'Enable & Select EMO Keys (30 Seconds)',
    titleBn: '৩০ সেকেন্ডে EMO Keys চালু ও সিলেক্ট করুন',
    bodyEn:
      'Open EMO Keys, tap "1. Enable Keyboard" in Android Settings, then tap "2. Select Keyboard" and pick EMO Keys. Try typing in the built-in Home test box with Avro Phonetic, Probhat, or English QWERTY.',
    bodyBn:
      'অ্যাপটি খুলে "1. Enable Keyboard" থেকে চালু করুন এবং "2. Select Keyboard" থেকে EMO Keys বেছে নিন। এরপর হোম টেস্ট বক্সে অভ্র ফনেটিক, প্রভাত বা ইংরেজি ট্রাই করুন।',
  },
  {
    num: '02',
    titleEn: 'Use Top-Bar Emojis & Anime Stickers',
    titleBn: 'টপ-বার ইমোজি ও অ্যানিমে স্টিকার পাঠান',
    bodyEn:
      'Tap the 😊 Emoji key to pick categories from the thumb-friendly top bar (ABC | Categories | ⌫). Switch to the 🤖 Stickers tab to send transparent 512px stickers directly in WhatsApp/Messenger or long-press for Share/Caption.',
    bodyBn:
      '😊 ইমোজি কী ট্যাপ করে টপ বার থেকে ক্যাটাগরি বাছুন। 🤖 Stickers ট্যাবে গিয়ে সরাসরি ট্রান্সপারেন্ট স্টিকার পাঠান বা লং-প্রেসে Share/Caption ব্যবহার করুন।',
  },
  {
    num: '03',
    titleEn: 'Save TikTok Videos & Photo Slideshows Without Watermarks',
    titleBn: 'ওয়াটারমার্ক ছাড়া TikTok ভিডিও ও ছবি সেভ করুন',
    bodyEn:
      'Copy any TikTok URL. Open the keyboard to see the instant Download suggestion banner above your keys—or open Copypad (📋) to watch live % progress as HD media saves straight to Movies/EmoKeys TikTok or Pictures/EmoKeys TikTok.',
    bodyBn:
      'যেকোনো TikTok লিংক কপি করলেই কিবোর্ডের উপরে ডাউনলোড ব্যানার আসবে। লাইভ % প্রোগ্রেস দেখে সরাসরি গ্যালারির Movies/EmoKeys TikTok ফোল্ডারে সেভ করুন।',
  },
  {
    num: '04',
    titleEn: 'Switch 9 EMO Themes, Tool Drawer & Free-Roam Pet',
    titleBn: '৯টি EMO থিম, টুলস ড্রয়ার ও ফ্রি-রোম কাস্টমাইজ করুন',
    bodyEn:
      'Visit the Themes tab for 9 HD companions (Purple EMO, Zuki Fox, Slime V4, Numi Star, etc.) and typing effects. In Size tab, pick Floating Dock, Pill Drawer, or Slide Strip, or tap EMO out into Full-Screen Free-Roam mode.',
    bodyBn:
      'Themes ট্যাব থেকে ৯টি EMO থিম ও কী-ইফেক্ট বদলান। Size ট্যাব থেকে Floating Dock, Pill Drawer বা Slide Strip বেছে নিন অথবা ফ্রি-রোম মোডে EMO-কে পুরো স্ক্রিনে ছেড়ে দিন।',
  },
  {
    num: '05',
    titleEn: 'Activate Jarvis Voice, Secret AES Vault & Vercel Feed URL',
    titleBn: 'Jarvis ভয়েস, সিক্রেট AES ভল্ট ও নতুন ডোমেইন সিঙ্ক',
    bodyEn:
      'Open EMO Control Center to configure optional Microphone ("Hey EMO" Barge-In), Secret AES Vault contacts, and Web Feed Settings—paste this Vercel domain anytime to sync /feed.json, /stickers.json, and /wallpapers.json.',
    bodyBn:
      'EMO Control Center থেকে ভয়েস, সিক্রেট AES কন্টাক্ট এবং Web Feed Settings-এ আপনার নতুন Vercel ডোমেইন সেট করে /feed.json, /stickers.json ও /wallpapers.json সিঙ্ক করুন।',
  },
];

export function HowToUsePage() {
  const {t} = usePortal();
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.naxxivo.online';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      <header className="border-b border-purple-200/80 dark:border-purple-900/50 pb-8">
        <p className="text-xs font-semibold tracking-wider text-[#6D28D9] dark:text-[#36D1FF] uppercase">
          {t('Step-by-Step Guide', 'ধাপে ধাপে ব্যবহারবিধি')}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1A1033] dark:text-white">
          {t('How to Use EMO Keys Like a Pro', 'সহজে EMO Keys ব্যবহার করার নিয়ম')}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#4A3D6B] dark:text-slate-300">
          {t(
            'Get up and running in 30 seconds: Bangla/English typing, Anime Stickers, Live Video Wallpapers, TikTok HD saving, 9 living themes, and Jarvis Barge-In voice.',
            '৩০ সেকেন্ডে সেটআপ থেকে শুরু করে অ্যানিমে স্টিকার, লাইভ ভিডিও ওয়ালপেপার, TikTok HD সেভার, ৯টি থিম ও জার্ভিস ভয়েস ব্যবহারের সম্পূর্ণ গাইড।'
          )}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-5">
          {STEPS.map((st) => (
            <article key={st.num} className="glass-panel rounded-2xl p-6">
              <span className="font-mono-num text-xs font-bold text-[#6D28D9] dark:text-[#36D1FF]">STEP {st.num}</span>
              <h2 className="mt-1.5 font-display text-lg font-bold text-[#1A1033] dark:text-white">
                {t(st.titleEn, st.titleBn)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A3D6B] dark:text-slate-300">
                {t(st.bodyEn, st.bodyBn)}
              </p>
            </article>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <InteractiveKeyboardPreview />

          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <h3 className="font-display text-base font-bold text-[#1A1033] dark:text-white">
              {t('Android Feed Sync URL', 'অ্যান্ড্রয়েড ফিড সিঙ্ক লিংক')}
            </h3>
            <p className="text-xs leading-relaxed text-[#524670] dark:text-slate-400">
              {t(
                'Paste this domain inside EMO Keys → Control Center → Web Feed Settings:',
                'EMO Keys → Control Center → Web Feed Settings-এ নিচের লিংকটি ব্যবহার করুন:'
              )}
            </p>
            <code className="block rounded-lg border border-purple-200 dark:border-purple-900/60 bg-[#F5F0FF] dark:bg-[#0D0A1B] px-3 py-2 font-mono-num text-xs text-[#6D28D9] dark:text-[#36D1FF] break-all">
              {origin}/feed.json
            </code>
            <div className="pt-1 flex flex-wrap gap-3 text-xs">
              <Link to="/try" className="font-semibold text-[#6D28D9] dark:text-[#36D1FF] hover:underline">
                {t('Try Virtual Phone →', 'ভার্চুয়াল ফোন →')}
              </Link>
              <Link to="/stickers" className="font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline">
                {t('Open Stickers →', 'স্টিকার দেখুন →')}
              </Link>
              <Link to="/others" className="font-semibold text-[#0284C7] dark:text-[#36D1FF] hover:underline">
                {t('Permissions FAQ →', 'পারমিশন FAQ →')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
