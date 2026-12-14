import type { Locale } from './i18n/config';
import { madeiraGreeting } from './i18n/madeiraGreeting';

// Each outline uses a 100 × 100 cap box. Widths retain the original artwork's
// proportions, and extra space above rows accommodates accents at full size.
type Glyph = { width: number; outline: string; accent?: string };

const glyphs: Record<string, Glyph> = {
  A: { width: 179, outline: 'M16 0 H84 L100 100 H63 L61 83 H39 L37 100 H0 Z M50 21 L42 61 H58 Z' },
  B: { width: 172, outline: 'M0 0 H65 Q100 0 100 25 Q100 43 84 49 Q100 54 100 74 Q100 100 65 100 H0 Z M39 21 V39 H53 Q63 39 63 30 Q63 21 53 21 Z M39 61 V79 H53 Q63 79 63 70 Q63 61 53 61 Z' },
  C: { width: 181, outline: 'M35 0 H65 Q100 0 100 30 V39 H61 V34 Q61 24 50 24 Q39 24 39 34 V66 Q39 76 50 76 Q61 76 61 66 V61 H100 V70 Q100 100 65 100 H35 Q0 100 0 70 V30 Q0 0 35 0 Z' },
  D: { width: 164, outline: 'M0 0 H60 Q100 0 100 24 V76 Q100 100 60 100 H0 Z M39 22 V78 H48 Q61 78 61 69 V31 Q61 22 48 22 Z' },
  E: { width: 170, outline: 'M0 0 H100 V26 H42 V38 H90 V61 H42 V74 H100 V100 H0 Z' },
  H: { width: 197, outline: 'M0 0 H39 V35 H61 V0 H100 V100 H61 V63 H39 V100 H0 Z' },
  I: { width: 72, outline: 'M0 0 H100 V100 H0 Z' },
  J: { width: 143, outline: 'M60 0 H100 V71 Q100 100 63 100 H37 Q0 100 0 71 V58 H39 V67 Q39 77 50 77 Q60 77 60 67 Z' },
  K: { width: 180, outline: 'M0 0 H38 V37 L63 0 H100 L66 49 L100 100 H62 L38 62 V100 H0 Z' },
  L: { width: 155, outline: 'M0 0 H46 V72 H100 V100 H0 Z' },
  M: { width: 207, outline: 'M0 0 H39 L50 35 L61 0 H100 V100 H70 V53 L59 88 H41 L30 53 V100 H0 Z' },
  N: { width: 187, outline: 'M0 0 H36 L64 44 V0 H100 V100 H64 L36 56 V100 H0 Z' },
  O: { width: 199, outline: 'M35 0 H65 Q100 0 100 30 V70 Q100 100 65 100 H35 Q0 100 0 70 V30 Q0 0 35 0 Z M50 24 Q39 24 39 34 V66 Q39 76 50 76 Q61 76 61 66 V34 Q61 24 50 24 Z' },
  P: { width: 163, outline: 'M0 0 H65 Q100 0 100 24 V40 Q100 64 65 64 H39 V100 H0 Z M39 22 V42 H51 Q62 42 62 34 V30 Q62 22 51 22 Z' },
  R: { width: 164, outline: 'M0 0 H64 Q100 0 100 21 V36 Q100 49 83 53 Q100 56 100 69 V100 H61 V70 Q61 63 51 63 H39 V100 H0 Z M39 21 V43 H51 Q62 43 62 35 V29 Q62 21 51 21 Z' },
  S: { width: 174, outline: 'M30 0 H70 Q100 0 100 25 V32 H62 V27 Q62 22 51 22 Q39 22 39 28 Q39 33 49 36 L74 43 Q100 50 100 73 Q100 100 70 100 H30 Q0 100 0 75 V67 H38 V73 Q38 78 50 78 Q62 78 62 72 Q62 67 52 64 L26 57 Q0 50 0 27 Q0 0 30 0 Z' },
  T: { width: 169, outline: 'M0 0 H100 V27 H70 V100 H30 V27 H0 Z' },
  U: { width: 191, outline: 'M0 0 H39 V66 Q39 76 50 76 Q61 76 61 66 V0 H100 V70 Q100 100 65 100 H35 Q0 100 0 70 Z' },
  V: { width: 180, outline: 'M0 0 H37 L50 64 L63 0 H100 L69 100 H31 Z' },
  W: { width: 220, outline: 'M0 0 H29 L38 56 L47 16 H53 L62 56 L71 0 H100 L82 100 H55 L50 74 L45 100 H18 Z' },
  Y: { width: 180, outline: 'M0 0 H37 L50 38 L63 0 H100 L69 54 V100 H31 V54 Z' },
  Z: { width: 178, outline: 'M0 0 H100 V24 L47 74 H100 V100 H0 V76 L53 26 H0 Z' },
  '-': { width: 84, outline: 'M10 39 H90 V63 H10 Z' },
  В: { width: 172, outline: 'M0 0 H65 Q100 0 100 25 Q100 43 84 49 Q100 54 100 74 Q100 100 65 100 H0 Z M39 21 V39 H53 Q63 39 63 30 Q63 21 53 21 Z M39 61 V79 H53 Q63 79 63 70 Q63 61 53 61 Z' },
  Д: { width: 187, outline: 'M22 0 H88 V72 H100 V100 H70 V96 H30 V100 H0 V72 H11 Z M49 24 L42 72 H58 V24 Z' },
  И: { width: 187, outline: 'M0 0 H36 V45 L64 0 H100 V100 H64 V55 L36 100 H0 Z' },
  Л: { width: 185, outline: 'M24 0 H100 V100 H61 V26 H52 L43 72 Q39 100 12 100 H0 V74 H8 Q17 74 20 56 Z' },
  П: { width: 194, outline: 'M0 0 H100 V100 H61 V26 H39 V100 H0 Z' },
  Р: { width: 163, outline: 'M0 0 H65 Q100 0 100 24 V40 Q100 64 65 64 H39 V100 H0 Z M39 22 V42 H51 Q62 42 62 34 V30 Q62 22 51 22 Z' },
  Т: { width: 169, outline: 'M0 0 H100 V27 H70 V100 H30 V27 H0 Z' },
  Ю: { width: 225, outline: 'M0 0 H26 V37 H41 V28 Q41 0 70 0 H72 Q100 0 100 28 V72 Q100 100 72 100 H70 Q41 100 41 72 V63 H26 V100 H0 Z M71 23 Q63 23 63 33 V67 Q63 77 71 77 Q79 77 79 67 V33 Q79 23 71 23 Z' },
  І: { width: 72, outline: 'M0 0 H100 V100 H0 Z' },
};

