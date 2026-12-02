// Кадри за рийлчета (1080×1920), които се сглобяват ръчно в Instagram или
// CapCut с трендово аудио. Текстът е в зоната, която не се закрива от
// бутоните на Instagram (горе ~220px, долу ~420px, вдясно ~160px).
//   node generator/reel-frames.js <папка>
require('./theme');
const fs = require('fs');
const path = require('path');
const R = path.join(process.env.SHOP_DIR || path.join(__dirname, '..', '..', 'human-design-shop'), 'src', 'social') + '/';
const { C, textBlock, fitSize, background, brand, svgDoc, toPng, sparkle, textWidth } = require(R + 'render');
const { bodygraphMotif } = require(R + 'templates');

const W = 1080;
const H = 1920;
const TW = 820;
const CX = 500; // малко вляво от центъра заради бутоните вдясно
const OUT = process.argv[2] || path.join(__dirname, '..', 'out-reels');

const M = {
  manifestor: { defined: ['throat', 'heart'], channels: [['throat', 'heart']] },
  generator: { defined: ['sacral'], channels: [] },
  mg: { defined: ['sacral', 'throat'], channels: [['sacral', 'g'], ['g', 'throat']] },
  projector: { defined: ['ajna', 'throat'], channels: [['ajna', 'throat']] },
  reflector: { defined: [], channels: [] },
  emotional: { defined: ['solarplexus'], channels: [] },
  all: { defined: ['ajna', 'throat', 'g', 'sacral', 'root'], channels: [['ajna', 'throat'], ['throat', 'g'], ['g', 'sacral'], ['sacral', 'root']] },
};

// [заглавие, текст, мотив, вид]  вид: hook | point | cta
const REELS = {
  'kogo-da-ne-yadosvash': [
    ['Кого НЕ трябва да ядосваш', 'според Human Design', 'all', 'hook'],
    ['Манифестор', 'Не го прекъсвай, когато е започнал нещо.', 'manifestor'],
    ['Генератор', 'Не му давай съвет. Питай го: да или не?', 'generator'],
    ['Прожектор', 'Не го пренебрегвай. Той вижда всичко. И помни.', 'projector'],
    ['Манифестиращ генератор', 'Не му казвай да довърши всичко, което е започнал.', 'mg'],
    ['Рефлектор', 'Не го карай да решава днес.', 'reflector'],
    ['Тагни някой, който е такъв', 'Не знаеш типа си? Безплатно на humanoetics.com', 'all', 'cta'],
  ],
  'shefat-iska-otgovor': [
    ['Шефът иска отговор СЕГА', 'Какво правиш според дизайна си', 'all', 'hook'],
    ['Генератор', 'Слушаш тялото. „Ъхъ“ или „ъ-ъ“ идва преди мисълта.', 'generator'],
    ['Емоционален авторитет', '„Ще ви отговоря утре.“ И това е напълно нормално.', 'emotional'],
    ['Прожектор', 'Питаш се: тук наистина ли ме виждат?', 'projector'],
    ['Манифестор', 'Казваш какво ще направиш. Без да чакаш разрешение.', 'manifestor'],
    ['Рефлектор', 'Трябват ти дни. Голямото решение не става за минута.', 'reflector'],
    ['Ти кой си?', 'Провери безплатно на humanoetics.com', 'all', 'cta'],
  ],
  'deteto-ne-e-marzelivo': [
    ['Детето ти не е мързеливо', 'Може би просто е различен тип', 'all', 'hook'],
    ['Дете Генератор', 'Не заспива? Още има енергия, която трябва да изразходва.', 'generator'],
    ['Дете Прожектор', 'Уморява се по-бързо. Трябва му почивка, не наказание.', 'projector'],
    ['Дете Манифестор', 'Мрази „защото аз казах“. Научи го да те предупреждава.', 'manifestor'],
    ['Дете Рефлектор', 'Неспокойно е? Първо провери мястото, после детето.', 'reflector'],
    ['Какъв тип е твоето дете?', 'Анализ за дете на humanoetics.com', 'all', 'cta'],
  ],
};

function frame([title, text, motif, kind = 'point'], i, total) {
  const dark = kind === 'cta';
  const ink = dark ? '#FFFFFF' : C.ink;
  const soft = dark ? 'rgba(255,255,255,0.85)' : C.inkSoft;
  const ts = fitSize(title, { family: 'Lora', width: TW, max: kind === 'hook' ? 108 : 92, min: 60, maxLines: 3 });
  const t = textBlock(title, { x: CX, y: 560, width: TW, size: ts, family: 'Lora', weight: 600, color: ink, anchor: 'middle', lineHeight: 1.1 });
  let y = 560 + t.height + 50;
  const bs = fitSize(text, { family: 'Inter', width: TW - 40, max: 52, min: 40, maxLines: 3 });
  const b = textBlock(text, { x: CX, y, width: TW - 40, size: bs, color: soft, anchor: 'middle', lineHeight: 1.3 });
  y += b.height;
  const half = Math.min(textWidth(title, { family: 'Lora', size: ts }), TW) / 2;
  const spark = kind === 'hook' ? `${sparkle(CX - half - 40, 560 + ts * 0.45, 16)}${sparkle(CX + half + 40, 560 + ts * 0.45, 16)}` : '';
  const m = bodygraphMotif({ cx: CX, cy: Math.max(y + 260, 1230), scale: 0.5, opacity: dark ? 0.55 : 0.85, dark, ...M[motif] });
  const counter = kind === 'point' ? `<text x="${CX}" y="470" text-anchor="middle" font-family="Inter" font-weight="600" font-size="30" letter-spacing="4" fill="${dark ? C.gold : C.roseDeep}">${i} / ${total}</text>` : '';
  return svgDoc(W, H, `${background(W, H, { dark, seed: i + 2, glowY: 0.4 })}${brand(80, 300, { dark, size: 36 })}${counter}${t.svg}${spark}${b.svg}${m}`);
}

for (const [name, frames] of Object.entries(REELS)) {
  const dir = path.join(OUT, name);
  fs.mkdirSync(dir, { recursive: true });
  const points = frames.filter((f) => !f[3]).length;
  let p = 0;
  frames.forEach((f, i) => {
    const n = f[3] ? 0 : ++p;
    fs.writeFileSync(path.join(dir, `${String(i + 1).padStart(2, '0')}.png`), toPng(frame(f, n, points), W));
  });
}
console.log(`ok → ${OUT}`);
