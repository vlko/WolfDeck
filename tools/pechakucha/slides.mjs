// Pecha Kucha — 10 vecí, čo som sa v živote dozvedel (20 slidov, 20 s každý).
// img: súbor v RawSources/PechaKucha/ ; caption: malý popis v spodnom páse ;
// boxes: texty priamo v obrázku, [x, y, šírka, výška] v % obrázka.
//   kind 'impact' = biely text s čiernym obrysom, 'dark' = tmavý text na
//   svetlej ploche, 'cover' = tmavý text na bielom podklade (prekryje pôvodný),
//   'quote' = citát cez fotku, 'smiley' = smajlík cez tvár (anonymizácia). rot = pootočenie v stupňoch, max = max. veľkosť písma.
const s = 'sources/';

export const SLIDES = [
  { id: '1a', img: 'ja.jpg', caption: 'Musíš dospieť.', boxes: [
    { at: [15.5, 23.5, 21, 15.75], kind: 'smiley' }, // chlapec vľavo
    { at: [43.5, 47.2, 16, 12], kind: 'smiley' }, // dievča v strede
  ] },
  { id: '1b', img: 'kavicka.jpg', caption: 'Môžeš dospieť svojským spôsobom.' },

  { id: '2a', img: s + 'batman.jpg', caption: 'Musíš niečo vyštudovať.', boxes: [
    { at: [5, 2, 41, 22], text: 'Ja by som radšej…', kind: 'dark' },
    { at: [52, 1, 45, 17], text: 'Musíš niečo vyštudovať!', kind: 'dark' },
  ] },
  { id: '2b', img: s + 'brain.jpg', caption: 'Študujem celý život.', boxes: [
    { at: [2, 2, 45, 21], text: 'Základná škola', kind: 'dark' },
    { at: [2, 27, 45, 21], text: 'Stredná škola', kind: 'dark' },
    { at: [2, 52, 45, 20], text: 'Vysoká škola', kind: 'dark' },
    { at: [2, 76, 45, 22], text: 'Študujem celý život', kind: 'dark' },
  ] },

  { id: '3a', img: s + 'rollsafe.jpg', caption: 'Musíš viac pracovať.', boxes: [
    { at: [3, 2, 94, 20], text: 'Nemusíš riešiť voľný čas,', kind: 'impact' },
    { at: [3, 78, 94, 20], text: 'keď žiadny nemáš', kind: 'impact' },
  ] },
  { id: '3b', img: s + 'fine.jpg', caption: 'Work-life balance – až keď som 2× vyhorel.', boxes: [
    { at: [3, 5, 45, 22], text: 'Work-life balance', kind: 'impact' },
    { at: [63, 5.5, 33, 13], text: 'To je v pohode.', kind: 'cover' },
  ] },

  { id: '4a', img: s + 'changemind.jpg', caption: 'Musíš si nájsť stabilné zamestnanie.', boxes: [
    { at: [46, 58, 40, 21], text: 'Musíš si nájsť stabilné zamestnanie', kind: 'dark', rot: -7 },
  ] },
  { id: '4b', img: s + 'boyfriend.jpg', caption: 'Deväť remesiel a desiaty FinStat.', boxes: [
    { at: [14, 58, 34, 20], text: 'FinStat', kind: 'impact' },
    { at: [50, 50, 20, 16], text: 'Ja', kind: 'impact' },
    { at: [71, 60, 28, 22], text: '9 remesiel', kind: 'impact' },
  ] },

  { id: '5a', img: s + 'boromir.jpg', caption: 'Nevstúpiš dvakrát do tej istej rieky.', boxes: [
    { at: [3, 2, 94, 20], text: 'Človek len tak', kind: 'impact' },
    { at: [3, 70, 94, 28], text: 'nevstúpi dvakrát do tej istej rieky', kind: 'impact' },
  ] },
  { id: '5b', img: s + 'exit.jpg', caption: '2× som sa vrátil do firiem, z ktorých som odišiel.', boxes: [
    { at: [23, 9, 19, 24], text: 'Nová firma', kind: 'impact', max: 34 },
    { at: [47, 9, 26, 24], text: 'Firma, z ktorej som odišiel', kind: 'impact', max: 34 },
    { at: [22, 80, 46, 16], text: 'Ja (2×)', kind: 'impact' },
  ] },

  { id: '6a', img: s + 'pigeon.jpg', caption: 'To robíš pre štát.', boxes: [
    { at: [4, 60, 40, 12], text: 'Všetci', kind: 'impact' },
    { at: [60, 29, 39, 11], text: 'FinStat', kind: 'impact' },
    { at: [4, 84, 92, 14], text: 'Je toto štátny úrad?', kind: 'impact' },
  ] },
  { id: '6b', img: s + 'lisa.jpg', caption: 'FinStat je s.r.o.', boxes: [
    { at: [25, 13, 58, 40], text: 'FinStat je s.r.o.', kind: 'dark', max: 120 },
  ] },

  { id: '7a', img: s + 'anakin.png', caption: 'Ten FinStat je už hotový, že?', boxes: [
    { at: [1, 37, 48, 12], text: 'Robím na FinState', kind: 'impact' },
    { at: [51, 37, 48, 12], text: 'Ten je už hotový, že?', kind: 'impact' },
    { at: [51, 87, 48, 12], text: 'Hotový, že?', kind: 'impact' },
  ] },
  { id: '7b', img: s + 'gru.jpg', caption: 'Niet kvartálu, keby sa niečo nezmenilo.', boxes: [
    { at: [32, 8, 15, 30], text: 'Dokončíme FinStat', kind: 'dark' },
    { at: [82, 8, 15, 30], text: 'Oslávime', kind: 'dark' },
    { at: [32.5, 60, 15, 30], text: 'Zmení sa zákon', kind: 'dark' },
    { at: [82.5, 60, 15, 30], text: 'Zmení sa zákon', kind: 'dark' },
  ] },

  { id: '8a', img: s + 'monkey.jpg', caption: 'To si ty urobil?', boxes: [
    { at: [4, 3, 92, 23], text: 'To si celé urobil ty?', kind: 'dark' },
  ] },
  { id: '8b', img: s + 'spiderman.jpg', caption: 'Široký tím: support, sales, analytici.', boxes: [
    { at: [3, 14, 34, 10], text: 'Support', kind: 'impact' },
    { at: [38, 2, 30, 10], text: 'Sales', kind: 'impact' },
    { at: [64, 26, 35, 10], text: 'Analytici', kind: 'impact' },
  ] },

  { id: '9a', img: 'noyes.jpg', caption: 'Zlý korporát.', boxes: [
    { at: [42, 6, 54, 40], text: 'Zlý korporát', kind: 'dark' },
  ] },
  { id: '9b', img: 'noyes.jpg', caption: 'Dokiaľ nie si dosť vysoko.', boxes: [
    { at: [42, 6, 54, 40], text: 'Zlý korporát', kind: 'dark' },
    { at: [42, 54, 54, 40], text: 'Dokiaľ nie si dosť vysoko', kind: 'dark' },
  ] },

  { id: '10a', img: s + 'fry.jpg', caption: 'Prečo som tu?', boxes: [
    { at: [3, 2, 94, 18], text: 'Nie som si istý,', kind: 'impact' },
    { at: [3, 80, 94, 18], text: 'prečo som tu', kind: 'impact' },
  ] },
  { id: '10b', img: s + 'uncleben.jpg', caption: 'Sme v ZAIT – je to naša zodpovednosť voči okoliu.', boxes: [
    { at: [3, 2, 94, 18], text: 'S veľkými dátami', kind: 'impact' },
    { at: [3, 72, 94, 26], text: 'prichádza veľká zodpovednosť', kind: 'impact' },
  ] },
];
