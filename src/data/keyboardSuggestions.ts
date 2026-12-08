import {convertPhonetic} from './keyboardPhonetic';

const STARTER_BN = ['আমি', 'কেমন', 'আজ'];
const STARTER_EN = ['I', 'The', 'Hello'];

const SEED_ROMAN_BN: Array<[string, string]> = [
  ['ami', 'আমি'], ['amar', 'আমার'], ['amake', 'আমাকে'], ['amader', 'আমাদের'], ['amra', 'আমরা'],
  ['tumi', 'তুমি'], ['tomar', 'তোমার'], ['tomake', 'তোমাকে'], ['tomra', 'তোমরা'], ['tomader', 'তোমাদের'],
  ['apni', 'আপনি'], ['apnar', 'আপনার'], ['apnake', 'আপনাকে'], ['apnara', 'আপনারা'],
  ['se', 'সে'], ['tar', 'তার'], ['take', 'তাকে'], ['tara', 'তারা'],
  ['ei', 'এই'], ['oi', 'ওই'], ['ekta', 'একটা'], ['ekti', 'একটি'], ['onek', 'অনেক'],
  ['ki', 'কি'], ['kemon', 'কেমন'], ['kothay', 'কোথায়'], ['kobe', 'কবে'], ['keno', 'কেন'], ['kivabe', 'কিভাবে'],
  ['bhalo', 'ভালো'], ['valo', 'ভালো'], ['khub', 'খুব'], ['sundor', 'সুন্দর'], ['shundor', 'সুন্দর'],
  ['dhonnobad', 'ধন্যবাদ'], ['shuvo', 'শুভ'], ['sokal', 'সকাল'], ['bikal', 'বিকাল'], ['rat', 'রাত'],
  ['ha', 'হ্যাঁ'], ['na', 'না'], ['thik', 'ঠিক'], ['thak', 'থাক'],
  ['ache', 'আছে'], ['achi', 'আছি'], ['achen', 'আছেন'], ['chilo', 'ছিল'], ['hobe', 'হবে'], ['hoy', 'হয়'],
  ['hoyeche', 'হয়েছে'], ['hocche', 'হচ্ছে'], ['parbo', 'পারবো'], ['pari', 'পারি'],
  ['korbo', 'করবো'], ['korchi', 'করছি'], ['korte', 'করতে'], ['koro', 'করো'], ['korun', 'করুন'],
  ['bolo', 'বলো'], ['bolchi', 'বলছি'], ['bolun', 'বলুন'], ['kotha', 'কথা'],
  ['dekho', 'দেখো'], ['dekhi', 'দেখি'], ['dekhbo', 'দেখবো'],
  ['jabo', 'যাবো'], ['jacchi', 'যাচ্ছি'], ['jao', 'যাও'],
  ['asbo', 'আসবো'], ['aschi', 'আসছি'], ['aso', 'আসো'], ['ashun', 'আসুন'],
  ['ekhon', 'এখন'], ['akhon', 'এখন'], ['age', 'আগে'], ['pore', 'পরে'],
  ['aj', 'আজ'], ['ajke', 'আজকে'], ['kal', 'কাল'], ['kalke', 'কালকে'],
  ['bangla', 'বাংলা'], ['bangladesh', 'বাংলাদেশ'], ['dhaka', 'ঢাকা'], ['sylhet', 'সিলেট'],
  ['bari', 'বাড়ি'], ['ghor', 'ঘর'], ['bajar', 'বাজার'], ['desh', 'দেশ'],
  ['kaj', 'কাজ'], ['somoy', 'সময়'], ['taka', 'টাকা'],
  ['manush', 'মানুষ'], ['bondhu', 'বন্ধু'], ['bhai', 'ভাই'], ['vai', 'ভাই'], ['mama', 'মামা'],
  ['kintu', 'কিন্তু'], ['ebong', 'এবং'], ['ar', 'আর'], ['jodi', 'যদি'],
  ['kichu', 'কিছু'], ['shob', 'সব'], ['sob', 'সব'], ['sobai', 'সবাই'],
  ['khabo', 'খাবো'], ['pani', 'পানি'], ['bhat', 'ভাত'], ['cha', 'চা'],
  ['chai', 'চাই'], ['lagbe', 'লাগবে'], ['dorkar', 'দরকার'],
  ['jani', 'জানি'], ['janina', 'জানিনা'], ['bhalobashi', 'ভালোবাসি'],
  ['phone', 'ফোন'], ['call', 'কল'], ['message', 'মেসেজ'], ['video', 'ভিডিও'],
  ['khushi', 'খুশি'], ['anondo', 'আনন্দ'], ['kosto', 'কষ্ট'],
  ['akash', 'আকাশ'], ['megh', 'মেঘ'], ['brishti', 'বৃষ্টি'], ['chand', 'চাঁদ'], ['ful', 'ফুল'],
  ['mon', 'মন'], ['hridoy', 'হৃদয়'], ['jibon', 'জীবন'], ['shopno', 'স্বপ্ন'],
  ['sotti', 'সত্যি'], ['notun', 'নতুন'], ['boro', 'বড়'], ['choto', 'ছোট'],
  ['assalamu', 'আসসালামু'], ['alaikum', 'আলাইকুম'], ['salam', 'সালাম'],
  ['inshallah', 'ইনশাআল্লাহ'], ['alhamdulillah', 'আলহামদুলিল্লাহ'], ['mashallah', 'মাশাআল্লাহ'],
];

