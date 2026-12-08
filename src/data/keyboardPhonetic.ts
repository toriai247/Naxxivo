/**
 * Roman -> Bangla phonetic converter — exact port of EMO Keys `Phonetic.kt`
 * (Avro-style). Identical lookup tables and algorithm so typing on the
 * website produces the exact same Bangla output as the Android keyboard.
 */

const SIGNS: Record<string, string> = {
  ng: 'ং',
  '^': 'ঁ',
  't``': 'ৎ',
  '``': '',
  ':': 'ঃ',
  '::': ':',
};

// [independent form, kar (matra) form]
const VOWELS: Record<string, [string, string]> = {
  rri: ['ঋ', 'ৃ'],
  OI: ['ঐ', 'ৈ'],
  OU: ['ঔ', 'ৌ'],
  oo: ['উ', 'ু'],
  ee: ['ঈ', 'ী'],
  ii: ['ঈ', 'ী'],
  a: ['আ', 'া'],
  i: ['ই', 'ি'],
  I: ['ঈ', 'ী'],
  u: ['উ', 'ু'],
  U: ['ঊ', 'ূ'],
  e: ['এ', 'ে'],
  O: ['ও', 'ো'],
};

const CONSONANTS: Record<string, string> = {
  kkh: 'ক্ষ',
  chh: 'ছ',
  ch: 'চ',
  Ch: 'ছ',
  kh: 'খ',
  gh: 'ঘ',
  Ng: 'ঙ',
  jh: 'ঝ',
  NG: 'ঞ',
  Th: 'ঠ',
  Dh: 'ঢ',
  th: 'থ',
  dh: 'ধ',
  ph: 'ফ',
  bh: 'ভ',
  Rh: 'ঢ়',
  Sh: 'ষ',
  sh: 'শ',
  k: 'ক',
  g: 'গ',
  c: 'চ',
  j: 'জ',
  T: 'ট',
  D: 'ড',
  N: 'ণ',
  t: 'ত',
  d: 'দ',
  n: 'ন',
  p: 'প',
  f: 'ফ',
  b: 'ব',
  v: 'ভ',
  m: 'ম',
  z: 'য',
  r: 'র',
  l: 'ল',
  S: 'শ',
  s: 'স',
  h: 'হ',
  R: 'ড়',
  y: 'য়',
  Y: 'য়',
  q: 'ক',
  J: 'জ',
  x: 'ক্স',
  C: 'ছ',
};

export function convertPhonetic(input: string): string {
  const src = Array.from(input);
  let out = '';
  let i = 0;
  let cons = false;
  let start = true;

  while (i < src.length) {
    let matched = false;
    let len = Math.min(3, src.length - i);

    while (len >= 1) {
      const key = src.slice(i, i + len).join('');

      if (SIGNS[key] !== undefined) {
        out += SIGNS[key];
        cons = false;
        start = false;
        i += len;
        matched = true;
        break;
      }

      if (VOWELS[key] !== undefined) {
        const [indep, kar] = VOWELS[key];
        out += cons ? kar : indep;
        cons = false;
        start = false;
        i += len;
        matched = true;
        break;
      }

      if (key === 'o') {
        if (cons) {
          cons = false;
        } else {
          out += start ? 'অ' : 'ও';
        }
        start = false;
        i += 1;
        matched = true;
        break;
      }

      if (key === 'w') {
        if (cons) {
          out += '্ব';
          cons = true;
        } else {
          out += 'ও';
          cons = false;
        }
        start = false;
        i += 1;
        matched = true;
        break;
      }

      const c = CONSONANTS[key];
      if (c !== undefined) {
        if (cons) {
          out += '্';
          out += key === 'y' || key === 'Y' ? 'য' : c;
        } else {
          out += c;
        }
        cons = true;
        start = false;
        i += len;
        matched = true;
        break;
      }

      len--;
    }

    if (!matched) {
      const ch = src[i];
      if (ch !== ch.toLowerCase() && ch === ch.toUpperCase() && /[A-Za-z]/.test(ch)) {
        src[i] = ch.toLowerCase();
        continue;
      }
      out += ch;
      cons = false;
      start = false;
      i++;
    }
  }

  return out;
}
