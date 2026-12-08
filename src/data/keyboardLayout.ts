export type KeyType =
  | 'char'
  | 'shift'
  | 'backspace'
  | 'symbols'
  | 'symbols2'
  | 'abc'
  | 'lang'
  | 'emoji'
  | 'space'
  | 'mic'
  | 'enter';

export type LanguageMode = 'avro' | 'probhat' | 'english';
export type PanelMode = 'letters' | 'symbols' | 'symbols2';

export interface KeySpec {
  label: string;
  weight: number;
  type?: KeyType;
  alt?: string;
  shiftLabel?: string;
  extras?: string[];
  spacer?: boolean;
}

export interface KeyRow {
  keys: KeySpec[];
}

const BN_NUMBERS = ['১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯', '০'];
const EN_NUMBERS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

function bottomRow(opts: {
  panel: PanelMode;
  bangla: boolean;
  isProbhat: boolean;
}): KeyRow {
  const leftKey: KeySpec =
    opts.panel === 'letters'
      ? {label: opts.bangla ? '?১২৩' : '?123', weight: 1.2, type: 'symbols'}
      : {label: opts.bangla ? 'কখগ' : 'ABC', weight: 1.2, type: 'abc'};

  const periodKey: KeySpec = opts.bangla
    ? {label: '।', weight: 0.75, alt: '.', extras: ['.', '?', '!']}
    : {label: '.', weight: 0.75, alt: '।', extras: ['?', '!', '…', '।']};

  const spaceLabel =
    opts.panel !== 'letters'
      ? opts.bangla
        ? 'স্পেস'
        : 'Space'
      : opts.bangla
        ? opts.isProbhat
          ? 'বাংলা'
          : 'অভ্র'
        : 'English';

  return {
    keys: [
      leftKey,
      {label: '🌐', weight: 0.95, type: 'lang'},
      {label: '🙂', weight: 0.95, type: 'emoji'},
      {label: ',', weight: 0.7, extras: [';', ':']},
      {label: spaceLabel, weight: 3.0, type: 'space'},
      periodKey,
      {label: '🎤', weight: 1.0, type: 'mic'},
      {label: '⏎', weight: 1.45, type: 'enter'},
    ],
  };
}

function buildNumberRow(bnDigits: boolean): KeyRow {
  const nums = bnDigits ? BN_NUMBERS : EN_NUMBERS;
  const alts = bnDigits ? EN_NUMBERS : BN_NUMBERS;
  return {
    keys: nums.map((d, i) => ({
      label: d,
      weight: 1,
      alt: alts[i],
      extras: [alts[i]],
    })),
  };
}

/**
 * Avro Phonetic or English QWERTY layout (exact port from `Layouts.kt`).
 */
export function buildQwertyLayout(opts: {
  bangla: boolean;
  numberRow: boolean;
  bnDigits: boolean;
}): KeyRow[] {
  const numAlt = opts.bnDigits ? BN_NUMBERS : EN_NUMBERS;
  const r1Alts = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'].map((ch, i) =>
    opts.numberRow ? ch.toUpperCase() : numAlt[i]
  );

  const row1Keys = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'].map((ch, i) => ({
    label: ch,
    weight: 1,
    alt: r1Alts[i],
    shiftLabel: ch.toUpperCase(),
    extras: opts.numberRow ? [ch.toUpperCase()] : [numAlt[i]],
  }));

  const row2Alts = opts.bangla
    ? ['@', '#', '৳', '_', '&', '-', '+', '(', ')']
    : ['@', '#', '$', '_', '&', '-', '+', '(', ')'];
  const row2Keys: KeySpec[] = [
    {label: '', weight: 0.5, spacer: true},
    ...['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'].map((ch, i) => ({
      label: ch,
      weight: 1,
      alt: row2Alts[i],
      shiftLabel: ch.toUpperCase(),
      extras: [row2Alts[i]],
    })),
    {label: '', weight: 0.5, spacer: true},
  ];

  const row3Alts = ['*', '"', "'", ':', ';', '!', '?'];
  const row3Keys: KeySpec[] = [
    {label: '⇧', weight: 1.5, type: 'shift'},
    ...['z', 'x', 'c', 'v', 'b', 'n', 'm'].map((ch, i) => ({
      label: ch,
      weight: 1,
      alt: row3Alts[i],
      shiftLabel: ch.toUpperCase(),
      extras: [row3Alts[i]],
    })),
    {label: '⌫', weight: 1.5, type: 'backspace'},
  ];

  const rows: KeyRow[] = [];
  if (opts.numberRow) rows.push(buildNumberRow(opts.bnDigits));
  rows.push(
    {keys: row1Keys},
    {keys: row2Keys},
    {keys: row3Keys},
    bottomRow({panel: 'letters', bangla: opts.bangla, isProbhat: false})
  );
  return rows;
}

/**
 * Exact 5-row Probhat fixed Bangla layout ported from `Layouts.kt` (`probhat()`).
 */