const SEED_EN: string[] = [
  'the', 'to', 'and', 'you', 'that', 'it', 'for', 'with', 'this', 'have',
  'hello', 'hi', 'hey', 'thanks', 'thank', 'please', 'sorry', 'okay', 'yes', 'yeah',
  'good', 'morning', 'afternoon', 'evening', 'night', 'today', 'tomorrow',
  'great', 'nice', 'fine', 'happy', 'love', 'friend', 'family', 'home', 'work',
  'call', 'message', 'send', 'open', 'help', 'need', 'want', 'know', 'think',
  'keyboard', 'emoji', 'wallpaper', 'bangla', 'awesome', 'amazing', 'cool',
];

export function getSuggestions(prefix: string, bangla: boolean): string[] {
  const clean = prefix.trim();
  if (!clean) {
    return bangla ? STARTER_BN : STARTER_EN;
  }

  const key = clean.toLowerCase();
  const scores = new Map<string, number>();

  if (bangla) {
    const isDirectBn = /[\u0980-\u09FF]/.test(clean);
    if (isDirectBn) {
      for (let i = 0; i < SEED_ROMAN_BN.length; i++) {
        const bn = SEED_ROMAN_BN[i][1];
        if (bn.startsWith(clean)) {
          const rank = SEED_ROMAN_BN.length - i + (bn === clean ? 80 : 30);
          scores.set(bn, Math.max(scores.get(bn) ?? 0, rank));
        }
      }
      if (!scores.has(clean)) scores.set(clean, 25);
    } else {
      const liveBn = convertPhonetic(clean);
      if (liveBn) scores.set(liveBn, 90);
      for (let i = 0; i < SEED_ROMAN_BN.length; i++) {
        const [roman, bn] = SEED_ROMAN_BN[i];
        const base = SEED_ROMAN_BN.length - i;
        if (roman === key) {
          scores.set(bn, Math.max(scores.get(bn) ?? 0, 120 + base));
        } else if (roman.startsWith(key)) {
          scores.set(bn, Math.max(scores.get(bn) ?? 0, 40 + base - Math.min(18, roman.length - key.length)));
        }
      }
    }
  } else {
    for (let i = 0; i < SEED_EN.length; i++) {
      const w = SEED_EN[i];
      const base = SEED_EN.length - i;
      let sc = 0;
      if (w === key) sc = 110 + base;
      else if (w.startsWith(key)) sc = 40 + base - Math.min(18, w.length - key.length);
      if (sc > 0) {
        const cased =
          clean.length >= 2 && clean === clean.toUpperCase()
            ? w.toUpperCase()
            : clean[0] === clean[0].toUpperCase()
              ? w[0].toUpperCase() + w.slice(1)
              : w;
        scores.set(cased, Math.max(scores.get(cased) ?? 0, sc));
      }
    }
    if (!scores.has(clean)) scores.set(clean, 20);
  }

  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([word]) => word);
}
