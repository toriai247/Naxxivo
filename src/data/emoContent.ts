import type {EmoCharacterTheme} from '../types/portal';

export const EMO_THEMES: EmoCharacterTheme[] = [
  {
    id: 'emo_purple',
    name: 'Purple EMO',
    nameBn: 'পার্পল ইমো',
    primary: '#7C5CFF',
    accent: '#36D1FF',
    particle: 'Neon Pulse',
    traitEn: 'Balanced, curious & musical',
    traitBn: 'কৌতূহলী, প্রাণবন্ত ও মিউজিকপ্রেমী',
    favoriteProp: 'Headphones',
  },
  {
    id: 'emo_blue',
    name: 'Blue EMO',
    nameBn: 'ব্লু ইমো',
    primary: '#3B82F6',
    accent: '#22E58A',
    particle: 'Ripple',
    traitEn: 'Fast typist & calm helper',
    traitBn: 'দ্রুতগতির ও শান্ত সহকারী',
    favoriteProp: 'Mic',
  },
  {
    id: 'emo_robo',
    name: 'Old Robo',
    nameBn: 'ওল্ড রোবো',
    primary: '#64748B',
    accent: '#36D1FF',
    particle: 'Glow',
    traitEn: 'Retro visor & classic arcade wit',
    traitBn: 'রেট্রো ভিসর ও ক্লাসিক রোবট মেজাজ',
    favoriteProp: 'Guitar',
  },
  {
    id: 'emo_slime',
    name: 'Slime V4',
    nameBn: 'স্লাইম V4',
    primary: '#06B6D4',
    accent: '#22E58A',
    particle: 'Jelly Bounce',
    traitEn: 'Volume-preserving squash-stretch jumps',
    traitBn: 'বাউন্সি জেলি জাম্প ও হাসিখুশি মুড',
    favoriteProp: 'Headphones',
  },
  {
    id: 'emo_numi',
    name: 'Numi Star',
    nameBn: 'নুমি স্টার',
    primary: '#8B5CF6',
    accent: '#FBBF24',
    particle: 'Star Spark',
    traitEn: 'Cosmic night-owl with star burst',
    traitBn: 'রাতের তারা ও স্টার স্পার্ক পার্টিকেল',
    favoriteProp: 'Guitar',
  },
  {
    id: 'emo_eve',
    name: 'Eve Pearl',
    nameBn: 'ইভ পার্ল',
    primary: '#EC4899',
    accent: '#36D1FF',
    particle: 'Holo Scan',
    traitEn: 'Polar pearl sheen & crisp holo scan',
    traitBn: 'মুক্তা-সাদা গ্লো ও হোলো স্ক্যান ইফেক্ট',
    favoriteProp: 'Mic',
  },
  {
    id: 'emo_zuki',
    name: 'Zuki Fox',
    nameBn: 'জুকি ফক্স',
    primary: '#F97316',
    accent: '#FDE047',
    particle: 'Fox Embers',
    traitEn: 'Sunset tangerine & energetic embers',
    traitBn: 'চঞ্চল ফক্স-কান ও ফায়ার এম্বার',
    favoriteProp: 'Guitar',
  },
  {
    id: 'emo_ghostie',
    name: 'Ghostie Puff',
    nameBn: 'ঘোস্টি পাফ',
    primary: '#C084FC',
    accent: '#F472B6',
    particle: 'Mist Hearts',
    traitEn: 'Pastel lavender & floating mist hearts',
    traitBn: 'হালকা ল্যাভেন্ডার ও ভাসমান হার্ট',
    favoriteProp: 'Mic',
  },
  {
    id: 'emo_cloudie',
    name: 'Cloudie Sky',
    nameBn: 'ক্লাউডি স্কাই',
    primary: '#38BDF8',
    accent: '#A78BFA',
    particle: 'Cloud Pop',
    traitEn: 'Sunny sky puff & gentle cloud trails',
    traitBn: 'আকাশী মেঘের মতো নরম ক্লাউড পপ',
    favoriteProp: 'Headphones',
  },
];