export function buildProbhatLayout(bnDigits: boolean): KeyRow[] {
  const k = (label: string, shift?: string, extras: string[] = []): KeySpec => ({
    label,
    weight: 1,
    shiftLabel: shift,
    alt: shift,
    extras,
  });

  const numRow: KeyRow = {
    keys: bnDigits
      ? [
          k('১', '!'),
          k('২', '@'),
          k('৩', '#'),
          k('৪', '৳', ['$']),
          k('৫', '%'),
          k('৬', '^'),
          k('৭', 'ঞ'),
          k('৮', '*'),
          k('৯', '('),
          k('০', ')'),
        ]
      : [
          k('1', '!'),
          k('2', '@'),
          k('3', '#'),
          k('4', '৳', ['$']),
          k('5', '%'),
          k('6', '^'),
          k('7', 'ঞ'),
          k('8', '*'),
          k('9', '('),
          k('0', ')'),
        ],
  };

  const row1: KeyRow = {
    keys: [
      k('দ', 'ধ'),
      k('ূ', 'ঊ'),
      k('ী', 'ঈ'),
      k('র', 'ড়', ['ঢ়']),
      k('ট', 'ঠ'),
      k('এ', 'ঐ'),
      k('ু', 'উ'),
      k('ি', 'ই'),
      k('ও', 'ঔ'),
      k('প', 'ফ'),
    ],
  };

  const row2: KeyRow = {
    keys: [
      k('া', 'অ', ['আ']),
      k('স', 'ষ'),
      k('ড', 'ঢ'),
      k('ত', 'থ', ['ৎ']),
      k('গ', 'ঘ'),
      k('হ', 'ঃ'),
      k('জ', 'ঝ'),
      k('ক', 'খ'),
      k('ল', 'ং'),
      k('ে', 'ো', ['ৌ']),
    ],
  };

  const row3: KeyRow = {
    keys: [
      {label: '⇧', weight: 1.4, type: 'shift'},
      k('য়', 'য'),
      k('শ', 'ঁ'),
      k('চ', 'ছ'),
      k('আ', 'ঋ', ['ৃ']),
      k('ব', 'ভ'),
      k('ন', 'ণ'),
      k('ম', 'ঙ'),
      k('্', 'ঃ', ['ং', 'ঁ']),
      {label: '⌫', weight: 1.4, type: 'backspace'},
    ],
  };

  return [
    numRow,
    row1,
    row2,
    row3,
    bottomRow({panel: 'letters', bangla: true, isProbhat: true}),
  ];
}

/**
 * Primary symbols (`?123` / `?১২৩`) ported from `Layouts.kt`.
 */
export function buildSymbolsLayout(opts: {bangla: boolean; bnDigits: boolean}): KeyRow[] {
  const r1: KeySpec[] = (opts.bnDigits ? BN_NUMBERS : EN_NUMBERS).map((d, i) => ({
    label: d,
    weight: 1,
    alt: opts.bnDigits ? EN_NUMBERS[i] : BN_NUMBERS[i],
    extras: [opts.bnDigits ? EN_NUMBERS[i] : BN_NUMBERS[i]],
  }));

  const sym2: KeySpec[] = [
    {label: '@', weight: 1},
    {label: '#', weight: 1},
    {label: opts.bangla ? '৳' : '$', weight: 1, alt: opts.bangla ? '$' : '৳', extras: ['$', '৳', '€', '£', '₹']},
    {label: '_', weight: 1},
    {label: '&', weight: 1},
    {label: '-', weight: 1, extras: ['—', '–']},
    {label: '+', weight: 1, extras: ['±']},
    {label: '(', weight: 1, extras: ['[', '{', '<']},
    {label: ')', weight: 1, extras: [']', '}', '>']},
    {label: '/', weight: 1, extras: ['\\']},
  ];

  const sym3: KeySpec[] = [
    {label: '=\\<', weight: 1.5, type: 'symbols2'},
    {label: '*', weight: 1},
    {label: '"', weight: 1},
    {label: "'", weight: 1},
    {label: ':', weight: 1},
    {label: ';', weight: 1},
    {label: '!', weight: 1, extras: ['¡']},
    {label: '?', weight: 1, extras: ['¿']},
    {label: '⌫', weight: 1.5, type: 'backspace'},
  ];

  return [
    {keys: r1},
    {keys: sym2},
    {keys: sym3},
    bottomRow({panel: 'symbols', bangla: opts.bangla, isProbhat: false}),
  ];
}

/**
 * Secondary symbols (`=\<`) ported from `Layouts.kt`.
 */
export function buildSymbols2Layout(bangla: boolean): KeyRow[] {
  const r1 = ['~', '`', '|', '•', '√', 'π', '÷', '×', '¶', 'Δ'].map((l) => ({label: l, weight: 1}));
  const r2 = ['£', '¢', '€', '¥', '^', '°', '=', '{', '}', '\\'].map((l) => ({label: l, weight: 1}));
  const r3: KeySpec[] = [
    {label: '?123', weight: 1.5, type: 'symbols'},
    ...['%', '©', '®', '™', '✓', '[', ']'].map((l) => ({label: l, weight: 1})),
    {label: '⌫', weight: 1.5, type: 'backspace'},
  ];

  return [
    {keys: r1},
    {keys: r2},
    {keys: r3},
    bottomRow({panel: 'symbols2', bangla, isProbhat: false}),
  ];
}

export function resolveKeyboardRows(opts: {
  languageMode: LanguageMode;
  panel: PanelMode;
  numberRow: boolean;
  bnDigits: boolean;
}): KeyRow[] {
  const isBangla = opts.languageMode !== 'english';
  if (opts.panel === 'symbols') {
    return buildSymbolsLayout({bangla: isBangla, bnDigits: opts.bnDigits});
  }
  if (opts.panel === 'symbols2') {
    return buildSymbols2Layout(isBangla);
  }
  if (opts.languageMode === 'probhat') {
    return buildProbhatLayout(opts.bnDigits);
  }
  return buildQwertyLayout({
    bangla: isBangla,
    numberRow: opts.numberRow,
    bnDigits: isBangla ? opts.bnDigits : false,
  });
}
