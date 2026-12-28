// The pictures of the made-up articles (sample.mjs), drawn here so that nobody's photograph is needed: flat scenes in a
// few colours, 1200 by 900, sent by the made-up sites as the pictures of a real feed would be.
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">${body}</svg>`;
const box = (x, y, w, h, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const dot = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d, stroke, width, more = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
/** The cover of a podcast. */
const cover = (back, parts) => `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">${box(0, 0, 600, 600, back)}${parts.join('')}</svg>`;
const label = (text, y, fill, font = 'Inter, sans-serif', weight = 800) => `<text x="44" y="${y}" fill="${fill}" font-family="${font}" font-weight="${weight}" font-size="62" letter-spacing="-2">${text}</text>`;
/** `n` of something, one for each number from 0. */
const each = (n, one) => Array.from({ length: n }, (_, i) => one(i)).join('');
const tree = (x, y, size, leaves = '#4f7f62') => box(x - size * 0.06, y - size * 0.6, size * 0.12, size * 0.6, '#5b4636') + dot(x, y - size * 0.95, size * 0.5, leaves) + dot(x - size * 0.28, y - size * 0.72, size * 0.34, leaves) + dot(x + size * 0.3, y - size * 0.7, size * 0.36, leaves);

export const ART = {
  /** A brick house in the snow, at dusk. */
  house: svg([
    box(0, 0, 1200, 900, '#2f4363'), box(0, 420, 1200, 480, '#46597a'), dot(980, 170, 54, '#f3e3bd'),
    each(46, (i) => dot((i * 263) % 1200, (i * 149) % 640, 3 + (i % 3), '#dfe7f1', 'opacity="0.8"')),
    shape('M0 640 Q300 560 620 640 T1200 610 V900 H0Z', '#dde6ef'),
    box(360, 330, 470, 380, '#a4543f'), each(9, (i) => box(360, 365 + i * 40, 470, 3, '#8d4433')),
    shape('M320 340 L595 150 L870 340Z', '#3a2f35'), shape('M330 322 L595 138 L860 322 L820 322 L595 172 L370 322Z', '#eef3f8'),
    box(720, 170, 56, 110, '#7d3f31'), box(712, 160, 72, 18, '#eef3f8'),
    [[420, 400], [660, 400], [660, 560]].map(([x, y]) => box(x, y, 100, 100, '#f6cf72') + box(x + 47, y, 6, 100, '#6d3a2d') + box(x, y + 47, 100, 6, '#6d3a2d')).join(''),
    box(430, 560, 86, 150, '#2f5f55'), dot(500, 640, 6, '#f6cf72'),
    box(860, 610, 150, 100, '#cfd8e2', 'rx="10"'), dot(935, 660, 36, '#9aa9ba'), dot(935, 660, 10, '#cfd8e2'),
    shape('M0 720 Q400 670 760 716 T1200 700 V900 H0Z', '#f4f7fb'), tree(180, 720, 170, '#31564c'),
  ].join('')),
  /** A loaf on a board. */
  loaf: svg([
    box(0, 0, 1200, 900, '#e9d9bf'), box(0, 600, 1200, 300, '#cdb48c'), box(150, 620, 900, 70, '#8a5b36', 'rx="35"'),
    shape('M250 630 C210 420 380 290 600 290 C820 290 990 420 950 630Z', '#b9732f'),
    shape('M280 600 C260 430 400 325 600 325 C800 325 940 430 920 600 C760 540 440 540 280 600Z', '#d49145'),
    [390, 520, 650, 780].map((x) => line(`M${x} 370 Q${x + 60} 440 ${x + 20} 530`, '#f3d9a8', 20)).join(''),
    each(30, (i) => dot(190 + ((i * 173) % 820), 705 + ((i * 37) % 60), 4, '#f6ead4')),
    line('M960 560 L1080 340', '#7a4a2a', 22), shape('M1068 350 L1130 130 Q1160 230 1100 362Z', '#eef0f0'),
  ].join('')),
  /** A street of narrow houses along the water. */
  harbour: svg([
    box(0, 0, 1200, 900, '#cfe0e6'), dot(210, 170, 60, '#f7ecc9'),
    ['#c96f4a', '#e3b45f', '#7f9f8f', '#d98c6a', '#5f7f99', '#e6cfa3', '#b5604a'].map((c, i) => {
      const x = 60 + i * 156, top = 260 + (i % 3) * 44;
      return box(x, top, 148, 600 - top, c) + shape(`M${x - 6} ${top} L${x + 74} ${top - 80} L${x + 154} ${top}Z`, '#5a4640')
        + each(6, (k) => box(x + 26 + (k % 2) * 60, top + 34 + Math.floor(k / 2) * 70, 36, 46, k % 4 === 1 ? '#f8dd93' : '#eef4f5')) + box(x + 56, 540, 38, 60, '#4a3a36');
    }).join(''),
    box(0, 600, 1200, 60, '#b9b2a4'), each(8, (i) => tree(110 + i * 144, 612, 78)), box(0, 660, 1200, 16, '#8d877b'),
    box(0, 676, 1200, 224, '#5f8ea3'), each(16, (i) => line(`M${(i * 211) % 1150} ${715 + ((i * 53) % 160)} h70`, '#a9cbd6', 7)),
    shape('M700 740 H960 L920 800 H740Z', '#f4efe6'), box(815, 640, 8, 100, '#4a3a36'), shape('M830 650 L910 725 H830Z', '#c96f4a'),
  ].join('')),
  /** A bicycle on a lane beside the water. */
  bicycle: svg([
    box(0, 0, 1200, 900, '#f1dcc0'), dot(900, 250, 90, '#f0a45b'), box(0, 330, 1200, 210, '#7fb0b5'),
    each(12, (i) => line(`M${(i * 197) % 1100} ${370 + ((i * 47) % 140)} h90`, '#b5d4d3', 7)),
    box(0, 540, 1200, 40, '#d8cbb2'), box(0, 580, 1200, 320, '#b0574a'), each(7, (i) => box(40 + i * 180, 826, 100, 12, '#f4e7d6', 'rx="6"')),
    tree(130, 570, 200), tree(1090, 570, 170),
    [430, 760].map((x) => `<circle cx="${x}" cy="660" r="108" fill="none" stroke="#263238" stroke-width="14"/>` + each(8, (i) => line(`M${x} 660 L${x + 100 * Math.cos((i * Math.PI) / 4)} ${660 + 100 * Math.sin((i * Math.PI) / 4)}`, '#5c6b70', 3))).join(''),
    line('M430 660 L540 480 L710 480 L590 660 Z M540 480 L590 660 M710 480 L760 660 M700 440 L716 480', '#1f6b57', 18),
    line('M520 440 H570 M544 440 L540 480 M690 436 Q740 420 756 456', '#263238', 16), dot(590, 660, 22, '#263238'),
  ].join('')),
  /** A crow on a traffic light, and a walnut. */
  crow: svg([
    box(0, 0, 1200, 900, '#dfe5dc'), box(0, 700, 1200, 200, '#6b7276'), each(5, (i) => box(60 + i * 250, 760, 150, 70, '#eef0ec')),
    box(770, 330, 26, 380, '#3b4347'), box(700, 120, 166, 330, '#2b3235', 'rx="26"'),
    dot(783, 190, 42, '#e0523f'), dot(783, 285, 42, '#5d4c25'), dot(783, 380, 42, '#27503a'),
    shape('M300 470 C310 360 420 320 510 350 C540 290 620 290 640 340 L700 356 L642 380 C640 500 540 560 430 545 L250 610 L190 580Z', '#22282c'),
    shape('M330 480 C400 420 500 430 540 470 C470 520 390 530 250 590Z', '#39434a'), dot(608, 338, 9, '#f2f2ea'),
    line('M430 545 L420 690 M490 535 L500 690', '#22282c', 12), dot(610, 684, 34, '#a87443'), line('M610 652 V716', '#7c5230', 6),
  ].join('')),
  /** A cabinet with one open drawer. */
  drawer: svg([
    box(0, 0, 1200, 900, '#d9dfe6'), box(0, 740, 1200, 160, '#b8c2cc'), box(340, 130, 520, 640, '#41566b', 'rx="16"'),
    [160, 310, 610].map((y) => box(370, y, 460, 130, '#54708a', 'rx="8"') + box(550, y + 56, 100, 16, '#c9d5df', 'rx="8"')).join(''),
    box(370, 460, 460, 130, '#22303d', 'rx="8"'), shape('M430 400 H700 L740 440 V560 H430Z', '#f7f2e4'), each(4, (i) => box(462, 440 + i * 26, 190 - i * 22, 9, '#c0b79f')),
    box(330, 520, 540, 120, '#6a89a5', 'rx="10"'), box(545, 570, 110, 18, '#dfe8ef', 'rx="9"'),
  ].join('')),
  /** A bell at the end of a pier. */
  bell: svg([
    box(0, 0, 1200, 900, '#33506b'), box(0, 520, 1200, 380, '#28415a'), each(14, (i) => line(`M${(i * 229) % 1100} ${580 + ((i * 67) % 280)} h90`, '#5d7f9b', 7)),
    dot(250, 300, 74, '#f0c987'), box(420, 640, 780, 40, '#8a6a4c'), each(6, (i) => box(460 + i * 130, 680, 26, 220, '#6b5039')),
    line('M620 640 V210 H980 V640', '#5b4331', 34), line('M800 210 V270', '#d9c7a8', 10),
    shape('M700 470 C730 430 720 280 800 270 C880 280 870 430 900 470Z', '#d9a441'), box(684, 466, 232, 26, '#b9852c', 'rx="13"'), dot(800, 512, 24, '#8a611c'),
  ].join('')),

  // The covers of the podcasts, square as a podcast's cover is.
  /** Low Tide Radio: the bell at the end of the pier. */
  'low-tide-radio': cover('#1f5f7f', [
    box(0, 0, 600, 330, '#f2a65a'), box(0, 0, 600, 230, '#0b2545'), box(0, 200, 600, 70, '#1f5f7f'), box(0, 260, 600, 90, '#b98a5e'), dot(300, 345, 74, '#ffe9b8'),
    box(0, 350, 600, 250, '#0d3355'), each(4, (i) => shape(`M0 ${410 + i * 50} q50 -26 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V600 H0Z`, ['#12426a', '#16507a', '#1a5f8a', '#1f6f99'][i])),
    line('M420 480 V190 H500 V480', '#f7efe0', 14), shape('M430 300 q30 -90 60 0 l12 26 h-84z', '#d5475a'), dot(460, 334, 9, '#f7efe0'),
    label('Low Tide', 86, '#fff4dc', 'Georgia, serif', 400), label('Radio', 146, '#fff4dc', 'Georgia, serif', 400),
  ]),
  /** The Long Table: plates seen from above. */
  'the-long-table': cover('#e9dcc3', [
    box(0, 250, 600, 230, '#a4543f'), each(3, (i) => dot(110 + i * 190, 365, 74, '#fbf5e8') + dot(110 + i * 190, 365, 50, '#efe3cc')), dot(110, 365, 24, '#d49145'), dot(300, 365, 30, '#4f7f62'), dot(490, 365, 20, '#c2303b'),
    each(2, (i) => box(202 + i * 190, 310, 7, 110, '#fbf5e8', 'rx="3"')), label('The Long', 104, '#3a2f35'), label('Table', 172, '#3a2f35'),
  ]),
  /** Fourth Floor: who is still awake. */
  'fourth-floor': cover('#141d42', [
    each(20, (i) => { const x = 48 + (i % 5) * 104, y = 160 + Math.floor(i / 5) * 106, lit = [4, 6, 13, 15, 17].includes(i); return box(x, y, 82, 82, lit ? '#ffcf5c' : '#24326b') + (lit ? shape(`M${x + 28} ${y + 82} v-26 a14 14 0 0 1 28 0 v26z`, '#141d42') + dot(x + 42, y + 34, 11, '#141d42') : ''); }),
    label('Fourth Floor', 106, '#ffcf5c'),
  ]),
  /** Night Shift: a moon with the hands of a clock. */
  'night-shift': cover('#f45d1f', [
    shape('M330 150 a205 205 0 1 0 172 270 a170 170 0 1 1 -172 -270z', '#1f1032'), line('M400 220 V320 L462 362', '#1f1032', 12), dot(400, 320, 14, '#1f1032'), label('Night Shift', 104, '#1f1032'),
  ]),
  /** Next Door: a door left open. */
  'next-door': cover('#ef9fb2', [
    box(0, 0, 190, 420, '#e6879d'), shape('M0 600 L190 420 H600 V600Z', '#c64f68'), box(300, 130, 170, 290, '#7a1f42'), shape('M300 130 L390 170 V462 L300 420Z', '#fbdfae'), dot(376, 320, 7, '#7a1f42'), shape('M300 420 L390 462 L250 600 H90Z', '#f0bf9d'),
    label('Next Door', 92, '#5d1433', 'Georgia, serif', 400),
  ]),
  /** Prime Numbers: a sieve, with 1 to 49. */
  'prime-numbers': cover('#fdeed3', [
    each(49, (i) => { const prime = i > 0 && !Array.from({ length: i }, (_, d) => d + 2).some((d) => d < i + 1 && (i + 1) % d === 0); return dot(72 + (i % 7) * 76, 172 + Math.floor(i / 7) * 60, prime ? 21 : 5, prime ? '#c2141f' : '#26201a'); }),
    label('Prime Numbers', 100, '#26201a'),
  ]),
};