export interface FeatureSpec {
  id: string;
  category: string;
  categoryBn: string;
  tag: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  bulletsEn: string[];
  bulletsBn: string[];
  linkTo?: string;
}

export const CORE_FEATURES: FeatureSpec[] = [
  {
    id: 'typing-languages',
    category: 'Core Typing',
    categoryBn: 'মূল টাইপিং',
    tag: 'Avro + Probhat',
    titleEn: 'Avro Phonetic, Probhat & English QWERTY',
    titleBn: 'অভ্র ফনেটিক, প্রভাত ও ইংরেজি QWERTY',
    summaryEn:
      'Write natural Bangla with fast conjuncts (kt → ক্ত), switch to fixed Probhat or English QWERTY with one tap, and toggle Bangla numerals (১২৩) cleanly.',
    summaryBn:
      'সহজে যুক্তবর্ণ (kt → ক্ত) লিখুন, এক ট্যাপে প্রভাত বা ইংরেজি লেআউটে যান এবং প্রয়োজনমতো বাংলা সংখ্যা (১২৩) চালু করুন।',
    bulletsEn: [
      'Smart bilingual next-word suggestions',
      'Optional top number row without layout stutter',
      'Locked keyboard height across every panel',
    ],
    bulletsBn: [
      'বাংলা ও ইংরেজি স্মার্ট শব্দ সাজেশন',
      'ঐচ্ছিক নাম্বার রো ও স্থির কিবোর্ড হাইট',
      'ল্যাগ-মুক্ত দ্রুত লেআউট সুইচিং',
    ],
  },
  {
    id: 'jarvis-voice',
    category: 'Voice AI',
    categoryBn: 'ভয়েস AI',
    tag: 'v3.5 Barge-In',
    titleEn: 'EMO Jarvis AI Voice Assistant',
    titleBn: 'EMO Jarvis AI ভয়েস অ্যাসিস্ট্যান্ট',
    summaryEn:
      'Hands-free "Hey EMO" or Push-to-Talk assistant with real-time barge-in interruption, Bangla/Banglish/English auto-detection, and verified Android task execution.',
    summaryBn:
      '"Hey EMO" বা পুশ-টু-টক দিয়ে কথা বলুন—মাঝপথে কথা বললেই থামবে (Barge-In), এবং বাংলা/বাংলিশ/ইংলিশে অ্যাপ টাস্ক করবে।',
    bulletsEn: [
      'Synchronized VAD teardown fixes mic flicker loops',
      'YouTube play, Chrome browse & WhatsApp/SMS pre-send confirmation',
      'Honest verification + 1-tap Accessibility setup guide',
    ],
    bulletsBn: [
      'মাইক অন/অফ ফ্লিকার সমস্যা সমাধান',
      'YouTube, Chrome ও WhatsApp/SMS কনফার্মেশন সহ অটোমেশন',
      'আসল টাস্ক ভেরিফিকেশন ও ১-ট্যাপ Accessibility গাইড',
    ],
    linkTo: '/jarvis',
  },
  {
    id: 'emo-stickers',
    category: 'Stickers',
    categoryBn: 'স্টিকার',
    tag: '512px Die-Cut',
    titleEn: 'Built-In EMO & Anime Stickers',
    titleBn: 'কিবোর্ডের ভেতরেই EMO ও অ্যানিমে স্টিকার',
    summaryEn:
      'Switch between Emoji and Stickers tabs inside the panel. Send 32+ local stickers plus remote Anime EMO packs as transparent images or Banglish caption fallbacks.',
    summaryBn:
      'Emoji ও Stickers ট্যাব বদলে ৩২+ অফলাইন ও রিমোট অ্যানিমে স্টিকার পাঠান—সাপোর্টেড চ্যাটে ইমেজ ও প্লেইন বক্সে বাংলিশ টেক্সট হিসেবে।',
    bulletsEn: [
      'Recent MRU tracking + My EMO Moods character sync',
      'commitContent rich insertion for WhatsApp, Messenger & Telegram',
      'Long-press Share Sheet or Send Caption fallback',
    ],
    bulletsBn: [
      'Recent MRU তালিকা ও অ্যাক্টিভ ক্যারেক্টারের সাথে অটো সিঙ্ক',
      'WhatsApp, Messenger ও Telegram-এ ডাইরেক্ট স্টিকার পাঠানো',
      'লং-প্রেসে Share Image বা Send Caption অপশন',
    ],
    linkTo: '/stickers',
  },
  {
    id: 'tiktok-hd-saver',
    category: 'Media Saver',
    categoryBn: 'মিডিয়া সেভার',
    tag: 'No Watermark',
    titleEn: 'TikTok HD Video & Photo Slideshow Saver',
    titleBn: 'ওয়াটারমার্ক ছাড়া TikTok HD ভিডিও ও ছবি সেভার',
    summaryEn:
      'Copy any TikTok link and tap Download directly from the keyboard suggestion banner or Copypad card—watch live % progress and find HD media in your Gallery.',
    summaryBn:
      'TikTok লিংক কপি করলেই কিবোর্ডের উপরে ব্যানার আসবে—লাইভ % প্রোগ্রেস দেখে সরাসরি গ্যালারিতে ওয়াটারমার্ক-ফ্রি HD সেভ করুন।',
    bulletsEn: [
      'Supports tiktok.com, vm.tiktok.com & vt.tiktok.com',
      'Live % mirrored on EMO keyboard visor & Copypad cards',
      'Saves cleanly to Movies/EmoKeys TikTok & Pictures/EmoKeys TikTok',
    ],
    bulletsBn: [
      'সব TikTok শর্ট ও ফুল লিংক অটো শনাক্ত করে',
      'EMO-এর বোর্ড ও Copypad-এ রিয়েল-টাইম % প্রোগ্রেস',
      'সরাসরি Gallery-র নির্দিষ্ট ফোল্ডারে সেভ হয়',
    ],
  },
  {
    id: 'nine-themes-roam',
    category: 'Companion',
    categoryBn: 'কম্প্যানিয়ন',
    tag: '9 HD Forms',
    titleEn: '9 Living HD EMO Themes & Free-Roam Pet',
    titleBn: '৯টি HD EMO থিম ও ফুল-স্ক্রিন ফ্রি রোম',
    summaryEn:
      'Each character brings unique body physics, 40 expressions, 12 eye styles, stage props, custom particle bursts, circadian moods, and full-screen roaming.',
    summaryBn:
      'প্রতিটি ক্যারেক্টারে রয়েছে ৪০টি এক্সপ্রেশন, ১২ ধরনের চোখ, মিউজিক প্রপস, নিজস্ব পার্টিকেল ও স্ক্রিনজুড়ে ঘুরে বেড়ানোর Free-Roam মোড।',
    bulletsEn: [
      'Syncs across App Home, Keyboard Visor, Stickers & Overlay',
      'Drag/flick physics with quick mini controls (🎭, 🎧, ⌨️)',
      'Zero-allocation key effects guarded by PerfRecorder',
    ],
    bulletsBn: [
      'হোম স্ক্রিন, কিবোর্ড ও স্টিকার প্যাক একসাথে সিঙ্ক হয়',
      'ড্র্যাগ-ফ্লিক ফিজিক্স ও মিনি কন্ট্রোল (🎭, 🎧, ⌨️)',
      'PerfRecorder ল্যাগ গার্ড থাকায় টাইপিং থাকে সুপার ফাস্ট',
    ],
  },
  {
    id: 'live-video-wallpapers',
    category: 'Wallpapers',
    categoryBn: 'ওয়ালপেপার',
    tag: 'H.264 + Auto Tint',
    titleEn: 'Live Video Keyboard Wallpapers & Custom Key Styling',
    titleBn: 'লাইভ ভিডিও কিবোর্ড ওয়ালপেপার ও কাস্টম কী স্টাইলিং',
    summaryEn:
      'Stream or cache lightweight 1–2 MB muted looping MP4 backgrounds across Anime, Neon, AMOLED, Nature & Minimal packs with auto-matched glass key tints and opacity.',
    summaryBn:
      'অ্যানিমে, নিয়ন, অ্যামোলেড, প্রকৃতি ও মিনিমাল ক্যাটাগরির ১–২ MB হালকা লুপিং MP4 ভিডিও ওয়ালপেপার—সাথে অটো-ম্যাচড গ্লাস কী কালার ও অপাসিটি।',
    bulletsEn: [
      'Auto-matched accentColor, keyTintColor, keyTextColor & dim opacity',
      'Byte-range H.264 MP4 streaming + fast WebP thumbnails via /wallpapers.json',
      'Supports glass_neon, amoled_outline, frosted_soft & minimal_matte styles',
    ],
    bulletsBn: [
      'অটো-ম্যাচড অ্যাকসেন্ট কালার, কী টিন্ট ও গ্লাস অপাসিটি সিঙ্কিং',
      '/wallpapers.json থেকে দ্রুত WebP থাম্বনেইল ও H.264 MP4 স্ট্রিমিং',
      'glass_neon, amoled_outline, frosted_soft ও minimal_matte কী স্টাইল সাপোর্ট',
    ],
    linkTo: '/wallpapers',
  },
  {
    id: 'secret-aes-vault',
    category: 'Security',
    categoryBn: 'সিকিউরিটি',
    tag: 'AES + Zero-Width',
    titleEn: 'Secret AES Vault & Zero-Width Steganography',
    titleBn: 'সিক্রেট AES ভল্ট ও হিডেন মেসেজিং',
    summaryEn:
      'Hide AES-encrypted private messages inside innocent everyday Bangla or English cover text. Trusted contacts see an auto-decode banner upon copying.',
    summaryBn:
      'সাধারণ বাংলা বা ইংরেজি কথার ভেতরে AES এনক্রিপ্টেড বার্তা লুকিয়ে পাঠান। কপি করলেই আপনার বিশ্বস্ত বন্ধু ডিকোড ব্যানার দেখতে পাবেন।',
    bulletsEn: [
      'Works across any chat app without altering visible cover text',
      'Contact-key management inside Secret Message Vault',
      'Automatic copy-monitor decode banner above keys',
    ],
    bulletsBn: [
      'যেকোনো মেসেজিং অ্যাপে সাধারণ টেক্সটের মতোই কাজ করে',
      'আলাদা কন্টাক্ট কী (Key) ম্যানেজমেন্ট',
      'কপি করলেই কিবোর্ডের উপরে অটো ডিকোড ব্যানার',
    ],
  },
  {
    id: 'productivity-afk',
    category: 'Productivity',
    categoryBn: 'প্রোডাক্টিভিটি',
    tag: 'Drawer + Pads',
    titleEn: 'AFK Auto-Chat, Copypad, Cursor Pad & Tool Drawer',
    titleBn: 'AFK অটো-চ্যাট, কপিপ্যাড ও কাস্টম টুলস ড্রয়ার',
    summaryEn:
      'Keep pinned notes & clipboard history in Copypad, edit text with a dedicated Cursor Pad, translate instantly (Tr), fix batch typos, and pick 3 Tool Drawer styles.',
    summaryBn:
      'Copypad-এ নোট পিন করুন, Cursor Pad দিয়ে সহজে সিলেক্ট/কপি করুন, তাৎক্ষণিক অনুবাদ (Tr) ও AFK অটো-রিপ্লাই ব্যবহার করুন।',
    bulletsEn: [
      'Floating Dock, Pill Drawer & Slide Strip toolbar layouts',
      'AFK Auto-Chat Studio with mood & language presets',
      'Bangla/English Dual Numpad + Batch Typo Fixer',
    ],
    bulletsBn: [
      'Floating Dock, Pill Drawer ও Slide Strip টুলবার স্টাইল',
      'AFK অটো-চ্যাট স্টুডিও ও মুড ভিত্তিক রিপ্লাই',
      'বাংলা/ইংরেজি নাম্বার প্যাড ও টাইপো ফিক্সার',
    ],
  },
  {
    id: 'privacy-guarantee',
    category: 'Privacy',
    categoryBn: 'প্রাইভেসি',
    tag: '100% On-Device',
    titleEn: 'Zero Cloud Keylogging & Password Isolation',
    titleBn: '১০০% অফলাইন টাইপিং ও পাসওয়ার্ড সুরক্ষা',
    summaryEn:
      'All keystrokes stay strictly on your Android device. Password inputs disable word learning, suggestions, and clipboard recording automatically with zero ad clutter.',
    summaryBn:
      'আপনার প্রতিটি কীস্ট্রোক শুধুমাত্র ফোনেই থাকে। পাসওয়ার্ড ফিল্ডে লার্নিং, সাজেশন ও ক্লিপবোর্ড সেভ স্বয়ংক্রিয়ভাবে বন্ধ হয়ে যায়।',
    bulletsEn: [
      'Zero analytics or server-side keystroke collection',
      'TYPE_TEXT_VARIATION_PASSWORD strict isolation',
      'Clean Material 3 UI with zero full-screen ad popups',
    ],
    bulletsBn: [
      'কীস্ট্রোক কখনো ক্লাউডে পাঠানো হয় না',
      'পাসওয়ার্ড ফিল্ডে পূর্ণ সুরক্ষা',
      'বিরক্তিকর ফুল-স্ক্রিন অ্যাড-মুক্ত পরিচ্ছন্ন ইন্টারফেস',
    ],
    linkTo: '/others',
  },
];