const latinShapedCyrillic = { А: 'A', Е: 'E', К: 'K', М: 'M', О: 'O', С: 'C' } as const;

const accents = {
  acute: 'M48 -31 H83 L60 -14 H34 Z',
  grave: 'M17 -31 H52 L66 -14 H40 Z',
  breve: 'M22 -34 H43 Q43 -27 50 -27 Q57 -27 57 -34 H78 Q78 -14 50 -14 Q22 -14 22 -34 Z',
};

Object.assign(glyphs, {
  ...Object.fromEntries(Object.entries(latinShapedCyrillic).map(([letter, shape]) => [letter, glyphs[shape]])),
  Á: { ...glyphs.A, accent: accents.acute },
  Ć: { ...glyphs.C, accent: accents.acute },
  È: { ...glyphs.E, accent: accents.grave },
  Í: { ...glyphs.I, accent: accents.acute },
  Ś: { ...glyphs.S, accent: accents.acute },
  Й: { ...glyphs.И, accent: accents.breve },
});

function positionOutline(outline: string, left: number, top: number, width: number, height: number) {
  return outline.replace(/([HLMQV])([\d .-]+)/g, (_, command: string, coordinates: string) => {
    const points = coordinates.trim().split(/\s+/).map((value, index) => {
      const horizontal = command === 'H' || (command !== 'V' && index % 2 === 0);
      return (horizontal ? left + Number(value) * width / 100 : top + Number(value) * height / 100).toFixed(2);
    });
    return `${command}${points.join(' ')}`;
  });
}

function drawWords(words: string[], boxWidth: number, top: number, height: number, gap: number, wordGap: number, maxWidth = boxWidth) {
  const glyphWords = words.map(word => Array.from(word.toUpperCase(), letter => glyphs[letter]));
  const allLetters = glyphWords.flat();
  const totalGlyphWidth = allLetters.reduce((sum, letter) => sum + letter.width, 0);
  const intraGaps = glyphWords.reduce((sum, letters) => sum + Math.max(0, letters.length - 1), 0);
  const totalGapWidth = gap * intraGaps + wordGap * Math.max(0, glyphWords.length - 1);
  const rowWidth = Math.min(maxWidth, boxWidth);
  const scale = (rowWidth - totalGapWidth) / totalGlyphWidth;
  let x = (boxWidth - rowWidth) / 2;
  const paths: string[] = [];
  glyphWords.forEach((letters, wordIndex) => {
    if (wordIndex > 0) x += wordGap - gap;
    for (const letter of letters) {
      const width = letter.width * scale;
      paths.push(positionOutline((letter.accent ?? '') + letter.outline, x, top, width, height));
      x += width + gap;
    }
  });
  return paths.join('');
}

function drawRow(text: string, topRow: boolean) {
  const words = text.trim().split(/\s+/);
  const letters = Array.from(text.replace(/\s+/g, '').toUpperCase(), letter => glyphs[letter]);
  const gap = topRow ? 14 : 15;
  const wordGap = topRow ? 72 : 96;
  const totalGlyphWidth = letters.reduce((sum, letter) => sum + letter.width, 0);
  const totalGapWidth = gap * Math.max(0, letters.length - words.length) + wordGap * Math.max(0, words.length - 1);
  const hasAccents = letters.some(letter => letter.accent);
  const top = topRow ? (hasAccents ? 56 : 0) : (hasAccents ? 316 : 240);
  const height = (topRow ? 216 : 560) - top;
  const naturalWidth = Math.round((totalGlyphWidth + totalGapWidth) * (topRow ? 1 : 1.35));
  const rowWidth = Math.min(1200, Math.max(topRow ? 900 : 960, naturalWidth));
  return drawWords(words, 1200, top, height, gap, wordGap, rowWidth);
}

function drawInlineRow(greeting: string, island: string) {
  const words = `${greeting} ${island}`.trim().split(/\s+/);
  const letters = Array.from(words.join('').toUpperCase(), letter => glyphs[letter]);
  const hasAccents = letters.some(letter => letter.accent);
  const top = hasAccents ? 84 : 0;
  const height = 320 - top;
  return drawWords(words, 3320, top, height, 16, 128, 3320);
}

export function drawMadeiraGreeting(locale: Locale, layout: 'stacked' | 'inline' = 'stacked') {
  const [greeting, island] = madeiraGreeting[locale].lines;
  if (layout === 'inline') return drawInlineRow(greeting, island);
  return drawRow(greeting, true) + drawRow(island, false);
}