export const CHANGELOG_RELEASES = [
  {
    version: 'v3.5 Build 35+',
    date: '2026-12-07',
    badge: 'LATEST',
    titleEn: 'EMO Jarvis Barge-In Voice, Anime Stickers & Vercel Hub',
    titleBn: 'EMO Jarvis Barge-In ভয়েস, অ্যানিমে স্টিকার ও Vercel হাব',
    highlightsEn: [
      'Added Live Video Keyboard Wallpapers & Custom Key Styling synced via /wallpapers.json with muted 1–2 MB H.264 MP4 loops and automatic glass key tinting.',
      'Upgraded EMO Jarvis AI with continuous hands-free voice, synchronized VAD teardown (zero mic flicker), real-time barge-in interruption, and verified Android app task execution with an honest Accessibility guide button.',
      'Added segmented Emoji | Stickers tabs inside EmojiPanelView with 32+ on-device 512px die-cut stickers + remote Anime & Banglish EMO sticker packs (/stickers.json).',
      'Moved Emoji category strip to the top bar (ABC | Categories | ⌫) and enabled continuous Most-Recently-Used (MRU) ordering.',
      'Built-in TikTok HD No-Watermark video & photo slideshow downloader with keyboard banner, Copypad live % cards, and Gallery saving.',
      'Migrated the live portal & /feed.json hub to ultra-fast Vercel CDN hosting.',
    ],
    highlightsBn: [
      '/wallpapers.json থেকে সিঙ্ক করা লাইভ ভিডিও কিবোর্ড ওয়ালপেপার ও অটো গ্লাস কী-থিম স্টাইলিং (১–২ MB হালকা MP4 লুপ) যুক্ত হয়েছে।',
      'বিরতিহীন ভয়েস ও রিয়েল Barge-In সহ আপগ্রেডেড EMO Jarvis AI, মাইক ফ্লিকার ফিক্স এবং আসল টাস্ক ভেরিফিকেশন।',
      'Emoji প্যানেলের ভেতরেই Emoji | Stickers ট্যাব—৩২+ অফলাইন ও রিমোট অ্যানিমে-বাংলিশ স্টিকার সাপোর্ট।',
      'দ্রুত থাম্ব নেভিগেশনের জন্য Emoji ক্যাটাগরি টপ বারে আনা হয়েছে এবং Recent MRU আপডেট হয়েছে।',
      'কিবোর্ড থেকেই ওয়াটারমার্ক ছাড়া TikTok HD ভিডিও ও ছবি সেভ করার ব্যবস্থা।',
      'আরো দ্রুত সিঙ্কিংয়ের জন্য সাইট ও /feed.json এখন Vercel হোস্টিংয়ে স্থানান্তরিত।',
    ],
  },
  {
    version: 'v3.5 (Build 35)',
    date: '2026-12-03',
    badge: 'THEMES',
    titleEn: '9 HD EMO Companion Themes & Per-Character Personalities',
    titleBn: '৯টি HD EMO থিম ও আলাদা ক্যারেক্টার পার্সোনালিটি',
    highlightsEn: [
      'Added Numi Star, Eve Pearl, Zuki Fox, Ghostie Puff, and Cloudie Sky alongside Purple EMO, Blue EMO, Old Robo, and Slime V4.',
      'Added Star Spark, Neon Pulse, and Cloud Pop zero-allocation typing animations + custom ambient particles.',
      'Per-character autonomous brain (EmoPersonality) with unique idle thoughts, mood weights, and favorite stage props.',
    ],
    highlightsBn: [
      'নতুন ৫টি থিম (Numi Star, Eve Pearl, Zuki Fox, Ghostie Puff, Cloudie Sky) সহ মোট ৯টি সিঙ্কড থিম।',
      'Star Spark, Neon Pulse ও Cloud Pop টাইপিং ইফেক্ট ও কাস্টম পার্টিকেল।',
      'প্রতিটি ক্যারেক্টারের নিজস্ব মুড, প্রপস ও বাংলা/ইংরেজি ভাবনা।',
    ],
  },
  {
    version: 'v3.4',
    date: '2026-11-28',
    badge: 'FREE ROAM',
    titleEn: 'EMO Slime V4, Autonomous Life Brain & Full-Screen Free Roam',
    titleBn: 'EMO Slime V4, স্বয়ংক্রিয় ব্রেইন ও ফুল-স্ক্রিন ফ্রি রোম',
    highlightsEn: [
      'Added glossy sky-blue Slime V4 with volume-preserving squash-stretch jelly physics.',
      'Added Full-Screen Free-Roaming overlay (SYSTEM_ALERT_WINDOW) with drag/flick physics and mini quick controls.',
      'Upgraded RobotBrain with circadian rhythm and self-play prop sessions.',
    ],
    highlightsBn: [
      'বাউন্সি জেলি ফিজিক্সসহ নতুন EMO Slime V4 ক্যারেক্টার।',
      'কিবোর্ডের বাইরে যেকোনো স্ক্রিনে ঘুরে বেড়ানোর Free-Roam ওভারলে মোড।',
      'দিনের সময় অনুযায়ী স্বয়ংক্রিয় মুড ও সেল্ফ-প্লে সেশন।',
    ],
  },
  {
    version: 'v3.3 & v3.2.1',
    date: '2026-11-20',
    badge: 'CORE',
    titleEn: '40 Expressions, Secret AES Vault, Copypad & Probhat Layout',
    titleBn: '৪০ এক্সপ্রেশন, সিক্রেট AES ভল্ট, কপিপ্যাড ও প্রভাত লেআউট',
    highlightsEn: [
      '40 facial expressions, 12 HD/Toon eye styles, stage props (Headphones, Mic, Guitar), and 14 cute voice tones.',
      'Unified Copypad with pinned notes, clipboard memory, and inline editing inside locked keyboard height.',
      'Added fixed Probhat Bangla layout alongside Avro Phonetic and English QWERTY, plus PerfRecorder latency guard.',
    ],
    highlightsBn: [
      '৪০টি এক্সপ্রেশন, ১২ ধরনের চোখ ও স্টেজ প্রপস।',
      'পিন করা নোট ও ক্লিপবোর্ড মেমোরিসহ ইউনিফাইড Copypad।',
      'অভ্র ফনেটিকের পাশাপাশি প্রভাত লেআউট ও PerfRecorder ল্যাগ গার্ড।',
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    capabilityEn: 'Bangla Phonetic + Probhat + English QWERTY',
    capabilityBn: 'অভ্র ফনেটিক + প্রভাত + ইংরেজি QWERTY',
    othersEn: 'Partial (varies by app)',
    othersBn: 'আংশিক (অ্যাপভেদে ভিন্ন)',
    emoEn: 'All 3 built in + Bangla digits (১২৩)',
    emoBn: '৩টিই বিল্ট-ইন + বাংলা সংখ্যা (১২৩)',
  },
  {
    capabilityEn: 'Living Interactive Companion',
    capabilityBn: 'জীবন্ত ইন্টারঅ্যাক্টিভ কম্প্যানিয়ন',
    othersEn: 'Static wallpaper themes only',
    othersBn: 'শুধু স্থির ওয়ালপেপার থিম',
    emoEn: '9 HD characters, 40 expressions & Free-Roam',
    emoBn: '৯টি HD ক্যারেক্টার, ৪০ এক্সপ্রেশন ও ফ্রি-রোম',
  },
  {
    capabilityEn: 'Hands-Free AI Voice + Barge-In',
    capabilityBn: 'হ্যান্ডস-ফ্রি ভয়েস AI + Barge-In',
    othersEn: 'Basic dictation only',
    othersBn: 'শুধুমাত্র সাধারণ ভয়েস টাইপিং',
    emoEn: 'EMO Jarvis (bn-BD/Banglish/EN) + app actions',
    emoBn: 'EMO Jarvis (বাংলা/বাংলিশ) + অ্যাপ কমান্ড',
  },
  {
    capabilityEn: 'Character-Synced & Anime Stickers',
    capabilityBn: 'ক্যারেক্টার ও অ্যানিমে স্টিকার প্যাক',
    othersEn: 'Generic cloud sticker packs',
    othersBn: 'সাধারণ ক্লাউড স্টিকার',
    emoEn: '32+ offline + importable 512px Anime packs',
    emoBn: '৩২+ অফলাইন + ৫১২px অ্যানিমে স্টিকার প্যাক',
  },
  {
    capabilityEn: 'TikTok HD No-Watermark Saver',
    capabilityBn: 'TikTok HD ওয়াটারমার্ক-ফ্রি সেভার',
    othersEn: 'Not included',
    othersBn: 'নেই',
    emoEn: 'Auto link banner + live % straight to Gallery',
    emoBn: 'অটো লিংক ব্যানার + লাইভ % সরাসরি গ্যালারিতে',
  },
  {
    capabilityEn: 'Secret AES Steganography Chat',
    capabilityBn: 'সিক্রেট AES হিডেন মেসেজিং',
    othersEn: 'Not included',
    othersBn: 'নেই',
    emoEn: 'AES encrypted chats hidden in normal text',
    emoBn: 'সাধারণ টেক্সটের ভেতর লুকানো এনক্রিপ্টেড চ্যাট',
  },
  {
    capabilityEn: 'Copypad + Cursor Pad + Dual Numpad',
    capabilityBn: 'কপিপ্যাড + কার্সর প্যাড + ডুয়াল নাম্প্যাড',
    othersEn: 'Basic clipboard only',
    othersBn: 'শুধু সাধারণ ক্লিপবোর্ড',
    emoEn: 'Unified Copypad, Cursor Pad & locked height',
    emoBn: 'নোট পিন, কার্সর প্যাড ও স্থির কিবোর্ড হাইট',
  },
  {
    capabilityEn: 'Typing Privacy & Performance Guard',
    capabilityBn: 'টাইপিং প্রাইভেসি ও স্পিড সুরক্ষা',
    othersEn: 'Often cloud-synced telemetry',
    othersBn: 'প্রায়ই ক্লাউড ডেটা সংগ্রহ করে',
    emoEn: '100% on-device + password isolation + PerfRecorder',
    emoBn: '১০০% অফলাইন + পাসওয়ার্ড সুরক্ষা + PerfRecorder',
  },
];
