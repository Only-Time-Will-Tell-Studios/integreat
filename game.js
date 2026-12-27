/* INTEGREAT! */
/* =====================================================================
   assets, background, screen effects
   ===================================================================== */
const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rnd = (n) => Math.floor(Math.random() * n);
const pick = (arr) => arr[rnd(arr.length)];
const shuffle = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

// ---------- PIXEL SPRITES (drawn from text maps at load) ----------
const PAL = {
  k: '#120d1e',
  y: '#ffd23f',
  Y: '#c4861a',
  w: '#fff4d6',
  r: '#ff4c5b',
  R: '#b5233a',
  b: '#4aa8ff',
  B: '#2a6fc4',
  g: '#3ddc84',
  G: '#1f9a56',
  p: '#b36bff',
  P: '#7a3fd1',
  o: '#ff8a3d',
  c: '#7ee8ff',
  C: '#3fb6d6',
  e: '#9a93b8',
  E: '#5d5680',
  l: '#d9d4ee',
  n: '#c9893f',
  N: '#7a4a1c',
  t: '#2ee6c0',
  T: '#13917a',
  m: '#ffb3c7',
  v: '#cfd8ff',
  q: '#f04cff',
};
function makeSprite(rows, scale = 4) {
  const W = Math.max(...rows.map((r) => r.length));
  const c = document.createElement('canvas');
  c.width = (W + 2) * scale;
  c.height = (rows.length + 2) * scale;
  const x = c.getContext('2d');
  const solid = (i, j) => rows[j] && PAL[rows[j][i]];
  // ink outline first, then colour
  x.fillStyle = PAL.k;
  rows.forEach((r, j) =>
    [...r].forEach((ch, i) => {
      if (PAL[ch])
        for (let dx = -1; dx <= 1; dx++)
          for (let dy = -1; dy <= 1; dy++)
            if (Math.abs(dx) + Math.abs(dy) === 1 && !solid(i + dx, j + dy)) x.fillRect((i + 1 + dx) * scale, (j + 1 + dy) * scale, scale, scale);
    }),
  );
  rows.forEach((r, j) =>
    [...r].forEach((ch, i) => {
      if (PAL[ch]) {
        x.fillStyle = PAL[ch];
        x.fillRect((i + 1) * scale, (j + 1) * scale, scale, scale);
      }
    }),
  );
  return c.toDataURL();
}
const SPR_DEF = {
  star: [
    '.....ww.....',
    '.....ww.....',
    '....wyyw....',
    '....wyyw....',
    'wwwwyyyywwww',
    '.wyyyyyyyyw.',
    '..wyyyyyyw..',
    '...yyyyyy...',
    '..wyyyyyyw..',
    '..yyyYYyyy..',
    '.yyY....Yyy.',
    '.YY......YY.',
  ],
  coin: ['..yyyy..', '.yywyyY.', 'yywyyyYY', 'ywyyYyYY', 'ywyyYyYY', 'yyyyYyYY', '.yyyyYY.', '..YYYY..'],
  trash: ['...ee...', 'eeeeeeee', '.llllll.', '.lElElE.', '.lElElE.', '.lElElE.', '.lElElE.', '..llll..'],
  bulb: ['..yyyy..', '.yywyyy.', 'yywyyyyy', 'yyyyyyyy', '.yyyyyy.', '..yYYy..', '..eEEe..', '...EE...'],
  snow: ['...cc...', 'c..cc..c', '.c.cc.c.', '..cccc..', 'cccccccc', '..cccc..', '.c.cc.c.', 'c..cc..c'],
  brain: ['.pppppp.', 'ppPppPpp', 'pPppPppp', 'ppppPpPp', 'pPpPpppp', 'ppPppPpp', '.pppppp.', '...PP...'],
  bolt: ['.....yy.', '....yy..', '...yy...', '..yyyyy.', '.yyyyy..', '...yy...', '..yy....', '.yy.....'],
  crown: ['y..yy..y', 'yy.yy.yy', 'yyyyyyyy', 'yyyyyyyy', 'yrybyryb', 'yyyyyyyy', 'YYYYYYYY'],
  bomb: ['......yo', '.....n..', '..eee...', '.eeeee..', 'eleeeeE.', 'eleeeeE.', 'eeeeeEE.', '.eeeEE..'],
  clock: ['.eeeeee.', 'ewwwwwwe', 'ewwwkwwe', 'ewwwkwwe', 'ewwwkkwe', 'ewwwwwwe', 'ewwwwwwe', '.eeeeee.'],
  gear: ['...ee...', '.eeeeee.', '.eeEEee.', 'eeE..Eee', 'eeE..Eee', '.eeEEee.', '.eeeeee.', '...ee...'],
  calc: ['tttttttt', 'tkkkkkkt', 'tkgggggt', 'tttttttt', 'twtwtwtt', 'tttttttt', 'twtwtwtt', 'tttttttt'],
  flag: ['k.......', 'krrrrr..', 'krrrrrr.', 'krrrrr..', 'krrr....', 'k.......', 'k.......', 'k.......'],
  skull: ['.wwwwww.', 'wwwwwwww', 'wkkwwkkw', 'wkkwwkkw', 'wwwkkwww', '.wwwwww.', '.wkwkwk.', '.wwwwww.'],
  piggy: ['..mmmmm.', '.mmmmmmm', 'mmkmmmmmr', 'mmmmmmmmm', '.mmmmmmm.', '.mm..mm..'],
  joker: ['.p......p.', 'pPp.pp.pPp', 'pPPppppPPp', '.pppppppp.', '.wwwwwwww.', '.wkkwwkkw.', '.wwwwwwww.', '.wrwwwwrw.', '.wwrrrrww.', '..wwwwww..'],
  mascot: [
    '...kkkkkk...',
    '..kkkkkkkk..',
    'kkkkkkkkkkkk',
    '..BBBBBBBB..',
    '.bbbbbbbbbb.',
    'bbwwwbbwwwbb',
    'bbwkwbbwkwbb',
    'bbwwwbbwwwbb',
    'bbbbbbbbbbbb',
    'bbbkbbbbkbbb',
    'bbbbkkkkbbbb',
    '.bbbbbbbbbb.',
    '..BB....BB..',
  ],
  // ---- Riemann's Joker art ----
  horse: [
    '......nn..',
    '.....nnnn.',
    '....nnknnN',
    '...nnnnnNN',
    '..nnnN....',
    '.nnnnnnnn.',
    'nnNnnnnnnn',
    'nnnnnnnnNn',
    '.n.n..n.n.',
    '.n.n..n.n.',
    'kkkkkkkkkk',
    '.k.k..k.k.',
  ],
  defuse: [
    '......y...',
    '....nn.g..',
    '..eeee.gg.',
    '.eeeeee.g.',
    'eleeeeeg..',
    'eleeeegg..',
    'eeeeegge..',
    'eeeeeeEe..',
    '.eeeeEE...',
    '..eeee....',
  ],
  dice: [
    'wwwwww....',
    'wkwwkw....',
    'wwwwww.lll',
    'wkwwkw.lkl',
    'wwwwww.lll',
    '.......lll',
    '...lllllkl',
    '...lkllllll',
    '...llllll.',
    '...lklllkl',
    '...llllll.',
  ],
  rewind: ['....c...c.', '...cc..cc.', '..ccc.ccc.', '.ccccccccc', 'cccccccccc', '.ccccccccc', '..ccc.ccc.', '...cc..cc.', '....c...c.'],
  squeeze: [
    'pp......pp',
    'ppp....ppp',
    '.ppp..ppp.',
    '..pp..pp..',
    '....ww....',
    '....ww....',
    '..pp..pp..',
    '.ppp..ppp.',
    'ppp....ppp',
    'pp......pp',
  ],
  gift: ['..y..y....', '...yy.....', 'rrryyrrr..', 'rrryyrrr..', 'yyyyyyyy..', 'rrryyrrr..', 'rrryyrrr..', 'rrryyrrr..', 'RRRyyRRR..'],
  plusc: ['..........', '...oo..ooo', '...oo.oo..', '.oooooo...', '.ooooooo..', '...oo.oo..', '...oo..ooo', '..........'],
  parts: ['......bb..', '.....b..b.', '.....b....', '....bb....', '....bb....', '...bbb....', '...bb.....', '...bb.....', 'b..b......', '.bb.......'],
  // ---- enemy modifiers ----
  shield: ['cccccccc', 'cwccccCC', 'cwccccCC', 'cwccccCC', 'cwccccCC', '.cwccCC.', '..cccC..', '...cC...'],
  mask: ['..gggg..', '.gggggg.', 'gggggggg', 'kwwkkwwk', 'kwkkkkwk', 'gggggggg', '.gGGGGg.', '..gggg..'],
  fang: ['qqqqqqqq', 'qrrrrrrq', 'qwwrrwwq', 'qwwrrwwq', '.wwrrww.', '.w.rr.w.', '.w....w.', '........'],
  ghost: ['..vvvv..', '.vvvvvv.', 'vvkvvkvv', 'vvkvvkvv', 'vvvvvvvv', 'vvvkkvvv', 'vvvvvvvv', 'v.vv.vv.'],
  // ---- items ----
  cup: ['..l..l..', '...l..l.', '.wwwwww.', '.wnnnnwww', '.wwwwww.w', '.wwwwwwww', '.wwwwww.', '..wwww..'],
  arrow: ['...gg...', '..gggg..', '.gggggg.', 'gggggggg', '...gg...', '...GG...', '...GG...', '...GG...'],
  copy: ['wwwwww..', 'wkkkkw..', 'wwwwwwbb', 'wkkkwbbb', 'wwwwwbkb', 'wwwwbbbb', '..bbkkkb', '..bbbbbb'],
  bubble: ['..cccc..', '.c....c.', 'c.ww...c', 'c.w....c', 'c......c', 'c.....wc', '.c...wc.', '..cccc..'],
  flask: ['..llll..', '...ll...', '...ll...', '..l..l..', '.ltttt l.', 'ltttttt l', 'ltwtttt l', 'llllllll'],
  gem: ['..tttt..', '.twwttT.', 'twwttttT', 'tttttTTT', '.ttttTT.', '..ttTT..', '...tT...', '........'],
  skip: ['bb...bb.', 'bbb..bbb', 'bbbb.bbbb', 'bbbbbbbbbb', 'bbbb.bbbb', 'bbb..bbb', 'bb...bb.'],
  expand: ['wwww..wwww', 'ww......ww', 'w.w....w.w', 'w..w..w..w', '..........', '..........', 'w..w..w..w', 'w.w....w.w', 'ww......ww', 'wwww..wwww'],
  shrink: ['w..w..w..w', '.w.w..w.w.', '..ww..ww..', 'wwww..wwww', '..........', '..........', 'wwww..wwww', '..ww..ww..', '.w.w..w.w.', 'w..w..w..w'],
  // ---- booster packs ----
  crate: ['nnnnnnnnnn', 'nNnnnnnnNn', 'nnNnnnnNnn', 'nnnNnnNnnn', 'nnnnNNnnnn', 'nnnnNNnnnn', 'nnnNnnNnnn', 'nnNnnnnNnn', 'nNnnnnnnNn', 'nnnnnnnnnn'],
  toolbox: ['...eeee...', '...e..e...', 'rrrrrrrrrr', 'rRrrrrrrRr', 'rrrryyrrrr', 'EEEEyyEEEE', 'rrrrrrrrrr', 'rrrrrrrrrr', 'RRRRRRRRRR'],
  rpack: ['pppppppppp', 'pPPPPPPPPp', 'pPwwwwPPPp', 'pPwPPwwPPp', 'pPwwwwPPPp', 'pPwPwPPPPp', 'pPwPPwwPPp', 'pPPPPPPPPp', 'pppppppppp', 'PPPPPPPPPP'],
  zeta: ['rrrrrrrrrr', 'rRwwwwwwRr', 'rRRRRRwRRr', 'rRRRwwRRRr', 'rRRwRRRRRr', 'rRRwRRRRRr', 'rRRRwwwRRr', 'rRRRRRwRRr', 'rRRRwwRRRr', 'rrrrrrrrrr'],
  rocket: [
    '....ww....',
    '...wwww...',
    '...wbbw...',
    '...wbbw...',
    '..rwwwwr..',
    '.rrwwwwrr.',
    '.r.wwww.r.',
    '....oo....',
    '...yooy...',
    '....yy....',
  ],
  glass: ['nnnnnnnn', '.cyyyyc.', '.cyyyyc.', '..cyyc..', '...cy...', '..c.yc..', '.c.yy.c.', '.cyyyyc.', 'nnnnnnnn'],
  net: ['l..l..l..l', '.ll.ll.ll.', '.ll.ll.ll.', 'l..l..l..l', '.ll.ll.ll.', '.ll.ll.ll.', 'l..l..l..l', 'n........n', 'n........n'],
  geode: ['...eeee...', '.eeEEEEee.', '.eEppppEe.', 'eEpptwppEe', 'eEptwttpEe', 'eEpttttpEe', '.eEppppEe.', '.eeEEEEee.', '...eeee...'],
  goldint: [
    '......yy..',
    '.....yYYy.',
    '.....yY...',
    '....yyY...',
    '....yyY...',
    '....yyY...',
    '....yyY...',
    '.y..yY....',
    '.yyyY.....',
    '..yY......',
  ],
  // ---- rare and epic Riemann's Jokers ----
  hat: ['...mmmm...', '..mmmmmm..', '..mmmmmm..', '..mrrrrm..', '..mmmmmm..', 'mmmmmmmmmm', '..........', '..wk..kw..', '...wwww...', '..kkkkkk..'],
  scale: ['....yy....', 'yyyyyyyyyy', 'y...yy...y', 'yy..yy..yy', 'ttt.yy.ttt', 'ttt.yy.ttt', '....yy....', '....yy....', '...yyyy...', '..yyyyyy..'],
  cantor: [
    'w.b.b.b.b.',
    '..........',
    'b.w.b.b.b.',
    '..........',
    'b.b.w.b.b.',
    '..........',
    'b.b.b.w.b.',
    '..........',
    'b.b.b.b.wy',
    '........yy',
  ],
  target: [
    '..rrrrrr..',
    '.rwwwwwwr.',
    'rwwrrrrwwr',
    'rwrwwwwrwr',
    'rwrwyywrwr',
    'rwrwyywrwr',
    'rwrwwwwrwr',
    'rwwrrrrwwr',
    '.rwwwwwwr.',
    '..rrrrrr..',
  ],
  infinity: [
    '............',
    '..ccc..ccc..',
    '.cCCCccCCCc.',
    'cC...cc...Cc',
    'cC...cc...Cc',
    'cC...cc...Cc',
    '.cCCCccCCCc.',
    '..ccc..ccc..',
    '............',
  ],
  spiral: [
    '..yyyyyy..',
    '.yYYYYYYy.',
    'yY......Yy',
    'yY.yyyy.Yy',
    'yY.yYYy.Yy',
    'yY.yY.y.Yy',
    'yY.yyYy.Yy',
    'yY......Y.',
    '.yYYYYYY..',
    '..yyyyy...',
  ],
  domain: [
    'k..pppp..k',
    '.kpPPPPpk.',
    '.pPwwwwPp.',
    'pPwkkkkwPp',
    'pPwkrrkwPp',
    'pPwkrrkwPp',
    'pPwkkkkwPp',
    '.pPwwwwPp.',
    '.kpPPPPpk.',
    'k..pppp..k',
  ],
  series: [
    '.........y',
    '.........y',
    '.......p.y',
    '.......p.y',
    '.....b.p.y',
    '.....b.p.y',
    '...c.b.p.y',
    '...c.b.p.y',
    '.t.c.b.p.y',
    '.t.c.b.p.y',
  ],
  spheres: [
    '...cccc.....',
    '..cwcccC....',
    '.cwcccccC...',
    '.cccccccC...',
    '.ccccccCC...',
    '..cccCCC....',
    '...CCCcccc..',
    '....cwcccC..',
    '...cwcccccC.',
    '...cccccccC.',
    '....cccCCC..',
    '.....CCCC...',
  ],
  waves: [
    '..mm......mm',
    'mm..mm..mm..',
    '......mm....',
    '............',
    '.b..b..b..b.',
    'b.bb.bb.bb.b',
    '............',
    'y.y.y.y.y.y.',
    '.y.y.y.y.y.y',
    '............',
    't...........',
    'tttttttttttt',
  ],
  zeta0: [
    '....y.y.....',
    '....y.y.....',
    '..www.y.....',
    '.w...wr.....',
    '.....wy.....',
    '....w.y.....',
    '...w..r.....',
    '..w...y.....',
    '..w...y.....',
    '...ww.r.....',
    '.....wy.....',
    '...ww.y.....',
  ],
  euler: [
    '....wwww....',
    '..ww.y..ww..',
    '.w...y....w.',
    '.w...y....w.',
    'w....y.....w',
    'wrrrryyyyyyw',
    'w....b.....w',
    'w....b.....w',
    '.w...b....w.',
    '.w...b....w.',
    '..ww.b..ww..',
    '....wwww....',
  ],
  // ---- modifiers and interface added later ----
  heart: ['.yy..yy.', 'ywyyyyyy', 'ywyyyyyY', 'yyyyyyyY', '.yyyyyY.', '..yyyY..', '...yY...', '........'],
  morph: ['..ooo...', '.o...o.o', 'o.....oo', 'o....ooo', 'ooo....o', 'oo.....o', 'o.o...o.', '...ooo..'],
  slot: ['yyyyyyyy', 'y......y', 'y..yy..y', 'y..yy..y', 'yyyyyyyy', 'y..yy..y', 'y..yy..y', 'y......y', 'yyyyyyyy'],
  lock: ['..eeee..', '.e....e.', '.e....e.', 'yyyyyyyy', 'yyykkyyy', 'yyykkyyy', 'yyyyyyyy', 'YYYYYYYY'],
  shopbag: ['..wwww..', '.w....w.', 'rrrrrrrr', 'rryyyyrr', 'rryrrrrr', 'rrryyrrr', 'rrrrryrr', 'rryyyyrr', 'RRRRRRRR'],
};
Object.assign(SPR_DEF, {
  mirror: [
    '.....ww.....',
    '..c..ww..c..',
    '..cc.ww.cc..',
    '..ccbwwbcc..',
    '..ccbwwbcc..',
    '..cc.ww.cc..',
    '..c..ww..c..',
    '.....ww.....',
  ],
  bars: [
    '....wwww....',
    '..ww....ww..',
    '.w..gggg..w.',
    'w.gggggggg.w',
    '..gg.gg.gg..',
    '..gg.gg.gg..',
    '..GG.GG.GG..',
    'llllllllllll',
  ],
  swap: [
    '.....oooo...',
    '......oooo..',
    'oooooooooo..',
    '......oooo..',
    '...yyyy.....',
    '..yyyyyyyyyy',
    '...yyyy.....',
    '....yyy.....',
  ],
  sigma: [
    'pppppppppp..',
    'pppppppppp..',
    '.PPp........',
    '...pp.......',
    '....pp......',
    '...pp.......',
    '.ppP........',
    'pppppppppp..',
    'PPPPPPPPPP..',
  ],
  loop: [
    '...tttt.....',
    '.tt....tt...',
    't........t.t',
    't.......tttt',
    '.........tt.',
    '.tt.........',
    'tttt.......t',
    't.t........t',
    '...tt....tt.',
    '.....tttt...',
  ],
  twin: [
    '...rr....rr.',
    '..r.....r...',
    '..r.....r...',
    '..r.....r...',
    '..r.....r...',
    '..r.....r...',
    '..R.....R...',
    'RR....RR....',
  ],
  hotel: [
    '....yyyy....',
    '..nnnnnnnn..',
    '..nywnnwyn..',
    '..nnnnnnnn..',
    '..nywnnwyn..',
    '..nnnnnnnn..',
    '..nywNNwyn..',
    '..nnnNNnnn..',
    'eeeeeeeeeeee',
  ],
  mobius: [
    '..bbb..ccc..',
    '.b...bc...c.',
    'b.....b....c',
    'b....c.b...c',
    'b...c...b..c',
    '.b.c.....b.c',
    '..ccc.....b.',
  ],
  choice: [
    '.....ww.....',
    '..y..ww..t..',
    '..yy.ww.tt..',
    '...yywwtt...',
    '....wwww....',
    '.....ww.....',
    '.....ww.....',
    '.....TT.....',
  ],
  notebook: [
    '.NNNNNNNNN..',
    '.NwwwwwwwN..',
    'eNwkkkwkwN..',
    '.NwwwwwwwN..',
    'eNwkwkkkwN..',
    '.NwwwwwwwN..',
    'eNwkkwkwwN..',
    '.NwwwwwwwN..',
    '.NNNNNNNNN..',
  ],
});
Object.assign(SPR_DEF, {
  reverse: [
    '....r.......',
    '..rr........',
    'rrrrrrrrrr..',
    '..rr........',
    '....r..c....',
    '........cc..',
    '..cccccccccc',
    '........cc..',
    '.......c....',
  ],
  iunit: [
    '.....ww.....',
    '.....ww.....',
    '............',
    '....ppp.....',
    '.....pp.....',
    '.....pp.....',
    '.....pp.....',
    '.....pp..P..',
    '....PPPPP...',
  ],
  ansatz: [
    '.........yw.',
    '........yyy.',
    '.......ooy..',
    '......ooo...',
    '.....ooo....',
    '....mwo.....',
    '.rr.mm......',
    'r..r......bb',
    '....gg..bb..',
    '......gg....',
  ],
  branch: [
    'r.........c.',
    '.r.......c..',
    '..o.....b...',
    '...y...b....',
    '....g.p.....',
    '.....w......',
    '.....w......',
    '.....w......',
    '.....w......',
  ],
});
const SPR = {};
Object.entries(SPR_DEF).forEach(([k, rows]) => (SPR[k] = makeSprite(rows, ['mascot', 'joker'].includes(k) ? 6 : 4)));
function hydrateSprites(root = document) {
  root.querySelectorAll('img[data-spr]').forEach((i) => {
    i.src = SPR[i.dataset.spr];
  });
}

// ---------- ANIMATED BACKGROUND (swirling paint shader) ----------
const THEMES = {
  menu: [
    [0.9, 0.22, 0.3],
    [0.18, 0.28, 0.62],
    [0.07, 0.05, 0.16],
  ],
  normal: [
    [0.22, 0.45, 0.88],
    [0.42, 0.18, 0.62],
    [0.06, 0.05, 0.17],
  ],
  explosive: [
    [0.92, 0.28, 0.3],
    [0.5, 0.1, 0.24],
    [0.1, 0.03, 0.08],
  ],
  boss: [
    [0.98, 0.14, 0.2],
    [0.28, 0.04, 0.12],
    [0.05, 0.01, 0.04],
  ],
  timed: [
    [0.98, 0.68, 0.16],
    [0.58, 0.2, 0.32],
    [0.12, 0.05, 0.08],
  ],
  armored: [
    [0.14, 0.76, 0.9],
    [0.1, 0.24, 0.56],
    [0.02, 0.06, 0.14],
  ],
  thief: [
    [0.24, 0.82, 0.46],
    [0.32, 0.2, 0.56],
    [0.03, 0.08, 0.07],
  ],
  vampiric: [
    [0.9, 0.22, 0.92],
    [0.36, 0.06, 0.34],
    [0.08, 0.01, 0.09],
  ],
  phantom: [
    [0.76, 0.82, 1.0],
    [0.28, 0.3, 0.52],
    [0.05, 0.05, 0.11],
  ],
  healer: [
    [1.0, 0.86, 0.3],
    [0.34, 0.52, 0.3],
    [0.12, 0.08, 0.03],
  ],
  transformer: [
    [1.0, 0.42, 0.08],
    [0.2, 0.34, 0.62],
    [0.1, 0.03, 0.06],
  ],
  euler: [
    [1.0, 0.95, 0.75],
    [0.36, 0.22, 0.7],
    [0.06, 0.03, 0.14],
  ],
  infinity: [
    [0.4, 0.36, 0.98],
    [0.06, 0.46, 0.62],
    [0.04, 0.03, 0.14],
  ],
  domain: [
    [0.62, 0.1, 0.95],
    [0.04, 0.02, 0.1],
    [0.95, 0.95, 1.0],
  ],
  hub: [
    [0.22, 0.78, 0.46],
    [0.1, 0.36, 0.52],
    [0.03, 0.1, 0.12],
  ],
  opt: [
    [0.1, 0.82, 0.7],
    [0.36, 0.14, 0.6],
    [0.03, 0.06, 0.1],
  ],
  coll: [
    [0.7, 0.4, 1.0],
    [0.12, 0.06, 0.3],
    [0.03, 0.02, 0.07],
  ],
  dead: [
    [0.52, 0.52, 0.58],
    [0.22, 0.22, 0.3],
    [0.04, 0.04, 0.07],
  ],
};
const BG = {
  target: THEMES.menu,
  cur: THEMES.menu.map((c) => [...c]),
  pulse: 1.0,
  gl: null,
  t0: performance.now(),
  // the paint is drawn in blocks, so it needs one pixel per block: 320x200. Low graphics makes the blocks bigger.
  size: [320, 200],
  step: 0, // least ms between redraws; 0 = every frame
  setQuality(level) {
    this.size = level === 'low' ? [160, 100] : [320, 200];
    this.step = level === 'max' ? 0 : 30; // 30 fps, with room for timer jitter
    this.resize();
  },
  resize() {
    if (!this.gl) return;
    const cv = this.gl.canvas,
      [w, h] = this.size;
    if (cv.width !== w) {
      cv.width = w;
      cv.height = h;
    }
    this.gl.viewport(0, 0, w, h);
    this.drawn = 0;
  },
  setTheme(name) {
    const n = THEMES[name] || THEMES.normal;
    if (this.target !== n) {
      this.target = n;
      this.pulse = Math.max(this.pulse, 0.8);
      AU.fx('swirl', 0, 900);
    }
  },
  init() {
    const cv = $('bg');
    const gl = cv.getContext('webgl');
    if (!gl) {
      $('app-scaler').classList.add('nogl');
      cv.remove();
      return;
    }
    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fs = `precision highp float;uniform vec2 res;uniform float time;uniform float ease;uniform vec3 c1,c2,c3;
    void main(){
      vec2 uv=(floor(gl_FragCoord.xy)-0.5*res)/length(res);
      float l=length(uv);float amount=0.4;
      float ang=atan(uv.y,uv.x)+time*0.05+302.2-ease*20.*(amount*l+(1.-amount));
      vec2 mid=(res/length(res))/2.;
      uv=vec2(l*cos(ang)+mid.x,l*sin(ang)+mid.y)-mid;uv*=30.;
      float sp=time*2.;vec2 uv2=vec2(uv.x+uv.y);
      for(int i=0;i<5;i++){uv2+=sin(max(uv.x,uv.y))+uv;uv+=0.5*vec2(cos(5.1123314+0.353*uv2.y+sp*0.131121),sin(uv2.x-0.113*sp));uv-=1.0*cos(uv.x+uv.y)-1.0*sin(uv.x*0.711-uv.y);}
      float contrast=1.7;float cm=(0.25*contrast+0.5*amount+1.2);
      float pr=min(2.,max(0.,length(uv)*0.035*cm));
      float a1=max(0.,1.-cm*abs(1.-pr));float a2=max(0.,1.-cm*abs(pr));float a3=1.-min(1.,a1+a2);
      vec3 col=(0.3/contrast)*c1+(1.-0.3/contrast)*(c1*a1+c2*a2+c3*a3);
      gl_FragColor=vec4(col,1.);}`;
    const mk = (t, s) => {
      const sh = gl.createShader(t);
      gl.shaderSource(sh, s);
      gl.compileShader(sh);
      return sh;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, vs));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      $('app-scaler').classList.add('nogl');
      cv.remove();
      return;
    }
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(pr, n);
    this.gl = gl;
    this.U = { res: u('res'), time: u('time'), ease: u('ease'), c1: u('c1'), c2: u('c2'), c3: u('c3') };
    this.resize();
  },
  frame(now) {
    const k = Math.min(4, (now - (this.lastT || now)) / 16.67);
    this.lastT = now; // same speed on 60 Hz and 144 Hz screens
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) this.cur[i][j] += (this.target[i][j] - this.cur[i][j]) * Math.min(1, 0.04 * k);
    this.pulse *= Math.pow(0.965, k);
    AU.ambience(now, this.pulse);
    if (!this.gl || (this.step && now - this.drawn < this.step)) return;
    this.drawn = now;
    const g = this.gl,
      U = this.U;
    g.uniform2f(U.res, ...this.size);
    g.uniform1f(U.time, ((now - this.t0) / 1000) % 600);
    g.uniform1f(U.ease, 0.5 + this.pulse * 0.9);
    g.uniform3fv(U.c1, this.cur[0]);
    g.uniform3fv(U.c2, this.cur[1]);
    g.uniform3fv(U.c3, this.cur[2]);
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  },
};

// floating math glyphs drifting over the paint
const MOTES = {
  init() {
    const c = $('fx');
    c.width = 640;
    c.height = 400;
    this.x = c.getContext('2d');
    const G = ['∫', 'π', 'Σ', 'dx', '0', '1', '2', '3', '4', '5', '6', '7', 'e', '∞', 'Δ', 'f', 'x²'];
    this.m = Array.from({ length: 26 }, () => ({
      x: Math.random() * 640,
      y: Math.random() * 400,
      v: 0.12 + Math.random() * 0.35,
      g: pick(G),
      s: Math.random() < 0.3 ? 16 : 8,
      a: 0.06 + Math.random() * 0.12,
      ph: Math.random() * 6,
    }));
  },
  frame(t) {
    const x = this.x,
      k = Math.min(4, (t - (this.lastT || t)) / 16.67);
    this.lastT = t;
    x.clearRect(0, 0, 640, 400);
    if (!game.settings.juice) return;
    x.textBaseline = 'top';
    x.fillStyle = '#fff4d6';
    this.m.forEach((m) => {
      m.y -= m.v * k;
      m.x += Math.sin(t / 1500 + m.ph) * 0.25 * k;
      if (m.y < -20) {
        m.y = 410;
        m.x = Math.random() * 640;
      }
      x.globalAlpha = m.a;
      x.font = `${m.s}px "Press Start 2P", monospace`;
      x.fillText(m.g, m.x | 0, m.y | 0);
    });
    x.globalAlpha = 1;
  },
};

// ---------- SCREEN FX: shake, chromatic aberration, analog jitter ----------
const FX = {
  shakeEnd: 0,
  shakeI: 0,
  shakeDur: 1,
  chroma: 0,
  jitFrames: 0,
  jx: 0,
  filterOn: false,
  shake(intensity, ms) {
    this.shakeI = Math.max(intensity * 0.55, this.shakeI * (performance.now() < this.shakeEnd ? 1 : 0));
    this.shakeDur = ms;
    this.shakeEnd = performance.now() + ms;
  },
  pulse(s) {
    this.chroma = Math.max(this.chroma, s);
  },
  frame(t) {
    const scr = $('screen'),
      k = Math.min(4, (t - (this.lastT || t)) / 16.67);
    this.lastT = t;
    let sx = 0,
      sy = 0;
    if (t < this.shakeEnd) {
      const k = (this.shakeEnd - t) / this.shakeDur;
      sx = (Math.random() - 0.5) * this.shakeI * k;
      sy = (Math.random() - 0.5) * this.shakeI * k;
    } else this.shakeI = 0;
    if (game && game.settings.jitter) {
      if (this.jitFrames > 0) this.jitFrames--;
      else {
        this.jx = 0;
        if (Math.random() < 0.035) {
          this.jitFrames = 1 + rnd(3);
          this.jx = (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.random() * 0.5);
        }
      }
    } else this.jx = 0;
    scr.style.transform = sx || sy || this.jx ? `translate(${(sx + this.jx).toFixed(2)}px,${sy.toFixed(2)}px)` : '';
    if (this.chroma > 0.08 && game && game.settings.jitter) {
      if (!this.filterOn) {
        scr.style.filter = 'url(#chroma)';
        this.filterOn = true;
      }
      const d = this.chroma * (0.75 + 0.25 * Math.sin(t / 35));
      $('chr-r').setAttribute('dx', d.toFixed(2));
      $('chr-b').setAttribute('dx', (-d).toFixed(2));
      this.chroma *= Math.pow(0.93, k);
    } else if (this.filterOn || this.chroma) {
      scr.style.filter = '';
      this.filterOn = false;
      this.chroma = 0;
    }
  },
};

// ---------- small VFX helpers ----------
const TW = {
  'text-orange-400': '#fb923c',
  'text-rose-500': '#f43f5e',
  'text-rose-400': '#fb7185',
  'text-emerald-400': '#34d399',
  'text-emerald-200': '#a7f3d0',
  'text-yellow-400': '#facc15',
  'text-yellow-300': '#fde047',
  'text-slate-400': '#94a3b8',
  'text-slate-500': '#64748b',
  'text-cyan-400': '#22d3ee',
  'text-purple-400': '#c084fc',
  'text-amber-400': '#fbbf24',
  'text-sky-400': '#38bdf8',
  'text-teal-300': '#5eead4',
  'text-pink': '#f04cff',
};
function spawnFloatingText(text, x, y, colorClass = '', delay = 0) {
  setTimeout(() => {
    const el = document.createElement('div');
    el.className = 'particle';
    const col = colorClass
      .split(' ')
      .map((c) => TW[c])
      .find(Boolean);
    if (col) el.style.color = col;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.innerHTML = text;
    $('vfx').appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }, delay);
}
function animateValue(obj, start, end, duration) {
  const token = (obj._anim = (obj._anim || 0) + 1);
  return new Promise((resolve) => {
    let t0 = null;
    const step = (ts) => {
      if (obj._anim !== token) return resolve();
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      const v = Math.floor(p * (end - start) + start);
      if (obj.textContent !== String(v)) {
        obj.innerHTML = v;
        AU.fx('score', 0, 45);
      }
      if (p < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });
}
function banner(title, sub, kind) {
  // one banner at a time: a plain CLEARED! never covers something more interesting, and anything else replaces what is there
  const L = $('banner-layer'),
    now = performance.now();
  if (title === 'CLEARED!' && now - (L._t || -1e9) < 500) return;
  L._t = now;
  [...L.children].forEach((b) => {
    if (b.classList.contains('toast') === (kind === 'toast')) b.remove();
  });
  const el = document.createElement('div');
  el.className = 'banner ' + kind;
  el.innerHTML = `<div class="bt">${[...title].map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</div><div class="bs">${sub || ''}</div>`;
  L.appendChild(el);
  setTimeout(() => el.remove(), kind === 'toast' ? 1400 : 2100);
  el.dataset.n = title;
  FX.pulse(kind === 'boss' ? 5 : 2.2);
  AU.fx('whoosh', 0, 200);
  if (kind === 'boss' || kind === 'fail' || kind === 'round') AU.fx(kind);
}
function confetti(x, y, colors, n = 36) {
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div');
    d.className = 'confetti';
    d.style.left = x + 'px';
    d.style.top = y + 'px';
    d.style.background = colors[i % colors.length];
    $('vfx').appendChild(d);
    const a = Math.random() * Math.PI * 2,
      v = 90 + Math.random() * 260;
    d.animate(
      [
        { transform: 'translate(0,0) rotate(0)', opacity: 1 },
        { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v * 0.8 + 160}px) rotate(${Math.random() * 540}deg)`, opacity: 0 },
      ],
      { duration: 800 + Math.random() * 600, easing: 'cubic-bezier(.1,.7,.4,1)' },
    ).onfinish = () => d.remove();
    setTimeout(() => d.remove(), 1700);
  }
}
// everything visual works in app coordinates (1280 x 800), whatever size the window is
const appRect = (el) => {
  const a = $('app-scaler').getBoundingClientRect(),
    s = a.width / 1280 || 1,
    r = el.getBoundingClientRect();
  return { left: (r.left - a.left) / s, top: (r.top - a.top) / s, width: r.width / s, height: r.height / s };
};
const centerOf = (id) => {
  const r = appRect($(id));
  return [r.left + r.width / 2, r.top + r.height / 2];
};
const flashScreen = (cls) => {
  const o = $('flash-overlay');
  o.classList.remove('flash-red', 'flash-green');
  void o.offsetWidth;
  o.classList.add(cls);
  setTimeout(() => o.classList.remove(cls), 500);
};

// ---------- CONVEX SCREEN: a real barrel-lens warp of the whole picture ----------
// source = p * (1 + k * (other axis squared - bias)). The bias splits the shift between the edges and the
// middle, so nothing on screen ever moves more than about 8px and the corners bow inward like CRT glass.
const LENS = {
  kx: 0.019,
  ky: 0.034,
  bias: 0.4,
  on: false,
  source(x, y) {
    // screen point (app px) -> point of the flat picture shown there
    const u = x / 640 - 1,
      v = y / 400 - 1;
    return [640 * (1 + u * (1 + this.kx * (v * v - this.bias))), 400 * (1 + v * (1 + this.ky * (u * u - this.bias)))];
  },
  init() {
    const W = 320,
      H = 200,
      S = 32,
      c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d'),
      im = x.createImageData(W, H);
    for (let j = 0; j < H; j++)
      for (let i = 0; i < W; i++) {
        const px = ((i + 0.5) / W) * 1280,
          py = ((j + 0.5) / H) * 800,
          [sx, sy] = this.source(px, py),
          o = (j * W + i) * 4;
        im.data[o] = Math.round(127.5 + ((sx - px) / S) * 255);
        im.data[o + 1] = Math.round(127.5 + ((sy - py) / S) * 255);
        im.data[o + 2] = 0;
        im.data[o + 3] = 255;
      }
    x.putImageData(im, 0, 0);
    $('lens-map').setAttribute('href', c.toDataURL());
    document.querySelectorAll('.lens-disp').forEach((d) => d.setAttribute('scale', S));
    // clicks near the edges land on what the player sees there, not on what is underneath the warp
    const pick = (e) => {
      if (!this.on || !e.isTrusted) return null;
      const a = $('app-scaler').getBoundingClientRect(),
        s = a.width / 1280,
        [sx, sy] = this.source((e.clientX - a.left) / s, (e.clientY - a.top) / s);
      return document.elementFromPoint(a.left + sx * s, a.top + sy * s);
    };
    const hot = (el) => el && el.closest('button, .card, .slot, .rjcard, .tab, .modal');
    $('app-scaler').addEventListener(
      'click',
      (e) => {
        const el = pick(e),
          t = hot(el);
        if (!t || t === hot(e.target)) return;
        e.stopImmediatePropagation();
        e.preventDefault();
        el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: e.clientX, clientY: e.clientY }));
      },
      true,
    );
  },
  set(on) {
    this.on = on;
    $('glass').style.filter = on ? 'url(#lens)' : '';
  },
};

/* =====================================================================
   AUDIO  ·  every sound and every song is synthesised here, no files.
   Sound effects are played live. Music is composed as note lists below, rendered once
   into a buffer (with the reverb tail folded back onto the start) and looped seamlessly.
   ===================================================================== */
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// ---------- the songs ----------
// mel: notes as NAME/beats, bars split by |, - is a rest.  bass: beat:step (0 root, 1 fifth, 2 octave, 3 third).  drums: one character per 8th or 16th note.
const SONGS = {
  menu: {
    name: 'Prologue in D',
    bpm: 80,
    beats: 3,
    lead: 'celesta',
    arp: 'musicbox',
    pad: 'choir',
    gain: 0.9,
    leadV: 0.5,
    chords: 'Dmaj9 Dmaj9 Gmaj9 Gmaj9 Bm9 A6 Gmaj9 A7s Dmaj9 F#m7 Gmaj9 Gm6 Dmaj9 Bbmaj9 Gm9 A7s',
    mel: 'F#5/2 A5/1|E5/2 D5/1|B4/2 D5/1|A4/3|D5/1 E5/1 F#5/1|E5/2 C#5/1|B4/1 D5/1 G5/1|E5/3|F#5/2 A5/1|C#6/1.5 B5/.5 A5/1|B5/2 G5/1|Bb5/2 G5/1|A5/2 F#5/1|F5/1 D5/1 C5/1|Bb4/1 D5/1 G5/1|E5/2 A4/1',
    arpP: '0 2 4 3 5 4',
    bassP: '0:0',
    drums: { brush: 'x.o.o.', tick: '....x.' },
  },
  hub: {
    name: 'The Count of Coins',
    bpm: 98,
    beats: 4,
    swing: 0.32,
    lead: 'marimba',
    arp: null,
    comp: 'epiano',
    pad: null,
    gain: 1,
    leadV: 0.62,
    chords: 'Fmaj9 D7 Gm9 C7 Fmaj9 D7 Gm9 C7 Bbmaj7 Bdim7 Am7 D7 Gm9 C7 Fmaj9 C7',
    mel: 'A4/1 C5/.5 E5/1 C5/.5 A4/1|F#4/1 A4/.5 C5/1.5 -/1|Bb4/1 D5/.5 F5/1 D5/.5 Bb4/1|E5/1.5 D5/.5 C5/1 -/1|A5/1 G5/.5 E5/1 C5/.5 D5/1|F#5/1.5 D5/.5 C5/1 -/1|Bb4/.5 C5/.5 D5/.5 F5/.5 A5/1 G5/1|G5/1 E5/.5 C5/.5 -/2|D5/1 F5/.5 A5/1.5 F5/1|D5/1 F5/.5 Ab5/1.5 F5/1|E5/1 G5/.5 C6/1 G5/.5 E5/1|F#5/1 A5/.5 C6/1.5 -/1|Bb5/1 A5/.5 G5/.5 F5/1 D5/1|E5/1 D5/.5 C5/.5 Bb4/1 G4/1|A4/1.5 C5/.5 F5/2|-/1 C5/.5 D5/.5 E5/1 G5/1',
    walk: true,
    drums: { kick: 'x...x...', rim: '..x...x.', hat: 'x.xxx.xx', coin: '.......x' },
  },
  round1: {
    name: 'Area Under the Curve',
    bpm: 88,
    beats: 4,
    swing: 0.14,
    lead: 'flute',
    arp: 'kalimba',
    pad: 'warm',
    gain: 1,
    leadV: 0.42,
    chords: 'Am9 Am9 Fmaj9 Fmaj9 Dm9 Dm9 Em7 Em7 Am9 Cmaj9 Fmaj9 D7 Fmaj9 Em7 Dm9 E7',
    mel: '-/1 E5/1 A5/1.5 G5/.5|E5/2 C5/1 D5/1|C5/3 A4/1|-/4|-/1 F5/1 E5/1 D5/1|A4/2 C5/1 D5/1|B4/3 G4/1|-/4|-/1 E5/1 A5/1 B5/1|C6/1.5 B5/.5 G5/2|A5/2 E5/1 C5/1|F#5/3 D5/1|C5/1 E5/1 A5/1 G5/1|G5/1.5 E5/.5 B4/2|F5/1.5 E5/.5 D5/1 A4/1|G#4/2 B4/1 E5/1',
    arpP: '0 2 3 1 4 3 2 1',
    bassP: '0:0 1.5:0 2.5:1 3.5:2',
    drums: { kick: 'x..x.x..', clap: '..x...x.', card: 'x.x.x.xx', wood: '.....x..' },
  },
  round2: {
    name: 'Substitution',
    bpm: 104,
    beats: 4,
    swing: 0.08,
    lead: 'marimba',
    arp: 'pluck',
    pad: 'warm',
    gain: 0.95,
    leadV: 0.6,
    chords: 'Em9 A7 Em9 A7 Cmaj7 Dadd9 Em9 Em9 Gmaj7 F#m7 Em9 A7 Cmaj7 Bm7 Am9 B7',
    mel: 'B4/.5 D5/.5 E5/1 -/.5 G5/.5 F#5/1|E5/1.5 C#5/.5 A4/1 -/1|B4/.5 D5/.5 E5/1 -/.5 B5/.5 A5/1|G5/1 E5/.5 C#5/1.5 -/1|E5/1 G5/1 B5/1 G5/1|A5/1.5 F#5/.5 D5/2|E5/3 -/1|-/4|B5/1 A5/.5 G5/1.5 D5/1|C#5/1 E5/.5 A5/1.5 -/1|G5/1 F#5/.5 E5/1.5 B4/1|C#5/1 E5/1 G5/1 A5/1|B5/1.5 G5/.5 E5/1 C5/1|D5/1.5 F#5/.5 A5/2|G5/1 E5/1 C5/1 A4/1|B4/1.5 D#5/.5 F#5/2',
    arpP: '- 1 2 - 3 - 2 4',
    bassP: '0:0 .75:0 1.5:2 2.5:0 3:1 3.5:2',
    drums: { kick: 'x...x.x.', clap: '..x...x.', card: 'xxxxxxxx', wood: '...x..x.' },
  },
  round3: {
    name: 'Oscillation',
    bpm: 128,
    beats: 3,
    lead: 'bell',
    arp: 'kalimba',
    pad: 'choir',
    gain: 0.95,
    leadV: 0.46,
    chords: 'Cm9 Cm9 Abmaj7 Abmaj7 Fm9 Fm9 Gm7 G7 Cm9 Ebmaj7 Abmaj7 Fm9 Dbmaj7 Dbmaj7 Gm7 G7 Abmaj7 Bbadd9 Cm9 Cm9 Abmaj7 Bbadd9 Gm7 G7',
    mel: 'G5/1.5 Eb5/1.5|D5/1.5 C5/1.5|C5/.5 Eb5/.5 G5/.5 Ab5/1.5|G5/3|F5/1.5 Ab5/1 G5/.5|F5/1.5 Eb5/1.5|D5/3|B4/1.5 D5/1.5|G5/1.5 C6/1.5|Bb5/1 G5/.5 Eb5/1.5|C5/.5 Eb5/.5 Ab5/.5 G5/1.5|F5/3|F5/1.5 Ab5/1.5|C6/1.5 Ab5/1.5|Bb5/1 G5/.5 D5/1.5|F5/1 D5/.5 B4/1.5|Eb5/1.5 C5/1.5|D5/1.5 F5/1.5|G5/3|-/.5 G5/.5 C6/.5 G5/.5 Eb5/.5 D5/.5|C5/1.5 Eb5/1.5|D5/1 F5/.5 Bb5/1.5|G5/3|B5/1.5 G5/1 D5/.5',
    arpP: '0 2 3 4 3 2',
    bassP: '0:0 1.5:1 2.5:2',
    drums: { kick: 'x....x', clap: '...x..', card: 'x.xx.x', wood: '..x...' },
  },
  boss1: {
    name: 'The Fundamental Theorem',
    bpm: 132,
    beats: 4,
    lead: 'saw',
    arp: null,
    comp: 'organ',
    pad: 'dark',
    gain: 1,
    leadV: 0.52,
    chords: 'Dm Dm Bb Bb Gm Gm A7 A7 Dm C Bb A7 Dm C Bb A7 Gm Gm Dm Dm Ebmaj7 Ebmaj7 A7 A7',
    mel: 'D5/1 F5/.5 A5/1.5 G5/1|F5/1.5 E5/.5 D5/2|D5/1 F5/.5 Bb5/1.5 A5/1|G5/1 F5/1 D5/2|G5/1.5 A5/.5 Bb5/1 D6/1|C6/1 Bb5/1 G5/2|A5/2 C#5/1 E5/1|A5/3 -/1|D6/.5 A5/.5 F5/.5 A5/.5 D6/.5 A5/.5 F5/.5 A5/.5|C6/.5 G5/.5 E5/.5 G5/.5 C6/.5 G5/.5 E5/.5 G5/.5|Bb5/.5 F5/.5 D5/.5 F5/.5 Bb5/.5 F5/.5 D5/.5 F5/.5|A5/.5 E5/.5 C#5/.5 E5/.5 A5/.5 E5/.5 C#5/.5 E5/.5|D6/1 E6/.5 F6/1.5 D6/1|C6/1 D6/.5 E6/1.5 C6/1|Bb5/1 C6/.5 D6/1.5 Bb5/1|C#6/2 A5/2|Bb5/3 G5/1|D6/2 Bb5/2|A5/3 F5/1|D5/4|G5/1.5 Bb5/.5 Eb6/2|D6/1 Bb5/1 G5/2|E5/1 G5/1 A5/1 C#6/1|E6/2 C#6/1 A5/1',
    bassP: '0:0 .5:0 1:2 1.5:0 2:0 2.5:0 3:2 3.5:1',
    drums: { kick: 'x.x.x.x.', snare: '..x...x.', hat: 'xxxxxxxx', tom: '.....x.x', wood: 'x..x..x.' },
  },
  boss2: {
    name: 'Divergence',
    bpm: 152,
    beats: 3.5,
    lead: 'reed',
    arp: null,
    comp: 'organ',
    pad: 'dark',
    gain: 1,
    leadV: 0.54,
    chords: 'E E F F E E Dm E Am Am F F Dm Dm E7 E7 C G Dm Am F Dm E7 E7',
    mel: 'E5/1 F5/.5 G#5/1 A5/1|G#5/1 F5/.5 E5/2|A5/1 C6/.5 B5/1 A5/1|G#5/1 A5/.5 F5/2|E5/1 F5/.5 G#5/1 B5/1|D6/1 C6/.5 B5/2|A5/1 F5/.5 D5/2|E5/3.5|E5/.5 A5/.5 C6/.5 B5/1 A5/1|E6/1 D6/.5 C6/2|C6/1 A5/.5 F5/2|A5/1 G5/.5 F5/2|F5/.5 A5/.5 D6/.5 C6/1 A5/1|F5/1 E5/.5 D5/2|E5/1 G#5/.5 B5/2|D6/1 B5/.5 G#5/2|G5/1 E5/.5 C5/2|B5/1 G5/.5 D5/2|A5/1 F5/.5 D5/2|C6/1 A5/.5 E5/2|A5/1 C6/.5 F6/2|E6/1 D6/.5 A5/2|G#5/1 B5/.5 E6/2|E6/.5 D6/.5 B5/.5 G#5/1 E5/1',
    bassP: '0:0 .5:0 1:2 1.5:0 2:1 2.5:0 3:2',
    drums: { kick: 'x.x.x..', snare: '..x...x', hat: 'xxxxxxx', tom: '....xx.', wood: 'x...x..' },
  },
  round4: {
    name: 'Epsilon Neighborhood',
    bpm: 92,
    beats: 4,
    swing: 0.24,
    lead: 'epiano',
    arp: 'musicbox',
    pad: 'choir',
    gain: 0.95,
    leadV: 0.62,
    chords: 'Gmaj9 Em9 Cmaj9 D7s Gmaj9 Bm7 Cmaj7 Am9 Em9 Cmaj9 Gmaj9 Dadd9 Am9 Bm7 Cmaj9 D7s',
    mel: 'B4/1.5 D5/.5 A5/2|G5/1 F#5/.5 E5/1.5 B4/1|E5/1.5 G5/.5 D6/1 B5/1|A5/2 G5/1 -/1|-/1 B4/1 D5/1 F#5/1|A5/1.5 F#5/.5 D5/2|E5/1 G5/1 B5/1.5 A5/.5|C6/2 B5/2|G5/1.5 F#5/.5 E5/1 B4/1|D5/3 E5/1|B4/1 D5/1 G5/1 A5/1|F#5/2 E5/1 D5/1|C5/1 E5/1 A5/1 B5/1|D6/1.5 B5/.5 F#5/2|E5/1 D5/1 B4/1 C5/1|D5/2 -/2',
    arpP: '0 2 4 3',
    bassP: '0:0 1.5:1 2.5:0',
    drums: { kick: 'x.....x.', rim: '..x...x.', brush: 'x.o.x.o.', tick: '....x...' },
  },
  round5: {
    name: 'Odd Function',
    bpm: 112,
    beats: 5,
    lead: 'kalimba',
    arp: 'pluck',
    pad: 'warm',
    gain: 0.95,
    leadV: 0.66,
    chords: 'Dm9 Dm9 G7 G7 Dm9 Fmaj7 Em7 Am7 Bbmaj7 Cadd9 Dm9 Dm9 Gm9 Am7 Bbmaj9 A7s',
    mel: 'D5/1 F5/1 A5/1.5 E5/1.5|-/1 C5/1 D5/1 E5/1 A4/1|B4/1.5 D5/1.5 F5/1 G5/1|F5/1 E5/1 D5/1 -/2|D5/1 F5/1 A5/1.5 C6/1.5|A5/2 E5/1 C5/2|B4/1 E5/1 G5/1.5 D5/1.5|C5/1.5 E5/1.5 A5/2|D6/1.5 A5/1.5 F5/2|E5/1 G5/1 C6/1 D6/2|A5/3 F5/1 E5/1|D5/3 -/2|Bb4/1 D5/1 F5/1 A5/2|G5/1.5 E5/1.5 C5/2|D5/1 F5/1 A5/1 C6/1 D6/1|E6/1.5 D6/1.5 A5/2',
    arpP: '0 2 3 1 4 3 2 1 3 2',
    bassP: '0:0 1.5:0 3:2 4:1',
    drums: { kick: 'x..x..x...', clap: '....x....x', card: 'x.x.x.x.xx', wood: '..x.....x.' },
  },
  boss3: {
    name: 'Singularity',
    bpm: 144,
    beats: 4,
    lead: 'brass',
    arp: null,
    comp: 'organ',
    pad: 'dark',
    gain: 1,
    leadV: 0.52,
    chords: 'Bm Bm C C Bm Bm F#7 F#7 Em Em Bm Bm G A7 F#7 F#7 Gmaj7 A7 Bm Bm C C F#7 F#7',
    mel: 'B4/.5 B4/.5 D5/1 F#5/2|F5/1 F#5/1 B5/2|C6/1.5 B5/.5 G5/2|E5/1 G5/1 C6/2|B5/.5 F#5/.5 D5/.5 F#5/.5 B5/.5 F#5/.5 D5/.5 F#5/.5|D6/1 C#6/.5 B5/1.5 F#5/1|A#5/2 C#6/2|E6/1 C#6/1 A#5/1 F#5/1|G5/1.5 B5/.5 E6/2|D6/1 B5/1 G5/2|F#5/1.5 B5/.5 D6/2|C#6/1 B5/1 F#5/2|B5/1 D6/1 G6/2|E6/1.5 C#6/.5 A5/2|A#5/1 B5/.5 C#6/1.5 E6/1|F#6/3 -/1|D6/2 B5/1 F#5/1|C#6/2 A5/1 E5/1|D6/.5 B5/.5 F#5/.5 B5/.5 D6/.5 B5/.5 F#5/.5 B5/.5|F#6/1 E6/1 D6/1 B5/1|E6/1.5 C6/.5 G5/2|G6/1 E6/1 C6/2|C#6/1 A#5/1 F#5/1 C#6/1|A#5/2 F#5/2',
    bassP: '0:0 .5:0 1:0 1.5:2 2:0 2.5:0 3:1 3.5:2',
    drums: { kick: 'x..x.xx.', snare: '..x...x.', hat: 'xxxxxxxx', tom: '...x...x', wood: 'x.x.....' },
  },
};
const PLAYLIST = { menu: ['menu'], hub: ['hub'], round: ['round1', 'round2', 'round3', 'round4', 'round5'], boss: ['boss1', 'boss2', 'boss3'] };

const AU = {
  ctx: null,
  ready: false,
  buffers: new Map(),
  want: null,
  now: null,
  last: {},
  vol: { music: 0.6, sfx: 0.8, amb: true },
  _t: {},

  // Start right away, for browsers that allow it. Most hold sound until the first click, touch or key press:
  // the context then waits, with the menu song already rendered, and that gesture lets it go.
  init() {
    const go = () => {
      if (!this.ctx) this.start();
      else if (this.ctx.state !== 'running' && !document.hidden) this.ctx.resume();
    };
    ['pointerdown', 'pointerup', 'click', 'keydown', 'touchend'].forEach((e) => window.addEventListener(e, go, true));
    this.start();
    document.addEventListener('visibilitychange', () => {
      if (this.ctx) document.hidden ? this.ctx.suspend() : this.ctx.resume();
    });
  },
  start() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC({ latencyHint: 'interactive' });
    } catch (e) {
      return;
    }
    const c = this.ctx,
      g = (v, to) => {
        const n = c.createGain();
        n.gain.value = v;
        n.connect(to);
        return n;
      };
    this.comp = c.createDynamicsCompressor();
    this.comp.threshold.value = -14;
    this.comp.ratio.value = 5;
    this.comp.release.value = 0.18;
    this.comp.connect(c.destination);
    this.sfx = g(this.vol.sfx, this.comp);
    this.music = g(this.vol.music, this.comp);
    this.lp = c.createBiquadFilter();
    this.lp.type = 'lowpass';
    this.lp.frequency.value = 20000;
    this.lp.connect(this.music);
    this.noiseBuf = this.makeNoise(c, 2);
    this.verb = c.createConvolver();
    this.verb.buffer = this.impulse(c, 1.6, 2.6);
    this.verbIn = g(0.5, this.verb);
    this.verb.connect(this.sfx);
    this.startAmbience();
    // while sound is held back, the main menu says how to get it
    const hint = () => $('sound-hint').classList.toggle('hidden', c.state === 'running');
    c.addEventListener('statechange', hint);
    hint();
    this.ready = true;
    if (this.want) {
      const w = this.want;
      this.want = null;
      this.play(w);
    }
  },
  setVol(v) {
    Object.assign(this.vol, v);
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.sfx.gain.setTargetAtTime(this.vol.sfx, t, 0.03);
    this.music.gain.setTargetAtTime(this.vol.music, t, 0.05);
  },
  makeNoise(c, sec) {
    const b = c.createBuffer(1, c.sampleRate * sec, c.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  },
  impulse(c, sec, pow) {
    const n = Math.floor(c.sampleRate * sec),
      b = c.createBuffer(2, n, c.sampleRate);
    for (let k = 0; k < 2; k++) {
      const d = b.getChannelData(k);
      let lp = 0;
      for (let i = 0; i < n; i++) {
        lp += (Math.random() * 2 - 1 - lp) * (0.55 - (0.4 * i) / n);
        d[i] = lp * Math.pow(1 - i / n, pow);
      }
    }
    return b;
  },

  // ------------------------------------------------------------ building blocks for sound effects
  tone(o) {
    const c = this.ctx,
      t = c.currentTime + (o.at || 0),
      d = o.d || 0.15,
      osc = c.createOscillator(),
      g = c.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(10, o.f2), t + (o.fd || d));
    if (o.vib) {
      const l = c.createOscillator(),
        lg = c.createGain();
      l.frequency.value = o.vib;
      lg.gain.value = o.f * (o.vibD || 0.03);
      l.connect(lg).connect(osc.frequency);
      l.start(t);
      l.stop(t + d + 0.05);
    }
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(o.v || 0.2, t + (o.a || 0.004));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    let out = osc;
    if (o.lp) {
      const f = c.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(o.lp, t);
      if (o.lp2) f.frequency.exponentialRampToValueAtTime(o.lp2, t + d);
      osc.connect(f);
      out = f;
    }
    out.connect(g);
    this.out(g, o);
    osc.start(t);
    osc.stop(t + d + 0.05);
  },
  noise(o) {
    const c = this.ctx,
      t = c.currentTime + (o.at || 0),
      d = o.d || 0.1,
      s = c.createBufferSource(),
      f = c.createBiquadFilter(),
      g = c.createGain();
    s.buffer = this.noiseBuf;
    s.loop = true;
    f.type = o.type || 'bandpass';
    f.Q.value = o.q || 1;
    f.frequency.setValueAtTime(o.f || 2000, t);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + d);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(o.v || 0.2, t + (o.a || 0.002));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(f).connect(g);
    this.out(g, o);
    s.start(t, Math.random() * 1.5);
    s.stop(t + d + 0.05);
  },
  out(g, o) {
    let n = g;
    if (o.pan && this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, o.pan));
      g.connect(p);
      n = p;
    }
    n.connect(this.sfx);
    if (o.wet) {
      const w = this.ctx.createGain();
      w.gain.value = o.wet;
      n.connect(w).connect(this.verbIn);
    }
  },

  // play a named effect; identical effects closer than `gap` ms are dropped so nothing machine-guns
  fx(name, arg, gap = 28) {
    if (!this.ready || this.ctx.state !== 'running' || this.vol.sfx <= 0 || !SFX[name]) return;
    const t = performance.now();
    if (t - (this._t[name] || -1e9) < gap) return;
    this._t[name] = t;
    try {
      SFX[name].call(this, arg);
    } catch (e) {
      /* a missing sound must never stop the game */
    }
  },

  // ------------------------------------------------------------ the paint background has its own slow, breathing wash
  startAmbience() {
    const c = this.ctx,
      s = c.createBufferSource(),
      f = (this.ambF = c.createBiquadFilter()),
      g = (this.ambG = c.createGain()),
      p = c.createStereoPanner ? (this.ambP = c.createStereoPanner()) : null;
    s.buffer = this.noiseBuf;
    s.loop = true;
    f.type = 'bandpass';
    f.Q.value = 1.4;
    f.frequency.value = 260;
    g.gain.value = 0;
    s.connect(f).connect(g);
    if (p) g.connect(p).connect(this.sfx);
    else g.connect(this.sfx);
    s.start();
  },
  ambience(now, pulse) {
    if (!this.ready || (this._ambN = (this._ambN || 0) + 1) % 6) return;
    const t = this.ctx.currentTime,
      w = now / 1000,
      k = Math.min(1.4, pulse);
    this.ambF.frequency.setTargetAtTime(230 + 110 * Math.sin(w * 0.37) + 60 * Math.sin(w * 0.91) + 900 * k, t, 0.15);
    this.ambG.gain.setTargetAtTime(this.vol.amb ? 0.022 + 0.012 * Math.sin(w * 0.53) + 0.11 * k : 0, t, 0.15);
    if (this.ambP) this.ambP.pan.setTargetAtTime(0.6 * Math.sin(w * 0.29), t, 0.2);
  },

  // ------------------------------------------------------------ music
  // situation: menu | hub | round | boss. A variation is drawn at random (never the same one twice in a row) and loops until the next call.
  scene(situation, fresh) {
    if (!fresh && this.situation === situation) return;
    this.situation = situation;
    const list = PLAYLIST[situation],
      pool = list.length > 1 ? list.filter((x) => x !== this.last[situation]) : list,
      id = pick(pool);
    this.last[situation] = id;
    this.play(id);
  },
  async play(id) {
    if (this.want === id) return;
    this.want = id;
    if (!this.ready) return;
    let buf = this.buffers.get(id);
    if (!buf) {
      try {
        buf = await renderSong(SONGS[id]);
      } catch (e) {
        return;
      }
      this.buffers.set(id, buf);
    }
    this.buffers.delete(id);
    this.buffers.set(id, buf);
    while (this.buffers.size > 4) this.buffers.delete(this.buffers.keys().next().value); // keep the four most recent
    if (this.want !== id || (this.now && this.now.id === id)) return;
    const c = this.ctx,
      t = c.currentTime,
      s = c.createBufferSource(),
      g = c.createGain();
    s.buffer = buf;
    s.loop = true;
    s.loopEnd = buf.duration;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 1.1);
    s.connect(g).connect(this.lp);
    s.start();
    if (this.now) {
      const o = this.now;
      o.g.gain.cancelScheduledValues(t);
      o.g.gain.setValueAtTime(o.g.gain.value, t);
      o.g.gain.linearRampToValueAtTime(0, t + 0.9);
      o.s.stop(t + 1);
    }
    this.now = { id, s, g };
    this.mood(this._mood || 'clear');
  },
  // clear | muffled (menus) | domain | dead (tape slowing down)
  mood(m) {
    this._mood = m;
    if (!this.ready || !this.now) return;
    const t = this.ctx.currentTime,
      [f, r] = { clear: [20000, 1], muffled: [700, 1], domain: [420, 0.84], dead: [520, 0.55] }[m];
    this.lp.frequency.cancelScheduledValues(t);
    this.lp.frequency.setTargetAtTime(f, t, 0.16);
    this.now.s.playbackRate.setTargetAtTime(r, t, m === 'dead' ? 0.7 : 0.2);
  },
};

// ---------- the band ----------
// SYNTH is self-contained (it is copied into a background worker), so a song can be rendered without the game dropping a frame.
function SYNTH() {
  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 },
    hz = (m) => 440 * Math.pow(2, (m - 69) / 12),
    TAU = Math.PI * 2;
  const midi = (n) => {
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(n);
    return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  };
  const QUAL = {
    '': [0, 4, 7],
    m: [0, 3, 7],
    maj7: [0, 4, 7, 11],
    maj9: [0, 4, 7, 11, 14],
    m7: [0, 3, 7, 10],
    m9: [0, 3, 7, 10, 14],
    m6: [0, 3, 7, 9],
    6: [0, 4, 7, 9],
    7: [0, 4, 7, 10],
    '7s': [0, 5, 7, 10],
    add9: [0, 4, 7, 14],
    dim7: [0, 3, 6, 9],
  };
  const chordOf = (s) => {
    const m = /^([A-G][#b]?)(.*)$/.exec(s);
    let r = midi(m[1] + '2');
    if (r > 45) r -= 12;
    return { root: r, tones: QUAL[m[2]].map((i) => r + i) };
  };
  function plan(S) {
    const chords = S.chords.split(' ').map(chordOf),
      bars = S.mel.split('|').map((b) =>
        b
          .trim()
          .split(' ')
          .map((n) => {
            const [p, l] = n.split('/');
            return [p === '-' ? null : midi(p), parseFloat(l)];
          }),
      );
    return { chords, bars, spb: 60 / S.bpm, len: (chords.length * S.beats * 60) / S.bpm };
  }
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // wavetables with only as many harmonics as fit under the top of the audible range, so high notes stay clean
  const N = 1024,
    tables = {},
    shape = {
      sine: (k) => (k === 1 ? 1 : 0),
      saw: (k) => (0.6 / k) * (k % 2 ? 1 : -1),
      square: (k) => (k % 2 ? 0.75 / k : 0),
      triangle: (k) => (k % 2 ? (0.81 / (k * k)) * (((k - 1) / 2) % 2 ? -1 : 1) : 0),
    };
  const table = (type, f, rate) => {
    const h = type === 'sine' ? 1 : Math.max(1, Math.min(64, Math.pow(2, Math.floor(Math.log2((rate * 0.42) / f))))),
      key = type + h;
    if (tables[key]) return tables[key];
    const t = (tables[key] = new Float32Array(N + 1));
    for (let k = 1; k <= h; k++) {
      const a = shape[type](k);
      if (a) for (let i = 0; i <= N; i++) t[i] += a * Math.sin((TAU * k * i) / N);
    }
    return t;
  };
  // plucked and struck things: [partial, level, decay seconds, wave]
  const STRUCK = {
    musicbox: [
      [1, 1, 1.3],
      [3, 0.3, 0.6],
      [5.4, 0.16, 0.22],
      [8.9, 0.06, 0.08],
    ],
    kalimba: [
      [1, 1, 0.75],
      [2, 0.14, 0.4],
      [5.8, 0.3, 0.06],
      [2.76, 0.16, 0.12],
    ],
    marimba: [
      [1, 1, 0.6],
      [3.93, 0.42, 0.13],
      [9.2, 0.16, 0.045],
    ],
    celesta: [
      [1, 1, 1.6],
      [2, 0.4, 1],
      [4, 0.26, 0.5],
      [7.1, 0.08, 0.16],
    ],
    bell: [
      [1, 1, 1.4],
      [2.01, 0.5, 0.9],
      [2.98, 0.3, 0.55],
      [5.2, 0.18, 0.24],
    ],
    pluck: [
      [1, 0.9, 0.36, 'saw'],
      [2, 0.3, 0.2],
    ],
    epiano: [
      [1, 0.9, 1],
      [2, 0.26, 0.5],
      [7, 0.12, 0.07],
      [14, 0.04, 0.03],
    ],
  };
  // sustained things: waves [type, detune in cents, level, multiple, pan]
  const HELD = {
    flute: {
      w: [
        ['triangle', 0, 0.8],
        ['sine', 4, 0.4, 2],
        ['sine', 0, 0.1, 3],
      ],
      a: 0.05,
      r: 0.2,
      lp: 3000,
      vib: 5.1,
      vd: 0.006,
    },
    saw: {
      w: [
        ['saw', -8, 0.5],
        ['saw', 8, 0.5],
        ['square', 0, 0.16, 0.5],
      ],
      a: 0.01,
      r: 0.1,
      lp: 2300,
      k: 3200,
      vib: 5.6,
      vd: 0.005,
    },
    brass: {
      w: [
        ['saw', -6, 0.5],
        ['saw', 7, 0.4],
        ['saw', 0, 0.22, 2],
        ['square', 0, 0.14, 0.5],
      ],
      a: 0.025,
      r: 0.12,
      lp: 1500,
      k: 3600,
      vib: 5.2,
      vd: 0.007,
    },
    reed: {
      w: [
        ['square', -5, 0.42],
        ['saw', 5, 0.42],
      ],
      a: 0.018,
      r: 0.1,
      lp: 2100,
      k: 2400,
      vib: 6,
      vd: 0.009,
    },
    organ: {
      w: [
        ['sine', 0, 0.6],
        ['sine', 3, 0.45, 2],
        ['sine', -3, 0.3, 3],
        ['sine', 0, 0.2, 4],
      ],
      a: 0.006,
      r: 0.07,
      lp: 5000,
    },
    bass: {
      w: [
        ['triangle', 0, 0.9],
        ['sine', 0, 0.4],
        ['square', 0, 0.16],
      ],
      a: 0.006,
      r: 0.08,
      s: 0.6,
      lp: 520,
      k: 1400,
    },
    bite: {
      w: [
        ['saw', -5, 0.6],
        ['square', 5, 0.4],
        ['sine', 0, 0.4],
      ],
      a: 0.003,
      r: 0.05,
      s: 0.5,
      lp: 700,
      k: 2400,
    },
    warm: {
      w: [
        ['saw', -9, 0.4, 1, -0.7],
        ['saw', 9, 0.4, 1, 0.7],
        ['triangle', 0, 0.4],
      ],
      a: 0.5,
      r: 0.9,
      lp: 1150,
    },
    choir: {
      w: [
        ['triangle', -9, 0.6, 1, -0.7],
        ['triangle', 9, 0.6, 1, 0.7],
        ['sine', 0, 0.3, 2],
      ],
      a: 0.5,
      r: 1,
      lp: 1900,
      vib: 4.4,
      vd: 0.003,
    },
    dark: {
      w: [
        ['saw', -13, 0.45, 1, -0.7],
        ['saw', 12, 0.45, 1, 0.7],
        ['sine', 0, 0.3, 0.5],
      ],
      a: 0.15,
      r: 0.5,
      lp: 900,
    },
  };

  function render(S, rate) {
    const P = plan(S),
      { spb } = P,
      n = Math.round(P.len * rate),
      total = n + Math.ceil(3 * rate),
      L = new Float32Array(total),
      R = new Float32Array(total),
      send = new Float32Array(total);
    seed = 7;
    const panOf = (p) => [Math.cos(((p + 1) * Math.PI) / 4) * 1.2, Math.sin(((p + 1) * Math.PI) / 4) * 1.2];
    const struck = (name, t, f, v, pan, wet) => {
      const [pl, pr] = panOf(pan),
        i0 = Math.floor(t * rate);
      for (const [mul, amp, dec, type] of STRUCK[name]) {
        const fr = f * mul;
        if (fr > rate * 0.42) continue;
        const T = table(type || 'sine', fr, rate),
          inc = (fr * N) / rate,
          k = Math.exp(-4.2 / (dec * rate)),
          end = Math.min(total, i0 + Math.floor(dec * 1.5 * rate)),
          at = rate * 0.002;
        let ph = 0,
          e = v * amp;
        for (let i = i0; i < end; i++) {
          const j = ph | 0,
            y = (T[j] + (T[j + 1] - T[j]) * (ph - j)) * e * Math.min(1, (i - i0) / at);
          L[i] += y * pl;
          R[i] += y * pr;
          send[i] += y * wet;
          e *= k;
          ph += inc;
          if (ph >= N) ph -= N;
        }
      }
    };
    const held = (name, t, f, d, v, pan, wet) => {
      const I = HELD[name],
        i0 = Math.floor(t * rate),
        A = I.a * rate,
        Rl = I.r * rate,
        hold = Math.max(A + 1, d * rate - Rl * 0.3),
        len = Math.min(total - i0, Math.floor(hold + Rl)),
        sus = I.s || 0.85;
      for (const [type, cents, amp, mul = 1, wp = 0] of I.w) {
        const fr = f * mul * Math.pow(2, cents / 1200),
          T = table(type, fr, rate),
          [pl, pr] = panOf(Math.max(-1, Math.min(1, pan + wp)));
        let ph = rand() * N,
          z1 = 0,
          z2 = 0;
        for (let i = 0; i < len; i++) {
          let e = i < A ? i / A : sus + (1 - sus) * Math.exp(-(i - A) / (0.12 * rate));
          if (i > hold) e *= 1 - (i - hold) / Rl;
          const cut = I.lp + (I.k ? I.k * Math.exp(-i / (0.09 * rate)) : 0),
            g = 1 - Math.exp((-TAU * cut) / rate),
            j = ph | 0,
            x = T[j] + (T[j + 1] - T[j]) * (ph - j);
          z1 += g * (x - z1);
          z2 += g * (z1 - z2);
          const y = z2 * e * v * amp;
          L[i0 + i] += y * pl;
          R[i0 + i] += y * pr;
          send[i0 + i] += y * wet;
          ph += ((fr * N) / rate) * (I.vib ? 1 + I.vd * Math.min(1, i / (0.35 * rate)) * Math.sin((TAU * I.vib * i) / rate) : 1);
          if (ph >= N) ph -= N;
        }
      }
    };
    const osc = (t, f, f2, d, v, pan = 0) => {
      const i0 = Math.floor(t * rate),
        len = Math.min(total - i0, Math.floor(d * 1.3 * rate)),
        [pl, pr] = panOf(pan);
      let ph = 0;
      for (let i = 0; i < len; i++) {
        const u = i / rate;
        ph += (TAU * (f2 + (f - f2) * Math.exp(-u / (d * 0.16)))) / rate;
        const y = Math.sin(ph) * v * Math.exp((-4 * u) / d) * Math.min(1, i / 24);
        L[i0 + i] += y * pl;
        R[i0 + i] += y * pr;
      }
    };
    const nz = (t, lo, hi, d, v, pan = 0, wet = 0.05, a = 8) => {
      const i0 = Math.floor(t * rate),
        len = Math.min(total - i0, Math.floor(d * 1.4 * rate)),
        [pl, pr] = panOf(pan),
        gl = 1 - Math.exp((-TAU * hi) / rate),
        gh = 1 - Math.exp((-TAU * lo) / rate);
      let z = 0,
        h = 0;
      for (let i = 0; i < len; i++) {
        z += gl * (rand() * 2 - 1 - z);
        h += gh * (z - h);
        const y = (z - h) * v * Math.exp((-4 * i) / rate / d) * Math.min(1, i / a);
        L[i0 + i] += y * pl;
        R[i0 + i] += y * pr;
        send[i0 + i] += y * wet;
      }
    };
    const DRUM = {
      kick: (t, v) => {
        osc(t, 150, 46, 0.24, 0.62 * v);
        nz(t, 200, 3000, 0.012, 0.3 * v);
      },
      tom: (t, v) => osc(t, 210, 88, 0.24, 0.4 * v, 0.3),
      rim: (t, v) => {
        osc(t, 900, 760, 0.04, 0.2 * v, 0.2);
        nz(t, 1500, 6000, 0.025, 0.3 * v, 0.2);
      },
      snare: (t, v) => {
        osc(t, 230, 170, 0.1, 0.26 * v);
        nz(t, 1400, 11000, 0.15, 0.42 * v, 0.05, 0.18);
      },
      clap: (t, v) => {
        [0, 0.011, 0.022].forEach((k) => nz(t + k, 800, 4200, 0.025, 0.3 * v, -0.1));
        nz(t + 0.032, 800, 4200, 0.12, 0.3 * v, -0.1, 0.25);
      },
      hat: (t, v) => nz(t, 6500, 14000, 0.045, 0.3 * v, 0.35),
      card: (t, v) => nz(t, 2500, 8000, 0.03, 0.26 * v, -0.35),
      brush: (t, v) => nz(t, 2200, 8000, 0.11, 0.16 * v, 0.2, 0.1, 600),
      tick: (t, v) => osc(t, 2200, 2000, 0.025, 0.06 * v, -0.4),
      wood: (t, v) => osc(t, 1100, 960, 0.06, 0.15 * v, -0.45),
      coin: (t, v) => {
        osc(t, 1975, 1975, 0.06, 0.05 * v, 0.4);
        osc(t + 0.06, 2637, 2637, 0.24, 0.06 * v, 0.4);
      },
    };
    const sw = (b) => {
        const k = Math.floor(b);
        return Math.abs(b - k - 0.5) < 0.01 ? k + 0.5 + (S.swing || 0) * 0.5 : b;
      },
      at = (bar, b) => (bar * S.beats + sw(b)) * spb + 0.003,
      hum = () => 0.88 + rand() * 0.24,
      boss = !!S.drums.snare;
    const voice = (ch) =>
        ch.tones
          .map((m) => {
            while (m < 55) m += 12;
            while (m > 71) m -= 12;
            return m;
          })
          .sort((a, b) => a - b),
      third = (ch) => ch.tones[1] - ch.tones[0];
    P.chords.forEach((ch, bar) => {
      const v = voice(ch),
        up = [...v, ...v.map((m) => m + 12)];
      if (S.pad) v.slice(0, 4).forEach((m) => held(S.pad, at(bar, 0), hz(m), S.beats * spb, 0.05 * (S.padV || 1), 0, 0.05));
      if (S.arp) {
        const p = S.arpP.split(' ');
        p.forEach((k, i) => {
          if (k !== '-')
            struck(
              S.arp,
              at(bar, (i * S.beats) / p.length),
              hz(up[(+k + (bar % 4 === 3 && i > 3 ? 1 : 0)) % up.length] + (S.arpUp || 0)),
              0.15 * (i ? 0.78 : 1) * hum(),
              i % 2 ? -0.5 : -0.15,
              0.06,
            );
        });
      }
      if (S.comp)
        (S.comp === 'organ' ? (S.beats === 4 ? [0, 1.5, 3] : [0, 1, 2]) : [0.5, 2.5]).forEach((b) =>
          v.forEach((m) =>
            S.comp === 'organ'
              ? held('organ', at(bar, b), hz(m), 0.22, 0.055 * hum(), 0.35, 0.03)
              : struck(S.comp, at(bar, b), hz(m), 0.075 * hum(), 0.35, 0.025),
          ),
        );
      if (S.walk) {
        const nx = P.chords[(bar + 1) % P.chords.length].root,
          r = ch.root;
        [r, r + third(ch), r + 7, nx + (nx > r ? -1 : 1)].forEach((m, i) =>
          held('bass', at(bar, i), hz(m + 12 * (m < 34)), spb * 0.85, 0.17 * hum(), 0, 0),
        );
      } else
        S.bassP.split(' ').forEach((x, i, all) => {
          const [b, k] = x.split(':').map(Number);
          held(
            boss ? 'bite' : 'bass',
            at(bar, b),
            hz(ch.root + [0, 7, 12, third(ch)][k]),
            spb * (all.length < 2 ? S.beats * 0.9 : 0.45),
            (boss ? 0.15 : all.length < 2 ? 0.13 : 0.2) * hum(),
            0,
            0,
          );
        });
      Object.entries(S.drums).forEach(([k, pat]) =>
        [...pat].forEach((x, i) => {
          if (x !== '.') DRUM[k](at(bar, (i * S.beats) / pat.length), (x === 'o' ? 0.55 : 1) * hum() * 0.75);
        }),
      );
      if ((bar + 1) % 8 === 0) for (let i = 0; i < 4; i++) DRUM[boss ? 'tom' : 'wood'](at(bar, S.beats - 1 + i * 0.25), 0.5 + i * 0.14);
      let b = 0;
      P.bars[bar].forEach(([m, l]) => {
        if (m !== null) {
          const vol = 0.3 * S.leadV * hum();
          STRUCK[S.lead]
            ? struck(S.lead, at(bar, b), hz(m), vol, 0.12, vol * 0.5)
            : held(S.lead, at(bar, b), hz(m), l * spb * 0.94, vol, 0.12, vol * 0.45);
        }
        b += l;
      });
    });
    // a small hall: echo into parallel combs into all-passes, one set per ear
    const dl = Math.floor(spb * 0.75 * rate);
    for (let i = dl; i < total; i++) send[i] += send[i - dl] * 0.34;
    [L, R].forEach((O, ear) => {
      const combs = [1116, 1277, 1422, 1617].map((x) => ({ b: new Float32Array(Math.floor(((x + ear * 23) * rate) / 44100)), i: 0, z: 0 })),
        aps = [556, 341].map((x) => ({ b: new Float32Array(Math.floor(((x + ear * 23) * rate) / 44100)), i: 0 }));
      for (let i = 0; i < total; i++) {
        let y = 0;
        const x = send[i];
        for (const c of combs) {
          const o = c.b[c.i];
          c.z = o * 0.72 + c.z * 0.28;
          c.b[c.i] = x + c.z * 0.84;
          if (++c.i === c.b.length) c.i = 0;
          y += o;
        }
        for (const a of aps) {
          const o = a.b[a.i];
          a.b[a.i] = y + o * 0.5;
          if (++a.i === a.b.length) a.i = 0;
          y = o - y;
        }
        O[i] += y * 0.42;
      }
    });
    // fold the ring-out after the last bar back onto the first one, then level the track
    let sum = 0;
    const out = [L, R].map((s) => {
      const d = new Float32Array(n);
      let hp = 0;
      const g = (TAU * 32) / rate;
      for (let i = 0; i < n; i++) {
        const x = s[i] + (i + n < total ? s[i + n] : 0);
        hp += g * (x - hp);
        d[i] = x - hp;
        sum += d[i] * d[i];
      }
      return d;
    });
    const k = (0.1 * S.gain) / Math.sqrt(sum / (2 * n));
    out.forEach((d) => {
      for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] * k * 1.15) / 1.05;
    });
    return out;
  }
  return { render, plan };
}
let _synthWorker = null,
  _synthJobs = {};
function renderSong(S) {
  const rate = 32000,
    wrap = ([l, r]) => {
      const b = AU.ctx.createBuffer(2, l.length, rate);
      b.copyToChannel(l, 0);
      b.copyToChannel(r, 1);
      return b;
    };
  return new Promise((res, rej) => {
    const here = () =>
      setTimeout(() => {
        try {
          res(wrap(SYNTH().render(S, rate)));
        } catch (e) {
          rej(e);
        }
      }, 0); // no workers? render on the spot
    try {
      if (!_synthWorker) {
        _synthWorker = new Worker(
          URL.createObjectURL(
            new Blob(
              [
                `const R=(${SYNTH.toString()})();onmessage=e=>{const o=R.render(e.data.S,e.data.rate);postMessage({name:e.data.S.name,o},[o[0].buffer,o[1].buffer]);}`,
              ],
              { type: 'text/javascript' },
            ),
          ),
        );
        _synthWorker.onmessage = (e) => {
          const j = _synthJobs[e.data.name];
          delete _synthJobs[e.data.name];
          if (j) j.res(wrap(e.data.o));
        };
        _synthWorker.onerror = () => {
          const jobs = Object.values(_synthJobs);
          _synthJobs = {};
          _synthWorker = null;
          jobs.forEach((j) => j.here());
        };
      }
      _synthJobs[S.name] = { res, here };
      _synthWorker.postMessage({ S, rate });
    } catch (e) {
      here();
    }
  });
}

// ---------- sound effects ----------
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const SFX = {
  // interface
  hover() {
    this.noise({ f: 5200, d: 0.018, v: 0.05, q: 2 });
    this.tone({ f: 1500, d: 0.02, v: 0.025 });
  },
  click() {
    this.noise({ f: 2600, d: 0.025, v: 0.22, q: 1.2 });
    this.tone({ f: 420, f2: 210, d: 0.06, v: 0.22, type: 'triangle' });
    this.tone({ f: 880, d: 0.04, v: 0.05, at: 0.012 });
  },
  back() {
    this.noise({ f: 1600, d: 0.03, v: 0.18 });
    this.tone({ f: 330, f2: 165, d: 0.09, v: 0.2, type: 'triangle' });
  },
  toggleOn() {
    this.noise({ f: 3000, d: 0.02, v: 0.2 });
    this.tone({ f: 520, d: 0.06, v: 0.13, type: 'triangle' });
    this.tone({ f: 780, d: 0.1, v: 0.13, type: 'triangle', at: 0.05 });
  },
  toggleOff() {
    this.noise({ f: 2200, d: 0.02, v: 0.2 });
    this.tone({ f: 620, d: 0.06, v: 0.13, type: 'triangle' });
    this.tone({ f: 390, d: 0.1, v: 0.13, type: 'triangle', at: 0.05 });
  },
  detent(x = 0.5) {
    this.noise({ f: 3600, d: 0.012, v: 0.12, q: 3 });
    this.tone({ f: 300 + 900 * x, d: 0.03, v: 0.07, type: 'triangle' });
  },
  open() {
    this.noise({ f: 500, f2: 2600, d: 0.16, v: 0.13, q: 0.8 });
    this.tone({ f: 260, f2: 520, d: 0.14, v: 0.1, type: 'triangle' });
  },
  close() {
    this.noise({ f: 2600, f2: 500, d: 0.14, v: 0.12, q: 0.8 });
    this.tone({ f: 480, f2: 240, d: 0.12, v: 0.1, type: 'triangle' });
  },
  deny() {
    this.tone({ f: 170, d: 0.1, v: 0.2, type: 'square', lp: 900 });
    this.tone({ f: 128, d: 0.17, v: 0.2, type: 'square', lp: 800, at: 0.09 });
  },
  tab() {
    this.noise({ f: 900, f2: 3000, d: 0.2, v: 0.16, q: 0.7 });
    this.tone({ f: 196, d: 0.12, v: 0.16, type: 'triangle' });
    this.tone({ f: 294, d: 0.16, v: 0.14, type: 'triangle', at: 0.07 });
  },
  // cards
  cardHover() {
    this.noise({ f: 3800 + Math.random() * 900, d: 0.03, v: 0.085, q: 1.5 });
    this.tone({ f: 700 + Math.random() * 120, d: 0.025, v: 0.03, type: 'triangle' });
  },
  select() {
    this.noise({ f: 2400, f2: 5200, d: 0.07, v: 0.16 });
    this.tone({ f: 587, d: 0.09, v: 0.13, type: 'triangle' });
  },
  deselect() {
    this.noise({ f: 4200, f2: 1800, d: 0.07, v: 0.13 });
    this.tone({ f: 440, d: 0.07, v: 0.1, type: 'triangle' });
  },
  fly() {
    this.noise({ f: 900, f2: 3800, d: 0.2, v: 0.12, q: 0.8, a: 0.05 });
  },
  slotIn(v = 5) {
    this.tone({ f: 150, f2: 66, d: 0.13, v: 0.5 });
    this.noise({ f: 1500, d: 0.035, v: 0.34 });
    const f = hz(60 + PENTA[v % 10]);
    this.tone({ f, d: 0.24, v: 0.15, type: 'triangle', at: 0.02, wet: 0.25 });
    this.tone({ f: f * 2, d: 0.16, v: 0.05, at: 0.02 });
  },
  slotOut() {
    this.noise({ f: 3000, f2: 900, d: 0.15, v: 0.15, q: 0.8 });
    this.tone({ f: 300, f2: 190, d: 0.1, v: 0.15, type: 'triangle' });
  },
  deal(i = 0) {
    this.noise({ f: 2600 + i * 90, d: 0.045, v: 0.16, q: 1.3, pan: -0.5 + i * 0.1 });
    this.tone({ f: 240 + i * 14, f2: 160, d: 0.04, v: 0.08, type: 'triangle' });
  },
  joker() {
    [0, 4, 8, 13].forEach((k, i) => this.tone({ f: hz(67 + k), d: 0.2, v: 0.1, type: 'triangle', at: i * 0.055, vib: 9, wet: 0.4 }));
  },
  // calculator
  key(k = 0) {
    this.noise({ f: 3300, d: 0.014, v: 0.16, q: 2 });
    this.tone({ f: hz(72 + PENTA[k % PENTA.length]), d: 0.055, v: 0.075, type: 'square', lp: 2600 });
  },
  calcSet() {
    [0, 7, 12].forEach((k, i) => this.tone({ f: hz(69 + k), d: 0.13, v: 0.09, type: 'square', lp: 3000, at: i * 0.06 }));
  },
  // fighting
  integrate() {
    this.tone({ f: 98, f2: 392, d: 0.2, v: 0.22, type: 'sawtooth', lp: 700, lp2: 3200 });
    this.noise({ f: 400, f2: 5200, d: 0.19, v: 0.16, q: 0.7, a: 0.1 });
  },
  hit() {
    this.tone({ f: 190, f2: 48, d: 0.24, v: 0.6, at: 0.02 });
    this.noise({ f: 900, f2: 240, d: 0.17, v: 0.5, q: 0.6, at: 0.02 });
    this.noise({ f: 4200, d: 0.03, v: 0.25, at: 0.02 });
  },
  perfect() {
    SFX.hit.call(this);
    [0, 4, 7, 12, 16, 19, 24].forEach((k, i) => {
      this.tone({ f: hz(69 + k), d: 0.5, v: 0.11, type: 'triangle', at: 0.07 + i * 0.052, wet: 0.6, pan: i % 2 ? 0.4 : -0.4 });
      this.tone({ f: hz(81 + k), d: 0.25, v: 0.035, at: 0.07 + i * 0.052 });
    });
  },
  overkill() {
    this.tone({ f: 150, f2: 30, d: 0.55, v: 0.65 });
    this.noise({ f: 1400, f2: 130, d: 0.45, v: 0.5, q: 0.5 });
    [0, -1, -6].forEach((k, i) => this.tone({ f: hz(50 + k), d: 0.4, v: 0.13, type: 'sawtooth', lp: 900, at: 0.04 * i }));
  },
  explode() {
    this.tone({ f: 110, f2: 24, d: 1.3, v: 0.85 });
    this.noise({ type: 'lowpass', f: 4200, f2: 90, d: 1.5, v: 0.8, q: 0.4, wet: 0.4 });
    this.noise({ f: 240, d: 0.7, v: 0.4, at: 0.12 });
  },
  block() {
    [523, 1187, 1863, 2794].forEach((f, i) =>
      this.tone({ f, d: 0.32 - i * 0.05, v: 0.13 / (1 + i * 0.4), type: i ? 'sine' : 'square', lp: 5000, wet: 0.35 }),
    );
    this.noise({ f: 5600, d: 0.04, v: 0.3 });
  },
  steal() {
    [84, 79, 76, 71].forEach((m, i) => this.tone({ f: hz(m), d: 0.08, v: 0.1, type: 'square', lp: 2600, at: i * 0.05 }));
  },
  drain() {
    this.tone({ f: 640, f2: 120, d: 0.5, v: 0.17, type: 'sawtooth', lp: 1300, vib: 13, vibD: 0.07 });
  },
  heal() {
    [72, 76, 79, 84].forEach((m, i) => this.tone({ f: hz(m), d: 0.35, v: 0.075, at: i * 0.07, wet: 0.5 }));
    this.tone({ f: 262, f2: 524, d: 0.3, v: 0.06, type: 'triangle' });
  },
  morph() {
    this.tone({ f: 120, f2: 880, d: 0.3, v: 0.15, type: 'sawtooth', lp: 1500, vib: 24, vibD: 0.2 });
    this.tone({ f: 880, f2: 220, d: 0.32, v: 0.12, type: 'triangle', at: 0.22, vib: 17, vibD: 0.1 });
    this.noise({ f: 500, f2: 3800, d: 0.4, v: 0.12, q: 2 });
  },
  cleared() {
    [0, 7, 12].forEach((k, i) => this.tone({ f: hz(60 + k), d: 0.22, v: 0.13, type: 'square', lp: 2100, at: 0.12 + i * 0.075, wet: 0.3 }));
  },
  tick(fast) {
    this.tone({ f: fast ? 1320 : 990, d: 0.03, v: 0.13, type: 'square', lp: 3200 });
  },
  timeout() {
    for (let i = 0; i < 5; i++) this.tone({ f: i % 2 ? 660 : 880, d: 0.1, v: 0.17, type: 'square', lp: 2500, at: i * 0.09 });
  },
  score() {
    this.noise({ f: 5000, d: 0.012, v: 0.05, q: 3 });
  },
  mult(m = 1) {
    this.tone({ f: hz(62 + Math.min(24, Math.round((m - 1) * 3))), d: 0.16, v: 0.13, type: 'triangle', at: 0.05 });
    this.tone({ f: hz(69 + Math.min(24, Math.round((m - 1) * 3))), d: 0.2, v: 0.09, type: 'triangle', at: 0.11 });
  },
  fire() {
    this.noise({ f: 500, f2: 1500, d: 0.4, v: 0.16, q: 0.5, a: 0.08 });
    this.noise({ f: 3000, d: 0.1, v: 0.07, at: 0.1 });
  },
  // money
  coin(i = 0) {
    const f = hz(83 + Math.min(12, i % 13));
    this.tone({ f, d: 0.05, v: 0.1, type: 'square', lp: 5200 });
    this.tone({ f: f * 1.335, d: 0.22, v: 0.1, type: 'square', lp: 5200, at: 0.05 });
  },
  payline(i = 0) {
    this.noise({ f: 2200, d: 0.03, v: 0.15 });
    this.tone({ f: hz(60 + PENTA[i % PENTA.length]), d: 0.16, v: 0.14, type: 'triangle', wet: 0.2 });
  },
  cash() {
    this.noise({ f: 5200, d: 0.05, v: 0.24 });
    [1568, 2093, 2637, 3136].forEach((f, i) => this.tone({ f, d: 0.5, v: 0.06, at: 0.03 + i * 0.03, wet: 0.4 }));
    this.tone({ f: 180, f2: 90, d: 0.1, v: 0.28 });
  },
  gem() {
    [88, 95, 100, 107].forEach((m, i) => this.tone({ f: hz(m), d: 0.5, v: 0.055, at: i * 0.06, wet: 0.7 }));
  },
  buy() {
    this.noise({ f: 3000, d: 0.03, v: 0.24 });
    [71, 76, 83].forEach((m, i) => this.tone({ f: hz(m), d: 0.14, v: 0.1, type: 'square', lp: 3600, at: i * 0.055 }));
    this.tone({ f: 160, f2: 80, d: 0.09, v: 0.3 });
  },
  pack() {
    this.noise({ f: 1200, f2: 7000, d: 0.3, v: 0.28, q: 0.8 });
    this.noise({ f: 5200, d: 0.07, v: 0.2, at: 0.24 });
    [60, 64, 67, 71, 74].forEach((m, i) => this.tone({ f: hz(m + 12), d: 0.35, v: 0.08, type: 'triangle', at: 0.26 + i * 0.05, wet: 0.5 }));
  },
  equip() {
    this.noise({ f: 2000, d: 0.03, v: 0.24 });
    this.tone({ f: 262, d: 0.08, v: 0.16, type: 'triangle' });
    this.tone({ f: 392, d: 0.16, v: 0.16, type: 'triangle', at: 0.06, wet: 0.3 });
  },
  unequip() {
    this.noise({ f: 1500, d: 0.03, v: 0.2 });
    this.tone({ f: 392, d: 0.07, v: 0.13, type: 'triangle' });
    this.tone({ f: 262, d: 0.13, v: 0.13, type: 'triangle', at: 0.06 });
  },
  // items and Riemann's Jokers
  item() {
    [0, 5, 9, 12].forEach((k, i) => this.tone({ f: hz(67 + k), d: 0.15, v: 0.11, type: 'square', lp: 2700, at: i * 0.045, wet: 0.25 }));
  },
  freeze() {
    [2093, 2637, 3136, 3951].forEach((f, i) => this.tone({ f, d: 0.6, v: 0.05, at: i * 0.04, wet: 0.7 }));
    this.noise({ f: 7200, f2: 2600, d: 0.5, v: 0.13, q: 2 });
  },
  thaw() {
    this.noise({ f: 2600, f2: 6200, d: 0.22, v: 0.13, q: 2 });
    this.tone({ f: 1568, f2: 784, d: 0.2, v: 0.07 });
  },
  brain() {
    [0, 3, 7, 10, 14].forEach((k, i) => this.tone({ f: hz(64 + k), d: 0.6, v: 0.07, type: 'triangle', at: i * 0.06, vib: 5, wet: 0.5 }));
  },
  trash() {
    this.noise({ f: 700, f2: 220, d: 0.18, v: 0.36, q: 0.8 });
    this.tone({ f: 210, f2: 90, d: 0.12, v: 0.2, type: 'square', lp: 700, at: 0.05 });
  },
  rjOpen() {
    this.tone({ f: 82, d: 0.9, v: 0.3, wet: 0.5 });
    this.noise({ f: 300, f2: 1800, d: 0.45, v: 0.13, q: 1.4 });
    [57, 64, 69].forEach((m) => this.tone({ f: hz(m), d: 0.8, v: 0.07, type: 'triangle', a: 0.1, wet: 0.7 }));
  },
  rjPlay(r) {
    const L = { common: [0, 7, 12], rare: [0, 4, 7, 12, 16], epic: [0, 3, 7, 10, 14, 19], legendary: [0, 4, 7, 11, 14, 19, 24, 28], chromatic: [0, 4, 7, 11, 14, 19, 24, 28] }[r] || [0, 7, 12];
    this.tone({ f: 70, f2: 35, d: 0.8, v: 0.5 });
    L.forEach((k, i) => this.tone({ f: hz(62 + k), d: 0.9, v: 0.085, type: 'triangle', at: i * 0.05, wet: 0.8, pan: i % 2 ? 0.5 : -0.5 }));
  },
  legendary() {
    SFX.rjPlay.call(this, 'legendary');
    [50, 57, 62, 66, 69, 74].forEach((m) =>
      this.tone({ f: hz(m), d: 2.4, v: 0.06, type: 'sawtooth', lp: 1300, a: 0.35, wet: 1, vib: 5, vibD: 0.006 }),
    );
    this.noise({ f: 6000, f2: 9000, d: 1.6, v: 0.06, a: 0.5 });
  },
  domain() {
    this.tone({ f: 160, f2: 28, d: 2, v: 0.75 });
    this.noise({ f: 160, f2: 2400, d: 1.2, v: 0.3, q: 0.7, a: 0.5 });
    [38, 45, 46].forEach((m) => this.tone({ f: hz(m), d: 2.2, v: 0.11, type: 'sawtooth', lp: 600, wet: 0.8 }));
  },
  skip() {
    [0, 1, 2, 3, 4].forEach((i) => this.noise({ f: 1000 + i * 900, d: 0.05, v: 0.15, at: i * 0.05 }));
    this.tone({ f: 300, f2: 1200, d: 0.28, v: 0.13, type: 'triangle' });
  },
  // big moments
  whoosh() {
    this.noise({ f: 300, f2: 2600, d: 0.28, v: 0.22, q: 0.6, a: 0.12, pan: -0.4 });
    this.noise({ f: 2600, f2: 300, d: 0.3, v: 0.12, q: 0.6, at: 0.25, pan: 0.4 });
  },
  round() {
    [50, 57, 62, 66].forEach((m, i) => this.tone({ f: hz(m), d: 0.5, v: 0.12, type: 'sawtooth', lp: 1400, at: 0.15 + i * 0.08, wet: 0.4 }));
    this.tone({ f: 90, f2: 45, d: 0.3, v: 0.4, at: 0.15 });
  },
  boss() {
    [38, 39, 45].forEach((m) => this.tone({ f: hz(m), d: 1.7, v: 0.15, type: 'sawtooth', lp: 500, lp2: 1500, a: 0.1, wet: 0.6 }));
    [0, 0.32, 0.64].forEach((t) => this.tone({ f: 88, f2: 34, d: 0.3, v: 0.6, at: t }));
  },
  win() {
    [0, 4, 7, 12, 7, 12, 16].forEach((k, i) =>
      this.tone({ f: hz(65 + k), d: i === 6 ? 0.8 : 0.16, v: 0.11, type: 'square', lp: 2700, at: i * 0.09, wet: 0.4 }),
    );
  },
  fail() {
    [57, 56, 55, 50].forEach((m, i) =>
      this.tone({ f: hz(m), d: i === 3 ? 0.9 : 0.22, v: 0.15, type: 'sawtooth', lp: 1000, at: i * 0.19, vib: i === 3 ? 5 : 0 }),
    );
  },
  gameover() {
    this.tone({ f: 220, f2: 40, d: 2, v: 0.3, type: 'sawtooth', lp: 900, lp2: 150 });
    this.tone({ f: 60, f2: 28, d: 1.8, v: 0.6 });
    [57, 53, 50, 45].forEach((m, i) => this.tone({ f: hz(m), d: 0.9, v: 0.1, type: 'triangle', at: 0.3 + i * 0.28, wet: 0.7 }));
  },
  discover() {
    [0, 4, 9, 14, 16, 21].forEach((k, i) => this.tone({ f: hz(67 + k), d: 0.7, v: 0.08, at: i * 0.075, type: 'triangle', wet: 0.8 }));
  },
  swirl() {
    this.noise({ f: 200, f2: 1100, d: 1.1, v: 0.42, q: 1.1, a: 0.4, pan: -0.3 });
    this.noise({ f: 900, f2: 180, d: 1.2, v: 0.3, q: 1.1, a: 0.5, at: 0.35, pan: 0.3 });
  },
  pop() {
    this.tone({ f: 380, f2: 1100, d: 0.07, v: 0.17 });
    this.noise({ f: 3000, d: 0.02, v: 0.14, at: 0.05 });
  },
  // Riemann talks: one syllable per word, pitched like a small wise blob
  voice(seed = 0) {
    const f = [196, 220, 247, 262, 294, 233][seed % 6] * (1 + (Math.random() - 0.5) * 0.06);
    this.tone({ f, f2: f * (0.86 + Math.random() * 0.35), d: 0.075, v: 0.15, type: 'square', lp: 1150 });
    this.tone({ f: f * 2.4, d: 0.035, v: 0.035, type: 'triangle' });
  },
};

/* =====================================================================
   MATH ENGINE
   One expression language is shared by enemies, the FTOC calculator and
   the on-screen maths:   text -> syntax tree -> { number, HTML, derivative }
   ===================================================================== */

// ---------- number formatting ----------
function toFraction(x, maxDen = 12) {
  // -> [n, d] or null
  for (let d = 1; d <= maxDen; d++) {
    const n = x * d;
    if (Math.abs(n - Math.round(n)) < 1e-6 * d) return [Math.round(n), d];
  }
  return null;
}
function toMixed(num) {
  if (num === undefined || num === null || isNaN(num)) return 'undefined';
  if (!isFinite(num)) return '∞';
  const fr = toFraction(num);
  if (!fr) return num.toFixed(2);
  let [n, d] = fr;
  const sign = n < 0 ? '-' : '';
  n = Math.abs(n);
  if (n === 0) return '0';
  if (d === 1) return sign + n;
  const w = Math.floor(n / d),
    r = n - w * d;
  return w ? `${sign}${w} (${r}/${d})` : `${sign}(${r}/${d})`;
}

// ---------- tokenizer ----------
const FN_NAMES = [
  'arcsin',
  'arccos',
  'arctan',
  'asin',
  'acos',
  'atan',
  'sqrt',
  'log2',
  'log',
  'sin',
  'cos',
  'tan',
  'sec',
  'csc',
  'cot',
  'exp',
  'abs',
  'ln',
];
const FN_ALIAS = { asin: 'arcsin', acos: 'arccos', atan: 'arctan', '√': 'sqrt' };
function tokenize(src) {
  const s = src
    .replace(/\s+/g, '')
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/₂/g, '2')
    .replace(/\*\*/g, '^')
    .toLowerCase();
  const out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const raw = s.slice(i, j);
      if ((raw.match(/\./g) || []).length > 1 || raw === '.') throw `bad number "${raw}"`;
      out.push({ k: 'num', v: parseFloat(raw) });
      i = j;
      continue;
    }
    if ('+-*/^()'.includes(c)) {
      out.push({ k: c });
      i++;
      continue;
    }
    if (c === '√') {
      out.push({ k: 'fn', n: 'sqrt' });
      i++;
      continue;
    }
    if (c === 'π') {
      out.push({ k: 'const', n: 'π' });
      i++;
      continue;
    }
    const fn = FN_NAMES.find((n) => s.startsWith(n, i));
    if (fn) {
      out.push({ k: 'fn', n: FN_ALIAS[fn] || fn });
      i += fn.length;
      continue;
    }
    if (s.startsWith('pi', i)) {
      out.push({ k: 'const', n: 'π' });
      i += 2;
      continue;
    }
    if (c === 'x') {
      out.push({ k: 'x' });
      i++;
      continue;
    }
    if (c === 'e') {
      out.push({ k: 'const', n: 'e' });
      i++;
      continue;
    }
    throw `unexpected "${c}"`;
  }
  return out;
}

// ---------- parser ----------
const N = (v) => ({ t: 'n', v });
function parseAST(src) {
  const T = tokenize(src);
  if (!T.length) throw 'empty';
  let i = 0;
  const pk = () => (T[i] ? T[i].k : null);
  const primary = () => {
    const k = T[i];
    if (!k) throw 'unexpected end';
    if (k.k === 'num') {
      i++;
      return N(k.v);
    }
    if (k.k === 'x') {
      i++;
      return { t: 'x' };
    }
    if (k.k === 'const') {
      i++;
      return { t: 'c', n: k.n };
    }
    if (k.k === '(') {
      i++;
      const e = expr();
      if (pk() !== ')') throw 'missing )';
      i++;
      return e;
    }
    if (k.k === 'fn') {
      i++;
      let n = k.n,
        pw = null;
      if (pk() === '^') {
        i++;
        pw = pk() === '-' ? (i++, { t: 'neg', a: primary() }) : primary();
      } // sin^2(x), sin^-1(x)
      if (!T[i]) throw `${n} needs an input`;
      const arg = primary();
      if (pw && pw.t === 'neg' && pw.a.v === 1 && ['sin', 'cos', 'tan'].includes(n)) return { t: 'f', n: 'arc' + n, a: arg };
      const f = { t: 'f', n, a: arg };
      return pw ? { t: '^', a: f, b: pw } : f;
    }
    throw `unexpected "${k.k}"`;
  };
  const power = () => {
    const b = primary();
    if (pk() === '^') {
      i++;
      return { t: '^', a: b, b: unary() };
    }
    return b;
  };
  const unary = () => {
    if (pk() === '-') {
      i++;
      return { t: 'neg', a: unary() };
    }
    if (pk() === '+') {
      i++;
      return unary();
    }
    return power();
  };
  const term = () => {
    let l = unary();
    for (;;) {
      const k = pk();
      if (k === '*' || k === '/') {
        i++;
        l = { t: k, a: l, b: unary() };
      } else if (k && ['num', 'x', 'const', 'fn', '('].includes(k)) l = { t: '*', a: l, b: power() };
      else return l;
    }
  };
  const expr = () => {
    let l = term();
    while (pk() === '+' || pk() === '-') {
      const k = T[i++].k;
      l = { t: k, a: l, b: term() };
    }
    return l;
  };
  const r = expr();
  if (i < T.length) throw T[i].k === ')' ? 'extra )' : `unexpected "${T[i].k}"`;
  return r;
}

// ---------- evaluation (compiled to closures) ----------
const FN_EVAL = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  sec: (x) => 1 / Math.cos(x),
  csc: (x) => 1 / Math.sin(x),
  cot: (x) => 1 / Math.tan(x),
  arcsin: Math.asin,
  arccos: Math.acos,
  arctan: Math.atan,
  ln: (x) => (x <= 0 ? NaN : Math.log(x)),
  log: (x) => (x <= 0 ? NaN : Math.log10(x)),
  log2: (x) => (x <= 0 ? NaN : Math.log2(x)),
  sqrt: Math.sqrt,
  exp: Math.exp,
  abs: Math.abs,
};
function compile(e) {
  switch (e.t) {
    case 'n':
      return () => e.v;
    case 'x':
      return (x) => x;
    case 'c': {
      const v = e.n === 'π' ? Math.PI : Math.E;
      return () => v;
    }
    case 'neg': {
      const a = compile(e.a);
      return (x) => -a(x);
    }
    case 'f': {
      const a = compile(e.a),
        f = FN_EVAL[e.n];
      return (x) => f(a(x));
    }
  }
  const a = compile(e.a),
    b = compile(e.b);
  switch (e.t) {
    case '+':
      return (x) => a(x) + b(x);
    case '-':
      return (x) => a(x) - b(x);
    case '*':
      return (x) => a(x) * b(x);
    case '/':
      return (x) => a(x) / b(x);
    case '^':
      return (x) => Math.pow(a(x), b(x));
  }
  throw 'bad tree';
}
const parseExpr = (src) => compile(parseAST(src));

// ---------- symbolic derivative (used to prove F' = f for every enemy) ----------
const hasX = (e) => e.t === 'x' || (e.a && hasX(e.a)) || (e.b && hasX(e.b)) || false;
function diff(e) {
  const m = (a, b) => ({ t: '*', a, b }),
    d = (a, b) => ({ t: '/', a, b }),
    F = (n, a) => ({ t: 'f', n, a }),
    p = (a, b) => ({ t: '^', a, b });
  if (!hasX(e)) return N(0);
  switch (e.t) {
    case 'x':
      return N(1);
    case 'neg':
      return { t: 'neg', a: diff(e.a) };
    case '+':
    case '-':
      return { t: e.t, a: diff(e.a), b: diff(e.b) };
    case '*':
      return { t: '+', a: m(diff(e.a), e.b), b: m(e.a, diff(e.b)) };
    case '/':
      return d({ t: '-', a: m(diff(e.a), e.b), b: m(e.a, diff(e.b)) }, p(e.b, N(2)));
    case '^':
      if (!hasX(e.b)) return m(m(e.b, p(e.a, { t: '-', a: e.b, b: N(1) })), diff(e.a));
      if (!hasX(e.a)) return m(m(e, F('ln', e.a)), diff(e.b));
      return m(e, { t: '+', a: m(diff(e.b), F('ln', e.a)), b: d(m(e.b, diff(e.a)), e.a) });
    case 'f': {
      const u = e.a,
        du = diff(u),
        one = N(1),
        sq = p(u, N(2));
      const o = {
        sin: () => F('cos', u),
        cos: () => ({ t: 'neg', a: F('sin', u) }),
        tan: () => p(F('sec', u), N(2)),
        sec: () => m(F('sec', u), F('tan', u)),
        csc: () => ({ t: 'neg', a: m(F('csc', u), F('cot', u)) }),
        cot: () => ({ t: 'neg', a: p(F('csc', u), N(2)) }),
        arcsin: () => d(one, F('sqrt', { t: '-', a: one, b: sq })),
        arccos: () => ({ t: 'neg', a: d(one, F('sqrt', { t: '-', a: one, b: sq })) }),
        arctan: () => d(one, { t: '+', a: one, b: sq }),
        ln: () => d(one, u),
        log: () => d(one, m(u, F('ln', N(10)))),
        log2: () => d(one, m(u, F('ln', N(2)))),
        sqrt: () => d(one, m(N(2), F('sqrt', u))),
        exp: () => F('exp', u),
        abs: () => d(u, F('abs', u)),
      }[e.n];
      return m(o(), du);
    }
  }
}

// ---------- pretty printer ----------
const FN_HTML = { arcsin: 'arcsin', arccos: 'arccos', arctan: 'arctan', log2: 'log<sub>2</sub>', log: 'log', ln: 'ln' };
const fnName = (n) => `<span class="fnm">${FN_HTML[n] || n}</span>`;
function leadsWithDigit(e) {
  return e.t === 'n' || ((e.t === '*' || e.t === '/' || e.t === '^') && leadsWithDigit(e.a));
}
function astHTML(e, inline = false) {
  const h = (n, il = inline) => astHTML(n, il),
    par = (s) => `(${s})`;
  const isSum = (n) => n.t === '+' || n.t === '-' || n.t === 'neg';
  switch (e.t) {
    case 'n': {
      const fr = toFraction(e.v);
      return fr && fr[1] === 1 ? String(fr[0]) : String(e.v);
    }
    case 'x':
      return 'x';
    case 'c':
      return `<span class="cst">${e.n}</span>`;
    case 'neg':
      return '−' + (isSum(e.a) ? par(h(e.a)) : h(e.a));
    case '+':
      return `${h(e.a)} + ${h(e.b)}`;
    case '-':
      return `${h(e.a)} − ${isSum(e.b) ? par(h(e.b)) : h(e.b)}`;
    case '*': {
      const l = isSum(e.a) && e.a.t !== 'neg' ? par(h(e.a)) : h(e.a),
        r = isSum(e.b) ? par(h(e.b)) : h(e.b);
      const sp =
        e.b.t === 'f' ||
        (e.b.t === '^' && e.b.a.t === 'f') ||
        e.a.t === 'f' ||
        (e.a.t === '^' && e.a.a.t === 'f') ||
        (e.a.t === '*' && (e.a.b.t === 'f' || (e.a.b.t === '^' && e.a.b.a.t === 'f')));
      return leadsWithDigit(e.b) && !(e.b.t === '/' && !inline) ? `${l}·${r}` : l + (sp ? '&thinsp;' : '') + r;
    }
    case '/':
      if (!inline) return `<span class="frac"><span>${h(e.a, true)}</span><span>${h(e.b, true)}</span></span>`;
      return `${isSum(e.a) && e.a.t !== 'neg' ? par(h(e.a)) : h(e.a)}/${['+', '-', 'neg', '*', '/'].includes(e.b.t) ? par(h(e.b)) : h(e.b)}`;
    case '^': {
      const ex = `<sup>${h(e.b, true)}</sup>`;
      if (e.a.t === 'f' && e.a.n !== 'sqrt' && e.a.n !== 'abs') return `${fnName(e.a.n)}${ex}${fnArg(e.a)}`;
      const atom = ['x', 'c', 'n'].includes(e.a.t);
      return (atom ? h(e.a) : par(h(e.a, true))) + ex;
    }
    case 'f':
      if (e.n === 'sqrt') return `<span class="rad">√<span class="rb">${h(e.a, true)}</span></span>`;
      if (e.n === 'abs') return `|${h(e.a, true)}|`;
      return fnName(e.n) + fnArg(e);
  }
  return '?';
}
function fnArg(f) {
  return ['n', 'x', 'c'].includes(f.a.t) && ['ln', 'log', 'log2'].includes(f.n) ? '&thinsp;' + astHTML(f.a, true) : `(${astHTML(f.a, true)})`;
}

// pretty-print raw (possibly unfinished) calculator input; `caret` is a marker character placed in the source
const CARET = '\u0001';
function prettyExpr(src) {
  let out = '',
    i = 0;
  const s = src.replace(/&/g, '').replace(/</g, '');
  const supEnd = (j) => {
    // where does the exponent starting at j end?
    let k = j;
    if (s[k] === CARET) k++;
    if (s[k] === '-') k++;
    if (s[k] === '(') {
      let d = 0;
      for (; k < s.length; k++) {
        if (s[k] === '(') d++;
        if (s[k] === ')' && --d === 0) return k + 1;
      }
      return s.length;
    }
    if (s[k] === undefined) return k;
    if (/[0-9.]/.test(s[k])) {
      while (k < s.length && /[0-9.\u0001]/.test(s[k])) k++;
      if (s[k - 1] === CARET) k--;
      return k;
    }
    return k + 1;
  };
  while (i < s.length) {
    if (s[i] === '^') {
      const e = supEnd(i + 1);
      let body = s.slice(i + 1, e);
      const inner = body.replace(CARET, '');
      if (/^\(.*\)$/.test(inner) && !body.includes(CARET)) body = body.slice(1, -1);
      out += `<sup>${body ? prettyExpr(body) : '<span class="hole"></span>'}</sup>`;
      i = e;
      continue;
    }
    const fn = FN_NAMES.find((n) => s.startsWith(n, i));
    if (fn) {
      out += fn === 'sqrt' ? '√' : fnName(FN_ALIAS[fn] || fn);
      i += fn.length;
      continue;
    }
    if (s.startsWith('pi', i)) {
      out += 'π';
      i += 2;
      continue;
    }
    const c = s[i++];
    out += c === '*' ? '·' : c === '-' ? '−' : c === CARET ? '<span class="cur"></span>' : c === '/' ? '<span class="dv">/</span>' : c;
  }
  return out;
}

// ---------- an enemy's function: f, its antiderivative F and the clean card values ----------
const ALL_VALUES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
class CalcFn {
  constructor({ f, F, dom = ALL_VALUES, tier = 1, tech = 'Power rule', time = 1, kind = '', big = 1 }) {
    this.src = f;
    this.Fsrc = F;
    this.dom = dom;
    this.tier = tier;
    this.tech = tech;
    this.time = time;
    this.kind = kind;
    this.big = big;
    this.ast = parseAST(f);
    this.Fast = parseAST(F);
    this._f = compile(this.ast);
    this._F = compile(this.Fast);
    this.vals = Array(10).fill(null);
    dom.forEach((v) => {
      const y = this._F(v),
        r = Math.round(y * 12) / 12;
      if (Math.abs(y - r) < 1e-6) this.vals[v] = r;
    });
  }
  withDom(dom) {
    return new CalcFn({ f: this.src, F: this.Fsrc, dom, tier: this.tier, tech: this.tech, time: this.time, kind: this.kind, big: this.big });
  }
  evaluate(x) {
    return this._f(x);
  }
  anti(x) {
    const v = this.vals[x];
    return v === null || v === undefined ? this._F(x) : v;
  }
  area(a, b) {
    return this.anti(b) - this.anti(a);
  }
  toDisplay() {
    return astHTML(this.ast);
  }
  antiDisplay() {
    return astHTML(this.Fast);
  }
  // engine self-check: clean values, f never negative on the playable range, and F' = f
  verify() {
    if (this.dom.some((v) => this.vals[v] === null)) return 'irrational value';
    if (
      this.dom.some((v) => {
        const fr = toFraction(this.vals[v] - this.vals[this.dom[0]], 12);
        return !fr || fr[1] > 4;
      })
    )
      return 'ugly fraction';
    const lo = this.dom[0],
      hi = this.dom[this.dom.length - 1],
      dF = compile(diff(this.Fast));
    for (let k = 1; k < 60; k++) {
      const x = lo + ((hi - lo) * (k + 0.137)) / 60.3,
        y = this._f(x),
        z = dF(x);
      if (!isFinite(y) || y < -1e-9) return `f(${x.toFixed(2)}) = ${y}`;
      if (Math.abs(y - z) > 1e-6 * Math.max(1, Math.abs(y))) return `F' != f at ${x.toFixed(2)} (${z} vs ${y})`;
    }
    return null;
  }
}

// a function the player drew: straight lines between the heights chosen at x = 0..9, so every area is exact
class SketchFn {
  constructor(heights, like) {
    this.sketch = true;
    this.heights = [...heights];
    this.dom = ALL_VALUES;
    this.tier = like.tier;
    this.tech = 'Ansatz';
    this.time = like.time;
    this.kind = like.kind;
    this.big = like.big;
    this.src = 'sketch ' + heights.join(' ');
    this.Fsrc = 'the area under your sketch';
    this.vals = [0];
    for (let i = 1; i < heights.length; i++) this.vals[i] = this.vals[i - 1] + (heights[i - 1] + heights[i]) / 2;
  }
  withDom() {
    return this;
  }
  evaluate(x) {
    const n = this.heights.length - 1,
      u = Math.max(0, Math.min(n, x)),
      i = Math.min(n - 1, Math.floor(u));
    return this.heights[i] + (this.heights[i + 1] - this.heights[i]) * (u - i);
  }
  anti(x) {
    return this.vals[x];
  }
  area(a, b) {
    return Math.round((this.anti(b) - this.anti(a)) * 12) / 12;
  }
  toDisplay() {
    return 'your sketch';
  }
  antiDisplay() {
    return 'area under your sketch';
  }
}

// ---------- perfect-kill solver ----------
// Finds attacks (a<b card pairs, no card used twice) whose areas add to exactly remHP. It works on card values,
// so duplicates are interchangeable, and only with clean values. minHit = armor threshold.
// `forms` is the list of functions the enemy will have, in order. A normal enemy has one form and the order of the
// attacks does not matter; a Transformer uses forms[0] for the next attack, forms[1] for the one after, and so on.
function solvePerfect(cards, forms, remHP, minHit = 0) {
  if (!Array.isArray(forms)) forms = [forms];
  const U = 12,
    J = 10,
    target = Math.round(remHP * U),
    n = forms.length,
    fixed = n === 1;
  if (target <= 0 || Math.abs(remHP * U - target) > 0.05) return null;
  const counts = Array(11).fill(0);
  cards.forEach((c) => {
    if (c.isJoker) counts[J]++;
    else if (c.value >= 0 && c.value <= 9) counts[c.value]++;
  });
  const tables = forms.map((fn) => {
    const t = [];
    fn.dom.forEach((a) =>
      fn.dom.forEach((b) => {
        if (a >= b) return;
        const d = Math.round(fn.area(a, b) * U);
        if (d > 0 && d >= minHit * U - 1e-6) t.push([a, b, d]);
      }),
    );
    return t.sort((p, q) => q[2] - p[2]);
  });
  const dead = new Set();
  let budget = 60000;
  const dfs = (rem, i, k0) => {
    if (rem === 0) return [];
    if (--budget < 0) return null;
    const key = counts.join(',') + '|' + rem + '|' + (i % n) + '|' + k0;
    if (dead.has(key)) return null;
    const pairs = tables[i % n];
    for (let k = k0; k < pairs.length; k++) {
      const [a, b, d] = pairs[k];
      if (d > rem) continue;
      const used = [];
      let ok = true;
      for (const v of [a, b]) {
        if (counts[v] > 0) {
          counts[v]--;
          used.push(v);
        } else if (counts[J] > 0) {
          counts[J]--;
          used.push(J);
        } else {
          ok = false;
          break;
        }
      }
      if (ok) {
        const r = dfs(rem - d, i + 1, fixed ? k : 0);
        if (r) {
          used.forEach((u) => counts[u]++);
          return [{ a, b, dmg: d / U, jokerA: used[0] === J, jokerB: used[1] === J }, ...r];
        }
      }
      used.forEach((u) => counts[u]++);
    }
    dead.add(key);
    return null;
  };
  return dfs(target, 0, 0);
}
// the most damage a set of cards can do in total (pair the smallest F values with the largest)
function maxDamage(cards, fn) {
  const v = cards
      .filter((c) => !c.isJoker)
      .map((c) => fn.anti(c.value))
      .sort((x, y) => x - y),
    h = Math.floor(v.length / 2);
  let s = 0;
  for (let i = 0; i < h; i++) s += v[v.length - 1 - i] - v[i];
  return s;
}

/* =====================================================================
   RANDOM FUNCTIONS
   Tiers 1-4 (power rule, trig, exponentials, logs): random terms are rolled first and a rule-based
   symbolic integrator then finds the antiderivative.
   Tiers 5-7 (u-sub, parts, partial fractions, trig sub): each method has an open-ended generator that
   runs the technique in reverse on random ingredients, because a random product or quotient usually has
   no antiderivative that can be written down at all.
   In every case the engine then looks for the card values where F is a clean rational number.
   ===================================================================== */
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const int = (lo, hi) => lo + rnd(hi - lo + 1);
const chance = (p) => Math.random() < p;
function pickWeighted(list, w = (o) => o.w) {
  let t = list.reduce((s, o) => s + w(o), 0),
    r = Math.random() * t;
  for (const o of list) {
    r -= w(o);
    if (r <= 0) return o;
  }
  return list[list.length - 1];
}

const TECH = {
  power: 'Power rule',
  trig: 'Trig',
  exp: 'Exponential',
  log: 'Logarithm',
  usub: 'U-substitution',
  ident: 'Trig identity',
  ibp: 'By parts',
  pf: 'Partial fractions',
  tsub: 'Trig substitution',
};
const TIER_NAME = [
  '',
  'Lines',
  'Quadratics',
  'Powers and roots',
  'Trig, logs, exponentials',
  'U-substitution',
  'Integration by parts',
  'Trig sub & partial fractions',
];

// ---------- exact coefficients:  n/d · π^pi · ln(lb)^lp ----------
const C = (n, d = 1, pi = 0, lb = 2, lp = 0) => {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g, pi, lb, lp };
};
const cMul = (a, b) => C(a.n * b.n, a.d * b.d, a.pi + b.pi, a.lp ? a.lb : b.lb, a.lp + b.lp);
// write  coef · num[...] / den[...]  as an expression string
function mono(c, num = [], den = []) {
  if (c.n === 0) return '0';
  const pw = (s, k) => (k === 1 ? s : `${s}^${k}`),
    sign = c.n < 0 ? '-' : '',
    n = Math.abs(c.n);
  num = num.filter(Boolean);
  den = den.filter(Boolean);
  const N1 = [],
    D1 = [];
  if (c.pi > 0) N1.push(pw('pi', c.pi));
  if (c.lp > 0) N1.push(pw(`ln(${c.lb})`, c.lp));
  if (c.d > 1) D1.push(`${c.d}`);
  if (c.pi < 0) D1.push(pw('pi', -c.pi));
  if (c.lp < 0) D1.push(pw(`ln(${c.lb})`, -c.lp));
  const join = (a) => a.join(' * ');
  if (den.length || (c.lp < 0 && num.length)) {
    const top = [...(n !== 1 || !(N1.length + num.length) ? [`${n}`] : []), ...N1, ...num],
      bottom = [...D1.filter((x) => /^\d+$/.test(x)), ...den, ...D1.filter((x) => !/^\d+$/.test(x))];
    return `${sign}${top.length > 1 ? `(${join(top)})` : top[0]}/${bottom.length > 1 ? `(${join(bottom)})` : bottom[0]}`;
  }
  const top = [...(n !== 1 || !(N1.length + (D1.length ? 0 : num.length)) ? [`${n}`] : []), ...N1];
  const k = D1.length ? `${top.length > 1 ? join(top) : top[0]}/${D1.length > 1 ? `(${join(D1)})` : D1[0]}` : join(top);
  return sign + (k && num.length ? `${k} * ${join(num)}` : k || join(num));
}
const addUp = (parts) =>
  parts
    .filter((p) => p && p !== '0')
    .join('+')
    .replace(/\+-/g, '-') || '0';

// ---------- terms and the integrator ----------
// a term is {c: coefficient, k: kind, ...}:  pow x^(p/q) · sin, cos, sec2, tan of (wn·π·x/wd) · exp b^x · rec 1/(x+h) · log ln(x+h)
const T = {
  pow: (c, p, q = 1) => ({ c, k: 'pow', p, q }),
  wave: (c, k, wn, wd) => ({ c, k, wn, wd }),
  exp: (c, b) => ({ c, k: 'exp', b }),
  rec: (c, h) => ({ c, k: 'rec', h }),
};
const shifted = (h) => (h ? `(x+${h})` : 'x');
const wave = (fn, wn, wd) => `${fn}(${wn === 1 ? '' : wn}pi x${wd === 1 ? '' : '/' + wd})`;
function termStr(t) {
  switch (t.k) {
    case 'pow': {
      const { p, q } = t;
      if (p === 0) return mono(t.c);
      if (q === 1 && p < 0 && !t.expo) return mono(t.c, [], [p === -1 ? 'x' : `x^${-p}`]);
      if (q === 2 && !t.expo) {
        if (p === 1) return mono(t.c, ['sqrt(x)']);
        if (p === -1) return mono(t.c, [], ['sqrt(x)']);
      }
      return mono(t.c, [q === 1 ? (p === 1 ? 'x' : p < 0 ? `x^(${p})` : `x^${p}`) : `x^(${p}/${q})`]);
    }
    case 'sin':
    case 'cos':
    case 'tan':
      return mono(t.c, [wave(t.k, t.wn, t.wd)]);
    case 'sec2':
      return mono(t.c, [`${wave('sec', t.wn, t.wd)}^2`]);
    case 'exp':
      return mono(t.c, [`${t.b}^x`]);
    case 'rec':
      return mono(t.c, [], [shifted(t.h)]);
    case 'log':
      return mono(t.c, [`ln(${t.h ? 'x+' + t.h : 'x'})`]);
  }
}
// the integration rules
function integrateTerm(t) {
  const overW = (c) => cMul(c, C(t.wd, t.wn, -1)); // divide by the inner slope wn·π/wd
  switch (t.k) {
    case 'pow':
      return t.p === -t.q ? { c: t.c, k: 'log', h: 0 } : { ...t, c: cMul(t.c, C(t.q, t.p + t.q)), p: t.p + t.q }; // x^n -> x^(n+1)/(n+1)
    case 'sin':
      return { ...t, k: 'cos', c: cMul(overW(t.c), C(-1)) };
    case 'cos':
      return { ...t, k: 'sin', c: overW(t.c) };
    case 'sec2':
      return { ...t, k: 'tan', c: overW(t.c) };
    case 'exp':
      return { ...t, c: cMul(t.c, C(1, 1, 0, t.b, -1)) }; // b^x -> b^x / ln b
    case 'rec':
      return { c: t.c, k: 'log', h: t.h }; // 1/(x+h) -> ln(x+h)
  }
  throw 'no rule for ' + t.k;
}
const sumStr = (terms) => addUp(terms.map(termStr));

// ---------- clean card values ----------
// Which of 0-9 give a rational F with a friendly denominator, on a stretch where f is defined and never negative?
function cleanDom(f, F, from = ALL_VALUES) {
  const den = (v) => {
    const y = F(v);
    if (!isFinite(y) || Math.abs(y) > 1e6 || !isFinite(f(v))) return 0;
    const fr = toFraction(y, 4);
    return fr ? fr[1] : 0;
  };
  const all = from.map((v) => [v, den(v)]).filter((p) => p[1]);
  const groups = [all.filter((p) => p[1] !== 3), all.filter((p) => p[1] === 1 || p[1] === 3)].map((g) => g.map((p) => p[0])); // halves/quarters or thirds, never mixed
  const good = (a, b) => {
    for (let k = 0; k <= 24; k++) {
      const x = a + (b - a) * (k === 0 ? 0.004 : k === 24 ? 0.996 : k / 24),
        y = f(x);
      if (!isFinite(y) || y < -1e-9) return false;
    }
    return F(b) - F(a) > 1e-6;
  };
  let best = [];
  groups.forEach((g) => {
    let run = [];
    g.forEach((v) => {
      if (run.length && !good(run[run.length - 1], v)) {
        if (run.length > best.length) best = run;
        run = [];
      }
      run.push(v);
    });
    if (run.length > best.length) best = run;
  });
  return best;
}

// ---------- tiers 1-4: roll random terms, integrate them ----------
const roll = {
  // random polynomial, highest power `deg`. Coefficients lean towards ones whose integral is clean.
  poly(deg, { fill = 0.7, neg = 0.3, max = 6 } = {}) {
    const out = [];
    for (let p = deg; p >= 1; p--) {
      if (p < deg && !chance(fill)) continue;
      const step = p + 1,
        lead = p === deg;
      let k = chance(p > 1 ? 0.72 : 0.45)
        ? step * int(1, Math.max(1, Math.floor((lead && deg > 3 ? 1.6 * step : max) / step)))
        : int(1, lead && deg > 3 ? 4 : max);
      if (chance(0.12) && k % 2) k = [k, 2];
      else k = [k, 1];
      out.push(T.pow(C((!lead && chance(neg) ? -1 : 1) * k[0], k[1]), p));
    }
    return out;
  },
  trigTerm(
    widths = [
      [1, 1],
      [1, 2],
      [1, 3],
      [1, 6],
      [2, 1],
      [2, 3],
      [1, 4],
      [3, 2],
    ],
  ) {
    const [wn, wd] = pick(widths),
      amp = pick([1, 1, 2, 2, 3, 4, 5, 6]); // amplitude of F; f carries amp·w·π
    return T.wave(C((chance(0.3) ? -1 : 1) * amp * wn, wd, 1), pick(['sin', 'cos']), wn, wd);
  },
};
// add the constant term that keeps f above zero on the playable range (plus a random bit)
function lift(terms, hi = 9, lo = 0, most = 30) {
  const f = parseExpr(sumStr(terms));
  let m = Infinity;
  for (let x = lo; x <= hi + 1e-9; x += 0.05) {
    const y = f(x);
    if (isFinite(y)) m = Math.min(m, y);
  }
  const c = (m < 0 ? Math.ceil(-m) : 0) + (chance(0.75) || m < 0.5 ? int(m < 0.5 ? 1 : 0, 6) : 0);
  if (c > most) return null;
  return c ? [...terms, T.pow(C(c), 0)] : terms;
}
const mix = (...tags) => [...new Set(tags)].map((t) => TECH[t]).join(' + ');

const GENS = [
  // ---- tier 1 ----
  {
    id: 'line',
    tier: 1,
    w: 5,
    roll: () => lift(chance(0.2) ? [T.pow(C(-int(1, 3)), 1)] : [T.pow(C(int(1, 6), chance(0.12) ? 2 : 1), 1)]),
    tags: ['power'],
  },
  { id: 'flat', tier: 1, w: 0.6, roll: () => [T.pow(C(int(2, 8)), 0)], tags: ['power'] },
  // ---- tier 2 ----
  { id: 'quadratic', tier: 2, w: 5, roll: () => lift(roll.poly(2, { neg: 0.45 }), pick([5, 6, 9]), 0, 24), tags: ['power'] },
  {
    id: 'hill',
    tier: 2,
    w: 1,
    roll: () => {
      const k = int(4, 9),
        a = pick([1, 1, 2]);
      return [T.pow(C(a * k), 1), T.pow(C(-a), 2), ...(chance(0.5) ? [T.pow(C(int(1, 5)), 0)] : [])];
    },
    tags: ['power'],
  }, // a·x(k - x) + c
  // ---- tier 3 ----
  { id: 'cubic', tier: 3, w: 3, big: 1.6, roll: () => lift(roll.poly(3, { neg: 0.45 }), pick([4, 5, 6])), tags: ['power'], time: 1.1 },
  { id: 'quartic', tier: 3, w: 2.2, big: 4, roll: () => lift(roll.poly(4, { neg: 0.5, fill: 0.6 }), pick([3, 4])), tags: ['power'], time: 1.25 },
  { id: 'quintic', tier: 3, w: 1.6, big: 9, roll: () => lift(roll.poly(5, { neg: 0.5, fill: 0.5 }), pick([2, 3, 3])), tags: ['power'], time: 1.4 },
  {
    id: 'negpower',
    tier: 3,
    w: 2.4,
    roll: () => {
      const n = pick([2, 2, 2, 3]),
        k = (n - 1) * pick([12, 18, 24, 30, 36, 48, 60, 72]),
        e = chance(0.4);
      return [
        { ...T.pow(C(k), -n), expo: e },
        ...roll.poly(1, { max: 3 }).filter(() => chance(0.4)),
        ...(chance(0.7) ? [T.pow(C(int(1, 6)), 0)] : []),
      ];
    },
    tags: ['power'],
  },
  {
    id: 'roots',
    tier: 3,
    w: 2.6,
    roll: () => {
      const kind = pick(['half', 'half', 'half', 'mhalf', 'three', 'cbrt', 'cbrt2']),
        k = int(1, 3),
        e = chance(0.35);
      const r = {
        half: () => T.pow(C(3 * k, chance(0.4) ? 2 : 1), 1, 2),
        mhalf: () => T.pow(C(int(2, 12)), -1, 2),
        three: () => T.pow(C(5 * k, 2), 3, 2),
        cbrt: () => T.pow(C(4 * k), 1, 3),
        cbrt2: () => T.pow(C(5 * k, 3), 2, 3),
      }[kind]();
      r.expo = e;
      return [r, ...(chance(0.4) ? [T.pow(C(int(1, 3) * (chance(0.5) ? 2 : 1)), 1)] : []), ...(chance(0.75) ? [T.pow(C(int(1, 6)), 0)] : [])];
    },
    tags: ['power'],
  },
  // ---- tier 4 ----
  { id: 'wave', tier: 4, w: 3, roll: () => lift([roll.trigTerm()]), tags: ['trig'] },
  {
    id: 'polywave',
    tier: 4,
    w: 5,
    big: 1.4,
    roll: () => {
      const p = roll.poly(pick([1, 1, 2, 2, 3]), { max: 3, neg: 0.35 }),
        w = [roll.trigTerm()];
      return lift(chance(0.6) ? [...p, ...w] : [...w, ...p], pick([5, 6, 8, 9]));
    },
    tags: ['power', 'trig'],
    time: 1.15,
  },
  {
    id: 'twowaves',
    tier: 4,
    w: 2,
    roll: () =>
      lift([
        roll.trigTerm(),
        roll.trigTerm([
          [1, 1],
          [1, 2],
          [2, 1],
        ]),
        ...(chance(0.4) ? [T.pow(C(int(1, 3)), 1)] : []),
      ]),
    tags: ['trig'],
    time: 1.2,
  },
  {
    id: 'arch',
    tier: 4,
    w: 1.6,
    roll: () => [
      T.wave(C(6 * int(2, 7), pick([6, 6, 4, 3]), 1), pick(['sin', 'sin', 'cos']), 1, pick([6, 6, 6, 9])),
      ...(chance(0.35) ? [T.pow(C(int(1, 5)), 0)] : []),
    ],
    tags: ['trig'],
  },
  {
    id: 'secant',
    tier: 4,
    w: 1,
    roll: () => {
      const wd = pick([4, 12, 12]);
      return [
        T.wave(C(int(2, 5) * 4, wd, 1), 'sec2', 1, wd),
        ...(chance(0.7) ? [T.pow(C(int(1, 6)), 0)] : []),
        ...(chance(0.3) ? [T.pow(C(2), 1)] : []),
      ];
    },
    tags: ['trig'],
  },
  {
    id: 'growth',
    tier: 4,
    w: 2.4,
    roll: () => {
      const b = pick([2, 2, 2, 3]);
      return lift([T.exp(C(int(1, 4), 1, 0, b, 1), b), ...(chance(0.6) ? roll.poly(pick([1, 1, 2]), { max: 3, neg: 0.4 }) : [])], b === 2 ? 5 : 3);
    },
    tags: ['exp'],
    time: 1.1,
  },
  {
    id: 'recip',
    tier: 4,
    w: 2.6,
    roll: () => {
      const b = pick([2, 2, 2, 3]),
        h = pick(b === 3 ? [0, 0, 1, 2] : [0, 0, 1, 2, 3]);
      return [
        T.rec(C(int(4, 14), 1, 0, b, -1), h),
        ...(chance(0.45) ? roll.poly(1, { max: 3, neg: 0 }) : []),
        ...(chance(0.5) ? [T.pow(C(int(1, 5)), 0)] : []),
      ];
    },
    tags: ['log'],
  },
];

// ---------- tiers 5-7: the technique in reverse ----------
// Each recipe returns {f(K), F(K)}: strings for an integer strength K. finish() finds the smallest K-step that is clean, then a K that fits the HP band.
const poly1 = (a, b) => addUp([a ? mono(C(a), ['x']) : '', b ? `${b}` : '']); // ax + b as a string
const wrap = (s) => (/^[\w.]+$/.test(s) || /^\w+\([^()]*\)$/.test(s) ? s : `(${s})`);

// inner functions u(x) with u' = c · num / den
const INNER = [
  {
    w: 4,
    make: () => {
      const a = pick([2, 3, 3, 4, 5, 6, 7, 8]),
        b = int(0, 6);
      return { u: poly1(a, b), c: C(a), num: [] };
    },
  },
  {
    w: 3,
    make: (free) => {
      const c = int(free ? 0 : 1, 9);
      return { u: c ? `x^2+${c}` : 'x^2', c: C(2), num: ['x'] };
    },
  },
  {
    w: 2,
    make: () => {
      const r = pick([5, 5, 10, 4, 6, 9]);
      return { u: `${r * r}-x^2`, c: C(-2), num: ['x'], down: true };
    },
  },
  {
    w: 2,
    make: () => {
      const b = int(1, 6),
        c = int(0, 6);
      return { u: addUp(['x^2', mono(C(b), ['x']), c ? `${c}` : '']), c: C(1), num: [`(2x+${b})`] };
    },
  },
  {
    w: 1.4,
    make: (free) => {
      const c = int(free ? 0 : 1, 9);
      return { u: c ? `x^3+${c}` : 'x^3', c: C(3), num: ['x^2'] };
    },
  },
  {
    w: 1.4,
    make: () => {
      const c = int(1, 4);
      return { u: `sqrt(x)+${c}`, c: C(1, 2), num: [], den: ['sqrt(x)'] };
    },
  },
];
const OUTER = {
  square: { w: 3, F: (K, u) => mono(K, [`${wrap(u)}^2`]), f: (K, u) => [cMul(K, C(2)), [wrap(u)], []] },
  cube: { w: 2, F: (K, u) => mono(K, [`${wrap(u)}^3`]), f: (K, u) => [cMul(K, C(3)), [`${wrap(u)}^2`], []] },
  fourth: { w: 0.6, F: (K, u) => mono(K, [`${wrap(u)}^4`]), f: (K, u) => [cMul(K, C(4)), [`${wrap(u)}^3`], []] },
  sqrt: { w: 4, F: (K, u) => mono(K, [`sqrt(${u})`]), f: (K, u) => [cMul(K, C(1, 2)), [], [`sqrt(${u})`]] },
  threehalf: { w: 3, F: (K, u) => mono(K, [`${wrap(u)}^(3/2)`]), f: (K, u) => [cMul(K, C(3, 2)), [`sqrt(${u})`], []] },
  recip: { w: 2.5, neg: true, F: (K, u) => mono(cMul(K, C(-1)), [], [wrap(u)]), f: (K, u) => [K, [], [`${wrap(u)}^2`]] },
  log2: { w: 3, F: (K, u) => mono(cMul(K, C(1, 1, 0, 2, -1)), [`ln(${u})`]), f: (K, u) => [cMul(K, C(1, 1, 0, 2, -1)), [], [wrap(u)]] },
  log3: { w: 1, F: (K, u) => mono(cMul(K, C(1, 1, 0, 3, -1)), [`ln(${u})`]), f: (K, u) => [cMul(K, C(1, 1, 0, 3, -1)), [], [wrap(u)]] },
  pow2: { w: 1, F: (K, u) => mono(K, [`2^(${u})`]), f: (K, u) => [cMul(K, C(1, 1, 0, 2, 1)), [`2^(${u})`], []] },
  cosine: { w: 2, F: (K, u) => mono(cMul(K, C(-1)), [`cos(pi*${wrap(u)}/2)`]), f: (K, u) => [cMul(K, C(1, 2, 1)), [`sin(pi*${wrap(u)}/2)`], []] },
};
const Kc = (K) => C(K);
const RECIPES = [
  // ---- tier 5: u-substitution ----
  {
    id: 'chain',
    tier: 5,
    w: 10,
    tech: 'usub',
    make() {
      const o = pickWeighted(Object.values(OUTER)),
        i = pickWeighted(INNER).make(o === OUTER.cosine || o === OUTER.pow2),
        s = i.down ? -1 : 1;
      return {
        F: (K) => o.F(C(s * K), i.u),
        f: (K) => {
          const [c, n, d] = o.f(C(s * K), i.u);
          return mono(cMul(c, i.c), [...i.num, ...n], [...(i.den || []), ...d]);
        },
      };
    },
  },
  {
    id: 'trigpower',
    tier: 5,
    w: 4,
    tech: 'usub',
    make() {
      // sin^n · cos and cos^n · sin
      const wd = pick([6, 6, 6, 4, 3, 2]),
        n = pick([2, 2, 3, 3, 4]),
        s = chance(0.5),
        a = s ? 'sin' : 'cos',
        b = s ? 'cos' : 'sin',
        A = wave(a, 1, wd),
        B = wave(b, 1, wd),
        sg = s ? 1 : -1;
      return { F: (K) => mono(C(sg * K), [`${A}^${n}`]), f: (K) => mono(C(n * K, wd, 1), [B, n === 2 ? A : `${A}^${n - 1}`]) };
    },
  },
  {
    id: 'tanpower',
    tier: 5,
    w: 2,
    tech: 'usub',
    make() {
      const n = pick([2, 2, 3, 4]),
        U = 'tan(pi x/12)',
        S = 'sec(pi x/12)^2';
      return { F: (K) => mono(C(K), [`${U}^${n}`]), f: (K) => mono(C(n * K, 12, 1), [n === 2 ? U : `${U}^${n - 1}`, S]) };
    },
  },
  {
    id: 'logtan',
    tier: 5,
    w: 1,
    tech: 'usub',
    make: () => ({ F: (K) => mono(C(-K, 1, 0, 2, -1), ['ln(cos(pi x/12))']), f: (K) => mono(C(K, 12, 1, 2, -1), ['tan(pi x/12)']) }),
  },
  {
    id: 'logpower',
    tier: 5,
    w: 3,
    tech: 'usub',
    make() {
      // ln^n(x) / x
      const b = pick([2, 2, 3]),
        n = pick([2, 2, 3]),
        h = pick(b === 3 ? [0, 0, 1] : [0, 0, 1, 2]),
        L = `ln(${h ? 'x+' + h : 'x'})`;
      return {
        F: (K) => mono(C(K, 1, 0, b, -n), [`${L}^${n}`]),
        f: (K) => mono(C(n * K, 1, 0, b, -n), [n === 2 ? L : `${L}^${n - 1}`], [shifted(h)]),
      };
    },
  },
  {
    id: 'exppower',
    tier: 5,
    w: 1.4,
    tech: 'usub',
    make() {
      // (2^x + c)^n · 2^x
      const c = int(1, 4),
        n = pick([2, 2, 3]),
        U = `(2^x+${c})`;
      return { F: (K) => mono(C(K), [`${U}^${n}`]), f: (K) => mono(C(n * K, 1, 0, 2, 1), ['2^x', n === 2 ? U : `${U}^${n - 1}`]) };
    },
  },
  {
    id: 'identity',
    tier: 5,
    w: 4,
    tech: 'ident',
    lin: true,
    make() {
      // sin^2 and cos^2 (power reduction)
      const s = chance(0.5),
        wd = pick([1, 2, 2]),
        A = wave(s ? 'sin' : 'cos', 1, wd),
        two = wd === 1 ? 'sin(2pi x)' : 'sin(pi x)',
        q = wd === 1 ? 2 : 1;
      return { F: (K) => addUp([mono(C(K), ['x']), mono(C(s ? -K : K, q, -1), [two])]), f: (K) => mono(C(2 * K), [`${A}^2`]) };
    },
  },
  // ---- tier 6: integration by parts ----
  {
    id: 'polyexp',
    tier: 6,
    w: 4,
    tech: 'ibp',
    make() {
      // p(x) · b^x
      const b = pick([2, 2, 2, 3]),
        h = int(0, 4),
        kind = pick(['lin', 'lin', 'lin2', 'sq', 'sqx']);
      const [p, dp] = {
          lin: [poly1(1, h), '1'],
          lin2: [poly1(pick([2, 3]), h + 1), null],
          sq: [h ? `x^2+${h}` : 'x^2', '2x'],
          sqx: [`x^2+${h ? h + 1 : ''}x`, `2x+${h + 1}`],
        }[kind],
        d = dp || p.match(/^\d/)[0];
      return { F: (K) => mono(C(K), [wrap(p), `${b}^x`]), f: (K) => mono(C(K), [`${b}^x`, `(${wrap(p)}*ln(${b})+${d})`]) };
    },
  },
  {
    id: 'polylog',
    tier: 6,
    w: 4,
    tech: 'ibp',
    lin: true,
    make() {
      // p(x) · ln x
      const b = pick([2, 2, 2, 3]),
        kind = pick(['x', 'x', 'x2', 'x2a', 'sh', 'x3']),
        a = int(1, 4);
      const [p, inner, h] = {
        x: ['x', 'ln(x)+1', 0],
        x2: ['x^2', 'x*(2ln(x)+1)', 0],
        x3: ['x^3', 'x^2*(3ln(x)+1)', 0],
        x2a: [`(x^2+${a + 1}x)`, `(2x+${a + 1})ln(x)+x+${a + 1}`, 0],
        sh: [`(x+${a})`, `ln(x+${a})+1`, a],
      }[kind];
      const L = `ln(${h ? 'x+' + h : 'x'})`,
        sum = /^(ln|\(2x)/.test(inner);
      return {
        F: (K) => mono(C(K, 1, 0, b, -1), [p, L]),
        f: (K) => mono(C(K, 1, 0, b, -1), sum ? [] : [inner], []) && `(${K === 1 ? '' : K + '*'}${sum ? `(${inner})` : inner})/ln(${b})`,
      };
    },
  },
  {
    id: 'polywaveparts',
    tier: 6,
    w: 5,
    tech: 'ibp',
    make() {
      // (ax + h) · π sin(πx), lifted by a polynomial so it never goes negative
      const a = pick([1, 1, 1, 2]),
        h = int(0, 4),
        kind = pick(['sin', 'cos', 'sinhalf', 'coshalf']),
        P = wrap(poly1(a, h)),
        extra = int(0, 3);
      const R = {
        sin: { f: ['pi', 'sin(pi x)'], F: (K) => [mono(C(-K), [P, 'cos(pi x)']), mono(C(K * a, 1, -1), ['sin(pi x)'])], s: Math.PI },
        cos: { f: ['pi^2', 'cos(pi x)'], F: (K) => [mono(C(K, 1, 1), [P, 'sin(pi x)']), mono(C(K * a), ['cos(pi x)'])], s: Math.PI ** 2 },
        sinhalf: {
          f: ['pi/2', 'sin(pi x/2)'],
          F: (K) => [mono(C(-K), [P, 'cos(pi x/2)']), mono(C(2 * K * a, 1, -1), ['sin(pi x/2)'])],
          s: Math.PI / 2,
        },
        coshalf: {
          f: ['pi^2/4', 'cos(pi x/2)'],
          F: (K) => [mono(C(K, 2, 1), [P, 'sin(pi x/2)']), mono(C(K * a), ['cos(pi x/2)'])],
          s: Math.PI ** 2 / 4,
        },
      }[kind];
      const m = (K) => Math.ceil(R.s * K) * a + extra,
        n = (K) => Math.ceil(R.s * K) * h;
      return {
        max: 3,
        F: (K) => addUp([mono(C(m(K), 2), ['x^2']), n(K) ? mono(C(n(K)), ['x']) : '', ...R.F(K)]),
        f: (K) => addUp([mono(C(m(K)), ['x']), n(K) ? `${n(K)}` : '', `${K === 1 ? '' : K}${R.f[0]} * ${P} * ${R.f[1]}`]),
      };
    },
  },
  // ---- tier 7: partial fractions ----
  {
    id: 'fractions',
    tier: 7,
    w: 6,
    tech: 'pf',
    lin: true,
    make() {
      const o = pick(partialPool()),
        { p, r, q, A, B, b } = o,
        show = chance(0.5);
      const lnA = `ln(${p ? 'x+' + p : 'x'})`,
        lnB = r ? `ln(${r}-x)` : `ln(x+${q})`;
      const x1 = r ? -(A + B) : A + B,
        x0 = r ? A * r - B * p : A * q + B * p; // combined numerator x1·x + x0
      const g = gcd(x1, x0) || 1,
        top = x1 ? (Math.abs(x1 / g) === 1 && x0 === 0 ? 'x' : addUp([mono(C(x1 / g), ['x']), x0 ? `${x0 / g}` : ''])) : '';
      const D = r
        ? show
          ? [shifted(p), `(${r}-x)`]
          : [`(${addUp([p * r ? `${p * r}` : '', mono(C(r - p), ['x']), '-x^2'])})`]
        : show
          ? [shifted(p), `(x+${q})`]
          : [`(${addUp(['x^2', mono(C(p + q), ['x']), p * q ? `${p * q}` : ''])})`];
      return {
        F: (K) => mono(C(1, 1, 0, b, -1), [`(${addUp([mono(C(A * K), [lnA]), mono(C(B * K), [lnB])])})`]),
        f: (K) => mono(C(K * (x1 ? g : x0), 1, 0, b, -1), top ? [top === 'x' ? 'x' : `(${top})`] : [], D),
      };
    },
  },
  {
    id: 'repeated',
    tier: 7,
    w: 3,
    tech: 'pf',
    make() {
      // A/(x+h) + B/(x+h)^2 as one fraction
      const h = pick([0, 0, 1, 2]),
        m = pick([8, 16, 24, 32]),
        U = shifted(h);
      return {
        F: (K) => addUp([mono(C(K, 1, 0, 2, -1), [`ln(${h ? 'x+' + h : 'x'})`]), mono(C(-m), [], [U])]),
        f: (K) => `(${K === 1 ? '' : K}${U}+${m}ln(2))/(${U}^2*ln(2))`,
      };
    },
  },
  // ---- tier 7: trig substitution ----
  {
    id: 'arctangent',
    tier: 7,
    w: 4,
    tech: 'tsub',
    lin: true,
    make() {
      // 1/((x-h)^2 + s^2)
      const [s2, sTxt, sNum, sDen] = pick([
          [3, 'sqrt(3)', 'sqrt(3)', 1],
          [3, 'sqrt(3)', 'sqrt(3)', 1],
          [12, '(2sqrt(3))', 'sqrt(3)', 2],
          [27, '(3sqrt(3))', 'sqrt(3)', 3],
          [1, '1', '', 1],
          [4, '2', '', 2],
          [9, '3', '', 3],
          [16, '4', '', 4],
        ]),
        h = int(0, 6);
      const den = h ? addUp(['x^2', `-${2 * h}x`, `${h * h + s2}`]) : `x^2+${s2}`,
        arg = (h ? `(x-${h})` : 'x') + (sTxt === '1' ? '' : `/${sTxt}`);
      // d/dx arctan(u/s) = s/(u^2+s^2)
      return { F: (K) => mono(C(K, 1, -1), [`arctan(${arg})`]), f: (K) => mono(C(K * sDen, 1, -1), [sNum], [`(${den})`]) };
    },
  },
  {
    id: 'arcsine',
    tier: 7,
    w: 2.4,
    tech: 'tsub',
    lin: true,
    make() {
      // 1/sqrt(r^2 - (x-h)^2)
      const r = pick([4, 6, 8, 10]),
        h = int(2, 6),
        den = addUp([`${r * r - h * h}`, `${2 * h}x`, '-x^2']);
      return r * r - h * h > 0 ? { F: (K) => mono(C(K, 1, -1), [`arcsin((x-${h})/${r})`]), f: (K) => mono(C(K, 1, -1), [], [`sqrt(${den})`]) } : null;
    },
  },
  {
    id: 'threehalves',
    tier: 7,
    w: 4,
    tech: 'tsub',
    lin: true,
    make() {
      // 1/(r^2 - u^2)^(3/2)
      const r = pick([5, 5, 5, 10, 13]),
        h = r === 5 ? pick([0, 1, 3, 4, 4, 5]) : r === 10 ? pick([0, 1, 2]) : pick([0, 4, 5]),
        den = h ? addUp([r * r - h * h ? `${r * r - h * h}` : '', `${2 * h}x`, '-x^2']) : `${r * r}-x^2`,
        U = h ? `(x-${h})` : 'x';
      return { F: (K) => mono(C(K), [U], [`sqrt(${den})`]), f: (K) => mono(C(K * r * r), [], [`(${den})^(3/2)`]) };
    },
  },
  {
    id: 'hyperbola',
    tier: 7,
    w: 2.4,
    tech: 'tsub',
    lin: true,
    make() {
      // 1/(u^2 + a^2)^(3/2)
      const [a, hs] = pick([
          [3, [0, 4, 5]],
          [4, [0, 3, 4]],
          [12, [0, 4, 5]],
          [6, [0, 1]],
          [8, [0, 3, 6]],
        ]),
        h = pick(hs),
        den = h ? addUp(['x^2', `-${2 * h}x`, `${h * h + a * a}`]) : `x^2+${a * a}`,
        U = h ? `(x-${h})` : 'x';
      return { F: (K) => mono(C(K), [U], [`sqrt(${den})`]), f: (K) => mono(C(K * a * a), [], [`(${den})^(3/2)`]) };
    },
  },
];
// every A·log_b(x+p) + B·log_b(...) with at least three clean card values and a positive derivative (found once by search)
let _pool = null;
function partialPool() {
  if (_pool) return _pool;
  _pool = [];
  const lg = (b, v) => Math.log(v) / Math.log(b);
  for (const b of [2, 3])
    for (let p = 0; p <= 7; p++)
      for (const [r, q] of [
        ...[8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((r) => [r, 0]),
        ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 15].map((d) => [0, p + d]),
      ])
        for (const A of [-2, -1, 1, 2, 3])
          for (const B of [-3, -2, -1, 1, 2]) {
            const F = (x) => A * lg(b, x + p) + B * lg(b, r ? r - x : x + q),
              f = (x) => A / (x + p) + (r ? -B / (r - x) : B / (x + q));
            const xs = ALL_VALUES.filter((x) => x + p > 0 && (!r || x < r));
            let best = 0;
            xs.forEach((x0) => {
              const s = xs.filter(
                (x) => x >= x0 && Math.abs(F(x) - F(x0) - Math.round(F(x) - F(x0))) < 1e-9 && Math.abs(F(x) - Math.round(F(x) * 1)) < 1e-9,
              );
              if (s.length > best && s.every((x, i) => !i || F(x) > F(s[i - 1])) && s.every((x) => f(x) >= 0)) best = s.length;
            });
            if (best >= 3) for (let k = 0; k < (best > 3 ? 4 : 1); k++) _pool.push({ p, r, q, A, B, b });
          }
  return _pool;
}

// ---------- assembling an enemy function ----------
// target = roughly how much one attack should deal
const K_STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60];
function rollFunction(gen, target = 16) {
  if (gen.roll) {
    // tiers 1-4
    const terms = gen.roll();
    if (!terms || !terms.length) return null;
    const f = sumStr(terms),
      F = sumStr(terms.map(integrateTerm)),
      dom = cleanDom(parseExpr(f), parseExpr(F));
    if (dom.length < (gen.tier < 3 ? 5 : 3) || (dom.length === 3 && chance(0.65))) return null;
    return new CalcFn({ f, F, dom, tier: gen.tier, tech: mix(...gen.tags), time: gen.time || 1, kind: gen.id, big: gen.big || 1 });
  }
  const r = gen.make();
  if (!r) return null; // tiers 5-7
  const f1 = parseExpr(r.f(1)),
    F1 = parseExpr(r.F(1));
  let best = null;
  if (r.max) {
    const K = int(1, r.max);
    best = { K, dom: cleanDom(parseExpr(r.f(K)), parseExpr(r.F(K))) };
    if (best.dom.length < 3) return null;
  } else {
    for (const s of K_STEPS) {
      const dom = cleanDom(f1, (x) => s * F1(x));
      if (dom.length >= 3 && (!best || dom.length > best.dom.length + (s > 3 * best.step ? 1 : 0))) best = { step: s, dom };
    }
    if (!best) return null;
    const d = best.dom,
      avg = ((F1(d[d.length - 1]) - F1(d[0])) / (d.length - 1)) * 1.6,
      K = Math.max(1, Math.round((target * (0.6 + Math.random() * 0.9)) / avg / best.step)) * best.step;
    if (K > 720) return null;
    best.K = K;
  }
  if (best.dom.length === 3 && chance(0.65)) return null; // three card values are playable but thin, so keep them uncommon
  let f = r.f(best.K),
    F = r.F(best.K),
    dom = best.dom;
  if ((gen.lin && chance(0.5)) || (!gen.lin && !r.max && chance(0.3))) {
    // a polynomial tail keeps the values from being evenly spaced
    const a = chance(0.35) ? int(1, 3) * 2 : 0,
      c = int(1, 6);
    f = addUp([f, a ? mono(C(a), ['x']) : '', `${c}`]);
    F = addUp([F, a ? mono(C(a / 2), ['x^2']) : '', mono(C(c), ['x'])]);
  }
  return new CalcFn({ f, F, dom, tier: gen.tier, tech: TECH[gen.tech], time: { ident: 1.1, tsub: 1.2, pf: 1.1 }[gen.tech] || 1, kind: gen.id });
}
const ALL_GENS = [...GENS, ...RECIPES];
// drop the biggest cards when a function grows so fast that they would dwarf any sensible HP
function trimDom(fn, limit) {
  let d = fn.dom;
  while (d.length > 4 && (fn.area(d[d.length - 2], d[d.length - 1]) > limit * 0.7 || fn.area(d[0], d[d.length - 1]) > limit * 5)) d = d.slice(0, -1);
  return d === fn.dom ? fn : fn.withDom(d);
}
function randomFunction({ tier, id, target }) {
  const pool = id ? ALL_GENS.filter((g) => g.id === id) : ALL_GENS.filter((g) => g.tier === tier);
  for (let i = 0; i < 300; i++) {
    let fn = null;
    try {
      fn = rollFunction(pickWeighted(pool), target);
    } catch (e) {
      if (typeof e !== 'string') throw e;
    }
    if (fn && !fn.verify()) return fn;
  }
  return null;
}

/* =====================================================================
   LEVEL GENERATOR  ·  HP, hands, modifiers
   ===================================================================== */
const TIER_TIME = [0, 22, 28, 36, 48, 66, 84, 100]; // seconds a timed enemy grants before counting its pairs

const LevelGenerator = {
  tierFor(d) {
    return Math.max(1, Math.min(7, 1 + Math.floor((d - 1) / 1.7)));
  },
  hpBand(d) {
    d = Math.min(d, 30);
    return [8 + 2 * d, 32 + 10 * d];
  },
  // o: {difficulty, tier, family, tierUp, isBoss, modCount, mods, forceMod, banMods, round, jokerChance, joker, extraJunk, pairs}
  generate(o) {
    // rolled once per enemy: rolled per attempt, the easy ones would mostly be rejected and rerolled away
    const drop = this.tierDrop(o);
    for (let i = 0; i < 260; i++) {
      const d = this.tryGen(o, i, i < 200 ? drop : 0);
      if (d) return d;
    }
    return this.generate({ difficulty: 1, round: 1, modCount: 0, isBoss: o.isBoss, mods: o.isBoss ? ['explosive'] : [] });
  },
  // ---------- modifiers that make sense together ----------
  pickMods(o) {
    const ban = o.banMods || [],
      round = o.round || 1,
      mods = [];
    if (o.mods) return o.mods.filter((m, i) => !clashes(o.mods.slice(0, i), m, ENEMY_CLASH));
    if (o.isBoss) mods.push('explosive');
    if (o.forceMod && !clashes(mods, o.forceMod, ENEMY_CLASH) && chance(0.6)) mods.push(o.forceMod);
    const want = (o.modCount || 0) + (o.isBoss ? 1 : 0);
    const pool = shuffle(MOD_IDS.filter((m) => !mods.includes(m) && !ban.includes(m) && ENEMY_MODS[m].from <= round));
    while (mods.length < want && pool.length) {
      const m = pool.pop();
      if (!clashes(mods, m, ENEMY_CLASH)) mods.push(m);
    }
    return mods;
  },
  // variety below the ceiling: often one tier down, now and then something much easier
  tierDrop(o) {
    const top = Math.min(7, this.tierFor(Math.max(1, o.difficulty || 1)) + (o.tierUp || 0)),
      r = Math.random();
    if (o.tier || top === 1) return 0;
    if (!o.isBoss && top > 2 && r < 0.12) return 2 + rnd(top - 2);
    return r < (o.isBoss ? 0.15 : 0.4) ? 1 : 0;
  },
  tryGen(o, attempt, drop = 0) {
    const difficulty = Math.max(1, o.difficulty || 1),
      mods = this.pickMods(o),
      healer = mods.includes('healer'),
      transformer = mods.includes('transformer');
    let tier = Math.min(7, this.tierFor(difficulty) + (o.tierUp || 0));
    if (o.tier) tier = o.tier;
    else tier = Math.max(1, tier - drop);
    const [lo0, hi0] = this.hpBand(difficulty),
      lo = drop ? lo0 / 2 : lo0; // an easier function may carry a little less HP
    let numPairs = o.pairs || 1 + rnd(2) + Math.floor(Math.min(difficulty, 14) / 4) + (o.isBoss && chance(0.5) ? 1 : 0);
    const target = (lo + hi0) / 2 / Math.max(1, Math.min(3, numPairs));
    let fn = randomFunction({ tier, id: o.family, target });
    if (!fn) return null;
    const hi = hi0 * fn.big * (1 + attempt / 100);
    fn = trimDom(fn, hi * 1.15);
    numPairs = o.pairs || Math.min(fn.dom.length <= 5 ? 3 : 5, numPairs);
    if (healer) numPairs = o.pairs || Math.max(2, numPairs);

    // a Transformer gets its whole sequence of functions now, all sharing the same clean card values
    let forms = [fn];
    if (transformer) {
      numPairs = o.pairs || Math.max(2, Math.min(3, numPairs));
      for (let i = 1; i < numPairs; i++) {
        let next = null;
        for (let k = 0; k < 40 && !next; k++) {
          const g = randomFunction({ tier: Math.max(1, tier - rnd(3)), target });
          if (!g || forms.some((x) => x.src === g.src)) continue;
          const dom = forms[0].dom.filter((v) => g.dom.includes(v));
          if (dom.length < (k < 25 ? 4 : 3) || g.area(dom[0], dom[dom.length - 1]) > hi * 1.2) continue;
          forms = forms.map((x) => x.withDom(dom));
          next = g.withDom(dom);
        }
        if (!next) return null;
        forms.push(next);
      }
      fn = forms[0];
    }

    const dom = fn.dom;
    let hp = 0,
      minHit = Infinity;
    const hand = [];
    for (let i = 0; i < numPairs; i++) {
      const F = forms[i % forms.length],
        ia = rnd(dom.length - 1),
        ib = ia + 1 + rnd(Math.min(4, dom.length - 1 - ia)),
        dmg = F.area(dom[ia], dom[ib]);
      if (dmg < 0.4) return null;
      hp += dmg;
      minHit = Math.min(minHit, dmg);
      hand.push({ value: dom[ia], isJunk: false }, { value: dom[ib], isJunk: false });
    }
    hp = Math.round(hp * 12) / 12;
    const fr = toFraction(hp);
    if (!fr || fr[1] > 4 || hp > hi || (hp < lo && attempt < 180)) return null;

    // junk is drawn from the same clean values, so no combination can produce an ugly number
    const junk = Math.min(8, Math.max(5 - hand.length, rnd(3) + (difficulty > 3 ? 1 : 0) + (difficulty > 8 ? 1 : 0)) + (o.extraJunk || 0));
    for (let i = 0; i < junk; i++) hand.push({ value: pick(dom), isJunk: true });
    // a Healer is meant to be brute-forced, so its hand can always deal well over double its HP
    if (healer)
      for (let i = 0; i < 12 && (maxDamage(hand, fn) < 2.2 * hp || hand.length < 8); i++)
        hand.push({ value: dom[rnd(2)], isJunk: true }, { value: dom[dom.length - 1 - rnd(2)], isJunk: true });
    if (o.joker || chance(o.jokerChance || 0)) hand.push({ value: 'JOKER', isJoker: true, isJunk: false });
    if (hand.length > 28) return null;
    shuffle(hand);

    let armor = 0;
    if (mods.includes('armored')) {
      armor = Math.max(1, Math.floor(minHit * (numPairs === 1 && chance(0.5) ? 0.6 : 1)));
      if (armor > minHit) return null;
    }
    const heal = healer ? { amt: Math.max(1, Math.round(hp / 12)), every: Math.max(3, Math.round((TIER_TIME[fn.tier] * fn.time) / 12 + 1)) } : null;
    const timer = Math.round(
      forms.reduce((s, f) => s + TIER_TIME[f.tier] * f.time, 0) * (forms.length > 1 ? 0.85 : 1) + 7 * numPairs + (mods.length > 1 ? 6 : 0),
    );
    return { fn, forms, hp, hand, mods, armor, heal, isBoss: !!o.isBoss, difficulty, timer, pairs: numPairs, fam: fn.kind };
  },
};
// economy: what a level is worth in coins, and the score a clean Perfect Kill earns on it
const levelWorth = (lv) => 2.4 + 0.55 * lv.fn.tier + 1.0 * (lv.mods.length - (lv.isBoss ? 1 : 0)) + (lv.mods.includes('transformer') ? 0.8 : 0);
const levelPar = (lv) => Math.floor(lv.hp) + Math.floor(lv.hp * Math.max(1, lv.difficulty) * (lv.mods.includes('healer') ? 0.5 : 1)); // a Healer is worth a clean brute-force

/* =====================================================================
   CONTENT  ·  enemy modifiers, items, Riemann's Jokers, packs, trials
   ===================================================================== */

// ---------- enemy modifiers ----------
const ENEMY_MODS = {
  explosive: {
    name: 'Explosive',
    color: '#ff4c5b',
    ink: '#fff',
    art: 'bomb',
    from: 2,
    desc: 'Overkill it and it detonates: your round score is wiped. An explosive boss ends the run.',
  },
  timed: {
    name: 'Timed',
    color: '#ffb300',
    ink: '#120d1e',
    art: 'clock',
    from: 3,
    desc: 'Beat it before the clock runs out, or your round score is wiped. A timed boss ends the run. Harder integrals give you more time.',
  },
  armored: {
    name: 'Armored',
    color: '#22d3ee',
    ink: '#120d1e',
    art: 'shield',
    from: 4,
    desc: 'Weak hits bounce off: an attack below its armor value deals nothing and still spends your cards.',
  },
  thief: {
    name: 'Thief',
    color: '#3ddc84',
    ink: '#120d1e',
    art: 'mask',
    from: 4,
    desc: 'Steals 2 coins with every attack it survives. A Perfect Kill returns everything it took plus 3 coins.',
  },
  vampiric: { name: 'Vampiric', color: '#f04cff', ink: '#120d1e', art: 'fang', from: 5, desc: 'Drains 0.5 mult with every attack it survives.' },
  phantom: {
    name: 'Phantom',
    color: '#cfd8ff',
    ink: '#120d1e',
    art: 'ghost',
    from: 6,
    desc: 'Its function fades from sight a few seconds in. Every attack makes it visible again for a moment, so memorise it.',
  },
  healer: {
    name: 'Healer',
    color: '#ffe45c',
    ink: '#120d1e',
    art: 'heart',
    from: 5,
    desc: 'Regains health every few seconds once it has been hurt. Be quick or hit hard: overkilling a Healer carries no penalty and still pays half the Perfect Kill bonus.',
  },
  transformer: {
    name: 'Transformer',
    color: '#ff6a13',
    ink: '#120d1e',
    art: 'morph',
    from: 6,
    desc: 'Becomes a different function after every attack. A Perfect Kill still exists, but it has to be played in the right order.',
  },
};
// pairs of modifiers that would contradict each other and never appear on the same enemy
const ENEMY_CLASH = [
  ['healer', 'explosive'], // healers are meant to be overkilled
  ['healer', 'thief'], // a thief only pays out on a Perfect Kill
  ['healer', 'transformer'], // racing a heal while re-integrating every hit is hopeless
  ['healer', 'timed'], // two clocks pulling the same way
];
const MOD_IDS = Object.keys(ENEMY_MODS);
const clashes = (list, id, table) => table.some((p) => p.includes(id) && list.some((x) => x !== id && p.includes(x)));

// ---------- items (one-time power-ups) ----------
const ITEMS = {
  trash: { name: 'Trash Can', label: 'Trash', art: 'trash', cost: 2, desc: 'Remove 1 random junk card, from your hand or a bound.' },
  hint: { name: 'Quick Hint', label: 'Hint', art: 'bulb', cost: 5, desc: 'Highlight a perfect pair. Can only be used once per level.' },
  freeze: { name: 'Freeze Clock', label: 'Freeze', art: 'snow', cost: 4, desc: 'Stop time for 15 sec.' },
  brainpower: { name: 'Brainpower', label: 'Brain', art: 'brain', cost: 5, desc: 'Show evaluation and antiderivatives for 25 sec.' },
  booster: { name: 'Score Boost', label: 'Boost', art: 'bolt', cost: 6, desc: 'Triple score on Perfect Kill.' },
  espresso: { name: 'Espresso', label: 'Mult', art: 'cup', cost: 4, desc: '+0.5 mult, right away.' },
  nudge: { name: 'Nudge', label: 'Nudge', art: 'arrow', cost: 3, desc: 'Select a number card: it moves up to the next allowed value.' },
  copier: { name: 'Copy Machine', label: 'Copy', art: 'copy', cost: 5, desc: 'Select a card: adds a copy of it to your hand.' },
  wrap: { name: 'Bubble Wrap', label: 'Wrap', art: 'bubble', cost: 6, desc: "Your next overkill costs no score and won't detonate. Not on bosses." },
  solvent: { name: 'Solvent', label: 'Solvent', art: 'flask', cost: 7, desc: 'Strip one random enemy modifier. Not on bosses.' },
};
const ITEM_IDS = Object.keys(ITEMS);
const SKIP_COST = 8; // gems
const SLOT_COSTS = { 3: 25, 4: 50, 5: 100, 6: 100 }; // gems for the 3rd, 4th... Riemann's Joker slot
const MAX_SLOTS = 6;

// ---------- Riemann's Jokers ----------
// inf = what one use costs in Infinity Mode, where there are no slots.
const RARITY = {
  common: { name: 'Common', color: '#9fd0ff', weight: 68, inf: 5 },
  rare: { name: 'Rare', color: '#ff6b7a', weight: 26, inf: 9 },
  epic: { name: 'Epic', color: '#c77dff', weight: 7, inf: 16 },
  legendary: { name: 'Legendary', color: '#ffd23f', weight: 1.4, inf: 90 },
  // never rolled with the others: see rollStock
  chromatic: { name: 'Chromatic', color: '#ff7ad9', weight: 0, inf: 999 },
};
const CHROMA_CHANCE = 0.02; // per shop restock, from round 4 on
const RARITY_ORDER = Object.keys(RARITY);
const RJ = {
  trojan: {
    name: 'Trojan Horse',
    rarity: 'common',
    art: 'horse',
    cost: 14,
    bd: '#ffd9a8',
    bg1: '#4a2e0a',
    bg2: '#120a02',
    desc: 'For one attack, choose both bounds yourself from every value this enemy allows.',
  },
  diffuser: {
    name: 'Bomb Diffuser',
    rarity: 'common',
    art: 'defuse',
    cost: 10,
    uses: 3,
    bd: '#b6ffcf',
    bg1: '#0e3a24',
    bg2: '#04120a',
    desc: "Removes the explosive effect from a regular explosive enemy. Can't be used on bosses or non-explosive enemies.",
  },
  gamble: {
    name: 'Gamble',
    rarity: 'common',
    art: 'dice',
    cost: 9,
    uses: 3,
    bd: '#ffb3c7',
    bg1: '#4a0c24',
    bg2: '#12030a',
    desc: 'Roll the dice! 20%: score to 0. 5%: instant kill. 25%: +2.0 mult. 10%: mult back to 1.0. 40%: reveal a perfect pair.',
  },
  rewind: {
    name: 'Rewind',
    rarity: 'common',
    art: 'rewind',
    cost: 13,
    uses: 2,
    bd: '#a8e8ff',
    bg1: '#0a2e40',
    bg2: '#020c12',
    desc: 'Undo your last attack this level. HP, score, mult and cards return to how they were.',
  },
  squeeze: {
    name: 'Squeeze Theorem',
    rarity: 'common',
    art: 'squeeze',
    cost: 15,
    uses: 2,
    bd: '#e7c8ff',
    bg1: '#2c1244',
    bg2: '#0a0412',
    desc: "Your next attack can't overkill: extra damage is clipped to the enemy's remaining HP (a kill, not a Perfect Kill). Not usable on bosses.",
  },
  taylor: {
    name: "Taylor's Gift",
    rarity: 'common',
    art: 'gift',
    cost: 11,
    uses: 2,
    bd: '#fff0a8',
    bg1: '#423408',
    bg2: '#120e02',
    desc: 'Adds a Joker card (any value this enemy allows) to your hand.',
  },
  plusc: {
    name: 'Plus C',
    rarity: 'common',
    art: 'plusc',
    cost: 8,
    uses: 2,
    bd: '#ffc8a8',
    bg1: '#44190a',
    bg2: '#120602',
    desc: 'The constant of integration you always forget. +1.0 mult, right now.',
  },
  parts: {
    name: 'Integration by Parts',
    rarity: 'common',
    art: 'parts',
    cost: 12,
    uses: 3,
    bd: '#c8d4ff',
    bg1: '#122046',
    bg2: '#040812',
    desc: "Your next attack's score gain is doubled.",
  },
  reflect: {
    name: 'Absolute Value',
    rarity: 'common',
    art: 'mirror',
    cost: 12,
    uses: 2,
    bd: '#d6f6ff',
    bg1: '#12384a',
    bg2: '#040f16',
    desc: 'Nothing goes negative. Your next overkill bounces off: instead of dying, the enemy is left with the excess as its HP, at no penalty. Not usable on bosses.',
  },
  simpson: {
    name: "Simpson's Rule",
    rarity: 'common',
    art: 'bars',
    cost: 9,
    uses: 2,
    bd: '#d0ffb0',
    bg1: '#1e3a0c',
    bg2: '#081204',
    desc: 'Approximate it (perfectly). For the rest of this level, the console shows the exact damage of any bounds you set. Works on bosses.',
  },
  dummy: {
    name: 'Dummy Variable',
    rarity: 'common',
    art: 'swap',
    cost: 8,
    uses: 3,
    bd: '#ffd6b0',
    bg1: '#44210a',
    bg2: '#120802',
    desc: 'Its name never mattered. Select a card first: trade it for two new cards drawn from the values this enemy allows.',
  },
  sigma: {
    name: 'Sigma Notation',
    rarity: 'common',
    art: 'sigma',
    cost: 10,
    uses: 2,
    bd: '#ffe0ff',
    bg1: '#3a1246',
    bg2: '#100414',
    desc: 'Sum it all up. +0.15 mult for every card in your hand, up to +2.0.',
  },

  lhopital: {
    name: "L'Hopital's Rule",
    rarity: 'rare',
    art: 'hat',
    cost: 20,
    uses: 2,
    bd: '#ffd0f0',
    bg1: '#4a0e3c',
    bg2: '#140310',
    desc: 'Too hard? Differentiate it. Swaps a regular enemy for one with a much simpler function and a fresh hand. Not usable on bosses.',
  },
  mvt: {
    name: 'Mean Value Theorem',
    rarity: 'rare',
    art: 'scale',
    cost: 20,
    bd: '#b8ffe9',
    bg1: '#0a3e36',
    bg2: '#021210',
    desc: 'Somewhere in there is the right hit. Deals one attack from a perfect solution without spending any cards. It never deals the final blow.',
  },
  cantor: {
    name: "Cantor's Diagonal",
    rarity: 'rare',
    art: 'cantor',
    cost: 22,
    uses: 2,
    bd: '#d8e0ff',
    bg1: '#1c2466',
    bg2: '#060820',
    desc: "There's always a hand that isn't on the list. Throw your hand away and draw a new one that is guaranteed to contain a perfect solution.",
  },
  epsilon: {
    name: 'Epsilon-Delta',
    rarity: 'rare',
    art: 'target',
    cost: 24,
    uses: 2,
    bd: '#ffe08a',
    bg1: '#4a3a06',
    bg2: '#141002',
    desc: 'Close enough, rigorously. For the rest of this level, overkills under 15% of max HP count as Perfect Kills. Works on bosses.',
  },
  limit: {
    name: 'Limit at Infinity',
    rarity: 'rare',
    art: 'infinity',
    cost: 18,
    uses: 2,
    bd: '#a8f4ff',
    bg1: '#06384a',
    bg2: '#021016',
    desc: 'Stops every clock for the rest of this level, including round time limits. Works on bosses.',
  },
  golden: {
    name: 'Golden Ratio',
    rarity: 'rare',
    art: 'spiral',
    cost: 18,
    bd: '#ffe9a0',
    bg1: '#5a3e00',
    bg2: '#160f00',
    desc: 'Turn beauty into money. Gain coins right now equal to your mult × 1.618, rounded up, plus 3.',
  },
  periodic: {
    name: 'Periodic Function',
    rarity: 'rare',
    art: 'loop',
    cost: 19,
    uses: 2,
    bd: '#b0ffe0',
    bg1: '#0a3a2a',
    bg2: '#02110c',
    desc: 'Same values, next period. The cards used by your next attack come straight back to your hand.',
  },
  double: {
    name: 'Double Integral',
    rarity: 'rare',
    art: 'twin',
    cost: 21,
    uses: 2,
    bd: '#ffc0b0',
    bg1: '#4a140a',
    bg2: '#140502',
    desc: 'Integrate twice over. Your next attack deals double damage, so aim low: it can overkill.',
  },

  domain: {
    name: 'Domain Expansion',
    rarity: 'epic',
    art: 'domain',
    cost: 34,
    bd: '#f0c8ff',
    bg1: '#3a0a5e',
    bg2: '#07010e',
    desc: 'Trap the enemy inside your domain for 20 sec. Its modifiers are sealed, its clock stops, and every attack is a sure hit: an overkill counts as a Perfect Kill. Bosses are sealed too, but against them there is no sure hit.',
  },
  series: {
    name: 'Divergent Series',
    rarity: 'epic',
    art: 'series',
    cost: 32,
    bd: '#c8c0ff',
    bg1: '#1a1470',
    bg2: '#050318',
    desc: 'It never stops growing. For the rest of the round, each attack adds triple mult and every Perfect Kill adds another +1.0.',
  },
  banach: {
    name: 'Banach-Tarski',
    rarity: 'epic',
    art: 'spheres',
    cost: 36,
    bd: '#b8f0ff',
    bg1: '#0e2f5e',
    bg2: '#030a18',
    desc: 'Cut one hand into pieces, reassemble two. Duplicates every card in your hand (up to 29 cards) and adds +0.5 mult.',
  },
  fourier: {
    name: 'Fourier Transform',
    rarity: 'epic',
    art: 'waves',
    cost: 38,
    bd: '#ffc4e4',
    bg1: '#560c4a',
    bg2: '#150212',
    desc: 'See through the noise. For the rest of the round the true F(x) and every evaluation are shown, and a perfect pair is highlighted before every attack.',
  },
  hilbert: {
    name: "Hilbert's Hotel",
    rarity: 'epic',
    art: 'hotel',
    cost: 34,
    bd: '#ffe6b0',
    bg1: '#3a2a5e',
    bg2: '#0c0818',
    desc: "There's always room. Up to 3 junk cards in your hand check out, and Joker cards check in.",
  },
  mobius: {
    name: 'Mobius Strip',
    rarity: 'epic',
    art: 'mobius',
    cost: 35,
    bd: '#b0c8ff',
    bg1: '#141c66',
    bg2: '#040620',
    desc: 'One side, no end. For the rest of the round, the lower-bound card of every attack comes back to your hand.',
  },
  orientation: {
    name: 'Orientation Reversal',
    rarity: 'epic',
    art: 'reverse',
    cost: 33,
    bd: '#ffc0c8',
    bg1: '#5a0a2a',
    bg2: '#16020a',
    desc: 'Swap the ends, flip the sign. For the rest of this level you may set a greater than b: the integral runs backwards, and its damage heals the enemy. Overheal to line up an exact kill.',
  },
  imaginary: {
    name: 'Imaginary Unit',
    rarity: 'epic',
    art: 'iunit',
    cost: 32,
    uses: 2,
    bd: '#d0c0ff',
    bg1: '#2a0a66',
    bg2: '#090220',
    desc: 'Multiply by i. Your next attack leaves the real line and deals nothing yet. The attack after it brings it back, and both land as one single hit.',
  },

  hypothesis: {
    name: 'Riemann Hypothesis',
    rarity: 'legendary',
    art: 'zeta0',
    cost: 160,
    gems: 8,
    bd: '#fff0b0',
    bg1: '#6a4a00',
    bg2: '#1a1000',
    desc: 'Every zero lies on the line. The enemy drops to exactly 0 HP: an instant Perfect Kill worth triple score. Works on anything, bosses included.',
  },
  euler: {
    name: "Euler's Identity",
    rarity: 'legendary',
    art: 'euler',
    cost: 190,
    gems: 12,
    bd: '#ffffff',
    bg1: '#5a3a8a',
    bg2: '#100620',
    desc: 'The most beautiful equation there is. For the rest of the round every modifier is sealed, every killing blow is a Perfect Kill, and all mult you gain is doubled. Bosses included.',
  },
  axiom: {
    name: 'Axiom of Choice',
    rarity: 'legendary',
    art: 'choice',
    cost: 170,
    gems: 12,
    bd: '#c8fff4',
    bg1: '#0a5a50',
    bg2: '#021815',
    desc: 'Choose freely. For the rest of the round, every card in your hand is a Joker.',
  },
  ramanujan: {
    name: "Ramanujan's Notebook",
    rarity: 'legendary',
    art: 'notebook',
    cost: 175,
    gems: 10,
    bd: '#ffd8a0',
    bg1: '#5a2e00',
    bg2: '#180c00',
    desc: 'Results from nowhere. For the rest of the round, every Perfect Kill pays 3 coins and raises your starting mult by 0.1 for the rest of the run.',
  },
  ansatz: {
    name: 'Ansatz',
    rarity: 'chromatic',
    art: 'ansatz',
    cost: 30,
    currency: 'gems',
    gems: 25,
    bd: '#ffffff',
    bg1: '#3a1a5a',
    bg2: '#0c0418',
    desc: 'Guess the form, then make it true. Draw a new f(x) for this enemy: every integral uses your curve for the rest of the level. Works on bosses.',
  },
  branch: {
    name: 'Branch Cut',
    rarity: 'chromatic',
    art: 'branch',
    cost: 35,
    currency: 'gems',
    gems: 30,
    bd: '#ffffff',
    bg1: '#0a2a5a',
    bg2: '#030a18',
    desc: 'Step onto another sheet. If your run would end this main round, the round starts over in a new timeline, and this Joker is gone forever.',
  },
};
const RJ_IDS = Object.keys(RJ).sort((a, b) => RARITY_ORDER.indexOf(RJ[a].rarity) - RARITY_ORDER.indexOf(RJ[b].rarity));
const COLL_PER_PAGE = 8;

// ---------- booster packs ----------
// ok(g): can it appear?   open(g): what happens when bought.   w: how often it is stocked.
const PACKS = {
  jesters: {
    name: 'Court Jesters',
    art: 'crown',
    cost: 16,
    w: 3,
    cls: '',
    ok: (g) => g.jokerChance < 0.1,
    open: (g) => {
      g.jokerChance = Math.min(0.1, g.jokerChance + 0.025);
    },
    desc: (g) => `+2.5% chance of a Joker in each hand (max 10%). Now: ${(g.jokerChance * 100).toFixed(1)}%`,
  },
  fatality: {
    name: 'Fatality',
    art: 'skull',
    cost: 20,
    w: 3,
    cls: 'fat',
    ok: (g) => (g.infinity || g.round >= 5) && g.fatality < 0.3,
    open: (g) => {
      g.fatality = Math.min(0.3, g.fatality + 0.1);
    },
    desc: (g) =>
      `Enemies at or below 10% HP are executed for half the Perfect Kill bonus (+10% per pack, max 30%). Now: ${Math.round(g.fatality * 100)}%`,
  },
  interest: {
    name: 'Compound Interest',
    art: 'piggy',
    cost: 12,
    w: 2,
    cls: 'gold',
    ok: (g) => !g.interest,
    open: (g) => {
      g.interest = true;
    },
    desc: (g) => `${g.infinity ? 'Every 5 levels' : 'After each main round'}, earn 1 coin for every 10 you hold (max +5).`,
  },
  crate: {
    name: 'Supply Crate',
    art: 'crate',
    cost: 9,
    w: 4,
    cls: 'wood',
    ok: () => true,
    open: (g) => g.giveItems(3),
    desc: () => 'Contains 3 random items.',
  },
  toolbox: {
    name: 'Toolbox',
    art: 'toolbox',
    cost: 11,
    w: 3,
    cls: 'wood',
    ok: () => true,
    open: (g) => g.openPicker('toolbox'),
    desc: () => 'Look at 5 items and keep any 3.',
  },
  riemann: {
    name: 'Riemann Pack',
    art: 'rpack',
    cost: 22,
    w: 3,
    cls: 'dark',
    ok: (g) => g.unownedRJ().some((id) => !['legendary', 'chromatic'].includes(RJ[id].rarity)),
    open: (g) => g.openPicker('riemann'),
    desc: () => "Look at up to 3 Riemann's Jokers and keep 1.",
  },
  zeta: {
    name: 'Zeta Pack',
    art: 'zeta',
    cost: 34,
    w: 1.5,
    cls: 'dark',
    ok: (g) => (g.infinity || g.round >= 4) && g.unownedRJ().some((id) => ['rare', 'epic'].includes(RJ[id].rarity)),
    open: (g) => g.openPicker('zeta'),
    desc: () => "Look at 2 Riemann's Jokers, Rare or Epic, and keep 1.",
  },
  headstart: {
    name: 'Head Start',
    art: 'rocket',
    cost: 15,
    w: 3,
    cls: 'fat',
    ok: (g) => g.startMult < 0.95,
    open: (g) => {
      g.startMult = Math.min(1, g.startMult + 0.25);
      if (g.infinity) g.mult += 0.25;
    },
    desc: (g) =>
      g.infinity
        ? `+0.25 mult right now (up to 4 times). Used: ${Math.round(g.startMult * 4)}`
        : `Start every round with +0.25 mult (max +1.0). Now: +${g.startMult.toFixed(2)}`,
  },
  patience: {
    name: 'Hourglass',
    art: 'glass',
    cost: 12,
    w: 2,
    cls: 'ice',
    ok: (g) => g.round >= 2 && g.extraTime < 30,
    open: (g) => {
      g.extraTime = Math.min(30, g.extraTime + 10);
    },
    desc: (g) => `Every enemy clock starts with 10 more seconds (max +30). Now: +${g.extraTime}`,
  },
  safety: {
    name: 'Safety Net',
    art: 'net',
    cost: 14,
    w: 2,
    cls: 'ice',
    ok: (g) => g.safety < 0.7,
    open: (g) => {
      g.safety = Math.min(0.75, g.safety + 0.25);
    },
    desc: (g) => `Overkill penalties are 25% smaller (max 75%). Now: ${Math.round(g.safety * 100)}%`,
  },
  geode: {
    name: 'Geode',
    art: 'geode',
    cost: 18,
    w: 2,
    cls: 'gem',
    ok: (g) => g.round >= 2 && !g.infinity,
    open: (g) => {
      const n = 1 + rnd(3);
      g.gems += n;
      g.earnedGems += n;
      banner(`+${n} GEM${n > 1 ? 'S' : ''}`, 'THE GEODE CRACKS OPEN', 'opt');
    },
    desc: () => 'Crack it open for 1 to 3 gems.',
  },
  goldint: {
    name: 'Golden Integral',
    art: 'goldint',
    cost: 20,
    w: 2,
    cls: 'gold',
    ok: (g) => g.coinBonus < 0.4,
    open: (g) => {
      g.coinBonus = Math.min(0.45, g.coinBonus + 0.15);
    },
    desc: (g) => `${g.infinity ? 'Levels' : 'Main rounds'} pay 15% more coins (max +45%). Now: +${Math.round(g.coinBonus * 100)}%`,
  },
};

// ---------- optional round modifiers ----------
const GAME_MODS = {
  overkillCoin: { name: 'Taxed Overkill', desc: 'Overkills cost 1 coin.', bad: true },
  perfectCoin: { name: 'Golden Kills', desc: 'Perfect Kills give +1 coin.', bad: false },
  overkillScore: { name: 'Harsh Penalty', desc: 'Overkill penalties are doubled.', bad: true },
  perfectScore: { name: 'Precision Bonus', desc: 'Perfect Kills score 25% more.', bad: false },
  doubleMult: { name: 'Double Time', desc: 'Every attack adds +0.4 mult instead of +0.2.', bad: false },
  fog: { name: 'Fog of Integration', desc: 'The graph is hidden.', bad: true },
  noItems: { name: 'Empty Pockets', desc: 'Items cannot be used.', bad: true },
  heavyJunk: { name: 'Junk Drawer', desc: '+3 junk cards every level.', bad: true },
  glass: { name: 'Glass Mult', desc: 'Overkills also cost 0.5 mult.', bad: true },
  noCalc: { name: 'Dead Batteries', desc: "The FTOC calculator won't turn on.", bad: true },
  noMarks: { name: 'Blank Slate', desc: "Cards can't be marked as pairs.", bad: true },
  overclock: { name: 'Overclocked', desc: 'Enemy clocks run 1.5x as fast.', bad: true, min: 3 },
  infested: { name: 'Infestation', desc: 'Every enemy has at least one modifier.', bad: true, min: 3 },
  evolved: { name: 'Evolution', desc: 'Every function is one tier harder.', bad: true },
  sealed: { name: 'Sealed Cards', desc: "Riemann's Jokers can't be used.", bad: true },
  toll: { name: 'Toll Road', desc: 'Every attack costs 1 coin.', bad: true },
  bounty: { name: 'Bounty Board', desc: '+1 coin for each modifier on an enemy you kill.', bad: false, min: 3 },
  wild: { name: 'Wild Deal', desc: 'Every hand contains a Joker.', bad: false },
  carePackage: { name: 'Care Package', desc: 'Start the round with 2 random items.', bad: false },
  snowball: { name: 'Snowball', desc: 'Each Perfect Kill adds +0.3 mult.', bad: false },
};
const MOD_CLASH = [
  ['noItems', 'carePackage'],
  ['overkillScore', 'glass'],
];

// ---------- optional round win conditions ----------
const WINCONS = {
  perfectAll: { name: 'Precision Trial', text: () => 'Perfect Kill every enemy' },
  score: { name: 'High Roller', text: (o) => `Finish with a round score of ${o.scoreTarget}+` },
  noDetonate: { name: 'The Minefield', min: 2, text: () => "Don't detonate any explosive enemy" },
  timeLimit: { name: 'Speedrun', text: (o) => `Finish the whole round within ${o.timeLimit} sec` },
  noOverkill: { name: 'Gentle Touch', text: () => 'Never overkill' },
  oneShot: { name: 'One Shot', text: () => 'Kill every enemy with a single attack' },
  attackLimit: { name: 'Ammo Shortage', text: (o) => `Use ${o.attackLimit} attacks or fewer in total` },
  multTarget: { name: 'Slow Burn', text: (o) => `Finish with a mult of x${o.multTarget.toFixed(1)} or more` },
  noTimeout: { name: 'Beat the Clock', min: 3, text: () => "Never let a Timed enemy's clock run out" },
  catchThieves: { name: 'Thief Hunt', min: 3, text: () => 'Perfect Kill every Thief' },
  boss_explosive: { text: () => 'Explosive: kill the boss exactly (0 HP)' },
  boss_timed: { text: () => 'Timed: beat the boss before its clock runs out' },
};
const TRIAL_WINS = [
  'perfectAll',
  'score',
  'noDetonate',
  'timeLimit',
  'noOverkill',
  'oneShot',
  'attackLimit',
  'multTarget',
  'noTimeout',
  'catchThieves',
];
const WIN_CLASH = [
  ['perfectAll', 'noOverkill'],
  ['oneShot', 'attackLimit'],
  ['oneShot', 'multTarget'],
  ['attackLimit', 'multTarget'],
  ['timeLimit', 'noTimeout'],
];

// ---------- permanent run upgrades, for the wallet ----------
const UPGRADES = [
  ['jesters', 'Joker chance', (g) => g.jokerChance && (g.jokerChance * 100).toFixed(1) + '%'],
  ['fatality', 'Fatality', (g) => g.fatality && Math.round(g.fatality * 100) + '%'],
  ['interest', 'Interest', (g) => g.interest && 'ON'],
  ['headstart', 'Head start', (g) => g.startMult && '+' + g.startMult.toFixed(2)],
  ['patience', 'Extra time', (g) => g.extraTime && '+' + g.extraTime + 's'],
  ['safety', 'Safety net', (g) => g.safety && '-' + Math.round(g.safety * 100) + '%'],
  ['goldint', 'Coin bonus', (g) => g.coinBonus && '+' + Math.round(g.coinBonus * 100) + '%'],
];

// ---------- difficulty presets ----------
// shift = how many rounds "ahead" the enemies start; coins = pay-out factor; lock = can't be changed mid-run
const DIFFICULTY = {
  easy: { name: 'Easy', color: '#3ddc84', hints: true, method: true, shift: 0, coins: 1, desc: 'Hints and method labels are on.' },
  normal: { name: 'Normal', color: '#4aa8ff', hints: false, method: true, shift: 0, coins: 1, desc: 'Method labels are on, hints are off.' },
  hard: {
    name: 'Hard',
    color: '#ffb300',
    hints: false,
    method: false,
    shift: 0,
    coins: 1,
    noNotes: true,
    desc: 'No hints, no method labels. Pairs can be marked, but without damage notes.',
  },
  master: {
    name: 'Master',
    color: '#ff4c5b',
    hints: false,
    method: false,
    shift: 4,
    coins: 1,
    lock: true,
    noMarks: true,
    desc: 'No help or card marks, locked for the whole run. Enemies start much harder.',
  },
  insane: {
    name: 'Insane',
    color: '#f04cff',
    hints: false,
    method: false,
    shift: 9,
    coins: 0.55,
    lock: true,
    noMarks: true,
    desc: 'No help or card marks, locked for the whole run. Brutal enemies from round 1, and rounds pay about half.',
  },
};
const DIFF_IDS = Object.keys(DIFFICULTY);

// ---------- Infinity Mode ----------
const INF_DIFF = {
  easy: { name: 'Easy', color: '#3ddc84', lo: 1, hi: 4, mods: [0.25, 0], desc: 'Lines, quadratics and simple powers. Few modifiers.' },
  medium: { name: 'Medium', color: '#ffb300', lo: 5, hi: 8, mods: [0.45, 0.12], desc: 'Powers, trig, logs, exponentials and some u-substitution.' },
  hard: {
    name: 'Hard',
    color: '#ff4c5b',
    lo: 9,
    hi: 14,
    mods: [0.7, 0.3],
    desc: 'U-substitution, by parts, trig sub and partial fractions. Modifiers everywhere.',
  },
};
const INF_SPAN = 3; // in Infinity Mode, "the rest of the round" means this many levels
const INF_RESTOCK = 5; // the Infinity Mode shop restocks every 5 levels
const infinite = () => !!window.game && window.game.infinity;
// the same cards, worded for the mode being played
const rjUses = (id) => RJ[id].uses || 1;
// the small print under a card: how often, and at what price
const rjLimit = (id) =>
  infinite() ? '' : (rjUses(id) > 1 ? `${rjUses(id)} uses per round` : 'Once per round') + (RJ[id].gems ? ` · ${RJ[id].gems} gems each time` : '');
const rjDesc = (id) =>
  infinite()
    ? RJ[id].desc
        .replace('For the rest of the round', `For ${INF_SPAN} levels`)
        .replace(/for the rest of the round/, `for ${INF_SPAN} levels`)
        .replace(', including round time limits', '')
    : RJ[id].desc;
const modDesc = (m) =>
  infinite()
    ? ENEMY_MODS[m].desc
        .replace('your round score is wiped. An explosive boss ends the run.', 'half of your score is gone and the level pays nothing.')
        .replace('your round score is wiped. A timed boss ends the run.', 'half of your score is gone and the level pays nothing.')
    : ENEMY_MODS[m].desc;

/* =====================================================================
   JUICE  ·  fire, embers, card flights, button sparks, idle life
   Everything here is decoration: turning "Extra juice" off in Options stops it.
   ===================================================================== */
// ---------- flames inside a box: two flat colours, licking upward behind the numbers ----------
class Fire {
  constructor(host, outer, inner) {
    this.c = document.createElement('canvas');
    this.c.className = 'fire';
    this.host = host;
    host.insertBefore(this.c, host.firstChild);
    this.x = this.c.getContext('2d');
    this.outer = outer;
    this.inner = inner;
    this.power = 0;
    this.target = 0;
    this.t = 0;
    this.phase = 0;
    this.grid = Float32Array.from({ length: 64 * 64 }, Math.random);
  }
  noise(x, y) {
    const g = this.grid,
      xi = Math.floor(x),
      yi = Math.floor(y),
      u = (x - xi) * (x - xi) * (3 - 2 * (x - xi)),
      v = (y - yi) * (y - yi) * (3 - 2 * (y - yi)),
      r = (yi & 63) * 64,
      r2 = ((yi + 1) & 63) * 64,
      a = xi & 63,
      b = (xi + 1) & 63,
      top = g[r + a] + (g[r + b] - g[r + a]) * u;
    return top + (g[r2 + a] + (g[r2 + b] - g[r2 + a]) * u - top) * v;
  }
  frame(t) {
    this.power += (this.target - this.power) * 0.06;
    if (this.power < 0.015 && !this.target) {
      if (this.lit) {
        this.x.clearRect(0, 0, this.c.width, this.c.height);
        this.host.style.removeProperty('--heat');
        this.lit = false;
      }
      return;
    }
    if (t - this.t < 33) return;
    // time runs faster the hotter it is; adding it up in steps keeps a change of speed from jumping the flames
    this.phase += Math.min(0.1, (t - this.t) / 1000) * (0.5 + 2 * this.power);
    this.t = t;
    this.lit = true;
    const W = Math.round(this.host.clientWidth / 2),
      H = Math.round(this.host.clientHeight / 2);
    if (!W || !H) return;
    if (this.c.width !== W || this.c.height !== H || !this.im) {
      this.c.width = W;
      this.c.height = H;
      this.im = this.x.createImageData(W, H);
    }
    const d = this.im.data,
      time = this.phase,
      hot = Math.min(1, this.power),
      base = H * (0.17 + 0.5 * hot),
      wild = 0.9 + 0.45 * this.power,
      core = 0.76 - 0.28 * hot;
    this.host.style.setProperty('--heat', hot.toFixed(2));
    for (let x = 0; x < W; x++)
      for (let y = 0; y < H; y++) {
        // y counts up from the bottom of the box
        const sx = x + (this.noise(x * 0.09, y * 0.09 - time * 2.6) - 0.5) * 14 + Math.sin(y * 0.17 - time * 6) * 1.6;
        const tongue = this.noise(sx * 0.13, time * 1.5),
          lick = this.noise(sx * 0.2 + 11, y * 0.11 - time * 4.2);
        const k = base * (0.35 + 1.15 * tongue) - y + (lick - 0.5) * base * wild,
          i = ((H - 1 - y) * W + x) * 4;
        if (k <= 0) {
          d[i + 3] = 0;
          continue;
        }
        const c = k > base * core ? this.inner : this.outer;
        d[i] = c[0];
        d[i + 1] = c[1];
        d[i + 2] = c[2];
        d[i + 3] = 255;
      }
    // past a middling heat, embers break away and fly up
    for (let e = 0, n = Math.round((this.power - 0.55) * 26); e < n; e++) {
      const up = (time * (0.55 + (e % 4) * 0.14) + e * 0.37) % 1,
        x = Math.round(((e * 0.618) % 1) * (W - 3) + Math.sin(up * 9 + e) * 2),
        y = Math.round((1 - up) * (H - 2));
      for (let p = 0; p < 4; p++) {
        const px = x + (p & 1),
          py = y + (p >> 1);
        if (px < 0 || px >= W) continue;
        const i = (py * W + px) * 4;
        d[i] = this.inner[0];
        d[i + 1] = this.inner[1];
        d[i + 2] = this.inner[2];
        d[i + 3] = 255;
      }
    }
    this.x.putImageData(this.im, 0, 0);
  }
}

// ---------- drifting particles behind the enemy plate, one kind per modifier ----------
const AURA = {
  explosive: { c: ['#ff4c5b', '#ff8a3d', '#ffd23f'], up: 26, n: 14, s: 3, flick: 1 },
  timed: { c: ['#ffb300', '#fff4d6'], up: -18, n: 9, s: 3 },
  armored: { c: ['#7ee8ff', '#22d3ee'], up: 0, n: 7, s: 4, glint: 1 },
  thief: { c: ['#ffd23f', '#3ddc84'], up: 0, n: 7, s: 4, side: 60 },
  vampiric: { c: ['#f04cff', '#ff4c5b'], up: -34, n: 12, s: 3 },
  phantom: { c: ['#cfd8ff'], up: 9, n: 9, s: 8, fog: 1 },
  healer: { c: ['#ffe45c', '#fff4d6'], up: 22, n: 9, s: 4, plus: 1 },
  transformer: { c: ['#ff6a13', '#4aa8ff', '#ffd23f'], up: 0, n: 10, s: 4, orbit: 1 },
};

const JUICE = {
  on: true,
  flights: new Map(),
  hearts: [],
  init() {
    this.mult = new Fire($('mult-box'), [232, 38, 62], [255, 124, 116]);
    this.score = new Fire($('score-box'), [36, 112, 222], [126, 200, 255]);
    this.aura = $('enemy-fx').getContext('2d');
    this.parts = [];
    this.gfx = $('graph-fx');
    this.gx = this.gfx.getContext('2d');
    this.dust = [];
    // every control answers the pointer: a tick on hover, a click and a few sparks on press
    const hot = '.pbtn,.ibtn,.key,.item,.eq,.tgl,.tab,.pk,.linkbtn,.jgrid button,.seg button,.rjslot .rjcard,.coll-item .rjcard,.jpick';
    document.addEventListener('pointerover', (e) => {
      const el = e.target.closest && e.target.closest(hot + ',.hand .card,#menu-fan .card,.shopcard,.pack');
      if (!el || el === this._hov) return;
      this._hov = el;
      if (el.classList.contains('card')) AU.fx('cardHover');
      else if (!el.disabled) AU.fx('hover');
    });
    document.addEventListener('pointerout', (e) => {
      if (this._hov && !this._hov.contains(e.relatedTarget)) this._hov = null;
    });
    document.addEventListener(
      'click',
      (e) => {
        const el = e.target.closest && e.target.closest(hot);
        if (!el || el.disabled) return;
        if (!el.matches('.key,.eq,.tgl,.tab,[data-quiet]')) AU.fx('click');
        if (el.matches('.pbtn,.key,.eq,.item')) this.sparks(el);
      },
      true,
    );
    $('menu-fan').addEventListener('click', (e) => {
      const c = e.target.closest('.card');
      if (!c) return;
      if (OTWT.on) {
        if (c.querySelector('.face.otwt')) {
          game.renderMenu();
          AU.fx('slotOut');
        }
        return;
      } // a click deals the menu again
      const v = rnd(10);
      c.querySelector('.face').outerHTML = faceHTML(chance(0.18) ? { isJoker: true } : { value: v });
      c.classList.remove('flip');
      void c.offsetWidth;
      c.classList.add('flip');
      AU.fx('slotIn', v);
      OTWT.check();
    });
  },
  sparks(el, n = 7) {
    if (!this.on) return;
    const r = appRect(el),
      col = getComputedStyle(el).getPropertyValue('--c').trim() || '#ffd23f';
    for (let i = 0; i < n; i++) {
      const d = document.createElement('i'),
        a = Math.random() * Math.PI * 2;
      d.className = 'spark';
      d.style.background = i % 3 ? col : '#fff';
      const x = r.left + r.width * (0.5 + Math.cos(a) * 0.5),
        y = r.top + r.height * (0.5 + Math.sin(a) * 0.5);
      $('vfx').appendChild(d);
      d.animate(
        [
          { transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1 },
          { transform: `translate(${x + Math.cos(a) * 26}px,${y + Math.sin(a) * 22 + 10}px) scale(.2)`, opacity: 0 },
        ],
        { duration: 320 + Math.random() * 160, easing: 'cubic-bezier(.1,.7,.4,1)' },
      );
      setTimeout(() => d.remove(), 520);
    }
  },
  ring(x, y, color, size = 1) {
    if (!this.on) return;
    const d = document.createElement('i');
    d.className = 'ring';
    d.style.cssText = `left:${x}px;top:${y}px;border-color:${color};--s:${size}`;
    $('vfx').appendChild(d);
    setTimeout(() => d.remove(), 700);
  },
  bump(id) {
    const el = $(id);
    if (!el) return;
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  },
  // coins (or gems) hop from one place into the purse
  coins(n, from, to = 'coins-display', art = 'coin') {
    const b = $(to);
    if (!b || b.offsetParent === null || !this.on) {
      for (let i = 0; i < Math.min(n, 4); i++) setTimeout(() => AU.fx(art === 'gem' ? 'gem' : 'coin', i, 40), i * 80);
      return;
    }
    const [x1, y1] = centerOf(to),
      k = Math.min(n, 14);
    for (let i = 0; i < k; i++)
      setTimeout(() => {
        const im = document.createElement('img');
        im.src = SPR[art];
        im.className = 'fcoin';
        $('vfx').appendChild(im);
        const [x0, y0] = from,
          mx = (x0 + x1) / 2 + (Math.random() - 0.5) * 160,
          my = Math.min(y0, y1) - 60 - Math.random() * 80;
        im.animate(
          [
            { transform: `translate(${x0}px,${y0}px) scale(.5)` },
            { transform: `translate(${mx}px,${my}px) scale(1.2)`, offset: 0.5 },
            { transform: `translate(${x1}px,${y1}px) scale(.7)` },
          ],
          { duration: 520, easing: 'ease-in-out' },
        );
        setTimeout(() => {
          im.remove();
          AU.fx(art === 'gem' ? 'gem' : 'coin', i, 30);
          this.bump(to);
        }, 510);
      }, i * 55);
  },

  // ---------- card flights ----------
  // A flight reads its destination every frame, so it still lands on the card if the hand re-spreads while it is in the air.
  fly(card, from, to, ms = 330) {
    const f = document.createElement('div');
    f.className = 'flyer';
    f.innerHTML = faceHTML(card);
    $('vfx').appendChild(f);
    AU.fx('fly');
    return new Promise((done) => {
      const t0 = performance.now();
      let over = false;
      const end = () => {
        if (over) return;
        over = true;
        f.remove();
        done();
      };
      const step = () => {
        if (over) return;
        const p = Math.min(1, (performance.now() - t0) / ms),
          e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2,
          d = to(),
          lift = Math.sin(Math.PI * e) * 70;
        const x = from.x + (d.x - from.x) * e,
          y = from.y + (d.y - from.y) * e - lift,
          s = from.s + (d.s - from.s) * e + 0.12 * Math.sin(Math.PI * e),
          r = from.r + (d.r - from.r) * e + 9 * Math.sin(Math.PI * e) * (d.x < from.x ? -1 : 1);
        f.style.transform = `translate(${(x - 46).toFixed(2)}px,${(y - 64).toFixed(2)}px) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;
        if (p < 1) requestAnimationFrame(step);
        else end();
      };
      step();
      setTimeout(end, ms + 160); // also ends if the tab is hidden and frames stop
    });
  },
  // where things are, as {x, y centre, s scale, r rotation}
  poseOf(el, base = 92) {
    const r = appRect(el);
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, s: (el.offsetWidth || r.width) / base, r: 0 };
  },
  // a card in the hand, worked out from its fan position instead of being measured mid-transition
  handPose(el) {
    if (!el || !el.isConnected) return { x: 755, y: 730, s: 1, r: 0 };
    const g = (k) => parseFloat(el.style.getPropertyValue(k)) || 0,
      L = $('hand-layer'),
      a = (g('--r') * Math.PI) / 180,
      ox = L.offsetLeft + L.offsetWidth / 2,
      oy = L.offsetTop + L.offsetHeight - 4 - 128 + 243.2,
      arm = 243.2 - 64;
    return { x: ox + g('--x') + Math.sin(a) * arm, y: oy + g('--y') - Math.cos(a) * arm, s: 1, r: g('--r') };
  },

  // a new run starts cold
  douse() {
    this.litAt = 0;
    [this.mult, this.score].forEach((f) => {
      if (f) f.power = f.target = 0;
    });
  },

  // ---------- per-frame life ----------
  frame(t) {
    if (!this.mult) return;
    const g = game,
      play = g.scene === 'game';
    const on = this.on && play,
      rise = (ratio, full) => Math.log(ratio) / Math.log(full);
    this.mult.target = on && g.mult >= 1.75 ? Math.min(1.5, 0.25 + 0.75 * rise(g.mult / 1.75, 10 / 1.75)) : 0;
    // The round score catches fire when it reaches par, and remembers the score it lit at: par climbs with every
    // new level, so it stays alight until the score itself drops below that mark (a penalty, a wipe or a new round).
    if (this.litAt && g.roundScore < this.litAt) this.litAt = 0;
    if (!this.litAt && !g.infinity && g.roundPar > 0 && g.roundScore >= g.roundPar) this.litAt = g.roundPar;
    this.score.target = !on
      ? 0
      : g.infinity
        ? g.streak >= 3
          ? Math.min(1.5, 0.25 + (g.streak - 3) * 0.06)
          : 0
        : this.litAt
          ? Math.min(1.5, 0.3 + 0.7 * rise(g.roundScore / this.litAt, 5))
          : 0;
    this.mult.frame(t);
    this.score.frame(t);
    if ((this._mf || 0) <= 0.02 && this.mult.target > 0) AU.fx('fire', 0, 400);
    this._mf = this.mult.target;
    if (!this.on || !play) {
      if (this._drawn) {
        this.aura.clearRect(0, 0, 167, 31);
        this.gx.clearRect(0, 0, this.gfx.width, this.gfx.height);
        this._drawn = false;
      }
      return;
    }
    const dt = Math.min(0.05, (t - (this.lt || t)) / 1000);
    this.lt = t;
    this._drawn = true;
    this.auraFrame(t, dt);
    this.graphFrame(t, dt);
  },
  auraFrame(t, dt) {
    const x = this.aura,
      mods = game.emods.filter((m) => game.hasMod(m));
    x.clearRect(0, 0, 167, 31);
    mods.forEach((m) => {
      const A = AURA[m],
        have = this.parts.filter((p) => p.m === m).length;
      if (have < A.n && Math.random() < 0.25)
        this.parts.push({
          m,
          x: Math.random() * 167,
          y: A.up > 0 ? 32 : A.up < 0 ? -3 : Math.random() * 31,
          l: 0,
          d: 1 + Math.random() * 1.6,
          c: pick(A.c),
          ph: Math.random() * 6,
        });
    });
    this.parts = this.parts.filter((p) => {
      p.l += dt;
      if (p.l > p.d || !mods.includes(p.m)) return false;
      const A = AURA[p.m],
        k = p.l / p.d;
      p.y -= A.up * dt;
      if (A.side) p.x += A.side * dt * (p.ph > 3 ? 1 : -1);
      const px = p.x + Math.sin(p.l * 4 + p.ph) * (A.orbit ? 7 : 2),
        py = p.y + (A.orbit ? Math.cos(p.l * 4 + p.ph) * 7 : 0),
        s = A.s * (A.fog ? 1 + k * 2 : 1);
      x.globalAlpha = (A.fog ? 0.12 : 0.6) * Math.sin(Math.PI * k) * (A.flick && Math.random() < 0.2 ? 0.3 : 1);
      x.fillStyle = p.c;
      if (A.plus) {
        x.fillRect(px | 0, (py | 0) - 1, 1, 3);
        x.fillRect((px | 0) - 1, py | 0, 3, 1);
      } else if (A.glint) {
        x.fillRect(px | 0, py | 0, 1, 1);
        if (k > 0.3 && k < 0.7) {
          x.fillRect((px | 0) - 1, py | 0, 3, 1);
          x.fillRect(px | 0, (py | 0) - 1, 1, 3);
        }
      } else x.fillRect(px | 0, py | 0, s > 3 ? 2 + (A.fog ? 3 : 0) : 1, s > 3 ? 2 : 1);
      return true;
    });
    x.globalAlpha = 1;
  },
  // dust rising out of the area you are about to deal
  graphFrame(t, dt) {
    const V = game._gv,
      c = this.gfx,
      x = this.gx;
    if (!V || $('graph-win').classList.contains('collapsed') || !game.fn || game.mod('fog')) return x.clearRect(0, 0, c.width, c.height);
    if (c.width !== V.w || c.height !== V.h) {
      c.width = V.w;
      c.height = V.h;
    }
    x.clearRect(0, 0, V.w, V.h);
    const f = game.fn;
    if (!game.showMine && game.slotA && game.slotB && +game.slotA.value < +game.slotB.value) {
      if (this.dust.length < 26 && Math.random() < 0.5) {
        const X = +game.slotA.value + Math.random() * (game.slotB.value - game.slotA.value),
          h = f.evaluate(X);
        if (h > 0) this.dust.push({ X, Y: Math.random() * h * 0.8, h, l: 0, d: 0.7 + Math.random() * 0.8, s: 3 + rnd(3) });
      }
      this.dust = this.dust.filter((p) => {
        p.l += dt;
        if (p.l > p.d) return false;
        p.Y += p.h * 0.25 * dt;
        const k = p.l / p.d;
        x.globalAlpha = Math.sin(Math.PI * k) * 0.8;
        x.fillStyle = '#fff4d6';
        x.fillRect(Math.round(V.ox + p.X * V.sx), Math.round(V.oy - Math.min(p.Y, p.h) * V.sy), p.s, p.s);
        return true;
      });
    } else this.dust = [];
    x.globalAlpha = 1;
  },
};

/* =====================================================================
   GAME CORE  ·  state, scenes, slots, FTOC calculator, main loop, input
   ===================================================================== */
const ACC = ['#4aa8ff', '#ff4c5b', '#3ddc84', '#ffb703', '#b36bff', '#ff7bd0', '#22c7e0', '#ff8a3d', '#8fd14f', '#f0609e'];
const uid = () => Math.random().toString(36).slice(2);
function faceHTML(c) {
  if (c.isJoker)
    return `<div class="face joker"><div class="cn tl">JOKER</div><img class="jimg" src="${SPR.joker}"><div class="cn br">JOKER</div><i class="shine"></i></div>`;
  return `<div class="face" style="--acc:${ACC[c.value % ACC.length]}"><div class="cn tl">${c.value}</div><div class="num">${c.value}</div><div class="cn br">${c.value}</div><i class="shine"></i></div>`;
}
function rjCardHTML(id, cls = '', extra = '') {
  const r = RJ[id];
  return `<div class="rjcard r-${r.rarity} ${cls}" data-rj="${id}" style="--bd:${r.bd};--bg1:${r.bg1};--bg2:${r.bg2};--rc:${RARITY[r.rarity].color}"><div class="rs">ℜ</div><img class="art" src="${SPR[r.art]}"><div class="nm">${r.name.toUpperCase()}</div>${extra}</div>`;
}
const rarityTag = (id) => {
  const r = RARITY[RJ[id].rarity];
  return `<i class="rtag rt-${RJ[id].rarity}" style="background-color:${r.color}">${r.name.toUpperCase()}</i>`;
};
const darkCardHTML = (cls = '') => `<div class="rjcard dark ${cls}"><div class="q">?</div></div>`;
const modBadge = (m, off) => {
  const d = ENEMY_MODS[m];
  return `<span class="badge ${off ? 'off' : ''}" data-mod="${m}" data-tip="${d.name.toUpperCase()}|${modDesc(m)}" style="background:${d.color};color:${d.ink}"><img src="${SPR[d.art]}"><em>${d.name.toUpperCase()}</em></span>`;
};

const SETTINGS_KEY = 'integreat_settings';

// ---------- graphics presets: the screen-effect switches, set together ----------
const GFX_KEYS = ['curve', 'glow', 'vig', 'flicker', 'jitter', 'motion', 'juice'];
const gfxSet = (off, bg) => ({ ...Object.fromEntries(GFX_KEYS.map((k) => [k, !off.includes(k)])), bg });
// the painted background: coarse at 30 fps, full detail at 30 fps, or full detail at every frame
const BG_LEVELS = { low: 'LOW', half: '30 FPS', max: 'MAX' };
const GFX = {
  low: { name: 'Low', desc: 'For the smoothest play: no screen effects or idle animation, and a coarser background at 30 fps.', set: gfxSet(['curve', 'glow', 'flicker', 'jitter', 'motion', 'juice'], 'low') },
  medium: { name: 'Medium', desc: 'Everything but the convex screen and bloom. Background at 30 fps.', set: gfxSet(['curve', 'glow'], 'half') },
  high: { name: 'High', desc: 'Everything but the convex screen.', set: gfxSet(['curve'], 'max') },
  ultra: { name: 'Ultra', desc: 'Everything on.', set: gfxSet([], 'max') },
  custom: { name: 'Custom', desc: 'Your own mix of the background and screen effects below.' },
};
// the Custom mix is kept in a cookie (and in local storage, for places where cookies are off)
const GFX_COOKIE = 'integreat_gfx';
function loadCustomGfx() {
  let s = '';
  const m = document.cookie.match(new RegExp('(?:^|; )' + GFX_COOKIE + '=([0-9]+)'));
  if (m) s = m[1];
  try {
    if (!s) s = localStorage.getItem(GFX_COOKIE) || '';
  } catch (e) {}
  // one digit per switch, then the background level (absent in cookies saved before it existed)
  if (s.length < GFX_KEYS.length) return null;
  const bg = Object.keys(BG_LEVELS)[s[GFX_KEYS.length]] || 'max';
  return { ...Object.fromEntries(GFX_KEYS.map((k, i) => [k, s[i] === '1'])), bg };
}
function saveCustomGfx(S) {
  const s = GFX_KEYS.map((k) => (S[k] ? 1 : 0)).join('') + Object.keys(BG_LEVELS).indexOf(S.bg);
  document.cookie = `${GFX_COOKIE}=${s}; max-age=31536000; path=/; SameSite=Lax`;
  try {
    localStorage.setItem(GFX_COOKIE, s);
  } catch (e) {}
}

function loadSettings() {
  const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const d = {
    difficulty: 'normal',
    hints: false,
    method: true,
    curve: true,
    vig: true,
    flicker: !calm,
    jitter: !calm,
    glow: true,
    motion: !calm,
    juice: !calm,
    cursor: true,
    mobile: false,
    mobileChosen: false,
    gfxChosen: false,
    bg: 'max',
    amb: true,
    music: 60,
    sfx: 80,
    mode: 'main',
    infDiff: 'easy',
  };
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'),
      o = { ...d, ...saved };
    // Until the player picks a preset, phones and tablets start on Medium and everything else on Ultra.
    // Switches changed before presets existed (or a reduced-motion system) stay as they are, as Custom.
    if (!GFX[saved.gfx] || (saved.gfx === 'ultra' && !saved.gfxChosen)) {
      const touch = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
      o.gfx = GFX_KEYS.every((k) => o[k]) ? (touch ? 'medium' : 'ultra') : 'custom';
      if (o.gfx === 'custom') saveCustomGfx(o);
    }
    Object.assign(o, o.gfx === 'custom' ? loadCustomGfx() : GFX[o.gfx].set);
    if (!DIFFICULTY[o.difficulty] && o.difficulty !== 'custom') o.difficulty = 'normal';
    if (!INF_DIFF[o.infDiff]) o.infDiff = 'easy';
    if (!DIFFICULTY[o.difficulty] || !DIFFICULTY[o.difficulty].lock) o.difficulty = presetOf(o);
    return o;
  } catch (e) {
    return d;
  }
}
// Easy, Normal and Hard are just the four help switches, so changing a switch changes the preset
const presetOf = (o) => (o.hints ? (o.method ? 'easy' : 'custom') : o.method ? 'normal' : 'hard');
function loadDiscovered() {
  let s = '';
  const m = document.cookie.match(/(?:^|; )integreat_rj=([^;]*)/);
  if (m) s = decodeURIComponent(m[1]);
  try {
    if (!s) s = localStorage.getItem('integreat_rj') || '';
  } catch (e) {}
  return new Set(s.split(',').filter((id) => RJ[id]));
}

class Game {
  constructor() {
    this.scene = 'menu';
    this.mode = 'menu';
    this.state = 'idle';
    this.settings = loadSettings();
    this.hintsEnabled = this.settings.hints;
    this.yScale = 1;
    this.inAir = new Set();
    this.discovered = loadDiscovered();
    this.collPageNo = 0;
    this.token = 0;
    this._dev = false;
    this.cheats = Object.fromEntries(CHEATS.map(([k, , on]) => [k, on]));
    this.freshRun('menu');
    this.canvas = $('graph-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.pan = { x: 0, y: 0, zoom: 1 };
    this.isDraggingGraph = false;
    this.resizeGame();
    window.addEventListener('resize', () => this.resizeGame());
    window.addEventListener('orientationchange', () => this.resizeGame());
    if (window.visualViewport) visualViewport.addEventListener('resize', () => this.resizeGame());
    if (window.ResizeObserver) new ResizeObserver(() => this.resizeGame()).observe(document.documentElement);
    this.bindInputs();
    this.bindMarks();
    this.buildCalcKeys();
    this.applySettings();
    this.last = performance.now();
  }

  freshRun(mode) {
    this.mode = mode;
    this.infinity = false;
    this.shift = mode === 'run' ? (DIFFICULTY[this.settings.difficulty] || {}).shift || 0 : 0;
    this.rjSlots = 2;
    this.legend = null;
    this.streak = 0;
    this.bestStreak = 0;
    this.cleared = 0;
    this.span = {};
    this.rjLevelUsed = false;
    $('app-scaler').classList.remove('mode-inf');
    this.round = 0;
    this.coins = 0;
    this.gems = 0;
    this.earnedCoins = 0; // everything made this run, spent or not
    this.earnedGems = 0;
    this.skips = 0;
    this.totalScore = 0;
    this.roundScore = 0;
    this.displayRoundScore = 0;
    this.mult = 1.0;
    const sd = $('score-display');
    sd._anim = (sd._anim || 0) + 1;
    sd.innerText = '0';
    JUICE.douse();
    this.inventory = Object.fromEntries(ITEM_IDS.map((k) => [k, 0]));
    // booster pack upgrades
    this.jokerChance = 0;
    this.fatality = 0;
    this.interest = false;
    this.startMult = 0;
    this.extraTime = 0;
    this.safety = 0;
    this.coinBonus = 0;
    this.ownedRJ = [];
    this.equipped = [];
    this.rjUsed = {};
    this.opt = null;
    this.opts = [];
    this.stock = null;
    this.plan = null;
    this.blind = null;
    this.picker = null;
    this.hand = [];
    this.slotA = null;
    this.slotB = null;
    this.selectedId = null;
    this.hintIds = [];
    this.marks = [];
    this.marking = null;
    this.hoverMark = this.pinMark = null;
    this.calcBig = false;
    this.showMine = false;
    this.levels = [];
    this.levelInRound = 1;
    this.levelsPerRound = 1;
    this.roundWorth = 0;
    this.roundPar = 0;
    this.attacks = 0;
    this.levelAttacks = 0;
    this.fn = null;
    this.forms = [];
    this.formIdx = 0;
    this.heal = null;
    this.healT = 0;
    this.enemyHP = 0;
    this.maxHP = 0;
    this.armor = 0;
    this.stolen = 0;
    this.difficulty = 1;
    this.baseMods = [];
    this.emods = [];
    this.isBoss = false;
    this.snapshot = null;
    this.clearLevelEffects();
    this.clearRoundEffects();
    this.endBrainpower();
    this.resetCalc();
  }
  clearRoundEffects() {
    this.rjUsed = {};
    this.squeezeNext = false;
    this.partsNext = false;
    this.periodicNext = false;
    this.doubleNext = false;
    this.branchOn = false;
    this.mobiusOn = false;
    this.axiomOn = false;
    this.ramaOn = false;
    this.seriesOn = false;
    this.fourierOn = false;
    this.eulerOn = false;
    this.span = {};
  }
  clearLevelEffects() {
    this.boosterActive = false;
    this.wrapOn = false;
    this.epsilonOn = false;
    this.reflectNext = false;
    this.simpsonOn = false;
    this.reverseOn = false;
    this.imagNext = false;
    this.imagHeld = 0;
    this.clockStopped = false;
    this.freezeActive = false;
    this.freezeTimer = 0;
    this.domainActive = false;
    this.domainTimer = 0;
    $('domain-fx').classList.remove('on');
  }
  endBrainpower() {
    this.brainpowerActive = false;
    this.brainpowerTimer = 0;
  }

  // modifiers: a Domain seals all of them while it is open, Euler's Identity for the whole round
  get sealed() {
    return this.domainActive || this.eulerOn;
  }
  hasMod(m) {
    return !this.sealed && this.emods.includes(m);
  }
  get clocksStopped() {
    return this.freezeActive || this.clockStopped || this.sealed;
  }
  // the functions this enemy will have from now on, in attack order
  formSeq() {
    return this.hasMod('transformer') && this.forms.length > 1
      ? this.forms.map((_, i) => this.forms[(this.formIdx + i) % this.forms.length])
      : [this.fn];
  }
  get diff() {
    return this.mode === 'tutorial' ? DIFFICULTY.normal : DIFFICULTY[this.settings.difficulty] || DIFFICULTY.normal;
  }
  get showsF() {
    return !!this.fn && (this.hintsEnabled || this.brainpowerActive || this.fourierOn);
  }
  get isExplosive() {
    return this.hasMod('explosive');
  }
  get isTimed() {
    return this.hasMod('timed');
  }
  mod(m) {
    return !!(this.opt && this.opt.mods.includes(m));
  } // optional-round modifier
  wins(w) {
    return !!(this.opt && this.opt.wins.includes(w));
  }

  emit(evt, data) {
    if (this.mode === 'tutorial' && window.TUT) TUT.on(evt, data);
  }
  getScale() {
    return this._scale || 1;
  }
  resizeGame() {
    const w = document.documentElement.clientWidth || window.innerWidth,
      h = window.innerHeight;
    const s = (this._scale = Math.max(0.05, Math.min(w / 1280, h / 800)));
    $('app-scaler').style.transform = `translate(${((w - 1280 * s) / 2).toFixed(2)}px,${((h - 800 * s) / 2).toFixed(2)}px) scale(${s})`;
  }
  later(ms, fn) {
    const t = this.token;
    setTimeout(() => {
      if (this.token === t) fn();
    }, ms);
  }

  // ------------------------------------------------------------ scenes
  setScene(s) {
    this.scene = s;
    $('app-scaler').dataset.scene = s;
    FX.pulse(3);
    this.hideTip();
    if (s === 'menu') {
      BG.setTheme('menu');
      this.renderMenu();
    }
    if (s === 'collection') {
      BG.setTheme('coll');
      this.renderCollection();
    }
    if (s === 'hub') BG.setTheme('hub');
    if (s !== 'game') $('calc-win').classList.add('hidden');
    if (s === 'game' || s === 'hub') {
      this.renderStatus();
      this.renderPowerups();
    }
    this.music();
  }
  // which song belongs here. `fresh` draws a new variation, which then loops for the whole round.
  music(fresh) {
    const s = this.scene,
      boss = this.isBossRound();
    fresh = fresh || this._newRound;
    this._newRound = false;
    AU.scene(s === 'menu' || s === 'collection' ? 'menu' : s === 'hub' ? 'hub' : boss ? 'boss' : 'round', fresh);
    this.audioMood();
  }
  isBossRound() {
    return this.opt ? this.opt.type === 'boss' : !!(this.blind && this.blind.kind === 'boss');
  }
  audioMood() {
    AU.mood(
      this.state === 'over'
        ? 'dead'
        : !$('settings-modal').classList.contains('hidden')
          ? 'muffled'
          : this.domainActive && this.scene === 'game'
            ? 'domain'
            : 'clear',
    );
  }
  closeOverlays() {
    ['cashout', 'game-over-screen', 'confirm-modal', 'numpad-modal', 'joker-modal', 'trojan-modal', 'rj-zoom', 'settings-modal', 'picker', 'rj-table', 'builder-modal', 'sketch-modal'].forEach((id) =>
      $(id).classList.add('hidden'),
    );
    this.audioMood();
  }
  toMenu() {
    this.token++;
    this.state = 'idle';
    this.closeOverlays();
    if (window.TUT) TUT.stop();
    this.freshRun('menu');
    this.applySettings();
    this.setScene('menu');
  }
  startRun() {
    if (window.TUT) TUT.stop();
    this.token++;
    this.freshRun('run');
    this.closeOverlays();
    this.state = 'idle';
    this.applySettings();
    if (this.settings.mode === 'infinity') this.startInfinity(this.settings.infDiff);
    else this.openHub(true);
  }
  openCollection() {
    this.collPageNo = 0;
    this.setScene('collection');
  }

  // ------------------------------------------------------------ slots & selection
  cardById(id) {
    return this.hand.find((c) => c.id === id);
  }
  selectCard(id) {
    if (this.scene !== 'game' || this.state === 'over') return;
    if (this.marking) return this.markPick(id);
    this.selectedId = this.selectedId === id ? null : id;
    AU.fx(this.selectedId ? 'select' : 'deselect');
    ['a', 'b'].forEach((k) => $('slot-' + k).classList.toggle('armed', !!this.selectedId));
    this.renderHand();
    if (this.selectedId) this.emit('select');
  }
  clickSlot(k) {
    if (this.scene !== 'game' || this.state === 'over') return;
    const slotEl = $('slot-' + k),
      cur = k === 'a' ? this.slotA : this.slotB;
    if (this.marking) {
      if (cur && !cur.isPhantom) this.markPick(cur.id);
      return;
    }
    if (this.selectedId) {
      const card = this.cardById(this.selectedId);
      this.selectedId = null;
      ['a', 'b'].forEach((s) => $('slot-' + s).classList.remove('armed'));
      if (!card) return this.renderHand();
      const src = this.cardEl(card.id),
        tok = this.token;
      const go = () => {
        if (tok !== this.token || !this.cardById(card.id)) return;
        if (card.isJoker) this.askJoker(k, card);
        else this.fillSlot(k, card);
      };
      if (!src) return go();
      const face = appRect(src.querySelector('.face')),
        from = { x: face.left + face.width / 2, y: face.top + face.height / 2, s: 1.25, r: 0 };
      this.inAir.add(card.id);
      this.renderHand();
      JUICE.fly(card, from, () => JUICE.poseOf(slotEl)).then(() => {
        this.inAir.delete(card.id);
        go();
      });
    } else if (cur) {
      if (!this.unloadHorse()) {
        if (k === 'a') this.slotA = null;
        else this.slotB = null;
      }
      this.returnToHand(cur, slotEl);
      this.updateSlotUI();
      this.renderHand();
    } else AU.fx('deselect');
  }
  // put a card that was in a bound back into the hand, with a flight that cannot be confused by other renders
  returnToHand(c, slotEl, pose) {
    AU.fx('slotOut');
    if (c.isPhantom) return;
    const back = c.isJoker ? { ...c, value: 'JOKER' } : c;
    if (!this.cardById(back.id)) this.hand.push(back);
    const from = pose || JUICE.poseOf(slotEl),
      tok = this.token;
    this.inAir.add(back.id);
    this.renderHand();
    JUICE.fly(back, from, () => JUICE.handPose(this.cardEl(back.id))).then(() => {
      this.inAir.delete(back.id);
      if (tok === this.token) {
        const el = this.cardEl(back.id);
        if (el) el.classList.remove('flying');
      }
    });
  }
  cardEl(id) {
    return $('hand-container').querySelector(`.card:not(.discard)[data-id="${id}"]`);
  }
  allowed(v) {
    return !this.fn || this.fn.dom.includes(v);
  }
  numberGrid(on, call) {
    return ALL_VALUES.map(
      (n) =>
        `<button class="${on === n ? 'on' : ''}" ${this.allowed(n) ? '' : 'disabled data-tip="NOT AVAILABLE|This enemy has no clean value here."'} onclick="${call(n)}">${n}</button>`,
    ).join('');
  }
  askJoker(k, card) {
    this.tempJokerSlot = k;
    this.tempJokerData = card;
    $('joker-grid').innerHTML = this.numberGrid(null, (n) => `game.selectJokerValue(${n})`);
    $('joker-modal').classList.remove('hidden');
    AU.fx('joker');
    this.renderHand();
  }
  selectJokerValue(v) {
    if (!this.tempJokerSlot || !this.allowed(v)) return;
    this.fillSlot(this.tempJokerSlot, { ...this.tempJokerData, value: v, isJoker: true });
    $('joker-modal').classList.add('hidden');
    this.tempJokerSlot = null;
  }
  cancelJoker() {
    $('joker-modal').classList.add('hidden');
    this.tempJokerSlot = null;
    this.renderHand();
  }
  fillSlot(k, card) {
    const held = k === 'a' ? this.slotA : this.slotB;
    if (held && held.isPhantom) this.unloadHorse();
    const prev = k === 'a' ? this.slotA : this.slotB,
      el = $('slot-' + k);
    this.hand = this.hand.filter((c) => c.id !== card.id);
    this._placed = card.id;
    if (k === 'a') this.slotA = card;
    else this.slotB = card;
    if (prev && prev.id !== card.id) this.returnToHand(prev, el);
    if (this.selectedId === card.id) this.selectedId = null;
    this.updateSlotUI();
    this.renderHand();
    AU.fx('slotIn', +card.value);
    this.emit('slot', { k, value: card.value });
  }
  updateSlotUI() {
    ['a', 'b'].forEach((k) => {
      const c = k === 'a' ? this.slotA : this.slotB,
        el = $('slot-' + k);
      el.classList.toggle('hinted', !!(c && this.hintIds.includes(c.id)));
      if (c) {
        el.classList.add('filled');
        const cls = c.isPhantom ? 'ph' : c.isJoker ? 'jk' : '',
          mini = c.isPhantom ? 'ℜ' : c.value;
        el.innerHTML = `<div class="mface ${cls}" style="--acc:${ACC[c.value % ACC.length]}"><div class="c">${mini}</div><div class="n">${c.value}</div><div class="c br">${mini}</div>${c.isJoker ? `<img src="${SPR.joker}">` : ''}${this.tagsHTML(c.id)}</div>`;
      } else {
        el.classList.remove('filled');
        el.innerHTML = `<span class="ph">${k}</span>`;
      }
    });
    this.updatePreview();
  }
  updatePreview() {
    const btn = $('btn-integrate'),
      preview = $('calculation-preview'),
      vm = $('validation-msg');
    vm.innerText = '';
    const real = this.showsF;
    $('hint-indicator').innerText = this.brainpowerActive
      ? 'BRAINPOWER'
      : this.fourierOn
        ? 'FOURIER'
        : this.hintsEnabled
          ? 'HINTS ON'
          : this.userF
            ? 'USING YOUR F(x)'
            : '';
    $('math-feedback').style.opacity = real ? 1 : 0;
    this.syncMyF();
    this.renderFx();
    $('user-f').innerHTML = this.userF
      ? `F = <span class="math">${astHTML(this.userAST, true)}</span>${real ? ' <span style="color:#7d75a8">(overridden)</span>' : ''}`
      : 'No F(x) entered';
    if (!this.slotA || !this.slotB) {
      btn.disabled = true;
      preview.innerHTML = '? − ? = ?';
      return;
    }
    const a = parseInt(this.slotA.value),
      b = parseInt(this.slotB.value);
    if (a === b || (a > b && !this.reverseOn)) {
      btn.disabled = true;
      vm.innerText = a === b ? 'Zero width (a = b)' : `Invalid: a (${a}) > b (${b})`;
      preview.innerHTML = '<span style="color:#ff4c5b">INVALID BOUNDS</span>';
      return;
    }
    btn.disabled = this.state !== 'play';
    const nice = (v) => {
      const s = toMixed(v).replace('-', '−');
      return v < -1e-6 ? `(${s})` : s;
    };
    const show = (Fa, Fb, c1, c2, c3) =>
      `<span style="color:${c1}">${toMixed(Fb).replace('-', '−')}</span> − <span style="color:${c2}">${nice(Fa)}</span> = <b style="color:${c3}">${toMixed(Fb - Fa).replace('-', '−')}</b>`;
    if (real) preview.innerHTML = show(this.fn.anti(a), this.fn.anti(b), '#4aa8ff', '#b36bff', '#fff');
    else if (this.simpsonOn || this.fn.sketch) preview.innerHTML = `DAMAGE = <b style="color:#d0ffb0">${toMixed(this.fn.area(a, b)).replace('-', '−')}</b>`;
    else if (this.userF) {
      const Fa = this.userF(a),
        Fb = this.userF(b);
      preview.innerHTML =
        isFinite(Fa) && isFinite(Fb)
          ? show(Fa, Fb, '#2ee6c0', '#2ee6c0', '#2ee6c0')
          : '<span style="color:#ff4c5b">your F(x) is undefined here</span>';
    } else preview.innerHTML = `F(${b}) − F(${a}) = ?`;
  }

  // ------------------------------------------------------------ FTOC calculator (token list + caret)
  buildCalcKeys() {
    const K = [
      ['sin', 'sin(', 'tr'],
      ['cos', 'cos(', 'tr'],
      ['tan', 'tan(', 'tr'],
      ['sec', 'sec(', 'tr'],
      ['ln', 'ln(', 'tr'],
      ['log<sub>2</sub>', 'log2(', 'tr'],
      ['DEL', 'DEL', 'fn'],
      ['sin<sup>−1</sup>', 'arcsin(', 'tr'],
      ['tan<sup>−1</sup>', 'arctan(', 'tr'],
      ['√', 'sqrt(', 'tr'],
      ['π', 'π', 'tr'],
      ['e', 'e', 'tr'],
      ['x<sup>n</sup>', '^', 'op'],
      ['CLR', 'CLR', 'fn'],
      ['x', 'x', ''],
      ['7', '7', 'num'],
      ['8', '8', 'num'],
      ['9', '9', 'num'],
      ['(', '(', 'op'],
      [')', ')', 'op'],
      ['◀', 'LEFT', 'nav'],
      ['x²', 'x^2', ''],
      ['4', '4', 'num'],
      ['5', '5', 'num'],
      ['6', '6', 'num'],
      ['×', '*', 'op'],
      ['÷', '/', 'op'],
      ['▶', 'RIGHT', 'nav'],
      ['x³', 'x^3', ''],
      ['1', '1', 'num'],
      ['2', '2', 'num'],
      ['3', '3', 'num'],
      ['+', '+', 'op'],
      ['−', '-', 'op'],
      ['.', '.', 'num'],
      ['0', '0', 'num'],
      ['SET F(x)', 'SET', 'ok'],
    ];
    $('calc-keys').innerHTML = K.map(
      ([l, v, c]) => `<button class="key ${c}" ${v === 'SET' ? 'style="grid-column:span 6"' : ''} data-k="${v}">${l}</button>`,
    ).join('');
    $('calc-keys').addEventListener('click', (e) => {
      const b = e.target.closest('.key');
      if (b) this.calcKey(b.dataset.k);
    });
    window.addEventListener('keydown', (e) => {
      if (this.pad || $('calc-win').classList.contains('hidden') || this.scene !== 'game' || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key,
        map = { Backspace: 'DEL', Enter: 'SET', ArrowLeft: 'LEFT', ArrowRight: 'RIGHT' };
      if (k === 'Escape') this.toggleCalc();
      else if (map[k]) this.calcKey(map[k]);
      else if (/^[0-9a-z+\-*/^().π√]$/i.test(k)) this.calcKey(k.toLowerCase());
      else return;
      e.preventDefault();
    });
    this.renderCalc();
  }
  resetCalc() {
    this.calcToks = [];
    this.calcPos = 0;
    this.userF = null;
    this.userAST = null;
    this.userSrc = '';
  }
  calcMsg(t, c = '#a79fd0') {
    $('calc-msg').innerHTML = `<span style="color:${c}">${t}</span>`;
  }
  calcKey(k) {
    const T = this.calcToks;
    if (k !== 'SET') AU.fx(k === 'CLR' || k === 'DEL' ? 'back' : 'key', k.charCodeAt(0));
    if (k === 'DEL') {
      if (this.calcPos > 0) T.splice(--this.calcPos, 1);
    } else if (k === 'LEFT') this.calcPos = Math.max(0, this.calcPos - 1);
    else if (k === 'RIGHT') this.calcPos = Math.min(T.length, this.calcPos + 1);
    else if (k === 'CLR') {
      this.resetCalc();
      this.updatePreview();
    } else if (k === 'SET') {
      try {
        let src = T.join('');
        const open = (src.match(/\(/g) || []).length - (src.match(/\)/g) || []).length;
        if (open > 0) src += ')'.repeat(open);
        const ast = parseAST(src),
          f = compile(ast),
          dom = this.fn ? this.fn.dom : ALL_VALUES;
        if (!dom.some((v) => isFinite(f(v)))) throw 'undefined on every card value';
        this.userF = f;
        this.userAST = ast;
        this.userSrc = src;
        AU.fx('calcSet');
        this.calcMsg('Saved! Bounds now use your F(x).', '#3ddc84');
        this.updatePreview();
        FX.pulse(1.5);
        this.emit('calcSet', src);
      } catch (err) {
        AU.fx('deny');
        this.calcMsg(`Can't read that: ${typeof err === 'string' ? err : 'syntax error'}`, '#ff4c5b');
      }
      return this.renderCalc(true);
    } else if (T.length < 90) {
      const parts = /^x\^\d$/.test(k) ? ['x', '^', k[2]] : [k];
      T.splice(this.calcPos, 0, ...parts);
      this.calcPos += parts.length;
    }
    this.renderCalc();
  }
  renderCalc(keepMsg) {
    const T = this.calcToks;
    $('calc-expr').innerHTML = 'F(x) = ' + prettyExpr(T.slice(0, this.calcPos).join('') + CARET + T.slice(this.calcPos).join(''));
    if (!keepMsg) this.calcMsg(this.showsF ? 'The true F(x) is showing: it overrides yours.' : 'Type F(x), then press SET.');
  }
  toggleCalc() {
    const w = $('calc-win');
    if (w.classList.contains('hidden') && this.mod('noCalc'))
      return (AU.fx('deny'), spawnFloatingText('DEAD BATTERIES!', ...centerOf('console-win'), 'text-slate-400'));
    w.classList.toggle('hidden');
    const open = !w.classList.contains('hidden');
    AU.fx(open ? 'open' : 'close');
    if (open) this.setCalcBig(this.settings.mobile);
    this.renderCalc();
    if (open) this.emit('calcOpen');
    if (this.mode === 'tutorial') TUT.placeBubble();
  }
  // the expanded calculator leaves the enemy and the console in view
  setCalcBig(big) {
    this.calcBig = !!big;
    $('calc-win').classList.toggle('big', this.calcBig);
    const b = $('calc-size');
    b.firstElementChild.src = SPR[this.calcBig ? 'shrink' : 'expand'];
    b.dataset.tip = this.calcBig ? 'SHRINK|Back to the small calculator.' : 'EXPAND|A bigger calculator with bigger keys.';
    b.setAttribute('aria-label', this.calcBig ? 'Shrink the calculator' : 'Expand the calculator');
    if (this.mode === 'tutorial') TUT.placeBubble();
  }
  toggleCalcSize() {
    this.setCalcBig(!this.calcBig);
    AU.fx(this.calcBig ? 'open' : 'close');
  }

  // ------------------------------------------------------------ the player's F(x) on the graph
  syncMyF() {
    if (!this.userF) this.showMine = false;
    const b = $('myf-btn');
    b.classList.toggle('hidden', !this.userF);
    b.classList.toggle('teal', !this.showMine);
    b.classList.toggle('gold', this.showMine);
    b.textContent = this.showMine ? 'SHOW ENEMY FUNCTION' : 'SHOW MY ANTIDERIVATIVE';
  }
  toggleMyF() {
    if (!this.userF) return;
    this.showMine = !this.showMine;
    this.pan = { x: 0, y: 0, zoom: 1 };
    this.setYScale(1);
    $('graph-win').classList.remove('collapsed');
    $('graph-collapse').textContent = '▾';
    AU.fx('tab');
    this.syncMyF();
    this.emit('showMyF');
  }

  // ------------------------------------------------------------ loop (all timers use real seconds)
  loop(t) {
    const dt = Math.min(0.25, (t - this.last) / 1000);
    this.last = t;
    if (this._tipEl && !this._tipEl.isConnected) {
      this._tipEl = null;
      this.hideTip();
    } // what it described is gone
    const paused = !$('settings-modal').classList.contains('hidden') || !$('sketch-modal').classList.contains('hidden') || (window.TUT && TUT.pausesTimers());
    if (this.scene === 'game' && this.state === 'play' && !paused) this.tick(dt);
    if (this.scene === 'game' && !$('graph-win').classList.contains('collapsed') && this.fn) this.renderGraph();
    this.devReadout(dt);
  }
  tick(dt) {
    let fx = false;
    if (this.brainpowerActive) {
      this.brainpowerTimer -= dt;
      fx = true;
      if (this.brainpowerTimer <= 0) {
        this.endBrainpower();
        this.updatePreview();
        this.renderPowerups();
        this.renderCalc(true);
      }
    }
    if (this.freezeActive) {
      this.freezeTimer -= dt;
      fx = true;
      if (this.freezeTimer <= 0) {
        this.freezeActive = false;
        AU.fx('thaw');
        this.renderPowerups();
      }
    }
    if (this.domainActive) {
      this.domainTimer -= dt;
      fx = true;
      $('message-log').innerHTML = `<span style="color:#f0c8ff">DOMAIN EXPANSION</span> collapses in ${Math.ceil(Math.max(0, this.domainTimer))} sec`;
      if (this.domainTimer <= 0) this.collapseDomain();
    }
    const stopped = this.clocksStopped || this.cheat('noClock');
    $('timer-container').classList.toggle('frozen', stopped);
    if (fx) this.renderFx(true);
    if (this.hasMod('timed') || (this.emods.includes('timed') && this.levelTimer > 0)) {
      if (!stopped) this.levelTimer -= dt * (this.mod('overclock') ? 1.5 : 1);
      const td = $('timer-display'),
        sec = Math.ceil(Math.max(0, this.levelTimer));
      td.innerText = sec + ' sec';
      td.classList.toggle('blink-anim-fast', this.levelTimer <= 10 && !stopped);
      if (!stopped && sec <= 10 && sec !== this._lastSec) AU.fx('tick', sec <= 5);
      this._lastSec = sec;
      if (this.levelTimer <= 0) return this.handleTimeout();
    }
    if (this.hasMod('healer') && this.enemyHP > 0.01) {
      const hurt = this.enemyHP < this.maxHP - 0.01;
      if (hurt && !stopped) {
        this.healT -= dt;
        if (this.healT <= 0) this.healerHeals();
      } else if (!hurt) this.healT = this.heal.every;
      $('heal-val').innerText =
        `+${this.heal.amt} HP ${hurt ? (stopped ? 'PAUSED' : 'IN ' + Math.ceil(Math.max(0, this.healT)) + 's') : 'EVERY ' + this.heal.every + 's'}`;
      $('heal-tag').classList.toggle('hot', hurt && !stopped);
    }
    if (this.emods.includes('phantom')) {
      this.phantomT -= dt;
      $('function-display').classList.toggle('gone', this.phantomT <= 0 && !this.sealed && !this.showsF);
    }
    if (this.opt && this.opt.timeLimit && !stopped) {
      this.opt.timeLeft -= dt;
      if ((this._optTick = (this._optTick || 0) + dt) > 0.25) {
        this._optTick = 0;
        this.renderStatus();
      }
      const sec = Math.ceil(this.opt.timeLeft);
      if (sec <= 10 && sec !== this._optSec) AU.fx('tick', sec <= 5);
      this._optSec = sec;
      if (this.opt.timeLeft <= 0) {
        this.state = 'resolving';
        AU.fx('timeout');
        this.failOptional('The round time limit ran out');
      }
    }
  }
  healerHeals() {
    const [x, y] = centerOf('enemy-win'),
      n = Math.min(this.heal.amt, this.maxHP - this.enemyHP);
    this.enemyHP += n;
    this.healT = this.heal.every;
    spawnFloatingText(`+${toMixed(n)} HP`, x + 190, y + 40, 'text-yellow-300');
    AU.fx('heal');
    this.updateHPUI();
    this.hintIds = [];
    this.renderHand();
    if (this.fourierOn) this.showHint();
  }

  // everything currently switched on, with a countdown where there is one
  renderFx(tickOnly) {
    const sec = (t) => Math.ceil(Math.max(0, t)),
      L = [];
    if (this.brainpowerActive)
      L.push(['brain', sec(this.brainpowerTimer), 25, this.brainpowerTimer, 'BRAINPOWER|The true F(x) and every evaluation are shown.', '#b36bff']);
    if (this.freezeActive)
      L.push(['snow', sec(this.freezeTimer), 15, this.freezeTimer, 'FROZEN|Every clock is stopped until this runs out.', '#7ee8ff']);
    if (this.domainActive)
      L.push(['domain', sec(this.domainTimer), 20, this.domainTimer, 'DOMAIN EXPANSION|Modifiers sealed, clock stopped.', '#f0c8ff']);
    if (this.clockStopped) L.push(['infinity', '', 0, 0, 'LIMIT AT INFINITY|Every clock is stopped for this level.', '#7ee8ff']);
    if (this.boosterActive) L.push(['bolt', '', 0, 0, 'SCORE BOOST|Your next Perfect Kill this level scores triple.', '#ffd23f']);
    if (this.wrapOn) L.push(['bubble', '', 0, 0, "BUBBLE WRAP|Your next overkill costs nothing and won't detonate.", '#7ee8ff']);
    if (this.squeezeNext) L.push(['squeeze', '', 0, 0, "SQUEEZE THEOREM|Your next attack can't overkill.", '#b36bff']);
    if (this.partsNext) L.push(['parts', '', 0, 0, 'BY PARTS|Your next score gain is doubled.', '#4aa8ff']);
    if (this.epsilonOn) L.push(['target', '', 0, 0, 'EPSILON-DELTA|Overkills under 15% of max HP count as Perfect Kills this level.', '#ffd23f']);
    if (this.reflectNext) L.push(['mirror', '', 0, 0, 'ABSOLUTE VALUE|Your next overkill bounces off.', '#d6f6ff']);
    if (this.simpsonOn) L.push(['bars', '', 0, 0, "SIMPSON'S RULE|The console shows the damage of any bounds this level.", '#d0ffb0']);
    if (this.periodicNext) L.push(['loop', '', 0, 0, 'PERIODIC FUNCTION|The cards of your next attack come back.', '#b0ffe0']);
    if (this.doubleNext) L.push(['twin', '', 0, 0, 'DOUBLE INTEGRAL|Your next attack deals double damage.', '#ff8a3d']);
    if (this.reverseOn) L.push(['reverse', '', 0, 0, 'ORIENTATION REVERSAL|a may be greater than b: the attack heals.', '#ffc0c8']);
    if (this.imagNext) L.push(['iunit', '', 0, 0, 'IMAGINARY UNIT|Your next attack is held back.', '#d0c0ff']);
    if (this.imagHeld) L.push(['iunit', '+i', 0, 0, `IMAGINARY DAMAGE|${toMixed(this.imagHeld)} lands with your next attack.`, '#ff7ad9']);
    if (this.branchOn) L.push(['branch', '', 0, 0, 'BRANCH CUT|If the run would end this round, the round starts over.', '#ffffff']);
    [
      ['mobiusOn', 'mobius', 'MOBIUS STRIP|The lower-bound card of every attack comes back.'],
      ['axiomOn', 'choice', 'AXIOM OF CHOICE|Every card is a Joker.'],
      ['ramaOn', 'notebook', "RAMANUJAN'S NOTEBOOK|Perfect Kills pay 3 coins and raise your starting mult."],
      ['seriesOn', 'series', 'DIVERGENT SERIES|Triple mult per attack, +1.0 on Perfect Kills.'],
      ['fourierOn', 'waves', 'FOURIER TRANSFORM|F(x) and a perfect pair are always shown.'],
      ['eulerOn', 'euler', "EULER'S IDENTITY|Modifiers sealed, every killing blow is perfect, mult gains doubled."],
    ].forEach(([k, art, tip]) => {
      if (this[k]) L.push([art, this.infinity ? this.span[k] : '', 0, 0, tip, '#c77dff']);
    });
    const sig = L.map((l) => l[0] + l[1]).join(),
      box = $('fx-row');
    if (sig !== this._fxSig) {
      this._fxSig = sig;
      box.innerHTML = L.map(
        (l) =>
          `<span class="fxchip" data-tip="${l[4]}" style="--fc:${l[5]}"><img src="${SPR[l[0]]}">${l[1] !== '' ? `<b>${l[1]}${l[2] ? 's' : typeof l[1] === 'number' ? 'L' : ''}</b>` : ''}${l[2] ? '<u><i></i></u>' : ''}</span>`,
      ).join('');
    }
    let k = 0;
    const bars = box.querySelectorAll('u i');
    L.forEach((l) => {
      if (l[2] && bars[k]) bars[k++].style.width = Math.max(0, (l[3] / l[2]) * 100) + '%';
    });
    const fz = $('freeze-tag');
    fz.classList.toggle('hidden', !this.freezeActive);
    if (this.freezeActive) fz.lastElementChild.innerText = sec(this.freezeTimer) + 's';
  }

  // ------------------------------------------------------------ inputs
  bindInputs() {
    window.addEventListener('pointerdown', (e) => this.detectTouch(e), true);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.cancelAbort();
    });
    $('btn-integrate').addEventListener('click', () => this.performIntegration());
    ['a', 'b'].forEach((k) => {
      const slot = $('slot-' + k);
      slot.addEventListener('click', () => this.clickSlot(k));
    });
    this.bindYScale();
    this.canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        this.pan.zoom = Math.max(0.15, Math.min(this.pan.zoom * Math.exp(-e.deltaY * 0.001), 8));
      },
      { passive: false },
    );
    this.bindGraphPointers();
    // hand: tilt toward cursor, click to select, drag to place
    this.bindDrag();
    const hc = $('hand-container');
    hc.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.card');
      if (!card) return;
      const r = card.querySelector('.face').getBoundingClientRect();
      card.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 26 + 'deg');
      card.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 26 + 'deg');
    });
    hc.addEventListener('mouseout', (e) => {
      const c = e.target.closest('.card');
      if (c) {
        c.style.removeProperty('--rx');
        c.style.removeProperty('--ry');
      }
    });
    hc.addEventListener('click', (e) => {
      const c = e.target.closest('.card');
      if (c && !c.classList.contains('discard') && !c.classList.contains('flying')) this.selectCard(c.dataset.id);
    });
    // one tooltip for everything: Riemann's Jokers (data-rj) and "TITLE|text" hints (data-tip)
    document.addEventListener('mousemove', (e) => {
      const el = e.target.closest && e.target.closest('[data-rj],[data-tip]'),
        tip = $('tooltip');
      if (!el || el.closest('#rj-zoom,#coll-scene')) {
        this._tipEl = null;
        return tip.classList.add('hidden');
      }
      this._tipEl = el;
      if (el.dataset.rj) {
        const id = el.dataset.rj,
          r = RJ[id];
        tip.innerHTML = `${rarityTag(id)}<b>${r.name.toUpperCase()}</b>${rjDesc(id)}<i>${this.infinity ? `Costs ${RARITY[r.rarity].inf} coins per use` : rjLimit(id)} · ${this.owned().includes(id) ? 'You own this' : r.cost + ' ' + (r.currency || 'coins')}</i>`;
      } else {
        const [t, d] = el.dataset.tip.split('|');
        tip.innerHTML = `<b>${t}</b>${d}`;
      }
      tip.classList.remove('hidden');
      const app = $('app-scaler').getBoundingClientRect(),
        s = this.getScale(),
        h = tip.offsetHeight;
      let x = (e.clientX - app.left) / s + 18,
        y = (e.clientY - app.top) / s + 12;
      if (x > 1280 - 250) x -= 268;
      if (y + h > 786) y = Math.max(10, y - h - 24);
      tip.style.left = x + 'px';
      tip.style.top = y + 'px';
    });
  }
  // one finger or the mouse drags the graph; two fingers pinch to zoom around the point between them
  bindGraphPointers() {
    const cv = this.canvas,
      held = new Map();
    const at = (e) => pointerApp(e.clientX, e.clientY);
    const grip = () => {
      const [p, q = p] = [...held.values()];
      return { x: (p[0] + q[0]) / 2, y: (p[1] + q[1]) / 2, d: Math.hypot(p[0] - q[0], p[1] - q[1]) };
    };
    cv.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || held.size >= 2) return;
      held.set(e.pointerId, at(e));
      this.isDraggingGraph = true;
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (x) {}
    });
    cv.addEventListener('pointermove', (e) => {
      if (!held.has(e.pointerId)) return;
      const was = grip();
      held.set(e.pointerId, at(e));
      const now = grip(),
        P = this.pan;
      if (was.d > 0 && now.d > 0) {
        const z = Math.max(0.15, Math.min((P.zoom * now.d) / was.d, 8)),
          r = z / P.zoom,
          box = appRect(cv),
          mx = was.x - box.left - box.width / 2,
          my = was.y - box.top - box.height / 2;
        P.x = mx - (mx - P.x) * r;
        P.y = my - (my - P.y) * r;
        P.zoom = z;
      }
      P.x += now.x - was.x;
      P.y += now.y - was.y;
    });
    const lift = (e) => {
      held.delete(e.pointerId);
      this.isDraggingGraph = held.size > 0;
    };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => cv.addEventListener(t, lift));
  }
  // the vertical slider on the graph: a multiplier on the automatic y-axis, from x0.1 to x10
  bindYScale() {
    const el = $('yscale'),
      tr = $('ys-track');
    let drag = false,
      last = 0;
    const set = (u) => {
      u = Math.max(0, Math.min(1, u));
      if (Math.abs(u - 0.5) < 0.025) u = 0.5;
      this.setYScale(Math.pow(10, (u - 0.5) * 2));
      const d = Math.round(u * 24);
      if (d !== last) {
        last = d;
        AU.fx('detent', u);
      }
    };
    const from = (e) => {
      const r = tr.getBoundingClientRect();
      set(1 - (e.clientY - r.top) / r.height);
    };
    el.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      drag = true;
      el.classList.add('drag');
      try {
        el.setPointerCapture(e.pointerId);
      } catch (x) {}
      from(e);
      e.preventDefault();
      e.stopPropagation();
    });
    el.addEventListener('pointermove', (e) => {
      if (drag) from(e);
    });
    ['pointerup', 'pointercancel'].forEach((t) =>
      el.addEventListener(t, () => {
        if (drag) {
          drag = false;
          el.classList.remove('drag');
          this.emit('yscale');
        }
      }),
    );
    el.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        set(this.ysU() - Math.sign(e.deltaY) * 0.04);
      },
      { passive: false },
    );
    el.addEventListener('mousedown', (e) => e.stopPropagation());
    tr.addEventListener('keydown', (e) => {
      const d = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[e.key];
      if (d) {
        set(this.ysU() + d);
        e.preventDefault();
        e.stopPropagation();
      }
    });
    $('ys-auto').addEventListener('click', () => this.setYScale(1));
  }
  ysU() {
    return Math.log10(this.yScale) / 2 + 0.5;
  }
  setYScale(v) {
    this.yScale = v;
    const u = this.ysU();
    $('ys-thumb').style.bottom = u * 100 + '%';
    $('ys-track').setAttribute('aria-valuenow', v.toFixed(2));
    $('ys-auto').classList.toggle('on', Math.abs(v - 1) < 0.001);
    $('ys-val').innerText = '×' + (v >= 9.95 ? '10' : v.toFixed(v < 1 ? 2 : 1));
  }
  hideTip() {
    $('tooltip').classList.add('hidden');
  }
}

/* =====================================================================
   A RUN  ·  blinds, levels, combat, optional rounds, pay-outs
   ===================================================================== */
Object.assign(Game.prototype, {
  // ------------------------------------------------------------ building rounds
  stdLevels(n) {
    return Math.min(5, 3 + Math.floor((n - 1) / 3));
  },
  // kind: std | small | big | boss. Levels are generated here, so the hub can show exactly what is coming.
  makeBlind(n, kind) {
    // on Master and Insane the enemies are as hard as they would normally be `shift` rounds later
    const e = n + this.shift,
      base = this.stdLevels(n),
      chance = e < 2 ? 0 : Math.min(0.65, 0.12 + 0.06 * e),
      two = e >= 7 ? 0.3 : 0;
    const b = { n, kind, coinMult: 1, levels: [] };
    let count = base + (kind === 'std' && n >= 4 && Math.random() < 0.4 ? 1 : 0);
    if (kind === 'small') {
      count = base + 1;
      b.coinMult = 0.8;
    }
    if (kind === 'big') {
      count = n >= 9 ? 4 : 3;
      b.coinMult = 1.6;
    }
    if (kind === 'boss') count = 1;
    for (let i = 0; i < count; i++) {
      let d = e,
        modCount = 0;
      if (kind === 'std') {
        d = Math.max(1, e - 1 + rnd(3));
        if (e === 1) d = 1 + rnd(2);
        modCount = Math.random() < chance ? 1 + (Math.random() < two) : 0;
      }
      if (kind === 'small') {
        d = Math.max(1, e - 1 - rnd(2));
        modCount = Math.random() < chance * 0.5 ? 1 : 0;
      }
      if (kind === 'big') {
        d = e + 2 + rnd(2);
        modCount = 1 + (Math.random() < 0.3 + 0.03 * e) + (e >= 10 && Math.random() < 0.3);
      }
      if (kind === 'boss') {
        d = e + 1;
        modCount = e >= 15 ? 2 : e >= 9 ? 1 + (Math.random() < 0.4) : e >= 6 && Math.random() < 0.5 ? 1 : 0;
      }
      const lv = LevelGenerator.generate({ difficulty: d, round: e, isBoss: kind === 'boss', modCount, jokerChance: this.jokerChance });
      // a boss round is one level, so that level is worth a whole regular round of the same difficulty
      lv.worth = kind === 'boss' ? levelWorth(lv) * base * 1.2 : levelWorth(lv);
      lv.par = levelPar(lv);
      b.levels.push(lv);
    }
    b.est =
      this.clearBonus(n) +
      Math.round(b.levels.reduce((s, l) => s + l.worth, 0) * b.coinMult * (kind === 'boss' ? 1.1 : 1.3) * (1 + this.coinBonus) * this.diff.coins);
    return b;
  },
  clearBonus(n) {
    return Math.round((4 + Math.floor(n / 2)) * this.diff.coins);
  },
  // what the hub offers next: a boss, one standard blind, or a choice between small and big
  planNext() {
    const n = this.round + 1;
    if (n % 3 === 0) return { n, options: [this.makeBlind(n, 'boss')] };
    if (n >= 4 && Math.random() < 0.6) return { n, options: [this.makeBlind(n, 'small'), this.makeBlind(n, 'big')] };
    return { n, options: [this.makeBlind(n, 'std')] };
  },

  beginMainRound(blind) {
    this.round = blind.n;
    this.blind = blind;
    this.opt = null;
    this.startRound(blind.levels);
  },
  startRound(levels) {
    this.levels = levels;
    this.levelsPerRound = levels.length;
    this.levelInRound = 1;
    this.roundScore = 0;
    this.displayRoundScore = 0;
    $('score-display').innerText = '0';
    this.mult = 1 + this.startMult;
    this.roundWorth = 0;
    this.roundPar = 0;
    this.attacks = 0;
    this.clearRoundEffects();
    // Branch Cut returns to this moment
    this.roundStart = {
      levels,
      data: {
        inventory: { ...this.inventory },
        coins: this.coins,
        gems: this.gems,
        earnedCoins: this.earnedCoins,
        earnedGems: this.earnedGems,
        skips: this.skips,
        totalScore: this.totalScore,
        startMult: this.startMult,
        cleared: this.cleared,
        streak: this.streak,
        bestStreak: this.bestStreak,
      },
    };
    if (this.opt) {
      this.opt.timeLeft = this.opt.timeLimit || 0;
      this.opt.flags = {};
    }
    this._newRound = true;
    this.setScene('game');
    if (this.opt) {
      banner(
        this.opt.name.toUpperCase(),
        'OPTIONAL ROUND · ' +
          this.opt.wins
            .map((w) => WINCONS[w].text(this.opt))
            .join(' · ')
            .toUpperCase(),
        this.opt.type === 'boss' ? 'boss' : 'opt',
      );
    } else if (this.blind && this.blind.kind === 'boss') FX.shake(20, 500);
    this.nextLevel();
    // after nextLevel: loading a level cancels anything scheduled before it
    if (this.mod('carePackage')) this.later(1200, () => this.giveItems(2));
  },
  nextLevel() {
    if (this.infinity) return this.nextInfinity();
    if (this.levelInRound > this.levelsPerRound) return this.endRound();
    this.loadData(this.levels[this.levelInRound - 1]);
    this.announce();
  },
  announce() {
    const mods = this.emods.map((m) => ENEMY_MODS[m].name.toUpperCase()).join(' + ');
    if (this.infinity) return banner(`LEVEL ${this.levelInRound}`, mods, this.levelInRound === 1 ? 'round' : 'toast');
    if (this.opt) {
      if (this.levelInRound > 1) banner(`LEVEL ${this.levelInRound}/${this.levelsPerRound}`, mods, 'toast');
      return;
    }
    if (this.isBoss) banner('BOSS ROUND', mods + (this.emods.length > 1 ? ' · NO MISTAKES' : ' · HIT 0 HP EXACTLY'), 'boss');
    else if (this.levelInRound === 1)
      banner(
        'ROUND ' + this.round,
        ({ small: 'SMALL BLIND · ', big: 'BIG BLIND · ' }[this.blind && this.blind.kind] || '') +
          this.levelsPerRound +
          (this.levelsPerRound === 1 ? ' LEVEL' : ' LEVELS'),
        'round',
      );
    else banner(`LEVEL ${this.levelInRound}/${this.levelsPerRound}`, mods, 'toast');
  },
  loadData(data, reroll) {
    this.token++;
    this.state = 'play';
    this.level = data;
    this.clearLevelEffects();
    this.hintUsedThisLevel = false;
    this.hintIds = [];
    this.selectedId = null;
    this.snapshot = null;
    this.marks = [];
    this.marking = null;
    this.hoverMark = this.pinMark = null;
    this.closeNumpad();
    ['joker-modal', 'trojan-modal', 'rj-zoom', 'rj-table'].forEach((id) => $(id).classList.add('hidden'));
    this.tempJokerSlot = null;
    this.forms = data.forms || [data.fn];
    this.formIdx = 0;
    this.fn = data.fn;
    this.heal = data.heal || null;
    this.healT = this.heal ? this.heal.every : 0;
    this._lastSec = null;
    this.inAir.clear();
    this._placed = null;
    if (!reroll) this.rjLevelUsed = false;
    this._stuck = null;
    this.maxHP = this.enemyHP = data.hp;
    this.armor = data.armor || 0;
    this.stolen = 0;
    this.levelAttacks = 0;
    this.baseMods = [...(data.mods || [])];
    this.emods = [...this.baseMods];
    this.isBoss = !!data.isBoss;
    this.difficulty = data.difficulty || 1;
    if (!reroll) {
      this.roundWorth += data.worth !== undefined ? data.worth : levelWorth(data);
      this.roundPar += data.par !== undefined ? data.par : levelPar(data);
    }
    this.hand = data.hand.map((c) => ({ id: uid(), value: c.value, isJunk: !!c.isJunk, isJoker: !!c.isJoker }));
    if (this.axiomOn) this.hand.forEach((c) => Object.assign(c, { value: 'JOKER', isJoker: true, isJunk: false }));
    this.slotA = this.slotB = null;
    this._deal = true;
    ['a', 'b'].forEach((k) => $('slot-' + k).classList.remove('armed'));
    // every enemy has its own F, so the calculator starts blank each time
    this.resetCalc();
    this.renderCalc();
    this.pan = { x: 0, y: 0, zoom: 1 };
    this.setYScale(1);
    this.fitGraph();
    this.levelTimer = Math.round((data.timer || 40) * (this.mod('noCalc') ? 1.3 : 1)) + this.extraTime;
    this.phantomT = 7 + 2.5 * this.fn.tier;
    $('timer-display').innerText = this.levelTimer + ' sec';
    this.renderEnemy();
    $('fog').classList.toggle('hidden', !this.mod('fog'));
    if (this.mod('noCalc')) $('calc-win').classList.add('hidden');
    $('message-log').innerHTML = 'Drag or click cards into the bounds.';
    this.updateSlotUI();
    this.updateGlobalUI();
    this.updateHPUI();
    this.renderHand();
    this.renderPowerups();
    this.renderStatus();
    this.renderFx();
    if (this.fourierOn) this.showHint();
  },

  // ------------------------------------------------------------ combat
  performIntegration() {
    if (this.state !== 'play' || !this.slotA || !this.slotB) return;
    const a = parseInt(this.slotA.value),
      b = parseInt(this.slotB.value);
    if (a === b || (a > b && !this.reverseOn)) return;
    if (this.mode === 'tutorial' && TUT.cur().noAttack) return AU.fx('deny');
    if (this.horseLoaded()) {
      // coins may have been spent since the horse was loaded
      if (this.infinity && this.coins < this.infCost('trojan')) {
        this.unloadHorse();
        this.updateSlotUI();
        return (AU.fx('deny'), this.itemMsg('NOT ENOUGH COINS', 'text-rose-400'));
      }
      this.finishRJ('trojan'); // before the snapshot, so Rewind doesn't refund it
    }
    this.snapshot = {
      enemyHP: this.enemyHP,
      roundScore: this.roundScore,
      mult: this.mult,
      coins: this.coins,
      earnedCoins: this.earnedCoins,
      totalScore: this.totalScore,
      stolen: this.stolen,
      attacks: this.attacks,
      levelAttacks: this.levelAttacks,
      formIdx: this.formIdx,
      streak: this.streak,
      imagHeld: this.imagHeld,
      hand: [...this.hand, this.slotA, this.slotB].filter((c) => !c.isPhantom).map((c) => ({ ...c, value: c.isJoker ? 'JOKER' : c.value })),
    };
    // Periodic Function returns both cards, Mobius Strip the lower one
    const back = (this.periodicNext ? [this.slotA, this.slotB] : this.mobiusOn ? [this.slotA] : []).filter((c) => !c.isPhantom);
    back.forEach((c) => this.hand.push(c.isJoker ? { ...c, value: 'JOKER' } : c));
    this.periodicNext = false;
    const times = this.doubleNext ? 2 : 1;
    this.doubleNext = false;
    this.slotA = this.slotB = null;
    this.hintIds = [];
    this.updateSlotUI();
    this.renderHand();
    this.attacks++;
    this.levelAttacks++;
    AU.fx('integrate');
    this.addMult((this.mod('doubleMult') ? 0.4 : 0.2) * (this.seriesOn ? 3 : 1));
    if (this.mod('toll')) this.loseCoins(1);
    this.strike((a < b ? Math.max(0, this.fn.area(a, b)) : -Math.max(0, this.fn.area(b, a))) * times);
  },
  addMult(n) {
    this.mult += n * (this.eulerOn ? 2 : 1);
    AU.fx('mult', this.mult);
    JUICE.bump('mult-box');
  },
  loseCoins(n) {
    const k = Math.min(n, this.coins);
    this.coins -= k;
    if (k) spawnFloatingText(`-${k} COIN${k > 1 ? 'S' : ''}`, ...centerOf('status-win'), 'text-rose-400', 300);
    return k;
  },
  // `returned` is the part that was already yours, such as coins a thief gives back: not earned twice
  gainCoins(n, why = '', from, returned = 0) {
    this.coins += n;
    this.earnedCoins += n - returned;
    JUICE.coins(n, from || centerOf('enemy-win'));
    spawnFloatingText(`+${n} COIN${n > 1 ? 'S' : ''}${why}`, ...centerOf('status-win'), 'text-yellow-400', 300);
  },

  strike(damage) {
    const [w, h] = centerOf('enemy-win');
    if (this.imagNext) return this.holdImaginary(damage, w, h);
    if (this.imagHeld) {
      damage += this.imagHeld;
      this.imagHeld = 0;
      spawnFloatingText('BACK TO REAL!', w, h - 40, 'text-purple-400', 150);
    }
    const remaining = this.enemyHP,
      healer = this.hasMod('healer');
    if (damage < 0) damage = Math.max(damage, remaining - 2 * this.maxHP); // healing stops at double HP
    // armor: weak hits bounce
    if (this.hasMod('armored') && damage >= 0 && damage < this.armor - 1e-6) {
      spawnFloatingText('BLOCKED!', w, h + 20, 'text-cyan-400');
      FX.shake(8, 150);
      AU.fx('block');
      JUICE.ring(w, h, '#22d3ee');
      $('message-log').innerHTML = `<span style="color:#22d3ee">BLOCKED!</span> ${toMixed(damage)} dmg is under its armor of ${this.armor}`;
      return this.afterStrike({ perfect: false, overkill: false });
    }
    let overkill = damage - remaining,
      squeezed = false,
      saved = '';
    if (overkill > 0.01) {
      if (this.eulerOn) {
        damage = remaining;
        overkill = 0;
        saved = 'e^iπ + 1 = 0';
      } else if (this.domainActive && !this.isBoss) {
        damage = remaining;
        overkill = 0;
        saved = 'SURE HIT!';
      } else if (this.epsilonOn && overkill < 0.15 * this.maxHP) {
        damage = remaining;
        overkill = 0;
        saved = 'WITHIN EPSILON!';
      } else if (this.squeezeNext && !healer) {
        damage = remaining;
        overkill = 0;
        squeezed = true;
      }
    }
    this.squeezeNext = false;
    let bounced = false;
    if (overkill > 0.01 && this.reflectNext && !healer && !this.isBoss) {
      this.reflectNext = false;
      bounced = true;
      damage = remaining - Math.min(overkill, this.maxHP); // the enemy is left holding the excess
      overkill = 0;
    }
    let scoreChange = 0,
      log = '',
      perfect = false,
      isOver = false,
      wrapped = false;
    if (!bounced)
      spawnFloatingText(damage < 0 ? `+${toMixed(-damage)} HP` : `-${toMixed(damage)}`, w, h + 30, damage < 0 ? 'text-yellow-300' : 'text-orange-400');
    if (saved) spawnFloatingText(saved, w, h - 60, 'text-purple-400', 250);

    if (bounced) {
      AU.fx('block');
      FX.shake(18, 250);
      JUICE.ring(w, h, '#d6f6ff', 1.4);
      spawnFloatingText('REFLECTED!', w, h - 10, 'text-cyan-400', 100);
      log = `<span style="color:#d6f6ff">REFLECTED!</span> The enemy is left with ${toMixed(remaining - damage)} HP`;
    } else if (damage < 0) {
      AU.fx('heal');
      FX.pulse(2);
      JUICE.ring(w, h, '#ffc0c8', 1);
      log = `<span style="color:#ffc0c8">REVERSED!</span> The enemy heals ${toMixed(-damage)} HP`;
    } else if (overkill > 0.01 && healer) {
      // overkilling is how Healers are meant to die: no penalty, half the Perfect Kill bonus
      const bonus = Math.floor(this.maxHP * Math.max(1, this.difficulty) * 0.5);
      scoreChange = Math.floor(remaining) + bonus;
      FX.shake(26, 300);
      FX.pulse(4);
      flashScreen('flash-green');
      AU.fx('hit');
      JUICE.ring(w, h, '#ffe45c', 1.4);
      spawnFloatingText('BRUTE FORCED!', w, h - 10, 'text-yellow-300', 100);
      spawnFloatingText(`+${bonus} BONUS`, w + 120, h + 40, 'text-emerald-200', 400);
      log = `<span style="color:#ffe45c">BRUTE FORCED!</span> ${toMixed(damage)} dmg (<span style="color:#6ee7b7">+${scoreChange} score</span>)`;
    } else if (overkill > 0.01) {
      isOver = true;
      wrapped = this.wrapOn && !this.isBoss;
      this.wrapOn = false;
      const pct = overkill / this.maxHP,
        factor = Math.max(1, this.difficulty / 2);
      scoreChange = -Math.ceil(overkill * (1 + pct * factor) * (1 - this.safety));
      if (this.mod('overkillScore')) scoreChange *= 2;
      if (wrapped) {
        scoreChange = 0;
        spawnFloatingText('POP! WRAPPED', w, h - 60, 'text-cyan-400', 200);
      }
      if (this.mod('overkillCoin')) this.loseCoins(1);
      if (this.mod('glass')) this.mult = Math.max(1, this.mult - 0.5);
      FX.shake(30, 400);
      FX.pulse(6);
      flashScreen('flash-red');
      AU.fx('overkill');
      this.streak = 0;
      spawnFloatingText('OVERKILL!', w, h - 10, 'text-rose-500', 100);
      log = `<span style="color:#fbbf24">OVERKILL!</span> ${toMixed(damage)} dmg (<span style="color:#fb7185">${scoreChange} score</span>)`;
    } else if (Math.abs(overkill) <= 0.01 && !squeezed) {
      perfect = true;
      const bonus = Math.floor(this.maxHP * Math.max(1, this.difficulty));
      scoreChange = Math.floor(damage) + bonus;
      if (this.boosterActive) {
        scoreChange *= 3;
        spawnFloatingText('3X BOOST!', w, h - 60, 'text-yellow-400', 200);
      }
      if (this.mod('perfectScore')) scoreChange = Math.floor(scoreChange * 1.25);
      if (this.mod('perfectCoin')) this.gainCoins(1);
      if (this.mod('snowball')) this.addMult(0.3);
      if (this.seriesOn) this.addMult(1);
      this.streak++;
      if (this.ramaOn) {
        this.gainCoins(3, ' NOTEBOOK');
        if (this.infinity) this.addMult(0.1);
        else this.startMult = Math.round((this.startMult + 0.1) * 100) / 100;
      }
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      FX.shake(30, 200);
      FX.pulse(3);
      flashScreen('flash-green');
      AU.fx('perfect');
      JUICE.ring(w, h, '#3ddc84', 1.6);
      JUICE.ring(w, h, '#ffd23f', 1.1);
      spawnFloatingText('PERFECT KILL!', w, h - 10, 'text-emerald-400', 100);
      spawnFloatingText(`+${bonus} BONUS`, w + 120, h + 40, 'text-emerald-200', 400);
      log = `<span style="color:#34d399">PERFECT!</span> ${toMixed(damage)} dmg (<span style="color:#6ee7b7">+${scoreChange} score</span>)`;
    } else {
      scoreChange = Math.floor(damage);
      FX.shake(15, 200);
      FX.pulse(1.5);
      AU.fx('hit');
      JUICE.ring(w, h, '#38bdf8', 0.8);
      log = `<span style="color:#38bdf8">${squeezed ? 'SQUEEZED!' : 'HIT!'}</span> ${toMixed(damage)} dmg (<span style="color:#6ee7b7">+${scoreChange} score</span>)`;
    }
    if (this.partsNext && scoreChange > 0) {
      scoreChange *= 2;
      spawnFloatingText('x2 BY PARTS!', w, h - 90, 'text-sky-400', 250);
      this.partsNext = false;
    }

    const ew = $('enemy-win');
    ew.classList.remove('hit');
    void ew.offsetWidth;
    ew.classList.add('hit');
    const [cx, cy] = centerOf('console-win');
    confetti(cx, cy, scoreChange > 0 ? ['#3ddc84', '#ffd23f', '#fff4d6', '#4aa8ff'] : ['#ff4c5b', '#ff8a3d', '#b5233a'], scoreChange > 0 ? 40 : 28);
    BG.pulse = Math.max(BG.pulse, 0.5);

    const boom = isOver && this.isExplosive && !wrapped;
    if (boom) log = `<span style="color:#f43f5e">EXPLOSION!</span> ${this.infinity ? 'Half your score is gone' : 'Score reset'}`;
    else this.addScore(scoreChange);
    $('message-log').innerHTML = log;
    this.enemyHP -= damage;
    this.afterStrike({ perfect, overkill: isOver, boom });
  },
  // Imaginary Unit: this attack is kept off the real line, so nothing on the enemy reacts to it yet
  holdImaginary(damage, w, h) {
    this.imagNext = false;
    this.imagHeld += damage;
    AU.fx('morph');
    FX.pulse(4);
    JUICE.ring(w, h, '#b36bff', 1.4);
    spawnFloatingText(`${toMixed(this.imagHeld)}i`, w, h + 30, 'text-purple-400');
    $('message-log').innerHTML = `<span style="color:#d0c0ff">IMAGINARY!</span> ${toMixed(damage)} dmg waits for your next attack`;
    this.renderFx();
    if (this.hasMod('transformer')) this.transform();
    // with no attack left to bring it back, it lands now
    const c = this.hand,
      stuck = c.length < 2 || (!c.some((x) => x.isJoker) && c.every((x) => x.value === c[0].value));
    if (stuck) this.later(700, () => this.strike(0));
    else if (this.fourierOn) this.showHint();
  },
  addScore(n) {
    n = Math.floor(n);
    this.levelScore = Math.max(0, (this.levelScore || 0) + n);
    this.roundScore = Math.max(0, this.roundScore + n);
    if (n > 0) this.totalScore += n;
    const [sx, sy] = centerOf('score-box');
    spawnFloatingText(n >= 0 ? `+${n}` : `${n}`, sx, sy - 20, n >= 0 ? 'text-emerald-400' : 'text-rose-500', 600);
    JUICE.bump('score-box');
  },
  afterStrike({ perfect, overkill, boom }) {
    this.phantomT = Math.max(this.phantomT, 5 + this.fn.tier);
    this.emit('integrated', { perfect, overkill });
    if (overkill && this.opt) this.opt.flags.overkilled = true;
    if (boom) return this.triggerExplosion();
    // Fatality booster
    if (this.enemyHP > 0.01 && this.fatalityOn() && this.enemyHP <= this.fatality * this.maxHP + 1e-9) {
      this.enemyHP = 0;
      banner('FATALITY', 'EXECUTED BELOW ' + Math.round(this.fatality * 100) + '% HP', 'fail');
      FX.pulse(6);
      this.addScore(this.maxHP * Math.max(1, this.difficulty) * 0.5); // an execution pays half the Perfect Kill bonus
    }
    if (this.enemyHP <= 0.01) return this.resolveKill(perfect);
    // it survived: modifiers bite back
    const [w, h] = centerOf('enemy-win');
    if (this.hasMod('thief')) {
      const k = this.loseCoins(2);
      if (k) {
        this.stolen += k;
        AU.fx('steal');
        spawnFloatingText('STOLEN!', w - 160, h + 40, 'text-emerald-400', 500);
      }
    }
    if (this.hasMod('vampiric') && this.mult > 1) {
      this.mult = Math.max(1, this.mult - 0.5);
      AU.fx('drain');
      spawnFloatingText('-0.5 MULT', w - 160, h + 60, 'text-pink', 600);
    }
    this.updateGlobalUI();
    this.updateHPUI();
    this.renderStatus();
    const fail = this.trialFail({ alive: true });
    if (fail) {
      this.state = 'resolving';
      return this.later(1000, () => this.failOptional(fail));
    }
    if (this.hasMod('transformer')) this.transform();
    this.renderPowerups();
    this.checkLoseConditions();
    if (this.state === 'play' && this.fourierOn) this.showHint();
  },
  // a Transformer steps to its next form; the order was fixed when the enemy was made
  transform(quiet) {
    if (this.forms.length < 2) return;
    this.formIdx = (this.formIdx + 1) % this.forms.length;
    this.setForm();
    if (!quiet) {
      const [x, y] = centerOf('enemy-win');
      AU.fx('morph');
      FX.pulse(5);
      JUICE.ring(x - 120, y + 10, '#ff6a13', 1.2);
      spawnFloatingText('TRANSFORM!', x - 160, y + 120, 'text-orange-400', 200);
      const f = $('function-display');
      f.classList.remove('morph');
      void f.offsetWidth;
      f.classList.add('morph');
    }
  },
  // show the current form: new function, new graph, and a blank calculator, because F(x) changed too
  setForm() {
    this.fn = this.forms[this.formIdx];
    this.resetCalc();
    this.renderCalc();
    this.fitGraph();
    this.renderEnemy();
    this.updateSlotUI();
    this.phantomT = 7 + 2.5 * this.fn.tier;
  },
  // Fatality stands down in trials that need exact kills, a full score or many attacks
  fatalityOn() {
    return this.fatality > 0 && !['perfectAll', 'catchThieves', 'boss_explosive', 'score', 'multTarget'].some((w) => this.wins(w));
  },
  resolveKill(perfect) {
    this.enemyHP = Math.min(this.enemyHP, 0);
    this.state = 'resolving';
    if (perfect && this.baseMods.includes('thief')) {
      this.gainCoins(this.stolen + 3, '', undefined, this.stolen);
      this.stolen = 0;
    }
    if (this.mod('bounty') && this.baseMods.length) this.gainCoins(this.baseMods.length);
    this.updateGlobalUI();
    this.updateHPUI();
    this.renderStatus();
    this.updatePreview();
    banner('CLEARED!', this.infinity && this.streak > 1 ? `PERFECT STREAK ${this.streak}` : '', 'win');
    AU.fx('cleared');
    this.emit('kill', { perfect });
    this.cleared++;
    if (this.infinity) this.payLevel();
    const fail = this.trialFail({ dead: true, perfect });
    this.later(1200, () => (fail ? this.failOptional(fail) : this.advanceLevel()));
  },
  // optional rounds: returns the reason the trial is lost right now, or null
  trialFail({ alive, dead, perfect, timedOut, exploded }) {
    if (!this.opt || this.mode === 'tutorial' || this.cheat('god')) return null;
    const o = this.opt,
      last = this.levelInRound >= this.levelsPerRound;
    const missed = (dead && !perfect) || timedOut || exploded;
    if (this.wins('perfectAll') && missed) return 'An enemy got away without a Perfect Kill';
    if (this.wins('boss_explosive') && dead && !perfect) return 'The boss was not killed exactly';
    if (this.wins('noDetonate') && exploded) return 'An explosive enemy detonated';
    if (this.wins('noOverkill') && o.flags.overkilled) return 'You overkilled an enemy';
    if (this.wins('noTimeout') && timedOut) return 'A timed enemy ran out its clock';
    if (this.wins('catchThieves') && this.baseMods.includes('thief') && missed) return 'A thief got away';
    if (this.wins('oneShot') && alive) return 'An enemy survived your first attack';
    if (this.wins('attackLimit') && (this.attacks > o.attackLimit || (this.attacks >= o.attackLimit && (alive || !last))))
      return `You ran out of attacks (${o.attackLimit})`;
    return null;
  },
  advanceLevel() {
    if (this.mode === 'tutorial') {
      this.state = 'idle';
      return this.emit('levelDone');
    }
    this.levelInRound++;
    this.nextLevel();
  },
  checkLoseConditions() {
    const cards = this.hand,
      stuck =
        cards.length < 2
          ? 'Ran out of cards'
          : !cards.some((c) => c.isJoker) && cards.every((c) => c.value === cards[0].value)
            ? 'Stalemate: every card left has the same value'
            : null;
    if (!stuck) return;
    const out = this.rescues(cards.length);
    if (!out.length) return this.lose(stuck);
    // a Riemann's Joker could still save this level, so let the player decide
    AU.fx('fail');
    this._stuck = stuck;
    $('message-log').innerHTML =
      `<span style="color:#fbbf24">NO MOVES LEFT!</span> ${out.map((id) => RJ[id].name).join(' or ')} could still save you. <button class="linkbtn" style="color:#ff8a94;text-decoration:underline" onclick="game.concede()">GIVE UP</button>`;
  },
  rescues(n) {
    if (this.mode === 'tutorial' || this.mod('sealed')) return [];
    const can = (id) => (this.infinity ? this.canUseInf(id) : this.rjLeft(id) > 0 && this.gems >= this.rjGems(id)),
      have = this.infinity ? this.owned() : this.equipped;
    return ['hypothesis', 'cantor', 'trojan', 'rewind', 'taylor', 'lhopital', 'dummy', 'axiom', 'ansatz', 'branch'].filter(
      (id) =>
        have.includes(id) &&
        can(id) &&
        ((id !== 'taylor' && id !== 'dummy') || n > 0) &&
        (id !== 'axiom' || n > 1) &&
        (id !== 'ansatz' || (n > 1 && !this.infinity)) &&
        (id !== 'branch' || (!this.opt && !this.infinity && !this.branchOn)) &&
        (id !== 'rewind' || this.snapshot) &&
        (id !== 'lhopital' || (!this.isBoss && this.fn.tier > 1)),
    );
  },
  concede() {
    if (this.state === 'play' && this._stuck) {
      const r = this._stuck;
      this._stuck = null;
      this.lose(r);
    }
  },
  lose(reason) {
    this.state = 'resolving';
    this.later(1500, () => {
      if (this.mode === 'tutorial') return TUT.retry(reason);
      if (this.opt) return this.failOptional(reason);
      this.triggerGameOver(reason);
    });
  },
  triggerExplosion() {
    this.state = 'resolving';
    this.updateHPUI(true);
    const [x, y] = centerOf('graph-win');
    spawnFloatingText('OVERKILL!', x, y - 100, 'text-rose-500', 100);
    this.wipeScore(x, y);
    this.updateGlobalUI();
    this.later(800, () => {
      const g = $('graph-win');
      g.classList.add('explode-anim');
      AU.fx('explode');
      confetti(x, y, ['#ff4c5b', '#ff8a3d', '#ffd23f', '#fff4d6'], 60);
      FX.shake(50, 1500);
      FX.pulse(10);
      BG.pulse = 1.4;
      setTimeout(() => g.classList.remove('explode-anim'), 800);
      this.later(800, () => {
        if (this.isBoss) {
          if (this.mode === 'tutorial') return TUT.retry('The explosive boss detonated');
          return this.opt ? this.failOptional('The explosive boss detonated') : this.triggerGameOver('EXPLOSIVE BOSS DETONATED');
        }
        const fail = this.trialFail({ exploded: true });
        if (fail) return this.failOptional(fail);
        this.advanceLevel();
      });
    });
  },
  wipeScore(x, y) {
    this.streak = 0;
    this.roundScore = this.infinity ? Math.floor(this.roundScore / 2) : 0;
    spawnFloatingText(this.infinity ? 'SCORE HALVED' : 'SCORE RESET', x, y, 'text-rose-500', 400);
  },
  handleTimeout() {
    this.state = 'resolving';
    AU.fx('timeout');
    const [x, y] = centerOf('enemy-win');
    spawnFloatingText("TIME'S UP!", x, y + 80, 'text-rose-500');
    this.wipeScore(x, y + 140);
    this.updateGlobalUI();
    FX.pulse(5);
    this.updatePreview();
    this.later(1300, () => {
      if (this.mode === 'tutorial') return TUT.retry('Time ran out');
      if (this.isBoss) return this.opt ? this.failOptional('The boss clock ran out') : this.triggerGameOver('Time Limit Exceeded');
      const fail = this.trialFail({ timedOut: true });
      if (fail) return this.failOptional(fail);
      this.advanceLevel();
    });
  },
  triggerGameOver(reason) {
    if (this.cheat('god')) return this.godSave(reason);
    if (this.branchOn) return this.crossBranch(reason);
    this.state = 'over';
    this.token++;
    this.clearLevelEffects();
    this.endBrainpower();
    this.renderFx();
    $('calc-win').classList.add('hidden');
    this.closeNumpad();
    BG.setTheme('dead');
    FX.pulse(8);
    AU.fx('gameover');
    this.audioMood();
    $('game-over-screen').classList.remove('hidden');
    $('death-reason').innerText = reason;
    $('fin-a').innerText = this.infinity ? 'LEVELS' : 'ROUND';
    $('fin-b').innerText = 'SCORE';
    $('final-round').innerText = this.infinity ? this.cleared : this.round;
    $('final-coins').innerText = this.infinity ? this.roundScore : this.totalScore;
    const best = this.infinity ? this.saveBest() : false;
    $('fin-note').innerHTML = this.infinity
      ? best
        ? '<span style="color:#ffd23f">NEW BEST!</span>'
        : `Best on ${INF_DIFF[this.infDiff].name}: ${this.best()[this.infDiff] || 0} levels`
      : `${this.diff.name.toUpperCase()} · ${this.cleared} ENEMIES BEATEN · BEST STREAK ${this.bestStreak}`;
    confetti(...centerOf('game-over-screen'), ['#ff4c5b', '#120d1e', '#b5233a'], 50);
  },
  // Branch Cut: the run ends on this sheet and carries on from the start of the round on another
  crossBranch(reason) {
    const paid = this.branchPaid || 0;
    this.branchOn = false;
    this.state = 'resolving';
    this.token++;
    this.ownedRJ = this.ownedRJ.filter((id) => id !== 'branch');
    this.equipped = this.equipped.filter((id) => id !== 'branch');
    this.clearLevelEffects();
    this.endBrainpower();
    this.closeOverlays();
    AU.fx('legendary');
    FX.pulse(12);
    FX.shake(40, 900);
    flashScreen('flash-green');
    banner('BRANCH CUT', String(reason).toUpperCase() + ' · NOT IN THIS TIMELINE', 'gold');
    this.later(1600, () => {
      const s = this.roundStart;
      Object.assign(this, s.data, { inventory: { ...s.data.inventory }, gems: Math.max(0, s.data.gems - paid) });
      this.startRound(s.levels);
    });
  },
  // skip tokens: jump past a regular enemy (dev mode may skip anything)
  canSkip() {
    return (this.cheat('skips') || this.skips > 0) && (this.cheat('bossSkip') || !this.isBoss);
  },
  useSkip() {
    if (this.state !== 'play' || !this.canSkip()) return;
    if (!this.cheat('skips')) this.skips--;
    this.state = 'resolving';
    const lv = this.level;
    if (!this.cheat('skips')) {
      this.roundWorth -= lv.worth !== undefined ? lv.worth : levelWorth(lv);
      this.roundPar -= lv.par !== undefined ? lv.par : levelPar(lv);
    }
    banner('SKIPPED', 'NO SCORE, NO WORRIES', 'opt');
    AU.fx('skip');
    this.updateGlobalUI();
    this.updatePreview();
    this.emit('skipped');
    this.later(900, () => this.advanceLevel());
  },

  // ------------------------------------------------------------ pay-out
  // coins = round value x performance x mult bonus. Round value grows with integral difficulty, modifiers and
  // blind size; performance is your score compared with a clean Perfect Kill of every enemy (up to 200%).
  payout(flatShare = 1) {
    const value = this.roundWorth * (this.opt ? 0.6 : this.blind ? this.blind.coinMult : 1) * flatShare,
      cut = this.diff.coins;
    const perf = this.roundPar > 0 ? Math.max(0, Math.min(2, this.roundScore / this.roundPar)) : 0;
    const multB = 1 + (this.mult - 1) / 4,
      bonus = this.opt ? 1 : 1 + this.coinBonus;
    return { value: Math.round(value), perf, multB, bonus, cut, earned: Math.round(value * perf * multB * bonus * cut) };
  },
  endRound() {
    this.state = 'idle';
    this.token++;
    if (this.opt) {
      if (this.wins('score') && !this.cheat('god') && this.roundScore < this.opt.scoreTarget)
        return this.failOptional(`Round score ${this.roundScore} was below ${this.opt.scoreTarget}`);
      if (this.wins('multTarget') && !this.cheat('god') && this.mult < this.opt.multTarget - 0.001)
        return this.failOptional(`Mult x${this.mult.toFixed(1)} was below x${this.opt.multTarget.toFixed(1)}`);
      this.opt.status = 'won';
      return this.showCashout('opt');
    }
    this.showCashout('main');
  },
  failOptional(reason) {
    if (this.cheat('god')) return this.godSave(reason);
    this.state = 'idle';
    this.token++;
    if (this.opt) this.opt.status = 'failed';
    banner('ROUND FAILED', reason.toUpperCase(), 'fail');
    FX.pulse(6);
    this.later(900, () => this.showCashout('fail', reason));
  },
  async showCashout(kind, reason) {
    const tok = this.token,
      body = $('co-body'),
      p = this.payout(),
      fail = kind === 'fail';
    this.clearLevelEffects();
    this.endBrainpower();
    this.closeNumpad();
    const clear = kind === 'main' ? this.clearBonus(this.round) : 0,
      reward = kind === 'opt' ? this.opt.reward : 0,
      gems = kind === 'opt' ? this.opt.gems : 0;
    const interest = kind === 'main' && this.interest ? Math.min(5, Math.floor(this.coins / 10)) : 0;
    const total = fail ? 0 : p.earned + clear + reward + interest;
    $('co-title').innerText = fail ? 'OPTIONAL ROUND FAILED' : kind === 'opt' ? 'OPTIONAL ROUND CLEARED' : `ROUND ${this.round} COMPLETE`;
    const lines = fail
      ? []
      : [
          [`Score ${this.roundScore} of ${this.roundPar} par`, Math.round(p.perf * 100) + '%', '#4aa8ff'],
          ['Round value', p.value, '#fff'],
          [`Mult x${this.mult.toFixed(1)} bonus`, '×' + p.multB.toFixed(2), '#ff4c5b'],
        ];
    if (!fail && p.bonus > 1) lines.push(['Golden Integral', '×' + p.bonus.toFixed(2), '#ffd23f']);
    if (!fail && p.cut < 1) lines.push([this.diff.name + ' difficulty', '×' + p.cut.toFixed(2), this.diff.color]);
    if (!fail) lines.push(['Earned', '+' + p.earned, '#ffd23f']);
    if (clear) lines.push(['Round clear bonus', '+' + clear, '#3ddc84']);
    if (reward) lines.push(['Trial reward', '+' + reward, '#2ee6c0']);
    if (interest) lines.push(['Interest', '+' + interest, '#3ddc84']);
    if (gems) lines.push(['Gems', `+${gems} <img src="${SPR.gem}" style="width:18px;vertical-align:-3px">`, '#2ee6c0']);
    body.innerHTML =
      (fail
        ? `<div class="co-h" style="color:#ff4c5b">FAILED</div><div class="co-reason">${reason}</div><div class="co-reason" style="color:#a79fd0">The run continues. No coins or gems this time.</div>`
        : `<div class="co-h" style="color:#3ddc84">${kind === 'opt' ? 'TRIAL BEATEN!' : 'CASH OUT'}</div>`) +
      lines.map((l) => `<div class="co-line"><span>${l[0]}</span><b style="color:${l[2]}">${l[1]}</b></div>`).join('') +
      (fail ? '' : `<div class="co-total"><img src="${SPR.coin}"><span id="co-sum">0</span></div>`) +
      `<div style="text-align:center;margin-top:14px"><button class="pbtn green" id="co-go" style="visibility:hidden" onclick="game.leaveCashout('${kind}')">CONTINUE</button></div>`;
    $('cashout').classList.remove('hidden');
    FX.pulse(3);
    AU.fx(fail ? 'fail' : kind === 'opt' ? 'win' : 'open');
    let li = 0;
    for (const el of body.querySelectorAll('.co-line')) {
      await sleep(200);
      if (tok !== this.token) return;
      el.classList.add('show');
      AU.fx('payline', li++, 60);
    }
    if (!fail) {
      await sleep(220);
      if (tok !== this.token) return;
      body.querySelector('.co-total').classList.add('show');
      await animateValue($('co-sum'), 0, total, 600);
      if (tok !== this.token) return;
      $('co-sum').innerText = '+' + total;
      AU.fx('cash');
      JUICE.coins(total, centerOf('co-sum'));
      if (gems) JUICE.coins(gems, centerOf('co-sum'), 'gems-display', 'gem');
      confetti(...centerOf('cashout'), ['#ffd23f', '#3ddc84', '#4aa8ff'], 30);
    }
    this.coins += total;
    this.gems += gems;
    this.earnedCoins += total;
    this.earnedGems += gems;
    this.updateGlobalUI();
    $('co-go').style.visibility = 'visible';
  },
  leaveCashout(kind) {
    $('cashout').classList.add('hidden');
    this.openHub(kind === 'main');
    this.emit('hubOpen');
  },

  // ------------------------------------------------------------ hub
  openHub(fresh) {
    this.state = 'idle';
    this.opt = null;
    this.baseMods = [];
    this.emods = [];
    if (fresh || !this.stock) {
      this.rollStock();
      this.opts = this.round < 1 ? [] : this.genOptionals(); // none before the first main round
      this.plan = this.planNext();
    }
    this.setScene('hub');
    this.hubPane('rounds');
  },
  hubPane(which) {
    this.hubOpenPane = which;
    $('pane-rounds').className = 'pane ' + (which === 'rounds' ? 'open' : 'shut');
    $('pane-shop').className = 'pane ' + (which === 'shop' ? 'open' : 'shut');
    if (which === 'shop' && !$('pane-shop').dataset.was) AU.fx('tab');
    $('pane-shop').dataset.was = which === 'shop' ? 1 : '';
    $('hub-title').innerText = which === 'shop' ? 'THE SHOP' : 'ROUND SELECT';
    $('build-btn').classList.toggle('hidden', !(this.dev && which === 'rounds' && this.mode !== 'tutorial' && !this.infinity));
    if (which === 'shop') {
      this.renderShop();
      this.emit('shopOpen');
    } else this.renderRounds();
    this.renderStatus();
    this.updateGlobalUI();
    FX.pulse(1.5);
  },
  pickMain(i = 0) {
    if (this.mode === 'tutorial') return this.tutBlock();
    if (this.plan && this.plan.options[i]) this.beginMainRound(this.plan.options[i]);
  },
  pickOpt(i) {
    if (this.mode === 'tutorial') return this.tutBlock();
    const o = this.opts[i];
    if (!o || o.status) return;
    this.opt = o;
    this.startRound(o.data);
  },
  tutBlock() {
    AU.fx('deny');
    spawnFloatingText('NOT IN THE TUTORIAL!', ...centerOf('hub-win'), 'text-slate-400');
  },

  // ------------------------------------------------------------ optional rounds
  genOptionals() {
    const n = 1 + (Math.random() < 0.6 ? 1 : 0),
      out = [],
      used = new Set();
    for (let k = 0; k < n; k++) {
      let type = Math.random();
      type = type < 0.45 ? 'classic' : type < 0.75 ? 'mental' : 'boss';
      if (used.has(type)) type = type === 'classic' ? 'mental' : 'classic';
      used.add(type);
      out.push(this.makeTrial(type));
    }
    return out;
  },
  makeTrial(type, forced = {}) {
    const r = Math.max(1, this.round) + this.shift,
      difficulty = r + 2 + Math.floor(r / 4);
    const o = { type, difficulty, mods: [], wins: [], bossTypes: [], status: null, flags: {}, timeLimit: 0 };
    const takeWins = (pool, n) => {
      pool = shuffle([...pool]);
      while (o.wins.length < n && pool.length) {
        const w = pool.pop();
        if (!clashes([...o.wins, w], w, WIN_CLASH)) o.wins.push(w);
      }
    };
    const pool = TRIAL_WINS.filter((w) => (WINCONS[w].min || 1) <= r);
    if (type === 'boss') {
      o.levels = 1;
      o.bossTypes = ['explosive', 'timed'];
      o.wins = ['boss_explosive', 'boss_timed'];
      if (r >= 4)
        o.bossTypes.push(
          ...shuffle(['armored', 'vampiric', 'phantom', 'thief', 'transformer'].filter((m) => ENEMY_MODS[m].from <= r)).slice(
            0,
            Math.random() < 0.6 ? 1 : 0,
          ),
        );
      if (r >= 4 && Math.random() < 0.5) o.wins.push('attackLimit');
      o.name = pick(['The Twin Fuse', 'The Annihilator', 'Doomsday Integral', 'The Detonator', 'Event Horizon', 'The Last Theorem']);
    } else {
      o.levels = 3 + (Math.random() < 0.5 ? 1 : 0) + (r >= 6 ? 1 : 0);
      if (type === 'classic') o.wins = [pick(pool)];
      else takeWins(pool, 2 + (r >= 5 && Math.random() < 0.4 ? 1 : 0));
      if (forced.wins) o.wins = forced.wins;
      o.name =
        type === 'classic'
          ? WINCONS[o.wins[0]].name
          : pick(['Mind Palace', 'Brain Melt', 'The Gauntlet', 'Mental Math', 'Oral Exam', 'The Thesis Defense', 'Finals Week']);
    }
    // game modifiers
    const nm = rnd(Math.min(4, (r <= 2 ? 1 : 2) + Math.floor(r / 5)) + 1);
    const no = (m) =>
      (m === 'fog' && type === 'boss') ||
      (type === 'boss' && ['infested', 'heavyJunk', 'overkillCoin', 'overkillScore', 'glass', 'snowball'].includes(m)) ||
      (GAME_MODS[m].min || 1) > r ||
      (m === 'noMarks' && this.diff.noMarks) || // already off: it would be a free reward
      (['doubleMult', 'snowball'].includes(m) && this.wins2(o, 'multTarget')) ||
      (['overkillCoin', 'overkillScore', 'glass'].includes(m) && (this.wins2(o, 'noOverkill') || this.wins2(o, 'perfectAll'))) ||
      (m === 'overclock' && !(type === 'boss' || this.wins2(o, 'noTimeout')));
    shuffle(Object.keys(GAME_MODS).filter((m) => !no(m))).forEach((m) => {
      if (o.mods.length < nm && !clashes([...o.mods, m], m, MOD_CLASH)) o.mods.push(m);
    });
    if (forced.mods) o.mods = forced.mods;
    // pre-build the levels, so targets are always fair for what you will actually face
    const has = (m) => o.mods.includes(m),
      forceMod = o.wins.includes('noDetonate')
        ? 'explosive'
        : o.wins.includes('noTimeout')
          ? 'timed'
          : o.wins.includes('catchThieves')
            ? 'thief'
            : null;
    const W = (w) => o.wins.includes(w),
      banMods = [
        ...(W('timeLimit') ? ['timed', 'healer'] : []),
        ...(W('multTarget') ? ['vampiric'] : []),
        ...(W('perfectAll') || W('noOverkill') || W('attackLimit') || W('oneShot') ? ['healer'] : []),
        ...(W('oneShot') ? ['transformer'] : []),
      ]; // modifiers that would make the condition unfair or pointless
    o.data = [];
    for (let i = 0; i < o.levels; i++) {
      const modCount = Math.max(has('infested') ? 1 : 0, (Math.random() < 0.5 ? 1 : 0) + (r >= 5 && Math.random() < 0.4 ? 1 : 0));
      const g = {
        round: Math.max(r, 2),
        difficulty: difficulty + rnd(2),
        tierUp: has('evolved') ? 1 : 0,
        isBoss: type === 'boss',
        modCount,
        banMods,
        forceMod,
        joker: has('wild'),
        jokerChance: this.jokerChance,
        extraJunk: has('heavyJunk') ? 3 : 0,
        pairs: o.wins.includes('oneShot') ? 1 : 0,
        mods: type === 'boss' ? o.bossTypes : null,
      };
      let lv = LevelGenerator.generate(g);
      if (forceMod && i === o.levels - 1 && !o.data.some((d) => d.mods.includes(forceMod)) && !lv.mods.includes(forceMod))
        lv = LevelGenerator.generate({ ...g, mods: [...lv.mods, forceMod] });
      lv.worth = type === 'boss' ? levelWorth(lv) * 4 : levelWorth(lv);
      lv.par = levelPar(lv);
      o.data.push(lv);
    }
    if (type === 'boss') o.bossTypes = [...o.data[0].mods];
    this.priceTrial(o, r);
    return o;
  },
  // targets and rewards, worked out from the levels the trial will actually play
  priceTrial(o, r) {
    const type = o.type,
      pairs = o.data.reduce((s, l) => s + l.pairs, 0),
      par = o.data.reduce((s, l) => s + l.par, 0);
    o.scoreTarget = Math.max(50, Math.floor((par * 0.8) / 10) * 10);
    o.attackLimit = pairs + (type === 'boss' ? 0 : 1);
    o.multTarget = Math.floor((1 + this.startMult + 0.2 * pairs) * 10 + 1e-6) / 10;
    o.timeLimit = o.wins.includes('timeLimit') ? Math.round(o.data.reduce((s, l) => s + l.timer * 0.85, 0)) + 12 : 0;
    const bad = o.mods.filter((m) => GAME_MODS[m].bad).length;
    o.reward = Math.round((4 + 2 * o.wins.length + 2 * bad + Math.floor(r / 2) + (type === 'boss' ? 5 : 0) + o.levels) * this.diff.coins);
    o.gems = { classic: 1, mental: 2, boss: 3 }[type] + (bad >= 2 ? 1 : 0);
  },
  wins2: (o, w) => o.wins.includes(w),
});

/* =====================================================================
   INFINITY MODE  ·  one endless round, no hub, a shop you can open at any time
   ===================================================================== */
const BEST_KEY = 'integreat_best';
Object.assign(Game.prototype, {
  startInfinity(diff) {
    this.infinity = true;
    this.infDiff = INF_DIFF[diff] ? diff : 'easy';
    this.shift = 0;
    $('app-scaler').classList.add('mode-inf');
    this.opt = null;
    this.blind = { n: 1, kind: 'inf', coinMult: 1 };
    this.round = 1;
    this.levelsPerRound = Infinity;
    this.levelInRound = 1;
    this.roundScore = 0;
    this.displayRoundScore = 0;
    $('score-display').innerText = '0';
    this.mult = 1;
    this.clearRoundEffects();
    this.rollStock();
    this.hubOpenPane = 'shop';
    this._newRound = true;
    this.setScene('game');
    this.nextInfinity();
  },
  makeInfLevel() {
    const D = INF_DIFF[this.infDiff],
      modCount = chance(D.mods[1]) ? 2 : chance(D.mods[0]) ? 1 : 0,
      n = this.levelInRound;
    return LevelGenerator.generate({
      difficulty: D.lo + rnd(D.hi - D.lo + 1),
      round: n < 3 ? 1 : Math.max(D.lo + 1, 3) + (this.infDiff === 'easy' ? 0 : 3),
      modCount,
      jokerChance: this.jokerChance,
    });
  },
  nextInfinity() {
    const n = this.levelInRound;
    this.round = n;
    this.levelScore = 0;
    // "round-long" cards last a few levels here, because the round never ends
    Object.keys(this.span).forEach((k) => {
      if (--this.span[k] <= 0) {
        delete this.span[k];
        this[k] = false;
      }
    });
    if (n > 1 && n % INF_RESTOCK === 1) {
      this.rollStock();
      const i = this.interest ? Math.min(5, Math.floor(this.coins / 10)) : 0;
      if (i) this.gainCoins(i, ' INTEREST');
      setTimeout(() => {
        if (this.infinity && this.scene === 'game') {
          spawnFloatingText('SHOP RESTOCKED!', ...centerOf('inf-shop'), 'text-yellow-300');
          AU.fx('discover');
        }
      }, 1300);
    }
    if (n > 1 && n % 10 === 1) this.music(true); // a change of tune every ten levels
    const lv = makeSafe(() => this.makeInfLevel());
    this.loadData(lv);
    this.levelPar = levelPar(lv);
    this.announce();
  },
  // coins = level value x performance x mult bonus. Value grows with the integral and its modifiers, performance compares your
  // score on this level with a clean Perfect Kill (up to 150%), and the bonus grows with log2(mult), because mult never resets here.
  infPay() {
    const lv = this.level,
      value = 1.4 + 0.5 * lv.fn.tier + 0.9 * lv.mods.length,
      perf = Math.max(0, Math.min(1.5, (this.levelScore || 0) / this.levelPar)),
      bonus = 1 + Math.log2(Math.max(1, this.mult)) / 4;
    return Math.max(this.levelScore > 0 ? 1 : 0, Math.round(value * perf * bonus * (1 + this.coinBonus) * this.diff.coins));
  },
  payLevel() {
    const n = this.infPay();
    if (n) this.gainCoins(n, '', centerOf('enemy-win'));
    else spawnFloatingText('NO COINS', ...centerOf('status-win'), 'text-slate-400', 300);
    this.updateGlobalUI();
  },

  // ---------- the shop, at any moment ----------
  openInfShop() {
    if (!this.infinity || this.state !== 'play') return;
    AU.fx('open');
    this.selectedId = null;
    this.closeRJTable();
    this.hubOpenPane = 'shop';
    this.setScene('hub');
    $('pane-rounds').className = 'pane shut';
    $('pane-shop').className = 'pane open';
    $('hub-title').innerText = 'THE SHOP';
    $('build-btn').classList.add('hidden');
    this.renderShop();
    this.renderStatus();
    this.updateGlobalUI();
  },
  closeInfShop() {
    AU.fx('close');
    this.setScene('game');
    this._gkey = '';
    this.renderEnemy();
    this.updateSlotUI();
    this.renderHand();
    this.updateGlobalUI();
    this.updateHPUI();
    this.checkLoseConditions();
  },

  // ---------- paying for Riemann's Jokers ----------
  infCost(id) {
    return this.cheat('money') ? 0 : RARITY[RJ[id].rarity].inf;
  },
  canUseInf(id) {
    return (this.cheat('jokerUses') || !this.rjLevelUsed) && (this.cheat('money') || this.coins >= this.infCost(id));
  },
  openRJTable() {
    if (!this.infinity || this.scene !== 'game' || this.state !== 'play') return;
    if (this.rjLevelUsed && !this.cheat('jokerUses')) {
      AU.fx('deny');
      return this.itemMsg('ONCE PER LEVEL!', 'text-slate-400');
    }
    if (!this.owned().length) {
      AU.fx('deny');
      return this.itemMsg('BUY ONE IN THE SHOP!', 'text-slate-400');
    }
    $('rjt-list').innerHTML = this.owned()
      .map(
        (id) =>
          `<div class="jpick ${this.canUseInf(id) ? '' : 'no'}" onclick="game.pickInfRJ('${id}')">${rjCardHTML(id, 'lg')}<span class="pr"><img src="${SPR.coin}">${this.infCost(id)}</span></div>`,
      )
      .join('');
    $('rj-table').classList.remove('hidden');
    AU.fx('open');
  },
  closeRJTable() {
    $('rj-table').classList.add('hidden');
    this.hideTip();
  },
  pickInfRJ(id) {
    if (!this.canUseInf(id)) {
      AU.fx('deny');
      return this.itemMsg('NOT ENOUGH COINS', 'text-rose-400');
    }
    this.closeRJTable();
    this.openRJ(id);
  },

  // ---------- records ----------
  best() {
    try {
      return JSON.parse(localStorage.getItem(BEST_KEY) || '{}');
    } catch (e) {
      return {};
    }
  },
  saveBest() {
    if (this.dev) return false;
    const b = this.best();
    if (this.cleared <= (b[this.infDiff] || 0)) return false;
    b[this.infDiff] = this.cleared;
    try {
      localStorage.setItem(BEST_KEY, JSON.stringify(b));
    } catch (e) {}
    return true;
  },
});
const makeSafe = (f) => {
  for (let i = 0; i < 3; i++) {
    const v = f();
    if (v) return v;
  }
  return LevelGenerator.generate({ difficulty: 1, round: 1, modCount: 0 });
};

/* =====================================================================
   SHOP, PACKS, ITEMS, RIEMANN'S JOKERS, DEV MODE
   ===================================================================== */
Object.assign(Game.prototype, {
  // ------------------------------------------------------------ shop
  owned() {
    return this.cheat('allJokers') ? RJ_IDS : this.ownedRJ;
  },
  unownedRJ() {
    return RJ_IDS.filter((id) => !this.ownedRJ.includes(id));
  },
  count(k) {
    return this.cheat('items') ? Infinity : this.inventory[k];
  },
  consume(k) {
    if (!this.cheat('items')) this.inventory[k]--;
  },
  canAfford(cost, cur = 'coins') {
    return this.cheat('money') || this[cur] >= cost;
  },
  spend(cost, cur = 'coins') {
    if (!this.canAfford(cost, cur)) {
      AU.fx('deny');
      spawnFloatingText(`NOT ENOUGH ${cur.toUpperCase()}`, ...centerOf('status-win'), 'text-rose-400');
      return false;
    }
    if (!this.cheat('money')) {
      this[cur] -= cost;
      const [x, y] = centerOf('status-win');
      spawnFloatingText(`-${cost}`, x, y, 'text-rose-400');
    }
    return true;
  },
  // pick an unowned joker by rarity odds. Legendaries never come out of packs or the normal roll, see rollStock.
  rollRJ(exclude = [], min = 'common') {
    const pool = this.unownedRJ().filter(
      (id) => !exclude.includes(id) && !['legendary', 'chromatic'].includes(RJ[id].rarity) && RARITY_ORDER.indexOf(RJ[id].rarity) >= RARITY_ORDER.indexOf(min),
    );
    if (!pool.length) return null;
    const tiers = RARITY_ORDER.filter((r) => pool.some((id) => RJ[id].rarity === r)),
      r = pickWeighted(tiers, (t) => RARITY[t].weight);
    return pick(pool.filter((id) => RJ[id].rarity === r));
  },
  rollStock() {
    const s = { packs: [], rj: [] };
    let n = Math.random() < 0.12 ? 0 : 1 + (Math.random() < 0.65 ? 1 : 0) + (Math.random() < 0.35 ? 1 : 0);
    while (n-- > 0) {
      const pool = Object.keys(PACKS).filter((id) => !s.packs.includes(id) && PACKS[id].ok(this));
      if (!pool.length) break;
      s.packs.push(pickWeighted(pool, (id) => PACKS[id].w));
    }
    if (Math.random() < 0.65) {
      const a = this.rollRJ();
      if (a) s.rj.push(a);
      if (Math.random() < 0.35) {
        const b = this.rollRJ(s.rj);
        if (b) s.rj.push(b);
      }
    }
    // from round 4 on a Legendary may turn up. It costs a fortune, so once it is here it stays until you can pay for it.
    if (!this.legend) {
      const L = this.unownedRJ().filter((id) => RJ[id].rarity === 'legendary');
      if (L.length && this.round >= 4 && Math.random() < 0.08) this.legend = pick(L);
    }
    // a Chromatic is rarer still, costs gems, and is gone at the next restock
    const C = this.unownedRJ().filter((id) => RJ[id].rarity === 'chromatic');
    if (!this.infinity && C.length && this.round >= 4 && Math.random() < CHROMA_CHANCE) s.rj.push(pick(C));
    this.stock = s;
  },
  // what is on the shelves right now. Dev mode always offers every pack.
  packsInStock() {
    return this.cheat('allPacks') ? Object.keys(PACKS).filter((id) => !(this.infinity && id === 'geode')) : this.stock.packs;
  },
  jokersInStock() {
    return [...this.stock.rj, ...(this.legend && !this.ownedRJ.includes(this.legend) ? [this.legend] : [])];
  },
  buyItem(id) {
    if (!this.spend(ITEMS[id].cost)) return;
    this.inventory[id]++;
    AU.fx('buy');
    this.afterBuy();
    this.emit('bought', id);
  },
  buySkip() {
    if (!this.spend(SKIP_COST, 'gems')) return;
    this.skips++;
    AU.fx('buy');
    banner('SKIP TOKEN', 'JUMP PAST ANY REGULAR ENEMY', 'toast');
    this.afterBuy();
    this.emit('bought', 'skip');
  },
  slotCost() {
    return SLOT_COSTS[this.rjSlots + 1];
  },
  buySlot() {
    if (this.rjSlots >= MAX_SLOTS || !this.spend(this.slotCost(), 'gems')) return;
    this.rjSlots++;
    AU.fx('discover');
    banner('NEW SLOT', `YOU CAN EQUIP ${this.rjSlots} RIEMANN'S JOKERS`, 'opt');
    this.afterBuy();
    this.emit('bought', 'slot');
  },
  buyPack(id) {
    const p = PACKS[id],
      none = { riemann: 'common', zeta: 'rare' }[id];
    if (none && !this.rollRJ([], none)) {
      AU.fx('deny');
      return spawnFloatingText('NOTHING LEFT TO FIND', ...centerOf('hub-win'), 'text-slate-400');
    }
    if (!this.spend(p.cost)) return;
    AU.fx('pack');
    if (!this.cheat('allPacks')) this.stock.packs = this.stock.packs.filter((x) => x !== id);
    banner(p.name.toUpperCase(), 'BOOSTER OPENED', 'toast');
    p.open(this);
    this.afterBuy();
    this.emit('bought', id);
  },
  buyRJ(id) {
    if (!this.spend(RJ[id].cost, RJ[id].currency)) return;
    AU.fx(['legendary', 'chromatic'].includes(RJ[id].rarity) ? 'legendary' : 'buy');
    this.stock.rj = this.stock.rj.filter((x) => x !== id);
    this.acquireRJ(id);
    this.afterBuy();
    this.emit('bought', id);
  },
  acquireRJ(id) {
    if (!this.ownedRJ.includes(id)) this.ownedRJ.push(id);
    if (this.equipped.length < this.rjSlots && !this.equipped.includes(id)) this.equipped.push(id);
    if (this.stock) this.stock.rj = this.stock.rj.filter((x) => x !== id);
    if (this.legend === id) this.legend = null;
    if (this.mode !== 'tutorial' && !this.dev && !this.discovered.has(id)) {
      this.discovered.add(id);
      const v = [...this.discovered].join(',');
      document.cookie = `integreat_rj=${encodeURIComponent(v)}; max-age=${60 * 60 * 24 * 3650}; path=/; SameSite=Lax`;
      try {
        localStorage.setItem('integreat_rj', v);
      } catch (e) {}
      AU.fx('discover');
      banner('NEW DISCOVERY', `${RARITY[RJ[id].rarity].name.toUpperCase()} · ${RJ[id].name.toUpperCase()}`, 'opt');
    } else banner(RJ[id].name.toUpperCase(), "RIEMANN'S JOKER ACQUIRED", 'toast');
    this.hideTip();
  },
  toggleEquip(id) {
    if (this.infinity) return;
    if (this.equipped.includes(id)) {
      this.equipped = this.equipped.filter((x) => x !== id);
      AU.fx('unequip');
    } else if (this.equipped.length < this.rjSlots) {
      this.equipped.push(id);
      AU.fx('equip');
    } else {
      AU.fx('deny');
      return spawnFloatingText(`ALL ${this.rjSlots} SLOTS ARE FULL`, ...centerOf('hub-win'), 'text-slate-400');
    }
    this.afterBuy();
  },
  afterBuy() {
    if (this.scene === 'hub' && this.hubOpenPane === 'shop') this.renderShop();
    this.renderPowerups();
    this.renderStatus();
    this.updateGlobalUI();
  },
  giveItems(n) {
    const got = [];
    for (let i = 0; i < n; i++) {
      const k = pick(ITEM_IDS);
      this.inventory[k]++;
      got.push(ITEMS[k].name.toUpperCase());
    }
    AU.fx('item');
    banner('ITEMS!', got.join(' · '), 'toast');
    this.renderPowerups();
  },

  // ---------- packs that let you choose ----------
  openPicker(kind) {
    let ids = [],
      max = 1;
    if (kind === 'toolbox') {
      ids = shuffle([...ITEM_IDS]).slice(0, 5);
      max = 3;
    } else
      for (let i = 0; i < (kind === 'zeta' ? 2 : 3); i++) {
        const id = this.rollRJ(ids, kind === 'zeta' ? 'rare' : 'common');
        if (id) ids.push(id);
      }
    if (!ids.length) return;
    this.picker = { kind, ids, max: Math.min(max, ids.length), on: new Set() };
    this.renderPicker();
    $('picker').classList.remove('hidden');
  },
  togglePick(id) {
    const p = this.picker;
    if (!p) return;
    if (p.on.has(id)) p.on.delete(id);
    else {
      if (p.on.size >= p.max) {
        if (p.max > 1) return;
        p.on.clear();
      }
      p.on.add(id);
    }
    AU.fx('select');
    this.renderPicker();
  },
  confirmPicker() {
    const p = this.picker;
    if (!p || p.on.size !== p.max) return;
    this.picker = null;
    $('picker').classList.add('hidden');
    AU.fx('pack');
    if (p.kind === 'toolbox') {
      p.on.forEach((k) => this.inventory[k]++);
      banner('PACKED!', [...p.on].map((k) => ITEMS[k].name.toUpperCase()).join(' · '), 'toast');
    } else this.acquireRJ([...p.on][0]);
    this.afterBuy();
  },

  // ------------------------------------------------------------ items
  canUseItems() {
    if (this.scene !== 'game' || this.state !== 'play') return false;
    if (this.mod('noItems')) {
      AU.fx('deny');
      this.itemMsg('ITEMS DISABLED!', 'text-slate-400');
      return false;
    }
    return true;
  },
  itemMsg(t, c) {
    const [x, y] = centerOf('items-win');
    spawnFloatingText(t, x + 150, y - 100, c);
  },
  allCards() {
    return [...this.hand, this.slotA, this.slotB].filter((c) => c && !c.isPhantom);
  },
  // junk = any value you hold more of than a perfect solution needs
  junkCards() {
    const sol = this.findPerfect(),
      cards = this.allCards().filter((c) => !c.isJoker);
    if (!sol) return cards.filter((c) => c.isJunk);
    const need = {},
      have = {};
    sol.forEach((p) => {
      if (!p.jokerA) need[p.a] = (need[p.a] || 0) + 1;
      if (!p.jokerB) need[p.b] = (need[p.b] || 0) + 1;
    });
    cards.forEach((c) => (have[c.value] = (have[c.value] || 0) + 1));
    return cards.filter((c) => have[c.value] > (need[c.value] || 0));
  },
  findPerfect() {
    return solvePerfect(this.allCards(), this.formSeq(), this.enemyHP - (this.imagHeld || 0), this.hasMod('armored') ? this.armor : 0);
  },
  // map a solver pair back to concrete card ids (prefer cards already sitting in the bounds)
  pairIds(pair) {
    const pool = this.allCards(),
      ids = [];
    const take = (v, joker, slotPref) => {
      const cand = pool.filter((c) => !ids.includes(c.id) && (joker ? c.isJoker : !c.isJoker && c.value === v));
      cand.sort((x, y) => (y === slotPref) - (x === slotPref) || (y === this.slotA || y === this.slotB) - (x === this.slotA || x === this.slotB));
      if (cand[0]) ids.push(cand[0].id);
    };
    take(pair.a, pair.jokerA, this.slotA);
    take(pair.b, pair.jokerB, this.slotB);
    return ids;
  },
  // highlights the next pair of a perfect solution. Against a Healer whose HP has drifted off every solution, the hardest hit instead.
  showHint() {
    const sol = this.findPerfect();
    if (!sol) {
      if (!this.hasMod('healer')) return false;
      const v = this.allCards()
        .filter((c) => !c.isJoker)
        .sort((x, y) => x.value - y.value);
      if (v.length < 2 || v[0].value === v[v.length - 1].value) return false;
      this.hintIds = [v[0].id, v[v.length - 1].id];
      this.renderHand();
      this.updateSlotUI();
      return 'big';
    }
    if (this.formSeq().length > 1) {
      this.hintIds = this.pairIds(sol[0]);
      this.renderHand();
      this.updateSlotUI();
      return true;
    } // a Transformer's order matters
    const sv = [this.slotA, this.slotB].filter(Boolean).map((c) => c.value),
      hits = (p) => [p.a, p.b].filter((v) => sv.includes(v)).length;
    this.hintIds = this.pairIds([...sol].sort((p, q) => hits(q) - hits(p))[0]);
    this.renderHand();
    this.updateSlotUI();
    return true;
  },
  selectedCard() {
    return this.selectedId ? this.cardById(this.selectedId) : null;
  },
  useItem(id) {
    if (this.count(id) <= 0 || !this.canUseItems()) return;
    const r = this.itemEffect(id); // [ok, message, colour]
    if (r[0]) {
      this.consume(id);
      AU.fx({ freeze: 'freeze', brainpower: 'brain', trash: 'trash' }[id] || 'item');
      this.emit('itemUsed', id);
    } else AU.fx('deny');
    this.renderFx();
    this.itemMsg(r[1], r[2] || 'text-slate-400');
    this.renderPowerups();
  },
  itemEffect(id) {
    const no = (m) => [false, m],
      yes = (m, c) => [true, m, c];
    switch (id) {
      case 'trash': {
        const junk = this.junkCards();
        const victim = junk.length ? pick(junk) : null;
        if (!victim || this.allCards().length <= 2) return no('NO JUNK CARDS!');
        this.hand = this.hand.filter((c) => c !== victim);
        this.hintIds = this.hintIds.filter((x) => x !== victim.id);
        if (this.selectedId === victim.id) this.selectedId = null;
        const slot = victim === this.slotA ? 'a' : victim === this.slotB ? 'b' : null;
        if (slot) {
          const [x, y] = centerOf('slot-' + slot);
          if (slot === 'a') this.slotA = null;
          else this.slotB = null;
          JUICE.ring(x, y, '#ff4c5b', 0.8);
          confetti(x, y, ['#fff4d6', '#ff4c5b'], 14);
          this.updateSlotUI();
        }
        this.renderHand();
        return yes('TRASHED!');
      }
      case 'hint':
        if (this.hintUsedThisLevel) return no('ALREADY USED!');
        {
          const h = this.showHint();
          if (!h) return no('NO PERFECT PAIR!');
          this.hintUsedThisLevel = true;
          return yes(h === 'big' ? 'BIGGEST HIT!' : 'PAIR FOUND!', 'text-yellow-300');
        }
      case 'freeze':
        if (!this.isTimed && !this.hasMod('healer') && !(this.opt && this.opt.timeLimit)) return no('NOTHING TO FREEZE!');
        if (this.freezeActive || this.clockStopped) return no('ALREADY FROZEN!');
        this.freezeActive = true;
        this.freezeTimer = 15;
        return yes('FROZEN 15 SEC!', 'text-cyan-400');
      case 'brainpower':
        if (this.brainpowerActive) return no('ALREADY ACTIVE!');
        this.brainpowerActive = true;
        this.brainpowerTimer = 25;
        this.updatePreview();
        this.renderCalc(true);
        return yes('BRAINPOWER!', 'text-purple-400');
      case 'booster':
        if (this.boosterActive) return no('ALREADY ACTIVE!');
        this.boosterActive = true;
        return yes('BOOST READY!', 'text-yellow-400');
      case 'espresso':
        this.addMult(0.5);
        this.updateGlobalUI();
        return yes('+0.5 MULT!', 'text-amber-400');
      case 'nudge': {
        const c = this.selectedCard();
        if (!c || c.isJoker) return no('SELECT A NUMBER CARD!');
        const next = this.fn.dom.find((v) => v > c.value);
        if (next === undefined) return no('ALREADY THE HIGHEST!');
        c.value = next;
        c.isJunk = false;
        this.marks.forEach((m) => m.ids.includes(c.id) && (m.dmg = {}));
        this.hintIds = [];
        this.renderHand();
        return yes(`NUDGED TO ${next}!`, 'text-emerald-400');
      }
      case 'copier': {
        const c = this.selectedCard();
        if (!c) return no('SELECT A CARD FIRST!');
        if (this.hand.length >= 29) return no('HAND IS FULL!');
        this.hand.splice(this.hand.indexOf(c) + 1, 0, { ...c, id: uid() });
        this.renderHand();
        return yes('COPIED!', 'text-sky-400');
      }
      case 'wrap':
        if (this.isBoss) return no("CAN'T WRAP A BOSS!");
        if (this.wrapOn) return no('ALREADY WRAPPED!');
        this.wrapOn = true;
        return yes('WRAPPED UP!', 'text-cyan-400');
      case 'solvent': {
        if (this.isBoss) return no('BOSSES ARE IMMUNE!');
        if (!this.emods.length) return no('NO MODIFIERS!');
        const m = pick(this.emods),
          redealt = this.removeMod(m);
        if (redealt) return yes('FORM LOCKED, NEW HAND!', 'text-teal-300');
        return yes(`${ENEMY_MODS[m].name.toUpperCase()} DISSOLVED!`, 'text-teal-300');
      }
    }
    return no('?');
  },
  removeMod(m) {
    this.emods = this.emods.filter((x) => x !== m);
    if (m === 'phantom') $('function-display').classList.remove('gone');
    this.renderEnemy();
    this.renderPowerups();
    this.renderFx();
    // a Transformer's hand was dealt for a sequence of functions. Frozen in one form, it needs a hand that can still finish it exactly.
    if (m === 'transformer' && !this.findPerfect()) {
      const h = this.newHand();
      if (h) {
        this.dealHand(h);
        return true;
      }
    }
  },
  // a fresh hand that is guaranteed to contain a perfect solution for the current HP (null if none exists)
  newHand() {
    const doms = this.fn.dom,
      sol = solvePerfect(
        doms.flatMap((v) => [v, v, v]).map((v) => ({ value: v })),
        this.formSeq(),
        this.enemyHP,
        this.hasMod('armored') ? this.armor : 0,
      );
    if (!sol) return null;
    const mk = (v, junk) => ({ id: uid(), value: v, isJunk: junk, isJoker: false }),
      hand = sol.flatMap((p) => [mk(p.a, false), mk(p.b, false)]);
    while (hand.length < Math.min(9, Math.max(5, this.allCards().length))) hand.push(mk(pick(doms), true));
    return shuffle(hand);
  },
  dealHand(hand) {
    if (this.axiomOn) hand.forEach((c) => Object.assign(c, { value: 'JOKER', isJoker: true, isJunk: false }));
    this.hand = hand;
    this.slotA = this.slotB = null;
    this.selectedId = null;
    this.hintIds = [];
    this._deal = true;
    ['a', 'b'].forEach((k) => $('slot-' + k).classList.remove('armed'));
    this.updateSlotUI();
    this.renderHand();
  },

  // ------------------------------------------------------------ Riemann's Jokers
  // plays left this round, and whether the gem price of a legendary can be paid
  rjLeft(id) {
    return this.cheat('jokerUses') ? Infinity : rjUses(id) - (this.rjUsed[id] || 0);
  },
  rjGems(id) {
    return this.infinity || this.cheat('money') ? 0 : RJ[id].gems || 0;
  },
  openRJ(id) {
    if (this.scene !== 'game' || this.state !== 'play' || (!this.infinity && this.rjLeft(id) <= 0)) return;
    if (this.gems < this.rjGems(id)) return (AU.fx('deny'), this.itemMsg(`NEEDS ${this.rjGems(id)} GEMS`, 'text-rose-400'));
    if (this.infinity && !this.canUseInf(id))
      return (AU.fx('deny'), this.itemMsg(this.rjLevelUsed ? 'ONCE PER LEVEL!' : 'NOT ENOUGH COINS', 'text-slate-400'));
    if (this.mod('sealed')) return (AU.fx('deny'), this.itemMsg('CARDS ARE SEALED!', 'text-slate-400'));
    if (this.infinity && id !== 'trojan' && this.horseLoaded() && !this.cheat('jokerUses'))
      return (AU.fx('deny'), this.itemMsg('UNLOAD THE HORSE FIRST!', 'text-slate-400'));
    $('rj-zoom-card').innerHTML = rjCardHTML(
      id,
      'rjbig',
      `<div class="ds"${rjDesc(id).length > 150 ? ' style="font-size:17px;top:58%"' : ''}>${rjDesc(id)}</div><div class="play">${this.infinity ? `PAY ${this.infCost(id)} COINS AND PLAY` : this.rjGems(id) ? `PAY ${this.rjGems(id)} GEMS AND PLAY` : rjUses(id) > 1 && !this.cheat('jokerUses') ? `CLICK TO PLAY · ${this.rjLeft(id)} LEFT` : 'CLICK TO PLAY'}</div>`,
    );
    $('rj-zoom-card').firstChild.onclick = () => this.playRJ(id);
    $('rj-zoom').classList.remove('hidden', 'closing');
    this.hideTip();
    FX.pulse(2.5);
    AU.fx('rjOpen');
  },
  closeRJ() {
    const z = $('rj-zoom');
    if (z.classList.contains('hidden')) return;
    z.classList.add('closing');
    AU.fx('close');
    setTimeout(() => {
      if (z.classList.contains('closing')) z.classList.add('hidden');
    }, 280);
  },
  playRJ(id) {
    if (this.state !== 'play' || $('rj-zoom').classList.contains('closing')) return;
    const res = this.rjEffect(id);
    if (res === 'pending') return;
    if (res !== true) {
      AU.fx('deny');
      const [x, y] = centerOf('rj-zoom-card');
      return spawnFloatingText(res, x, y - 250, 'text-rose-400');
    }
    this.finishRJ(id);
  },
  finishRJ(id) {
    if (this.infinity) {
      const c = this.infCost(id);
      if (!this.cheat('jokerUses')) this.rjLevelUsed = true;
      if (c) {
        this.coins -= c;
        spawnFloatingText(`-${c}`, ...centerOf('status-win'), 'text-rose-400');
        this.updateGlobalUI();
      }
    }
    const g = this.rjGems(id);
    if (g) {
      this.gems -= g;
      spawnFloatingText(`-${g} GEMS`, ...centerOf('status-win'), 'text-cyan-400');
      this.updateGlobalUI();
    }
    this.rjUsed[id] = (this.rjUsed[id] || 0) + 1;
    this._stuck = null;
    this.closeRJ();
    AU.fx(id === 'domain' ? 'domain' : ['legendary', 'chromatic'].includes(RJ[id].rarity) ? 'legendary' : 'rjPlay', RJ[id].rarity);
    this.renderFx();
    this.renderPowerups();
    FX.pulse(5);
    BG.pulse = 1;
    this.emit('rjPlayed', id);
  },
  rjEffect(id) {
    const [x, y] = centerOf('enemy-win'),
      say = (t, c) => spawnFloatingText(t, x, y + 40, c);
    switch (id) {
      case 'trojan':
        this.trojanPick = { a: null, b: null };
        this.renderTrojan();
        $('trojan-modal').classList.remove('hidden');
        this.closeRJ();
        return 'pending';
      case 'diffuser':
        if (!this.emods.includes('explosive')) return 'ENEMY IS NOT EXPLOSIVE';
        if (this.isBoss) return "CAN'T DIFFUSE A BOSS";
        this.removeMod('explosive');
        say('DIFFUSED!', 'text-emerald-400');
        return true;
      case 'gamble': {
        const r = Math.random();
        let msg,
          col = 'text-yellow-400',
          kill = false;
        if (r < 0.2) {
          this.roundScore = 0;
          msg = 'SCORE WIPED!';
          col = 'text-rose-500';
        } else if (r < 0.25) {
          msg = 'INSTANT KILL!';
          col = 'text-emerald-400';
          kill = true;
        } else if (r < 0.5) {
          this.addMult(2);
          msg = '+2.0 MULT!';
        } else if (r < 0.6) {
          this.mult = 1;
          msg = 'MULT RESET!';
          col = 'text-rose-500';
        } else {
          msg = this.showHint() ? 'PAIR REVEALED!' : 'NO PAIR TO REVEAL!';
          col = 'text-sky-400';
        }
        banner('GAMBLE', msg, msg.includes('WIPED') || msg.includes('RESET') ? 'fail' : 'win');
        spawnFloatingText(msg, x, y + 40, col, 200);
        this.updateGlobalUI();
        this.renderStatus();
        if (kill) {
          this.enemyHP = 0;
          this.resolveKill(true); // counts as an exact kill, for trials and thieves
        }
        return true;
      }
      case 'rewind': {
        const s = this.snapshot;
        if (!s) return 'NOTHING TO UNDO YET';
        const { hand, ...rest } = s,
          was = this.formIdx;
        Object.assign(this, rest);
        if (this.formIdx !== was) this.setForm();
        this.hand = hand.map((c) => ({ ...c }));
        this.slotA = this.slotB = null;
        this.snapshot = null;
        this.hintIds = [];
        this.updateSlotUI();
        this.renderHand();
        this.updateGlobalUI();
        this.updateHPUI();
        this.renderStatus();
        $('message-log').innerHTML = '<span style="color:#7ee8ff">REWOUND!</span> Your last attack never happened.';
        say('REWIND!', 'text-cyan-400');
        return true;
      }
      case 'squeeze':
        if (this.isBoss) return "CAN'T SQUEEZE A BOSS";
        if (this.hasMod('healer')) return 'HEALERS HAVE NO OVERKILL PENALTY';
        if (this.squeezeNext) return 'ALREADY ACTIVE';
        this.squeezeNext = true;
        say('NO OVERKILL NEXT ATTACK', 'text-purple-400');
        return true;
      case 'taylor':
        this.hand.push({ id: uid(), value: 'JOKER', isJoker: true, isJunk: false });
        this.renderHand();
        say('+1 JOKER CARD', 'text-yellow-400');
        return true;
      case 'plusc':
        this.addMult(1);
        this.updateGlobalUI();
        say('+C = +1.0 MULT', 'text-amber-400');
        return true;
      case 'parts':
        if (this.partsNext) return 'ALREADY ACTIVE';
        this.partsNext = true;
        say('NEXT SCORE x2', 'text-sky-400');
        return true;

      case 'lhopital': {
        if (this.isBoss) return 'BOSSES CANNOT BE SIMPLIFIED';
        if (this.fn.tier === 1) return "IT CAN'T GET ANY SIMPLER";
        const old = this.level,
          t = Math.max(1, Math.min(3, this.fn.tier - 2));
        const lv = LevelGenerator.generate({ difficulty: this.difficulty, tier: t, round: Math.max(1, this.round), mods: [...this.emods] });
        lv.worth = old.worth !== undefined ? old.worth : levelWorth(old);
        lv.par = levelPar(lv);
        this.roundPar += lv.par - (old.par !== undefined ? old.par : levelPar(old));
        this.levelPar = lv.par;
        this.later(320, () => {
          this.loadData(lv, true);
          banner("L'HOPITAL!", 'THE ENEMY WAS DIFFERENTIATED DOWN', 'toast');
        });
        return true;
      }
      case 'mvt': {
        const sol = this.findPerfect();
        if (!sol) return 'NO PERFECT SOLUTION LEFT';
        if (sol.length < 2) return 'IT WOULD BE THE FINAL BLOW';
        const turns = this.formSeq().length > 1,
          hit = sol[turns ? 0 : sol.length - 1].dmg;
        AU.fx('hit');
        this.enemyHP -= hit;
        if (turns) this.transform();
        this.addScore(hit);
        this.updateHPUI();
        this.updateGlobalUI();
        say(`-${toMixed(hit)} FOR FREE`, 'text-teal-300');
        FX.shake(15, 200);
        return true;
      }
      case 'cantor': {
        const hand = this.newHand();
        if (!hand) return 'NO HAND CAN DO IT';
        this.dealHand(hand);
        say('A BRAND NEW HAND', 'text-sky-400');
        return true;
      }
      case 'epsilon':
        if (this.epsilonOn) return 'ALREADY ACTIVE';
        this.epsilonOn = true;
        say('CLOSE ENOUGH IS PERFECT', 'text-yellow-300');
        return true;
      case 'limit':
        if (!this.hasMod('timed') && !this.hasMod('healer') && !(this.opt && this.opt.timeLimit)) return 'NO CLOCK TO STOP';
        if (this.clockStopped) return 'ALREADY STOPPED';
        this.clockStopped = true;
        say('TIME TENDS TO INFINITY', 'text-cyan-400');
        return true;
      case 'golden': {
        const n = Math.ceil(this.mult * 1.618) + 3;
        this.gainCoins(n);
        this.updateGlobalUI();
        say(`φ PAYS ${n} COINS`, 'text-yellow-400');
        return true;
      }
      case 'domain':
        if (this.domainActive) return 'THE DOMAIN IS OPEN';
        this.domainActive = true;
        this.domainTimer = 20;
        $('domain-fx').classList.add('on');
        BG.setTheme('domain');
        this.audioMood();
        BG.pulse = 1.5;
        FX.shake(40, 900);
        FX.pulse(10);
        banner('DOMAIN EXPANSION', this.isBoss ? 'MODIFIERS SEALED · CLOCK STOPPED' : 'MODIFIERS SEALED · SURE HIT', 'domainb');
        this.renderEnemy();
        return true;
      case 'series':
        if (this.seriesOn) return 'ALREADY DIVERGING';
        this.seriesOn = true;
        this.span.seriesOn = INF_SPAN;
        say('MULT DIVERGES!', 'text-purple-400');
        return true;
      case 'banach': {
        const c = this.allCards(),
          room = 29 - c.length;
        if (room < 1) return 'YOUR HAND IS FULL';
        this.hand.push(...c.slice(0, room).map((x) => ({ ...x, id: uid(), value: x.isJoker ? 'JOKER' : x.value })));
        this.addMult(0.5);
        this.updateGlobalUI();
        this.renderHand();
        say('TWO HANDS FOR ONE', 'text-sky-400');
        return true;
      }
      case 'fourier':
        if (this.fourierOn) return 'ALREADY TRANSFORMED';
        this.fourierOn = true;
        this.span.fourierOn = INF_SPAN;
        $('function-display').classList.remove('gone');
        this.updatePreview();
        this.renderCalc(true);
        this.showHint();
        say('NOISE REMOVED', 'text-pink');
        return true;
      case 'hypothesis': {
        const bonus = Math.floor(this.enemyHP) + Math.floor(this.maxHP * Math.max(1, this.difficulty));
        this.addScore(3 * bonus);
        this.enemyHP = 0;
        this.streak++;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        flashScreen('flash-green');
        FX.shake(40, 900);
        FX.pulse(12);
        BG.pulse = 1.6;
        JUICE.ring(x, y, '#ffd23f', 2.6);
        confetti(x, y, ['#ffd23f', '#fff4d6', '#f0a91c'], 80);
        banner('Q.E.D.', 'EVERY ZERO LIES ON THE LINE', 'gold');
        $('message-log').innerHTML =
          `<span style="color:#ffd23f">PROVEN.</span> Perfect Kill at triple value (<span style="color:#6ee7b7">+${3 * bonus} score</span>)`;
        this.resolveKill(true);
        return true;
      }
      case 'reflect':
        if (this.isBoss) return "CAN'T REFLECT A BOSS";
        if (this.hasMod('healer')) return 'HEALERS HAVE NO OVERKILL PENALTY';
        if (this.reflectNext) return 'ALREADY ACTIVE';
        this.reflectNext = true;
        say('THE NEXT OVERKILL BOUNCES', 'text-cyan-400');
        return true;
      case 'simpson':
        if (this.showsF) return 'THE CONSOLE ALREADY SHOWS IT';
        if (this.simpsonOn) return 'ALREADY ACTIVE';
        this.simpsonOn = true;
        this.updatePreview();
        say('DAMAGE REVEALED', 'text-emerald-400');
        return true;
      case 'dummy': {
        const c = this.selectedCard();
        if (!c) return 'SELECT A CARD FIRST';
        if (this.hand.length >= 29) return 'YOUR HAND IS FULL';
        const fresh = () => ({ id: uid(), value: pick(this.fn.dom), isJunk: true, isJoker: false });
        this.hand.splice(this.hand.indexOf(c), 1, fresh(), fresh());
        this.selectedId = null;
        this.hintIds = [];
        ['a', 'b'].forEach((s) => $('slot-' + s).classList.remove('armed'));
        this.renderHand();
        say('ONE OUT, TWO IN', 'text-amber-400');
        return true;
      }
      case 'sigma': {
        const n = Math.min(2, Math.round(this.allCards().length * 15) / 100);
        if (!n) return 'NO CARDS TO SUM';
        this.addMult(n);
        this.updateGlobalUI();
        say(`SUM = +${n.toFixed(2)} MULT`, 'text-purple-400');
        return true;
      }
      case 'periodic':
        if (this.periodicNext) return 'ALREADY ACTIVE';
        this.periodicNext = true;
        say('THESE CARDS WILL RETURN', 'text-teal-300');
        return true;
      case 'double':
        if (this.doubleNext) return 'ALREADY ACTIVE';
        this.doubleNext = true;
        say('NEXT ATTACK x2 DAMAGE', 'text-rose-400');
        return true;
      case 'hilbert': {
        const junk = shuffle(this.junkCards().filter((c) => this.hand.includes(c))).slice(0, 3);
        if (!junk.length) return 'NO JUNK IN YOUR HAND';
        junk.forEach((c) => Object.assign(c, { value: 'JOKER', isJoker: true, isJunk: false }));
        this.marks.forEach((m) => junk.some((c) => m.ids.includes(c.id)) && (m.dmg = {}));
        this.hintIds = [];
        this.renderHand();
        say(`${junk.length} JOKER${junk.length > 1 ? 'S' : ''} CHECKED IN`, 'text-yellow-300');
        return true;
      }
      case 'mobius':
        if (this.mobiusOn) return 'ALREADY TWISTED';
        this.mobiusOn = true;
        this.span.mobiusOn = INF_SPAN;
        say('THE LOWER BOUND LOOPS', 'text-sky-400');
        return true;
      case 'axiom':
        if (this.axiomOn) return 'ALREADY CHOSEN';
        this.axiomOn = true;
        this.span.axiomOn = INF_SPAN;
        this.chooseFreely();
        FX.shake(30, 600);
        confetti(x, y, ['#c8fff4', '#ffd23f', '#2ee6c0'], 60);
        banner('AXIOM OF CHOICE', 'EVERY CARD IS A JOKER', 'gold');
        return true;
      case 'ramanujan':
        if (this.ramaOn) return 'THE NOTEBOOK IS OPEN';
        this.ramaOn = true;
        this.span.ramaOn = INF_SPAN;
        confetti(x, y, ['#ffd8a0', '#ffd23f', '#fff4d6'], 60);
        banner("THE NOTEBOOK OPENS", 'PERFECT KILLS COMPOUND', 'gold');
        return true;
      case 'orientation':
        if (this.reverseOn) return 'ALREADY REVERSED';
        this.reverseOn = true;
        this.updatePreview();
        say('a > b IS ALLOWED', 'text-rose-400');
        return true;
      case 'imaginary':
        if (this.imagNext) return 'ALREADY ACTIVE';
        this.imagNext = true;
        say('NEXT ATTACK x i', 'text-purple-400');
        return true;
      case 'ansatz':
        if (this.infinity) return 'NOT IN INFINITY MODE';
        if (this.fn.sketch) return 'ALREADY YOUR CURVE';
        this.openSketch();
        this.closeRJ();
        return 'pending';
      case 'branch': {
        if (this.infinity) return 'NOT IN INFINITY MODE';
        if (this.opt) return 'THE RUN CANNOT END HERE';
        if (this.mode === 'tutorial') return 'NOT IN THE TUTORIAL';
        if (this.branchOn) return 'ALREADY CUT';
        this.branchOn = true;
        this.branchPaid = this.rjGems(id);
        banner('BRANCH CUT', 'ANOTHER SHEET IS WAITING', 'opt');
        const stuck = this._stuck;
        if (stuck) this.later(1200, () => this.lose(stuck)); // already out of moves: cross over now
        return true;
      }
      case 'euler':
        if (this.eulerOn) return 'ALREADY BEAUTIFUL';
        this.eulerOn = true;
        this.span.eulerOn = INF_SPAN;
        $('function-display').classList.remove('gone');
        FX.shake(30, 700);
        FX.pulse(10);
        BG.pulse = 1.6;
        confetti(x, y, ['#ffffff', '#ffd23f', '#c77dff'], 70);
        banner('e^iπ + 1 = 0', 'MODIFIERS SEALED · EVERY KILL IS PERFECT', 'gold');
        this.renderEnemy();
        return true;
    }
    return 'UNKNOWN';
  },
  // Axiom of Choice: every card still held becomes a Joker
  chooseFreely() {
    this.hand.forEach((c) => Object.assign(c, { value: 'JOKER', isJoker: true, isJunk: false }));
    this.hintIds = [];
    this.marks.forEach((m) => (m.dmg = {}));
    this.renderHand();
  },
  openSketch() {
    const hp = this.enemyHP,
      den = (toFraction(hp) || [0, 1])[1],
      max = Math.min(60, Math.max(10, Math.ceil(hp)));
    // heights move in steps that can add up to the enemy's HP exactly
    this.sketch = {
      h: ALL_VALUES.map((x) => Math.max(0, Math.min(max, Math.round(this.fn.evaluate(x) || 0)))),
      step: den === 3 ? 1 / 3 : den === 4 ? 1 / 2 : 1,
      max,
      last: null,
    };
    $('sketch-modal').classList.remove('hidden');
    this.drawSketch();
  },
  sketchPoint(e, down) {
    const k = this.sketch,
      cv = $('sketch-canvas');
    if (!k || (!down && k.last === null)) return;
    if (down) cv.setPointerCapture(e.pointerId);
    const r = cv.getBoundingClientRect(),
      [px] = pointerApp(e.clientX, e.clientY),
      [, py] = pointerApp(e.clientX, e.clientY),
      box = appRect(cv),
      u = ((px - box.left) / box.width) * cv.width,
      v = ((py - box.top) / box.height) * cv.height;
    if (!r.width) return;
    const x = Math.max(0, Math.min(9, Math.round((u - 40) / ((cv.width - 70) / 9)))),
      raw = ((cv.height - 30 - v) / (cv.height - 50)) * k.max,
      y = Math.max(0, Math.min(k.max, Math.round(raw / k.step) * k.step));
    // a fast stroke skips points, so fill the ones in between
    const from = down || k.last === null ? x : k.last,
      y0 = k.h[from];
    for (let i = Math.min(from, x); i <= Math.max(from, x); i++)
      k.h[i] = from === x ? y : Math.round((y0 + ((y - y0) * (i - from)) / (x - from)) / k.step) * k.step;
    k.last = x;
    this.drawSketch();
  },
  drawSketch() {
    const k = this.sketch,
      cv = $('sketch-canvas'),
      c = cv.getContext('2d'),
      W = cv.width,
      H = cv.height,
      X = (i) => 40 + (i * (W - 70)) / 9,
      Y = (v) => H - 30 - (v / k.max) * (H - 50),
      num = (v) => toMixed(Math.round(v * 12) / 12);
    c.clearRect(0, 0, W, H);
    c.font = '18px VT323, monospace';
    c.textAlign = 'center';
    c.lineWidth = 1;
    for (let i = 0; i <= 9; i++) {
      c.strokeStyle = 'rgba(130,110,220,0.3)';
      c.beginPath();
      c.moveTo(X(i), Y(0));
      c.lineTo(X(i), Y(k.max));
      c.stroke();
      c.fillStyle = '#ffd23f';
      c.fillText(i, X(i), H - 8);
    }
    for (let j = 0; j <= 4; j++) {
      const v = Math.round((k.max * j) / 4);
      c.beginPath();
      c.moveTo(X(0), Y(v));
      c.lineTo(X(9), Y(v));
      c.stroke();
      c.fillStyle = '#9d95d0';
      c.fillText(v, 18, Y(v) + 5);
    }
    c.beginPath();
    c.moveTo(X(0), Y(0));
    k.h.forEach((v, i) => c.lineTo(X(i), Y(v)));
    c.lineTo(X(9), Y(0));
    c.fillStyle = 'rgba(199,125,255,0.3)';
    c.fill();
    c.beginPath();
    k.h.forEach((v, i) => (i ? c.lineTo(X(i), Y(v)) : c.moveTo(X(i), Y(v))));
    c.strokeStyle = '#ff7ad9';
    c.lineWidth = 4;
    c.stroke();
    k.h.forEach((v, i) => {
      c.fillStyle = '#fff4d6';
      c.fillRect(X(i) - 5, Y(v) - 5, 10, 10);
      c.fillText(num(v), X(i), Math.max(14, Y(v) - 10));
    });
    // what each unit step is worth
    c.fillStyle = '#2ee6c0';
    for (let i = 0; i < 9; i++) c.fillText(num((k.h[i] + k.h[i + 1]) / 2), (X(i) + X(i + 1)) / 2, H - 36);
    $('sketch-info').innerHTML = `ENEMY HP <b>${toMixed(this.enemyHP)}</b> · the green numbers are the damage of each step of 1`;
  },
  sketchCancel() {
    $('sketch-modal').classList.add('hidden');
    this.sketch = null;
  },
  sketchConfirm() {
    const k = this.sketch;
    if (!k || this.state !== 'play') return this.sketchCancel();
    if (k.h.every((v) => !v)) return AU.fx('deny');
    const sk = new SketchFn(k.h, this.fn);
    this.sketchCancel();
    this.forms = [sk];
    this.formIdx = 0;
    this.fn = sk;
    this.emods = this.emods.filter((m) => m !== 'transformer'); // your curve holds still
    this.snapshot = null; // Rewind can't undo a change of function
    this.hintIds = [];
    this.marks.forEach((m) => (m.dmg = {}));
    this.resetCalc();
    this.renderCalc();
    this.fitGraph();
    this.renderEnemy();
    this.updateSlotUI();
    this.renderHand();
    banner('ANSATZ', 'THE ENEMY IS WHAT YOU SAY IT IS', 'gold');
    this.finishRJ('ansatz');
  },
  collapseDomain() {
    this.domainActive = false;
    this.audioMood();
    AU.fx('thaw');
    $('domain-fx').classList.remove('on');
    $('message-log').innerHTML = 'The domain collapsed. Its modifiers are back.';
    FX.pulse(6);
    this.renderEnemy();
    this.renderPowerups();
  },
  renderTrojan() {
    const p = this.trojanPick;
    ['a', 'b'].forEach((k) => ($('tro-' + k).innerHTML = this.numberGrid(p[k], (n) => `game.trojanSet('${k}',${n})`)));
    $('tro-msg').innerText = p.a != null && p.b != null && p.a >= p.b ? 'a must be smaller than b' : '';
  },
  trojanSet(k, n) {
    if (!this.allowed(n)) return;
    this.trojanPick[k] = n;
    this.renderTrojan();
  },
  trojanCancel() {
    $('trojan-modal').classList.add('hidden');
  },
  trojanConfirm() {
    const { a, b } = this.trojanPick;
    if (a == null || b == null || a >= b) {
      $('tro-msg').innerText = 'Pick a and b, with a < b';
      return;
    }
    AU.fx('slotIn', a);
    [this.slotA, this.slotB].forEach((c) => {
      if (c && !c.isPhantom) this.hand.push(c.isJoker ? { ...c, value: 'JOKER' } : c);
    });
    this.slotA = { id: uid(), value: a, isPhantom: true };
    this.slotB = { id: uid(), value: b, isPhantom: true };
    $('trojan-modal').classList.add('hidden');
    this.renderHand();
    this.updateSlotUI();
    banner('TROJAN HORSE', `BOUNDS SET TO ${a} → ${b}`, 'toast');
    this.closeRJ();
    this.emit('horseLoaded'); // the Joker is only spent once these bounds are integrated
  },
  horseLoaded() {
    return !!((this.slotA && this.slotA.isPhantom) || (this.slotB && this.slotB.isPhantom));
  },
  // the two bounds came out of the horse together, so they leave together
  unloadHorse() {
    if (!this.horseLoaded()) return false;
    if (this.slotA && this.slotA.isPhantom) this.slotA = null;
    if (this.slotB && this.slotB.isPhantom) this.slotB = null;
    spawnFloatingText('HORSE UNLOADED', ...centerOf('console-win'), 'text-yellow-300');
    return true;
  },
});

/* =====================================================================
   DEV MODE  ·  open the browser console and type:   game.devMode = true
   (and   game.devMode = false   to leave). There is no other way in, and
   nothing about it is saved.
   ===================================================================== */
Object.defineProperty(Game.prototype, 'dev', {
  get() {
    return this._dev === true;
  },
});
// every cheat has its own switch in Options: [key, label, on by default]
const CHEATS = [
  ['money', 'Infinite coins & gems', true],
  ['items', 'Infinite items', true],
  ['skips', 'Infinite skips', true],
  ['bossSkip', 'Skip works on bosses', true],
  ['jokerUses', 'Infinite Joker uses', true],
  ['allJokers', 'All Jokers unlocked', true],
  ['allPacks', 'All booster packs on sale', true],
  ['god', "Can't lose (restarts level)", false],
  ['noClock', 'Clocks never run', false],
  ['readout', 'Debug readout', false],
];
const escHTML = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const DEV_ERRORS = [];
const devError = (m) => {
  DEV_ERRORS.push(String(m));
  if (DEV_ERRORS.length > 8) DEV_ERRORS.shift();
};
window.addEventListener('error', (e) => devError(`${e.message} @ ${(e.filename || '').split('/').pop()}:${e.lineno}`));
window.addEventListener('unhandledrejection', (e) => devError((e.reason && e.reason.stack) || e.reason));

Object.defineProperty(Game.prototype, 'devMode', {
  get() {
    return this._dev === true;
  },
  set(v) {
    this._dev = v === true;
    if (!this._dev) this.equipped = this.equipped.filter((id) => this.ownedRJ.includes(id));
    $('dev-badge').classList.toggle('hidden', !this._dev);
    if (!this._dev) {
      $('dev-readout').classList.add('hidden');
      $('builder-modal').classList.add('hidden');
    }
    this.refreshAll();
    if (!$('settings-modal').classList.contains('hidden')) this.renderSettings();
    if (this._dev)
      console.log(
        '%cDEV MODE ON',
        'color:#3ddc84;font-weight:bold',
        "\nOptions has a DEV column with a switch for each cheat, a few actions and the debug readout. The round hub has a LEVEL BUILDER.\n" +
          'Extras:\n  game.devTools.equip("domain", "epsilon")\n  game.devTools.round(10)                       jump to the hub before round 10\n' +
          '  game.devTools.enemy({tier: 7, mods: ["armored", "phantom"], boss: true})\n  game.devTools.enemy({family: "quintic"})      families: ' +
          ALL_GENS.map((f) => f.id).join(' ') +
          '\n  game.devTools.trial("boss")                   classic | mental | boss\n  game.devTools.solve()                         cards for a Perfect Kill',
      );
  },
});
Game.prototype.refreshAll = function () {
  if (this.scene === 'collection') this.renderCollection();
  if (this.scene === 'menu') this.renderMenu();
  if (this.scene === 'hub') this.hubPane(this.hubOpenPane || 'rounds');
  if (this.scene === 'game' || this.scene === 'hub') {
    this.renderPowerups();
    this.renderStatus();
    this.updateGlobalUI();
  }
};
Object.defineProperty(Game.prototype, 'devTools', {
  get() {
    if (!this.dev) return undefined;
    const g = this,
      inRun = () => {
        if (g.mode !== 'run' || g.infinity) {
          TUT.stop();
          g.closeOverlays();
          g.token++;
          g.freshRun('run');
          g.round = 1;
        }
      };
    return {
      slots(n = 6) {
        g.rjSlots = Math.max(2, Math.min(MAX_SLOTS, n));
        g.refreshAll();
        return g.rjSlots;
      },
      equip(...ids) {
        g.equipped = ids.filter((id) => RJ[id]).slice(0, g.rjSlots);
        g.renderPowerups();
        return g.equipped;
      },
      round(n) {
        inRun();
        g.closeOverlays();
        g.token++;
        g.round = Math.max(0, n - 1);
        g.openHub(true);
        return `hub before round ${n}`;
      },
      enemy({ tier, family, mods = [], boss = false, difficulty } = {}) {
        inRun();
        g.closeOverlays();
        const fam = family && ALL_GENS.find((f) => f.id === family),
          t = tier || (fam && fam.tier) || 1;
        const lv = LevelGenerator.generate({
          tier: family ? undefined : t,
          family,
          difficulty: difficulty || Math.max(1, Math.round((t - 1) * 1.7 + 1)),
          mods: boss && !mods.length ? null : mods,
          isBoss: boss,
          round: Math.max(1, g.round),
        });
        g.opt = null;
        g.blind = { n: g.round, kind: boss ? 'boss' : 'std', coinMult: 1 };
        g.startRound([lv]);
        return `${lv.fn.src}   F = ${lv.fn.Fsrc}`;
      },
      trial(type = 'classic', wins, mods) {
        inRun();
        g.closeOverlays();
        g.token++;
        g.opt = g.makeTrial(type, { wins, mods });
        g.startRound(g.opt.data);
        return g.opt.name;
      },
      solve() {
        const s = g.fn && g.findPerfect();
        return s ? s.map((p) => `${p.a} -> ${p.b} (${toMixed(p.dmg)})`) : 'no perfect solution';
      },
    };
  },
});

/* ---------- the DEV column in Options, the debug readout and the level builder ---------- */
const DEV_ACTIONS = [
  ['kill', 'Perfect Kill', 'game'],
  ['load', 'Load a winning pair', 'game'],
  ['redeal', 'New hand', 'game'],
  ['joker', '+1 Joker card', 'game'],
  ['restart', 'Restart level', 'game'],
  ['winRound', 'Win the round', 'round'],
  ['resetRJ', 'Reset Joker uses', 'run'],
  ['mult', '+1 mult', 'run'],
  ['hub', 'Go to round hub', 'any'],
  ['builder', 'Level builder', 'any'],
  ['chroma', 'Stock a Chromatic', 'run'],
  ['report', 'Copy bug report', 'any'],
];
const BUILD_DEFAULT = () => ({
  levels: 1,
  tier: 1,
  family: '',
  boss: false,
  pairs: 0,
  junk: 0,
  joker: false,
  mods: [],
  wins: [],
  game: [],
  timer: '',
  scoreTarget: '',
  timeLimit: '',
  attackLimit: '',
  multTarget: '',
});

Object.assign(Game.prototype, {
  cheat(k) {
    return this._dev === true && !!this.cheats[k];
  },
  setCheat(k) {
    this.cheats[k] = !this.cheats[k];
    if (k === 'allJokers' && !this.cheats[k]) this.equipped = this.equipped.filter((id) => this.ownedRJ.includes(id));
    AU.fx(this.cheats[k] ? 'toggleOn' : 'toggleOff');
    if (k === 'readout') this.devReadout(1);
    this.refreshAll();
    this.renderSettings();
  },
  // god mode: the thing that would have ended the run restarts the level instead
  godSave(reason) {
    banner('CAN\'T LOSE', String(reason).toUpperCase(), 'toast');
    this.state = 'resolving';
    this.later(700, () => this.loadData(this.level, true));
  },
  devColumn() {
    const playing = this.scene === 'game' && this.state === 'play',
      can = { game: playing, round: playing && !this.infinity, run: this.inRun(), any: this.mode !== 'tutorial' };
    return (
      `<div class="dev-h">DEV TOOLS</div>` +
      CHEATS.map(
        ([k, n]) =>
          `<div class="dev-row"><span>${n}</span><button class="tgl ${this.cheats[k] ? 'on' : ''}" data-cheat="${k}" aria-label="${n}" onclick="game.setCheat('${k}')"><i></i></button></div>`,
      ).join('') +
      `<div class="dev-acts">${DEV_ACTIONS.map(
        ([k, n, when]) => `<button data-act="${k}" ${can[when] ? '' : 'disabled'} onclick="game.devAct('${k}')">${n}</button>`,
      ).join('')}</div>` +
      (DEV_ERRORS.length ? `<div class="dev-err">${DEV_ERRORS.length} JS error(s). Last: ${escHTML(DEV_ERRORS[DEV_ERRORS.length - 1])}</div>` : '')
    );
  },
  devAct(k) {
    if (!this.dev) return;
    if (k === 'report') return this.devReport();
    this.toggleSettings();
    switch (k) {
      case 'kill':
        this.enemyHP = 0;
        this.resolveKill(true);
        break;
      case 'load': {
        const s = this.findPerfect();
        if (!s) return this.itemMsg('NO PERFECT SOLUTION', 'text-slate-400');
        this.unloadHorse();
        ['a', 'b'].forEach((b) => {
          const c = b === 'a' ? this.slotA : this.slotB;
          if (c) this.hand.push(c.isJoker ? { ...c, value: 'JOKER' } : c);
        });
        this.slotA = this.slotB = null;
        const p = s[0];
        [
          ['a', p.a, p.jokerA],
          ['b', p.b, p.jokerB],
        ].forEach(([b, v, joker]) => {
          const c = this.hand.find((x) => (joker ? x.isJoker : !x.isJoker && x.value === v));
          if (c) this.fillSlot(b, joker ? { ...c, value: v, isJoker: true } : c);
        });
        break;
      }
      case 'redeal': {
        const h = this.newHand();
        if (h) this.dealHand(h);
        break;
      }
      case 'joker':
        this.hand.push({ id: uid(), value: 'JOKER', isJoker: true, isJunk: false });
        this.renderHand();
        break;
      case 'restart':
        this.loadData(this.level, true);
        break;
      case 'winRound':
        this.levelInRound = this.levelsPerRound + 1;
        this.endRound();
        break;
      case 'resetRJ':
        this.rjUsed = {};
        this.rjLevelUsed = false;
        this.renderPowerups();
        break;
      case 'chroma': {
        const C = RJ_IDS.filter((id) => RJ[id].rarity === 'chromatic' && !this.stock?.rj.includes(id));
        if (!this.stock || this.infinity || !C.length) return this.itemMsg('NO SHOP SHELF FOR IT', 'text-slate-400');
        this.stock.rj.push(pick(C));
        if (this.scene === 'hub') this.hubPane('shop');
        break;
      }
      case 'mult':
        this.addMult(1);
        this.updateGlobalUI();
        break;
      case 'hub':
        this.devTools.round(Math.max(1, this.round));
        break;
      case 'builder':
        if (this.scene !== 'hub' || this.infinity) this.devTools.round(Math.max(1, this.round));
        this.hubPane('rounds');
        this.openBuilder();
        break;
    }
  },
  devState() {
    const sol = this.scene === 'game' && this.fn ? this.findPerfect() : null;
    return {
      scene: this.scene,
      mode: this.infinity ? 'infinity' : this.mode,
      state: this.state,
      round: this.round,
      level: `${this.levelInRound}/${this.levelsPerRound}`,
      f: this.fn && this.fn.src,
      F: this.fn && this.fn.Fsrc,
      hp: `${toMixed(this.enemyHP)} of ${toMixed(this.maxHP)}`,
      mods: this.emods.join(' ') || '-',
      armor: this.armor,
      trial: this.opt ? `${this.opt.wins.join(' ')} | ${this.opt.mods.join(' ')}` : '-',
      score: `${this.roundScore} (par ${this.roundPar})`,
      mult: +this.mult.toFixed(2),
      attacks: this.attacks,
      timer: Math.ceil(this.levelTimer),
      hand: this.hand.map((c) => (c.isJoker ? 'J' : c.value)).join(' '),
      solution: sol ? sol.map((p) => `${p.a}>${p.b}`).join('  ') : '-',
    };
  },
  devReadout(dt) {
    if (!this.cheat('readout')) {
      if (this._dev) $('dev-readout').classList.add('hidden');
      return;
    }
    if ((this._devT = (this._devT || 0) + dt) < 0.25) return;
    this._devT = 0;
    const el = $('dev-readout');
    el.classList.remove('hidden');
    el.textContent =
      Object.entries(this.devState())
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n') + (DEV_ERRORS.length ? `\nERROR: ${DEV_ERRORS[DEV_ERRORS.length - 1]}` : '');
  },
  devReport() {
    const text = JSON.stringify({ ...this.devState(), cheats: this.cheats, settings: this.settings, errors: DEV_ERRORS }, null, 2);
    const done = () => banner('BUG REPORT', 'COPIED TO CLIPBOARD', 'toast'),
      fail = () => {
        console.log(text);
        banner('BUG REPORT', 'PRINTED TO THE CONSOLE', 'toast');
      };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, fail);
    else fail();
  },

  // ---------- level builder ----------
  openBuilder() {
    if (!this.dev) return;
    this.build = this.build || BUILD_DEFAULT();
    this.renderBuilder();
    $('builder-modal').classList.remove('hidden');
    AU.fx('open');
  },
  closeBuilder() {
    $('builder-modal').classList.add('hidden');
    this.hideTip();
    AU.fx('close');
  },
  resetBuilder() {
    this.build = BUILD_DEFAULT();
    this.renderBuilder();
  },
  buildSet(k, v) {
    this.build[k] = v;
    this.renderBuilder();
  },
  buildPick(list, id) {
    const L = this.build[list],
      i = L.indexOf(id);
    if (i >= 0) L.splice(i, 1);
    else L.push(id);
    AU.fx(i >= 0 ? 'toggleOff' : 'toggleOn');
    this.renderBuilder();
  },
  renderBuilder() {
    const B = this.build,
      opt = (v, label, cur) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${label}</option>`,
      sel = (k, label, list, num) =>
        `<label><span>${label}</span><select onchange="game.buildSet('${k}', ${num ? '+this.value' : 'this.value'})">${list.map(([v, n]) => opt(v, n, B[k])).join('')}</select></label>`,
      field = (k, label) =>
        `<label><span>${label}</span><input type="number" min="0" step="any" placeholder="auto" value="${B[k]}" onchange="game.build['${k}'] = this.value"></label>`,
      check = (k, label) =>
        `<label><span>${label}</span><button class="tgl ${B[k] ? 'on' : ''}" aria-label="${label}" onclick="game.buildSet('${k}', ${!B[k]})"><i></i></button></label>`,
      chips = (list, ids, name, tip) =>
        `<div class="chips">${ids
          .map(
            (id) =>
              `<button class="${B[list].includes(id) ? 'on' : ''}" data-pick="${list}:${id}" data-tip="${escHTML(name(id))}|${escHTML(tip(id))}" onclick="game.buildPick('${list}','${id}')">${name(id)}</button>`,
          )
          .join('')}</div>`,
      range = (from, to, zero) => Array.from({ length: to - from + 1 }, (_, i) => [from + i, from + i === 0 && zero ? zero : from + i]),
      winName = (w) => WINCONS[w].name || (w === 'boss_explosive' ? 'Exact boss kill' : 'Beat boss clock'),
      sample = { scoreTarget: 'N', timeLimit: 'N', attackLimit: 'N', multTarget: 2 };
    $('builder-body').innerHTML = `<div class="build-cols">
      <div class="build-col"><h5>LEVEL</h5>
        ${sel('levels', 'Levels', range(1, 8), true)}
        ${sel('tier', 'Tier', range(1, 7), true)}
        ${sel('family', 'Family', [['', 'Any in tier'], ...ALL_GENS.map((f) => [f.id, `${f.id} (tier ${f.tier})`])])}
        ${sel('pairs', 'Perfect pairs', range(0, 5, 'auto'), true)}
        ${sel('junk', 'Extra junk', range(0, 8), true)}
        ${check('boss', 'Boss level')}
        ${check('joker', 'Joker in hand')}
        ${field('timer', 'Enemy clock (sec)')}</div>
      <div class="build-col"><h5>ENEMY MODIFIERS</h5>
        ${chips('mods', MOD_IDS, (m) => ENEMY_MODS[m].name, (m) => ENEMY_MODS[m].desc)}
        <h5>WIN CONDITIONS</h5>
        ${chips('wins', Object.keys(WINCONS), winName, (w) => WINCONS[w].text(sample))}
        ${field('scoreTarget', 'Score target')}${field('timeLimit', 'Round time (sec)')}${field('attackLimit', 'Attack limit')}${field('multTarget', 'Mult target')}</div>
      <div class="build-col"><h5>GAME MODIFIERS</h5>
        ${chips('game', Object.keys(GAME_MODS), (m) => GAME_MODS[m].name, (m) => GAME_MODS[m].desc)}</div></div>
      <div class="build-note">Modifiers that contradict each other are dropped. A boss with no modifier picked is Explosive. Win conditions or game modifiers make it an optional round.</div>
      <div class="build-btns"><button class="pbtn grey sm" onclick="game.resetBuilder()">RESET</button><button class="pbtn green" id="build-go" onclick="game.startBuild()">START ROUND</button></div>`;
  },
  startBuild() {
    if (!this.dev || !this.build) return;
    const B = this.build,
      has = (m) => B.game.includes(m),
      fam = B.family && ALL_GENS.find((f) => f.id === B.family),
      tier = Math.min(7, (fam ? fam.tier : B.tier) + (has('evolved') ? 1 : 0)),
      difficulty = Math.max(1, Math.round((tier - 1) * 1.7 + 1)),
      round = Math.max(1, this.round),
      data = [],
      dropped = new Set();
    for (let i = 0; i < B.levels; i++) {
      let mods = [...B.mods];
      if (!mods.length && has('infested')) mods = [pick(MOD_IDS.filter((m) => m !== 'explosive'))];
      const lv = LevelGenerator.generate({
        tier: fam ? undefined : tier,
        family: B.family || undefined,
        difficulty,
        round: Math.max(round, 2),
        isBoss: B.boss,
        mods: B.boss && !mods.length ? null : mods,
        pairs: B.pairs,
        joker: B.joker || has('wild'),
        jokerChance: this.jokerChance,
        extraJunk: B.junk + (has('heavyJunk') ? 3 : 0),
      });
      mods.filter((m) => !lv.mods.includes(m)).forEach((m) => dropped.add(ENEMY_MODS[m].name));
      if (+B.timer > 0) lv.timer = +B.timer;
      lv.worth = B.boss ? levelWorth(lv) * 4 : levelWorth(lv);
      lv.par = levelPar(lv);
      data.push(lv);
    }
    let o = null;
    if (B.wins.length || B.game.length) {
      o = {
        type: B.boss ? 'boss' : 'classic',
        difficulty,
        mods: [...B.game],
        wins: [...B.wins],
        bossTypes: B.boss ? [...data[0].mods] : [],
        status: null,
        flags: {},
        timeLimit: 0,
        levels: data.length,
        name: 'Custom Trial',
        data,
      };
      this.priceTrial(o, round);
      ['scoreTarget', 'timeLimit', 'attackLimit', 'multTarget'].forEach((k) => {
        if (B[k] !== '' && +B[k] >= 0) o[k] = +B[k];
      });
    }
    $('builder-modal').classList.add('hidden');
    this.closeOverlays();
    this.token++;
    this.round = round;
    this.opt = o;
    this.blind = { n: round, kind: B.boss ? 'boss' : 'std', coinMult: 1 };
    this.startRound(data);
    if (dropped.size) this.later(1400, () => banner('DROPPED', [...dropped].join(' · ').toUpperCase(), 'toast'));
  },
});

/* =====================================================================
   UI RENDERING
   ===================================================================== */
const INF = '<span class="inf">∞</span>',
  inf = (v) => (v === Infinity ? INF : v);
Object.assign(Game.prototype, {
  renderHand() {
    const c = $('hand-container'),
      n = this.hand.length;
    const old = new Map([...c.querySelectorAll('.card:not(.discard)')].map((e) => [e.dataset.id, e]));
    const spread = Math.min(720, n * 58),
      maxRot = Math.min(16, n * 2.2);
    const deal = this._deal;
    this._deal = false;
    const placed = this._placed;
    this._placed = null;
    this.hand.forEach((card, i) => {
      let el = old.get(card.id);
      old.delete(card.id);
      if (!el) {
        el = document.createElement('div');
        el.className = 'card';
        el.dataset.id = card.id;
        c.appendChild(el);
        if (deal) {
          el.classList.add('dealing');
          el.style.animationDelay = i * 60 + 'ms';
          setTimeout(() => AU.fx('deal', i, 0), i * 60 + 60);
          setTimeout(
            () => {
              el.classList.remove('dealing');
              el.style.animationDelay = '';
            },
            700 + i * 60,
          );
        }
      }
      el.classList.toggle('flying', this.inAir.has(card.id));
      el.style.setProperty('--sw', i * -0.73 + 's');
      const sig = card.isJoker ? 'J' : card.value;
      if (el._sig !== sig) {
        el._sig = sig;
        el.innerHTML = faceHTML(card);
      }
      const t = n > 1 ? i / (n - 1) - 0.5 : 0;
      el.style.setProperty('--x', t * spread + 'px');
      el.style.setProperty('--y', Math.pow(t * 2, 2) * 28 + 'px');
      el.style.setProperty('--r', t * 2 * maxRot + 'deg');
      el.style.zIndex = i;
      el.classList.toggle('selected', card.id === this.selectedId);
      el.classList.toggle('hinted', this.hintIds.includes(card.id));
      this.paintMarks(el, card.id);
    });
    old.forEach((e, id) => {
      if (id === placed || e.classList.contains('flying')) return e.remove();
      e.classList.add('discard');
      setTimeout(() => e.remove(), 420);
    });
    this.renderMarks();
  },

  // ---------- items + equipped jokers ----------
  renderPowerups() {
    const c = $('powerups-container');
    c.innerHTML = '';
    const play = this.scene === 'game',
      have = ITEM_IDS.filter((k) => this.count(k) > 0);
    c.classList.toggle('dense', have.length > 6);
    const clock = this.hasMod('timed') || this.hasMod('healer') || (this.opt && this.opt.timeLimit);
    const off = {
      hint: this.hintUsedThisLevel,
      freeze: !clock || this.freezeActive || this.clockStopped,
      brainpower: this.brainpowerActive,
      booster: this.boosterActive,
      wrap: this.wrapOn || this.isBoss,
      solvent: this.isBoss || !this.emods.length,
    };
    have.forEach((k) => {
      const d = ITEMS[k],
        b = document.createElement('button');
      b.className = 'item' + (off[k] || !play || this.mod('noItems') ? ' off' : '');
      b.dataset.item = k;
      b.dataset.tip = `${d.name.toUpperCase()}|${d.desc}`;
      b.onclick = () => this.useItem(k);
      b.innerHTML = `<img src="${SPR[d.art]}"><em>${d.label}</em><span class="cnt">${inf(this.count(k))}</span>`;
      c.appendChild(b);
    });
    if (!have.length) c.innerHTML = '<div class="empty">No items yet.<br>Buy some in the shop!</div>';
    const used = (id) => play && this.rjLeft(id) <= 0,
      box = $('rj-slots');
    if (this.infinity) {
      const n = this.owned().length,
        can = play && !(this.rjLevelUsed && !this.cheat('jokerUses')) && n;
      $('rj-eq-count').innerText = `${n} OWNED`;
      box.className = 'pay';
      box.innerHTML = `<button class="pbtn sm purple ${can ? 'ready' : ''}" id="inf-rj" onclick="game.openRJTable()"><img src="${SPR.rpack}">${this.rjLevelUsed && !this.cheat('jokerUses') ? 'USED THIS LEVEL' : 'PLAY A JOKER'}</button><button class="pbtn sm gold" id="inf-shop" onclick="game.openInfShop()"><img src="${SPR.shopbag}">OPEN SHOP</button>`;
      box.querySelectorAll('button').forEach((b) => {
        b.disabled = !play;
      });
      return;
    }
    // In a round only the cards you brought are shown: empty slots belong to the hub, where the loadout can change.
    // Three or more squeeze together like a hand of cards; hovering brings one to the front.
    const n = play ? this.equipped.length : this.rjSlots,
      many = n > 2,
      w = many ? 60 : 76,
      step = many ? Math.min(w + 4, (188 - w) / (n - 1)) : 86;
    $('rj-eq-count').innerText = `${this.equipped.length}/${this.rjSlots}`;
    box.className = many ? 'many' : '';
    box.style.setProperty('--step', step + 'px');
    box.style.setProperty('--w', many ? (n - 1) * step + w + 'px' : 'auto');
    const badge = (id) =>
      !play
        ? ''
        : this.rjGems(id)
          ? `<span class="rjn gem"><img src="${SPR.gem}">${this.rjGems(id)}</span>`
          : rjUses(id) > 1 && !this.cheat('jokerUses')
            ? `<span class="rjn">×${Math.max(0, this.rjLeft(id))}</span>`
            : '';
    box.innerHTML =
      Array.from({ length: n }, (_, i) => {
        const id = this.equipped[i];
        return id
          ? `<div class="rjslot full" style="--i:${i}">${rjCardHTML(id, used(id) || (play && this.mod('sealed')) ? 'used' : '')}${badge(id)}</div>`
          : `<div class="rjslot" style="--i:${i}">${many ? '' : 'empty<br>slot'}</div>`;
      }).join('') || '<div class="rjnone">None equipped</div>';
    box.querySelectorAll('.rjcard').forEach(
      (el) =>
        (el.onclick = () => {
          if (!play) return;
          if (used(el.dataset.rj)) {
            AU.fx('deny');
            return this.itemMsg('NO USES LEFT', 'text-slate-400');
          }
          this.openRJ(el.dataset.rj);
        }),
    );
  },

  // ---------- enemy plate ----------
  renderEnemy() {
    const f = this.fn;
    if (!f) return;
    $('emods').innerHTML = this.baseMods.length ? this.baseMods.map((m) => modBadge(m, !this.hasMod(m))).join('') : '<span>ENEMY FUNCTION</span>';
    $('method-tag').innerText = f.tech.toUpperCase();
    $('values-tag').innerHTML =
      f.dom.length < 10
        ? `<span data-tip="VALUES IN PLAY|These are the numbers where this function comes out clean, so they are the only cards you will be dealt.">CARDS ${f.dom.join(' ')}</span>`
        : '';
    const box = $('function-display'),
      inner = $('fn-inner');
    box.classList.remove('gone');
    inner.innerHTML = `f(x) = ${f.toDisplay()}`;
    $('antideriv-display').innerHTML = `F(x) = ${f.antiDisplay()}`;
    const lab = $('enemy-win').querySelector('.elabel');
    lab.classList.remove('tight');
    if (lab.scrollWidth > lab.clientWidth + 2) lab.classList.add('tight');
    let size = 38;
    box.style.fontSize = size + 'px';
    while (size > 17 && (inner.offsetWidth > box.clientWidth - 4 || inner.offsetHeight > 62)) {
      size -= 1;
      box.style.fontSize = size + 'px';
    }
    const armored = this.hasMod('armored'),
      thief = this.hasMod('thief');
    $('armor-tag').classList.toggle('hidden', !armored);
    $('armor-val').innerText = `MIN ${this.armor}`;
    $('thief-tag').classList.toggle('hidden', !thief);
    $('thief-val').innerText = `HOLDS ${this.stolen}`;
    const heal = this.hasMod('healer'),
      morph = this.forms.length > 1 && this.hasMod('transformer');
    $('heal-tag').classList.toggle('hidden', !heal);
    if (heal) $('heal-val').innerText = `+${this.heal.amt} HP EVERY ${this.heal.every}s`;
    $('morph-tag').classList.toggle('hidden', !morph);
    $('morph-val').innerText = `FORM ${this.formIdx + 1}/${this.forms.length}`;
    $('timer-container').classList.toggle('hidden', !this.emods.includes('timed'));
    const bg = $('boss-warning-bg');
    bg.classList.toggle('hidden', !this.emods.length || this.sealed);
    if (this.emods.length) bg.style.setProperty('--mc', ENEMY_MODS[this.emods[0]].color + '38');
    BG.setTheme(
      this.domainActive
        ? 'domain'
        : this.eulerOn
          ? 'euler'
          : this.isBoss
            ? 'boss'
            : this.emods.length
              ? this.emods[0]
              : this.opt
                ? 'opt'
                : this.infinity
                  ? 'infinity'
                  : 'normal',
    );
  },

  updateGlobalUI() {
    const scoreEl = $('score-display');
    if (this.displayRoundScore !== this.roundScore) {
      animateValue(scoreEl, this.displayRoundScore, this.roundScore, 800);
      this.displayRoundScore = this.roundScore;
    }
    const dg = String(this.roundScore).length;
    scoreEl.style.fontSize = dg > 7 ? '15px' : dg > 6 ? '19px' : '';
    const coins = this.cheat('money') ? INF : this.coins,
      gems = this.cheat('money') ? INF : this.gems;
    $('coins-display').innerHTML = coins;
    $('gems-display').innerHTML = gems;
    $('mult-display').innerText = this.mult.toFixed(1);
    $('round-display').innerHTML = this.infinity ? INF : this.opt ? 'OPT' : this.round;
    $('score-lbl').innerText = this.infinity ? 'RUN SCORE' : 'ROUND SCORE';
    $('mult-display').style.fontSize = this.mult >= 100 ? '15px' : '';
    const ld = $('level-display');
    ld.innerText = this.isBoss
      ? 'BOSS'
      : this.infinity
        ? this.levelInRound
        : `${Math.min(this.levelInRound, this.levelsPerRound)}/${this.levelsPerRound}`;
    ld.style.color = this.isBoss ? '#ff4c5b' : '#fff';
    $('hub-coins').innerHTML =
      `<span class="earned" data-tip="EARNED THIS RUN|Everything you have made so far, spent or not."><small>EARNED THIS RUN</small><img src="${SPR.coin}">${this.earnedCoins}${this.infinity ? '' : `<img src="${SPR.gem}"><span style="color:var(--teal)">${this.earnedGems}</span>`}</span>${this.infinity ? `<button class="pbtn sm red" style="margin-left:12px" onclick="game.closeInfShop()">BACK TO LEVEL ${this.levelInRound}</button>` : ''}`;
    $('skip-btn').classList.toggle('hidden', this.infinity || !(this.cheat('skips') || this.skips > 0));
    $('skip-btn').disabled = !this.canSkip();
    $('skip-count').innerHTML = 'x' + (this.cheat('skips') ? INF : this.skips);
    $('thief-val').innerText = `HOLDS ${this.stolen}`;
  },
  updateHPUI(allowNegative = false) {
    let hp = this.enemyHP;
    if (!allowNegative && hp < 0) hp = 0;
    const ht = `${toMixed(hp)} / ${toMixed(this.maxHP)}`;
    $('hp-text').innerText = ht;
    $('hp-lbl').innerText = ht.length > 15 ? 'HP' : 'ENEMY HP';
    const pc = Math.max(0, Math.min(100, (this.enemyHP / this.maxHP) * 100));
    $('hp-bar').style.width = $('hp-ghost').style.width = pc + '%';
    $('enemy-win').classList.toggle('low', pc > 0 && pc <= 30);
    const fat = $('hp-fat'),
      on = this.fatalityOn();
    fat.classList.toggle('hidden', !on);
    if (on) fat.style.width = this.fatality * 100 + '%';
  },

  // ---------- status panel ----------
  renderStatus() {
    const inGame = this.scene !== 'hub';
    $('st-game').classList.toggle('hidden', !inGame);
    $('st-hub').classList.toggle('hidden', inGame);
    $('status-win').classList.toggle('compact', inGame && !!this.opt);
    $('status-title').innerText = inGame
      ? this.opt
        ? 'OPTIONAL'
        : this.infinity
          ? 'INFINITY ' + INF_DIFF[this.infDiff].name.toUpperCase()
          : this.diff.lock
            ? this.diff.name.toUpperCase() + ' RUN'
            : 'STATUS'
      : this.hubOpenPane === 'shop'
        ? 'WALLET'
        : 'RUN INFO';
    if (inGame) {
      const o = this.opt,
        box = $('st-opt');
      $('st-logo').classList.toggle('hidden', !!o);
      box.classList.toggle('hidden', !o);
      if (o) {
        const f = o.flags || {};
        const wins = o.wins
          .map((w) => {
            let cls = '',
              extra = '';
            if (w === 'noOverkill' && f.overkilled) cls = 'bad';
            if (w === 'score') {
              cls = this.roundScore >= o.scoreTarget ? 'ok' : '';
              extra = ` (now ${this.roundScore})`;
            }
            if (w === 'multTarget') {
              cls = this.mult >= o.multTarget - 0.001 ? 'ok' : '';
            }
            if (w === 'attackLimit') extra = ` (used ${this.attacks})`;
            if (w === 'timeLimit') extra = ` · ${Math.ceil(Math.max(0, o.timeLeft))}s left`;
            return `<li class="${cls}">◆ ${WINCONS[w].text(o)}${extra}</li>`;
          })
          .join('');
        box.innerHTML = `<b>${o.name.toUpperCase()}</b><ul style="margin:0;padding:0">${wins}${o.mods.map((m) => `<li style="color:#b8ecff" data-tip="${GAME_MODS[m].name.toUpperCase()}|${GAME_MODS[m].desc}">✦ ${GAME_MODS[m].name}</li>`).join('')}</ul>`;
      }
      return;
    }
    const h = $('st-hub'),
      coins = this.cheat('money') ? INF : this.coins,
      gems = this.cheat('money') ? INF : this.gems,
      row = (k, v, c = '#fff') => `<div class="st-row">${k}<b style="color:${c}">${v}</b></div>`;
    if (this.hubOpenPane === 'shop') {
      // hovering an upgrade shows the text of the pack it came from
      const up = UPGRADES.map(([id, name, val]) => {
        const v = val(this);
        return (
          v &&
          `<div class="st-row up" data-tip="${PACKS[id].name.toUpperCase()}|${PACKS[id].desc(this)}"><span><img src="${SPR[PACKS[id].art]}">${name}</span><b>${v}</b></div>`
        );
      }).filter(Boolean);
      h.innerHTML = `<div class="purse" style="margin:2px 0 10px"><div class="coinbox" style="font-size:15px;padding:11px 3px"><img src="${SPR.coin}">${coins}</div><div class="coinbox gembox" style="font-size:15px;padding:11px 3px"><img src="${SPR.gem}">${gems}</div></div>
        ${this.infinity ? row('Restock in', `${INF_RESTOCK - ((this.levelInRound - 1) % INF_RESTOCK)} lv`) : row('Skips', this.cheat('skips') ? INF : this.skips, 'var(--teal)')}${row('Jokers owned', `${this.owned().length}/${RJ_IDS.length}`)}
        <div class="lbl" style="margin:8px 0 6px">RUN UPGRADES</div><div class="uplist">${up.join('') || '<div class="st-note">None yet. Booster packs give permanent upgrades.</div>'}</div>`;
    } else {
      const next = this.round + 1,
        toBoss = (3 - (next % 3)) % 3;
      h.innerHTML = `<div class="st-big">${this.round ? 'ROUND ' + this.round + '<br><span style="color:#3ddc84">CLEARED</span>' : 'RUN START'}</div>
        ${row('Next round', next)}${row('Boss', toBoss ? 'in ' + toBoss : 'NEXT!', toBoss ? '#fff' : '#ff4c5b')}${row('Optional left', this.opts.filter((o) => !o.status).length)}
        <div class="purse" style="margin:2px 0 8px"><div class="coinbox"><img src="${SPR.coin}">${coins}</div><div class="coinbox gembox"><img src="${SPR.gem}">${gems}</div></div>
        ${row('Skips', this.cheat('skips') ? INF : this.skips, 'var(--teal)')}<div class="st-note">Open the shop tab on the right to spend coins and gems.</div>`;
    }
  },

  // ---------- hub: blinds ----------
  blindInfo(b) {
    const tech = [...new Set(b.levels.map((l) => l.fn.tech))],
      mods = {};
    b.levels.forEach((l) => l.mods.forEach((m) => (mods[m] = (mods[m] || 0) + 1)));
    const boss = b.kind === 'boss';
    return `<b>LEVELS</b>${boss ? '1 boss level' : b.levels.length + ' levels'}<b>INTEGRALS</b>${tech.join(', ')}
      <b>${boss ? 'BOSS MODIFIERS' : 'ENEMY MODIFIERS'}</b>${
        Object.keys(mods).length
          ? Object.entries(mods)
              .map(([m, n]) => `<span class="bn">${modBadge(m)}${boss ? '' : '×' + n}</span>`)
              .join(' ')
          : 'None'
      }
      ${boss ? `<span class="mod">Overkill it${mods.timed ? ', or run out its clock,' : ''} and the run ends.</span>` : ''}`;
  },
  renderRounds() {
    if (!this.plan) this.plan = this.planNext();
    const P = this.plan,
      choice = P.options.length > 1;
    const T = {
      std: ['', 'ROUND ' + P.n, '#4aa8ff', 'UP NEXT'],
      small: ['small', 'SMALL BLIND', '#4aa8ff', 'EASIER, PAYS LESS'],
      big: ['big', 'BIG BLIND', '#f0a91c', 'HARDER, PAYS MORE'],
      boss: ['boss', 'BOSS ROUND', '#ff4c5b', 'UP NEXT'],
    };
    let html = `<div class="h2">${choice ? 'SMALL OR BIG?' : 'CHOOSE YOUR NEXT BLIND'}<small>${choice ? 'Pick one of the two for round ' + P.n + '.' : 'Main rounds move the run forward.'} Optional rounds are side bets for coins and gems.</small></div><div class="blinds">`;
    P.options.forEach((b, i) => {
      const [cls, name, col, tag] = T[b.kind];
      html += `${i ? '<div class="orsep">OR</div>' : ''}<div class="blind main ${cls}"><div class="chip spin" style="background:${col}">${b.n}</div><h4>${name}</h4><div class="tag">${tag}</div>
        <div class="det">${this.blindInfo(b)}</div><div class="reward" data-tip="REWARD|About what a clean run pays, including the clear bonus. Playing worse than par pays less; a higher mult pays more."><img src="${SPR.coin}">~${b.est}</div><button class="pbtn green sm" onclick="game.pickMain(${i})">PLAY</button></div>`;
    });
    for (let i = 1; i <= (choice ? 1 : 2); i++) {
      const n = P.n + i,
        boss = n % 3 === 0;
      html += `<div class="blind ${boss ? 'boss' : ''} dim"><div class="chip" style="background:${boss ? '#ff4c5b' : '#4aa8ff'}">${n}</div><h4>${boss ? 'BOSS ROUND' : 'ROUND ' + n}</h4><div class="tag">UPCOMING</div>
        <div class="det"><b>LEVELS</b>${boss ? '1 boss level' : 'About ' + this.stdLevels(n)}<b>INTEGRALS</b>${TIER_NAME[LevelGenerator.tierFor(n + this.shift)]}
        <b>ENEMIES</b>${
          boss
            ? '<span class="mod">Explosive: hit 0 HP exactly or the run ends.</span>' + (n + this.shift >= 6 ? ' Extra modifiers possible.' : '')
            : MOD_IDS.filter((m) => ENEMY_MODS[m].from <= n + this.shift)
                .map((m) => ENEMY_MODS[m].name)
                .join(', ') || 'Standard'
        }
        ${!boss && n >= 4 ? '<b>CHOICE</b>May offer a small or big blind.' : ''}</div></div>`;
    }
    html += '<div class="vsep"></div>';
    if (!this.opts.length) html += `<div class="none">${this.round < 1 ? 'Optional rounds open after round 1.' : 'No optional rounds this time.'}</div>`;
    this.opts.forEach((o, i) => {
      const typeName = { classic: 'CLASSIC TRIAL', mental: 'MENTAL TRIAL', boss: 'OPTIONAL BOSS' }[o.type],
        tech = o.data ? [...new Set(o.data.map((l) => l.fn.tech))].join(', ') : '';
      html += `<div class="blind opt ${o.status ? 'dim' : ''}"><div class="chip ${o.status ? '' : 'spin'}" style="background:${o.type === 'boss' ? '#b81c2c' : '#1fc7a6'}"><img src="${SPR[o.type === 'boss' ? 'skull' : 'star']}"></div><h4>${o.name.toUpperCase()}</h4><div class="tag">${typeName}</div>
        <div class="det"><b>LEVELS</b>${o.levels} hard level${o.levels > 1 ? 's' : ''}${tech ? '<b>INTEGRALS</b>' + tech : ''}${o.type === 'boss' ? '<b>BOSS</b>' + o.bossTypes.map((m) => `<span class="bn">${modBadge(m)}</span>`).join('') : ''}
          <b>WIN CONDITION${o.wins.length > 1 ? 'S' : ''}</b>${o.wins.map((w) => `<span class="wc">◆ ${WINCONS[w].text(o)}</span>`).join('<br>')}
          <b>GAME MODIFIERS</b>${o.mods.length ? o.mods.map((m) => `<span class="gm">✦ ${GAME_MODS[m].name}:</span> ${GAME_MODS[m].desc}`).join('<br>') : 'None'}
          <b>IF YOU FAIL</b>The run continues, no reward.</div>
        <div class="reward"><img src="${SPR.coin}">+${o.reward}<span class="g"><img src="${SPR.gem}"> +${o.gems}</span></div>
        ${o.status ? `<div class="pbtn sm ${o.status === 'won' ? 'green' : 'red'}" style="cursor:default">${o.status === 'won' ? 'BEATEN' : 'FAILED'}</div>` : `<button class="pbtn teal sm" onclick="game.pickOpt(${i})">TAKE ON</button>`}</div>`;
    });
    $('hub-rounds').innerHTML = html + '</div>';
  },

  // ---------- hub: shop ----------
  renderShop() {
    if (!this.stock) return;
    const price = (c, cur = 'coins') => `<img src="${SPR[cur === 'gems' ? 'gem' : 'coin']}">${c}`,
      dis = (c, cur) => (this.canAfford(c, cur) ? '' : 'disabled');
    const items = ITEM_IDS.map((id) => {
      const d = ITEMS[id];
      return `<div class="shopcard"><div class="own">x${inf(this.count(id))}</div><img src="${SPR[d.art]}"><b>${d.name.toUpperCase()}</b><p>${d.desc}</p>
      <button class="pbtn gold sm" ${dis(d.cost)} data-quiet onclick="game.buyItem('${id}')">${price(d.cost)}</button></div>`;
    }).join('');
    const skip = `<div class="pack skiprow" id="shop-skip"><img class="pi" src="${SPR.skip}"><div class="grow"><b>SKIP TOKEN</b><p>Jump past a regular enemy. You have ${this.cheat('skips') ? INF : this.skips}.</p></div>
      <button class="pbtn teal sm" ${dis(SKIP_COST, 'gems')} data-quiet onclick="game.buySkip()">${price(SKIP_COST, 'gems')}</button></div>`;
    const packs =
      this.packsInStock()
        .map((id) => {
          const p = PACKS[id];
          return `<div class="pack ${p.cls}"><img class="pi" src="${SPR[p.art]}"><div class="grow"><b>${p.name.toUpperCase()}</b><p>${p.desc(this)}</p></div>
      <button class="pbtn gold sm" ${dis(p.cost)} data-quiet onclick="game.buyPack('${id}')">${price(p.cost)}</button></div>`;
        })
        .join('') || '<div class="none" style="font-size:16px">No booster packs in stock this time.</div>';
    const next = this.slotCost(),
      slot = `<div class="pack slotrow" id="shop-slot"><img class="pi" src="${SPR.slot}"><div class="grow"><b>JOKER SLOT ${this.rjSlots}/${MAX_SLOTS}</b><p>${next ? `Equip ${this.rjSlots + 1} Riemann's Jokers at once instead of ${this.rjSlots}.` : `All ${MAX_SLOTS} slots are open.`}</p></div>
      ${next ? `<button class="pbtn teal sm" ${dis(next, 'gems')} data-quiet onclick="game.buySlot()">${price(next, 'gems')}</button>` : '<div class="maxed">MAX</div>'}</div>`;
    const sale = this.jokersInStock(),
      offers = sale.length
        ? sale
            .map(
              (
                id,
              ) => `<div class="rjoffer ${RJ[id].rarity === 'legendary' ? 'leg' : ''}">${rjCardHTML(id)}<div class="meta">${rarityTag(id)}<b>${RJ[id].name.toUpperCase()}</b>${RJ[id].rarity === 'legendary' ? 'Stays here until you can afford it.' : RJ[id].rarity === 'chromatic' ? 'Gone at the next restock!' : 'Hover for details.'}<br><span class="rjl">${rjLimit(id)}</span><br>
      <button class="pbtn ${RJ[id].currency ? 'teal' : 'gold'} sm" style="margin-top:6px" ${dis(RJ[id].cost, RJ[id].currency)} data-quiet onclick="game.buyRJ('${id}')">${price(RJ[id].cost, RJ[id].currency)}</button></div></div>`,
            )
            .join('')
        : '<div class="none" style="font-size:16px">None for sale. They appear by chance.</div>';
    const own = this.owned(),
      owned = own.length
        ? `<div class="coll-list">${own
            .map((id) => {
              const on = this.equipped.includes(id);
              return `<div class="coll-item ${on ? 'on' : ''}" onclick="game.toggleEquip('${id}')">${rjCardHTML(id)}${this.infinity ? `<span class="pr"><img src="${SPR.coin}">${this.infCost(id)} / use</span>` : `<button class="eq ${on ? 'on' : this.equipped.length < this.rjSlots ? 'free' : ''}">${on ? 'EQUIPPED' : 'EQUIP'}</button>`}</div>`;
            })
            .join('')}</div>`
        : `<div class="none" style="font-size:16px">You don't own any yet.</div>`;
    const keep = $('hub-shop').querySelector('.shoprj'),
      st = keep ? keep.scrollTop : 0,
      sm = $('hub-shop').querySelector('.shopmain'),
      st2 = sm ? sm.scrollTop : 0;
    $('hub-shop').innerHTML = `<div class="shopgrid"><div class="shopmain">
        <div class="h2">SUPPLY SHOP<small>Items are always in stock.</small></div><div id="shop-items">${items}</div>
        <div class="packs" id="shop-packs"><div class="h2" style="font-size:11px">BOOSTER PACKS<small>${this.cheat('allPacks') ? 'dev mode: every pack, always' : this.infinity ? `restocked every ${INF_RESTOCK} levels` : 'new ones after every main round'}</small></div><div class="packgrid packs2">${packs}</div></div>
        ${this.infinity ? '' : `<div class="packs gemshop" id="shop-gems"><div class="h2" style="font-size:11px;color:var(--teal)"><img src="${SPR.gem}">GEM COUNTER<small>paid in gems, always in stock</small></div><div class="packgrid">${skip}${slot}</div></div>`}</div>
      <div class="shoprj"><div class="h2" style="font-size:10px;color:#e7c8ff">RIEMANN'S JOKERS</div>${offers}
        <div class="h2" style="font-size:8px;color:#e7c8ff;margin-top:16px">YOUR JOKERS ${this.infinity ? '' : `(${this.equipped.length}/${this.rjSlots} EQUIPPED)`}</div>${owned}</div></div>`;
    $('hub-shop').querySelector('.shoprj').scrollTop = st;
    $('hub-shop').querySelector('.shopmain').scrollTop = st2;
  },
  renderPicker() {
    const p = this.picker,
      rj = p.kind !== 'toolbox';
    $('pk-title').innerText = PACKS[p.kind].name.toUpperCase();
    $('pk-sub').innerText = `Choose ${p.max}${p.max > 1 ? ` (${p.on.size}/${p.max})` : ''}`;
    $('pk-opts').innerHTML = p.ids
      .map(
        (id) =>
          `<div class="pk ${p.on.has(id) ? 'on' : ''}" onclick="game.togglePick('${id}')">${rj ? rjCardHTML(id, 'lg').replace(/data-rj="\w+"/, '') + rarityTag(id) : `<img src="${SPR[ITEMS[id].art]}">`}<b>${(rj ? RJ[id] : ITEMS[id]).name.toUpperCase()}</b>${rj ? rjDesc(id) : ITEMS[id].desc}</div>`,
      )
      .join('');
    $('pk-go').disabled = p.on.size !== p.max;
  },

  // ---------- menu & collection ----------
  renderMenu() {
    OTWT.reset();
    $('logo').innerHTML = [...'INTEGREAT!'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
    $('menu-fan').innerHTML = [3, 1, 4, 1, 5]
      .map((v, i) => {
        const t = i / 4 - 0.5;
        return `<div class="card" style="--x:${t * 300}px;--y:${Math.pow(t * 2, 2) * 18}px;--r:${t * 24}deg;z-index:${i}">${faceHTML({ value: v })}</div>`;
      })
      .join('');
    this.renderModes();
    $('btn-coll').innerHTML = `COLLECTION <span style="color:#0c3a32">${this.cheat('allJokers') ? RJ_IDS.length : this.discovered.size}/${RJ_IDS.length}</span>`;
  },
  // the game mode picker under the main buttons
  renderModes() {
    const S = this.settings,
      inf = S.mode === 'infinity',
      D = DIFFICULTY[S.difficulty],
      best = this.best()[S.infDiff],
      lock = D && D.lock;
    $('mode-box').innerHTML =
      `<div class="seg big">${[
        ['main', 'MAIN GAME', 'flag'],
        ['infinity', 'INFINITY MODE', 'infinity'],
      ]
        .map(([k, n, a]) => `<button class="${S.mode === k ? 'on' : ''}" onclick="game.setMode('${k}')"><img src="${SPR[a]}">${n}</button>`)
        .join('')}</div>` +
      (inf
        ? `<div class="seg">${Object.entries(INF_DIFF)
            .map(
              ([k, d]) =>
                `<button class="${S.infDiff === k ? 'on' : ''}" style="--sc:${d.color}" data-tip="${d.name.toUpperCase()}|${d.desc}" onclick="game.setInfDiff('${k}')">${d.name.toUpperCase()}</button>`,
            )
            .join('')}</div><div class="mnote">One endless round. ${best ? `Your best: <b>${best} levels</b>` : 'How far can you get?'}</div>`
        : `<div class="mnote">Difficulty: <b style="color:${D ? D.color : '#fff'}">${D ? D.name : 'Custom'}</b>${lock ? ' (locked for the whole run)' : ''}. Change it in Options.</div>`);
  },
  setMode(m) {
    this.settings.mode = m;
    this.saveSettings();
    AU.fx('tab');
    this.renderModes();
  },
  setInfDiff(d) {
    this.settings.infDiff = d;
    this.saveSettings();
    this.renderModes();
  },
  collPage(d) {
    const n = Math.ceil(RJ_IDS.length / COLL_PER_PAGE);
    this.collPageNo = (this.collPageNo + d + n) % n;
    this.renderCollection();
    FX.pulse(2);
  },
  renderCollection() {
    const pages = Math.ceil(RJ_IDS.length / COLL_PER_PAGE),
      p = this.collPageNo,
      found = (id) => this.cheat('allJokers') || this.discovered.has(id);
    $('coll-count').innerText = `${RJ_IDS.filter(found).length}/${RJ_IDS.length}`;
    $('coll-page').innerText = `PAGE ${p + 1}/${pages}`;
    $('coll-grid').innerHTML = RJ_IDS.slice(p * COLL_PER_PAGE, (p + 1) * COLL_PER_PAGE)
      .map((id) =>
        found(id)
          ? `<div class="cg">${rjCardHTML(id)}<div class="meta"><b>${RJ[id].name.toUpperCase()}</b>${rarityTag(id)}<br>${RJ[id].desc} <span class="rjl">${(RJ[id].uses || 1) > 1 ? `${RJ[id].uses} uses per round.` : RJ[id].gems ? `${RJ[id].gems} gems per use.` : ''}</span></div></div>`
          : `<div class="cg">${darkCardHTML()}<div class="meta"><b>???</b>${rarityTag(id)}<br>Get this Riemann's Joker in a run to discover it.</div></div>`,
      )
      .join('');
  },

  // ---------- toggles ----------
  toggleGraph() {
    const w = $('graph-win');
    w.classList.toggle('collapsed');
    AU.fx(w.classList.contains('collapsed') ? 'close' : 'open');
    $('graph-collapse').textContent = w.classList.contains('collapsed') ? '▸' : '▾';
  },
  toggleSettings() {
    const m = $('settings-modal');
    m.classList.toggle('hidden');
    const open = !m.classList.contains('hidden');
    AU.fx(open ? 'open' : 'close');
    this.audioMood();
    if (open) this.renderSettings();
    else if (this.scene === 'menu') this.renderModes();
  },
  // a run on Master or Insane keeps its difficulty; a run on anything else can't jump up to them
  inRun() {
    return this.scene === 'game' || this.scene === 'hub';
  },
  diffLocked(id) {
    if (!this.inRun() || this.mode === 'tutorial') return false;
    const cur = this.diff,
      to = DIFFICULTY[id];
    return cur.lock ? cur !== to : !!to.lock;
  },
  setDifficulty(id) {
    if (this.diffLocked(id)) {
      AU.fx('deny');
      return;
    }
    const d = DIFFICULTY[id],
      S = this.settings;
    S.difficulty = id;
    S.hints = d.hints;
    S.method = d.method;
    this.saveSettings();
    this.applySettings();
    this.renderSettings();
    AU.fx('equip');
  },
  renderSettings() {
    const S = this.settings,
      preset = S.gfx !== 'custom' && GFX[S.gfx].name,
      D = DIFFICULTY[S.difficulty],
      lock = D && D.lock;
    const row = ([k, n, d], off, why) =>
      `<div class="set-row ${off ? 'locked' : ''}"><div><b>${n.toUpperCase()}${off ? `<img src="${SPR.lock}">` : ''}</b><small>${off ? why || `Locked on ${D.name}.` : d}</small></div><button class="tgl ${S[k] ? 'on' : ''}" data-set="${k}" ${off ? 'disabled' : ''} aria-label="${n}" onclick="game.setSetting('${k}')"><i></i></button></div>`;
    const slide = (k, n) =>
      `<div class="set-row"><div><b>${n.toUpperCase()}</b></div><div class="vol"><input type="range" min="0" max="100" step="5" value="${S[k]}" style="--v:${S[k]}%" aria-label="${n}" oninput="game.setVolume('${k}',this)"><span id="vol-${k}">${S[k]}</span></div></div>`;
    const full = !!(document.fullscreenElement || document.webkitFullscreenElement),
      canFull = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
    $('settings-modal').classList.toggle('dev', this.dev);
    const main =
      `<div class="diffbox"><div class="lbl">DIFFICULTY</div><div class="seg">${DIFF_IDS.map((id) => {
        const off = this.diffLocked(id);
        return `<button class="${S.difficulty === id ? 'on' : ''}" style="--sc:${DIFFICULTY[id].color}" data-diff="${id}" ${off ? 'disabled' : ''} onclick="game.setDifficulty('${id}')">${off ? `<img src="${SPR.lock}">` : ''}${DIFFICULTY[id].name.toUpperCase()}</button>`;
      }).join('')}</div>
        <small>${D ? D.desc : 'Custom: hints on, method labels off.'}${this.inRun() && this.mode !== 'tutorial' ? (lock ? ' Finish or abort the run to change it.' : ' Master and Insane can only be chosen from the main menu.') : ''}</small></div>
      <div class="diffbox"><div class="lbl">GRAPHICS</div><div class="seg">${Object.entries(GFX)
        .map(([id, g]) => `<button class="${S.gfx === id ? 'on' : ''}" data-gfx="${id}" onclick="game.setGraphics('${id}')">${g.name.toUpperCase()}</button>`)
        .join('')}</div><small>${GFX[S.gfx].desc}</small></div>
      <div class="set-cols"><div>${row(['hints', 'Enable hints', 'Show F(x) and the evaluation preview.'], lock)}${row(['method', 'Method label', 'Name the integration method.'], lock)}
        ${slide('music', 'Music volume')}${slide('sfx', 'Sound volume')}${row(['amb', 'Paint ambience', 'The swirling background makes a soft wash.'])}${row(['cursor', 'Pixel cursor', 'Off uses your system cursor.'])}${row(['mobile', 'Mobile mode', 'The FTOC calculator opens expanded.'])}
        <div class="set-row"><div><b>FULLSCREEN</b><small>${canFull ? 'Fill the whole display.' : 'Your browser does not allow it here.'}</small></div><button class="pbtn sm ${full ? 'red' : 'teal'}" id="fs-btn" ${canFull ? '' : 'disabled'} onclick="game.toggleFullscreen()">${full ? 'EXIT' : 'ENTER'}</button></div></div>
      <div><div class="set-row ${preset ? 'locked' : ''}"><div><b>BACKGROUND${preset ? `<img src="${SPR.lock}">` : ''}</b><small>${preset ? `Set by ${preset}.` : 'Low is coarser, at 30 fps.'}</small></div><div class="seg seg3">${Object.entries(BG_LEVELS)
        .map(([k, n]) => `<button class="${S.bg === k ? 'on' : ''}" data-bg="${k}" ${preset ? 'disabled' : ''} onclick="game.setBackground('${k}')">${n}</button>`)
        .join('')}</div></div>${[
        ['juice', 'Extra juice', 'Fire, embers, sparks, and floating symbols.'],
        ['motion', 'Floating menus', 'Menus gently bob in place.'],
        ['curve', 'Convex screen', 'Bends the picture like real CRT glass.'],
        ['vig', 'Vignette', 'Darkens the edges of the screen.'],
        ['flicker', 'Flicker', 'Faint CRT brightness flicker.'],
        ['jitter', 'Analog jitter', 'Horizontal wobble and color split on hits.'],
        ['glow', 'Bloom & halation', 'Bright colours bleed through the scanlines.'],
      ]
        .map((r) => row(r, !!preset, `Set by ${preset}.`))
        .join('')}</div></div>` +
      (this.inRun()
        ? `<button class="pbtn red" style="width:100%;margin-top:2px" onclick="${this.mode === 'tutorial' ? 'game.toMenu()' : 'game.askAbort()'}">${this.mode === 'tutorial' ? 'LEAVE THE TUTORIAL' : 'ABORT RUN'}</button>`
        : '');
    $('settings-body').innerHTML = this.dev ? `<div class="set-wrap"><div>${main}</div><div class="set-dev">${this.devColumn()}</div></div>` : main;
  },
  // the confirmation sits over Options, so the clocks stay paused while the player decides
  askAbort() {
    $('confirm-modal').classList.remove('hidden');
    AU.fx('open');
  },
  cancelAbort() {
    const m = $('confirm-modal');
    if (m.classList.contains('hidden')) return;
    m.classList.add('hidden');
    AU.fx('close');
  },
  saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
    } catch (e) {}
  },
  setSetting(k) {
    const S = this.settings,
      help = k === 'hints' || k === 'method';
    if (help && (DIFFICULTY[S.difficulty] || {}).lock) return AU.fx('deny');
    const effect = GFX_KEYS.includes(k);
    if (effect && S.gfx !== 'custom') return AU.fx('deny');
    S[k] = !S[k];
    if (effect) saveCustomGfx(S);
    if (k === 'mobile') {
      S.mobileChosen = true; // the player's choice outranks touch detection from now on
      this.setCalcBig(S[k]);
    }
    if (help) S.difficulty = presetOf(S);
    AU.fx(S[k] ? 'toggleOn' : 'toggleOff');
    this.saveSettings();
    this.applySettings();
    this.renderSettings();
  },
  setVolume(k, el) {
    this.settings[k] = +el.value;
    el.style.setProperty('--v', el.value + '%');
    $('vol-' + k).innerText = el.value;
    this.saveSettings();
    this.applyVolume();
    if (k === 'sfx') AU.fx('coin', 2, 90);
  },
  // the first touch switches Mobile mode on, unless the player has set it themselves
  detectTouch(e) {
    const S = this.settings;
    if (e.pointerType !== 'touch' || S.mobile || S.mobileChosen) return;
    S.mobile = true;
    this.saveSettings();
    if (!$('settings-modal').classList.contains('hidden')) this.renderSettings();
  },
  setGraphics(id) {
    const S = this.settings;
    S.gfx = id;
    S.gfxChosen = true;
    // the first visit to Custom starts from whatever is on screen
    Object.assign(S, id === 'custom' ? loadCustomGfx() : GFX[id].set);
    if (id === 'custom') saveCustomGfx(S);
    this.saveSettings();
    this.applySettings();
    this.renderSettings();
    AU.fx('equip');
  },
  setBackground(level) {
    const S = this.settings;
    if (S.gfx !== 'custom' || !BG_LEVELS[level]) return AU.fx('deny');
    S.bg = level;
    saveCustomGfx(S);
    this.saveSettings();
    this.applySettings();
    this.renderSettings();
    AU.fx('toggleOn');
  },
  applyVolume() {
    const s = this.settings;
    AU.setVol({ music: Math.pow(s.music / 100, 1.5) * 1.5, sfx: Math.pow(s.sfx / 100, 1.5) * 1.3, amb: s.amb });
  },
  async toggleFullscreen() {
    const d = document,
      el = d.documentElement;
    try {
      if (d.fullscreenElement || d.webkitFullscreenElement) await (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      else await (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
    } catch (e) {
      AU.fx('deny');
      spawnFloatingText('FULLSCREEN WAS BLOCKED', 640, 400, 'text-rose-400');
    }
  },
  applySettings() {
    const b = document.body.classList,
      s = this.settings;
    b.toggle('no-vig', !s.vig);
    b.toggle('no-flicker', !s.flicker);
    b.toggle('no-glow', !s.glow);
    b.toggle('no-motion', !s.motion);
    b.toggle('no-juice', !s.juice);
    b.toggle('gfx-low', s.gfx === 'low');
    BG.setQuality(s.bg);
    b.toggle('no-method', !s.method && this.mode !== 'tutorial');
    LENS.set(s.curve);
    JUICE.on = s.juice;
    CURSOR.set(s.cursor !== false);
    this.applyVolume();
    this.hintsEnabled = s.hints;
    this.updatePreview();
    // a change of difficulty can switch card marks on or off mid-level
    if (this.scene === 'game') {
      if (!this.canMark) this.marking = null;
      if (!this.canNote) this.closeNumpad();
      this.renderHand();
      this.updateSlotUI();
    }
  },

  // the same window on x, with y refitted to the player's function, which may dip below zero
  userView() {
    const d = this.fn.dom,
      lo = d[0],
      hi = d[d.length - 1];
    let mn = 0,
      mx = 0;
    for (let k = 0; k <= 80; k++) {
      const y = this.userF(lo + ((hi - lo) * k) / 80);
      if (isFinite(y)) {
        mn = Math.min(mn, y);
        mx = Math.max(mx, y);
      }
    }
    const span = mx - mn || 1;
    return { x0: this.view.x0, x1: this.view.x1, y0: mn - 0.2 * span, y1: mx + 0.18 * span };
  },

  // ---------- graph: auto-fits the enemy, redraws only when something changed ----------
  fitGraph() {
    const f = this.fn,
      lo = f.dom[0],
      hi = f.dom[f.dom.length - 1];
    let m = 1;
    for (let k = 0; k <= 80; k++) {
      const y = f.evaluate(lo + ((hi - lo) * k) / 80);
      if (isFinite(y)) m = Math.max(m, y);
    }
    this.view = { x0: -1.8, x1: 10.3, y0: -0.2 * m, y1: 1.18 * m };
    this._gkey = '';
  },
  renderGraph() {
    const cv = this.canvas,
      w = cv.clientWidth,
      h = cv.clientHeight;
    if (!w || !h || !this.view) return;
    const key = [
      w,
      h,
      this.pan.x,
      this.pan.y,
      this.pan.zoom,
      this.yScale,
      this.fn.src,
      this.slotA && this.slotA.value,
      this.slotB && this.slotB.value,
      this.emods.join(),
      this.sealed,
      !!this.opt,
      this.showMine && this.userSrc,
    ].join('|');
    if (key === this._gkey) return;
    this._gkey = key;
    cv.width = w;
    cv.height = h;
    const ctx = this.ctx,
      mine = this.showMine && !!this.userF,
      V = mine ? this.userView() : this.view,
      z = this.pan.zoom,
      f = this.fn;
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#150d2e');
    bg.addColorStop(1, '#07040f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    const sx = (w / (V.x1 - V.x0)) * z,
      s0 = (h / (V.y1 - V.y0)) * z,
      sy = s0 * this.yScale,
      ox = w / 2 + this.pan.x - ((V.x0 + V.x1) / 2) * sx,
      oy = h / 2 + this.pan.y + ((V.y0 + V.y1) / 2) * s0; // the slider stretches y around the x-axis
    const nice = (raw) => {
      const p = Math.pow(10, Math.floor(Math.log10(raw))),
        m = raw / p;
      return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
    };
    ctx.strokeStyle = 'rgba(130,110,220,0.22)';
    ctx.lineWidth = 1;
    ctx.font = '18px VT323, monospace';
    const xs = Math.max(1, nice(46 / sx)),
      ys = nice(44 / sy),
      fmt = (v) => String(+v.toFixed(4));
    for (let v = Math.ceil(-ox / sx / xs) * xs; ox + v * sx <= w; v += xs) {
      const x = ox + v * sx;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
      if (v) {
        ctx.fillStyle = f.dom.includes(v) && f.dom.length < 10 ? '#ffd23f' : '#9d95d0';
        ctx.fillText(fmt(v), x - 4, Math.max(14, Math.min(h - 26, oy + 18)));
      }
    }
    ctx.fillStyle = '#9d95d0';
    for (let v = Math.ceil((oy - h) / sy / ys) * ys; oy - v * sy >= 0; v += ys) {
      const y = oy - v * sy;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
      if (Math.abs(v) > ys / 2) ctx.fillText(fmt(v), Math.max(58, ox - (8 + 7 * fmt(v).length)), y + 5);
    }
    const act = this.sealed || mine ? [] : this.emods,
      cols = mine
        ? ['#2ee6c0']
        : act.length
          ? act.map((m) => ENEMY_MODS[m].color)
          : [this.sealed ? '#f0c8ff' : this.opt ? '#2ee6c0' : '#38bdf8'];
    this._gv = { w, h, sx, sy, ox, oy, col: cols[0] };
    let line = cols[0];
    if (cols.length > 1) {
      line = ctx.createLinearGradient(ox, 0, ox + 9 * sx, 0);
      cols.forEach((c, i) => line.addColorStop(i / (cols.length - 1), c));
    }
    ctx.strokeStyle = '#e8dfff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ox, 0);
    ctx.lineTo(ox, h);
    ctx.moveTo(0, oy);
    ctx.lineTo(w, oy);
    ctx.stroke();
    const Y = (x) => oy - (mine ? this.userF(x) : f.evaluate(x)) * sy;
    ctx.beginPath();
    ctx.strokeStyle = line;
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.shadowColor = cols[0];
    ctx.shadowBlur = 16;
    let prev = null;
    for (let px = 0; px <= w; px += 2) {
      const py = Y((px - ox) / sx);
      if (!isFinite(py) || py < -900 || py > h + 900) {
        prev = null;
        continue;
      }
      if (prev === null || Math.abs(py - prev) > h * 1.5) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
      prev = py;
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
    // area under the curve only means damage on the enemy's own function
    if (!mine && this.slotA && this.slotB) {
      const a = parseInt(this.slotA.value),
        b = parseInt(this.slotB.value);
      if (a < b || (this.reverseOn && a > b)) {
        const x0 = ox + Math.min(a, b) * sx,
          x1 = ox + Math.max(a, b) * sx,
          g = ctx.createLinearGradient(0, 0, 0, h),
          cy = (x) => {
            const y = Y(x);
            return isFinite(y) ? Math.max(-500, Math.min(h + 500, y)) : -500;
          };
        g.addColorStop(0, cols[0] + '99');
        g.addColorStop(1, cols[cols.length - 1] + '22');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(x0, oy);
        for (let px = x0; px <= x1; px++) ctx.lineTo(px, cy((px - ox) / sx));
        ctx.lineTo(x1, oy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = line;
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(x0, oy);
        ctx.lineTo(x0, cy(Math.min(a, b)));
        ctx.moveTo(x1, oy);
        ctx.lineTo(x1, cy(Math.max(a, b)));
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    if (f.dom.length < 10)
      f.dom.forEach((v) => {
        const x = ox + v * sx;
        ctx.fillStyle = '#ffd23f';
        ctx.fillRect(x - 3, oy - 3, 7, 7);
        ctx.strokeStyle = '#120d1e';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 3, oy - 3, 7, 7);
      });
  },
});

/* =====================================================================
   CARD MARKS  ·  the player's own notes: which cards go together, and what the pair deals
   A card can be in several pairs, so every pair has a letter and a colour and cards stack their tags.
   Pairs hold card ids and are only shown while both cards are held, so Rewind brings them back.
   Damage notes are kept per form, because a Transformer's F(x) changes. Nothing is ever filled in for the player.
   ===================================================================== */
const MARK_COLORS = ['#ffd23f', '#4aa8ff', '#ff7bd0', '#3ddc84', '#ff8a3d', '#b36bff'];
const MARK_LETTERS = 'ABCDEF';
const PAD_MAX = 14; // characters in a damage note
Object.defineProperty(Game.prototype, 'canMark', {
  get() {
    return !this.diff.noMarks && !this.mod('noMarks');
  },
});
Object.defineProperty(Game.prototype, 'canNote', {
  get() {
    return this.canMark && !this.diff.noNotes;
  },
});
Object.assign(Game.prototype, {
  liveMarks() {
    if (!this.canMark) return [];
    const held = new Set(this.allCards().map((c) => c.id));
    return this.marks.filter((m) => m.ids.every((id) => held.has(id))).sort((x, y) => x.k - y.k);
  },
  tagsHTML(id) {
    const mine = this.liveMarks().filter((m) => m.ids.includes(id));
    return mine.length
      ? `<span class="pairtags">${mine.map((m) => `<b style="--pc:${MARK_COLORS[m.k]}">${MARK_LETTERS[m.k]}</b>`).join('')}</span>`
      : '';
  },
  // tags and highlights on one card in the hand
  paintMarks(el, id) {
    const face = el.firstElementChild,
      tags = this.tagsHTML(id);
    if ((face._tags || '') !== tags) {
      face._tags = tags;
      const old = face.querySelector('.pairtags');
      if (old) old.remove();
      face.insertAdjacentHTML('beforeend', tags);
    }
    const k = this.hoverMark ?? this.pinMark,
      peek = this.liveMarks().find((m) => m.k === k && m.ids.includes(id));
    el.classList.toggle('peek', !!peek);
    if (peek) el.style.setProperty('--pc', MARK_COLORS[k]);
    el.classList.toggle('picking', !!(this.marking && this.marking.first === id));
  },
  renderMarks() {
    const strip = $('mark-strip');
    strip.classList.toggle('hidden', !this.canMark || !this.fn);
    if (!this.canMark) this.marking = null;
    const all = this.allCards(),
      real = this.slotA && this.slotB && !this.slotA.isPhantom && !this.slotB.isPhantom,
      bounds = real && !this.marks.some((m) => m.ids.includes(this.slotA.id) && m.ids.includes(this.slotB.id));
    const label = this.marking
      ? `${this.marking.first ? 'PICK 1 MORE' : 'PICK 2 CARDS'} · CANCEL`
      : bounds
        ? 'MARK BOUNDS'
        : 'MARK PAIR';
    const chips = this.liveMarks().map((m) => {
      const [x, y] = m.ids
        .map((id) => all.find((c) => c.id === id))
        .map((c) => (c.isJoker ? 'J' : c.value))
        .sort((p, q) => (p === 'J' ? 1 : q === 'J' ? -1 : p - q));
      const d = m.dmg[this.formIdx];
      return `<span class="markchip" data-k="${m.k}" style="--pc:${MARK_COLORS[m.k]}"><b class="ptag">${MARK_LETTERS[m.k]}</b><span class="vals">${x}<i>→</i>${y}</span>${
        this.canNote
          ? `<button class="dmg ${d ? '' : 'none'}" data-act="dmg" data-tip="DAMAGE NOTE|Write down what you think this pair deals.">${d ? d + ' DMG' : '+ DMG'}</button>`
          : ''
      }<button class="x" data-act="x" aria-label="Remove pair ${MARK_LETTERS[m.k]}">×</button></span>`;
    });
    const html = `<button class="pbtn sm ${this.marking ? 'red' : 'purple'}" id="mark-btn" data-tip="MARK PAIR|Tag two cards so you remember they go together. It marks the two in the bounds, or lets you pick two.">${label}</button>${chips.join('')}`;
    if (strip._html !== html) {
      strip._html = html;
      strip.innerHTML = html;
    }
  },
  bindMarks() {
    const strip = $('mark-strip');
    strip.addEventListener('click', (e) => {
      if (this.scene !== 'game' || this.state === 'over') return;
      if (e.target.closest('#mark-btn')) return this.markButton();
      const chip = e.target.closest('.markchip');
      if (!chip) return;
      const k = +chip.dataset.k,
        act = e.target.closest('button')?.dataset.act;
      if (act === 'dmg') return this.openNumpad(k);
      if (act === 'x') {
        this.marks = this.marks.filter((m) => m.k !== k);
        this.hoverMark = this.pinMark = null;
        AU.fx('back');
      } else this.pinMark = this.pinMark === k ? null : k;
      this.repaintMarks();
    });
    // pointing at a chip lights up its two cards
    strip.addEventListener('pointerover', (e) => {
      const chip = e.pointerType === 'mouse' && e.target.closest('.markchip'),
        k = chip ? +chip.dataset.k : null;
      if (k === this.hoverMark) return;
      this.hoverMark = k;
      this.repaintHand();
    });
    strip.addEventListener('pointerleave', () => {
      this.hoverMark = null;
      this.repaintHand();
    });
    window.addEventListener('keydown', (e) => {
      if (this.pad) {
        // in the field itself typing is left to the browser; only Enter and Escape are ours
        if (e.target === $('np-disp')) {
          e.stopImmediatePropagation();
          if (e.key === 'Enter' || e.key === 'Escape') {
            e.preventDefault();
            this.padKey(e.key === 'Enter' ? 'OK' : 'CANCEL');
          }
          return;
        }
        const map = { Backspace: 'DEL', Enter: 'OK', Escape: 'CANCEL', Delete: 'CLR' },
          k = map[e.key] || (/^[0-9./() ]$/.test(e.key) ? e.key : null);
        if (!k) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        this.padKey(k);
      } else if (e.key === 'Escape' && this.marking) {
        this.marking = null;
        this.repaintMarks();
      }
    });
    // the field also takes the device keyboard: tap it on a phone
    $('np-disp').addEventListener('input', (e) => {
      if (!this.pad) return;
      this.pad.s = e.target.value.replace(/[^0-9./() ]/g, '').slice(0, PAD_MAX);
      this.renderNumpad();
    });
    $('np-keys').innerHTML = ['7', '8', '9', 'DEL', '4', '5', '6', '/', '1', '2', '3', 'CLR', '(', '0', ')', '.', ' ', 'OK']
      .map(
        (k) =>
          `<button class="key ${k === 'OK' ? 'ok' : k === 'DEL' || k === 'CLR' ? 'fn' : '/() '.includes(k) ? 'op' : 'num'}" data-k="${k}">${k === ' ' ? 'SPACE' : k}</button>`,
      )
      .join('');
    $('np-keys').addEventListener('click', (e) => {
      const b = e.target.closest('.key');
      if (b) this.padKey(b.dataset.k);
    });
  },
  // cards only: rebuilding the strip under the pointer would make it flicker
  repaintHand() {
    $('hand-container')
      .querySelectorAll('.card:not(.discard)')
      .forEach((el) => this.paintMarks(el, el.dataset.id));
  },
  repaintMarks() {
    this.renderHand();
    this.updateSlotUI();
  },
  markButton() {
    if (!this.canMark) return;
    if (this.marking) {
      this.marking = null;
      AU.fx('deselect');
      return this.repaintMarks();
    }
    const { slotA: a, slotB: b } = this,
      real = (c) => c && !c.isPhantom;
    if (real(a) && real(b) && !this.marks.some((m) => m.ids.includes(a.id) && m.ids.includes(b.id))) {
      this.addMark(a.id, b.id);
    } else {
      // start from the card the player already has in mind, if there is exactly one
      const one = this.selectedId || (real(a) !== real(b) ? (real(a) ? a : b).id : null);
      this.marking = { first: one };
      AU.fx('select');
    }
    this.selectedId = null;
    ['a', 'b'].forEach((k) => $('slot-' + k).classList.remove('armed'));
    this.repaintMarks();
  },
  markPick(id) {
    const M = this.marking;
    if (!M.first) M.first = id;
    else if (M.first === id) M.first = null;
    else {
      this.marking = null;
      this.addMark(M.first, id);
    }
    AU.fx('select');
    this.repaintMarks();
  },
  addMark(x, y) {
    const all = this.allCards(),
      [c, d] = [x, y].map((id) => all.find((q) => q.id === id)),
      no = (msg) => (AU.fx('deny'), spawnFloatingText(msg, ...centerOf('mark-strip'), 'text-slate-400'));
    if (!c || !d) return;
    if (!c.isJoker && !d.isJoker && c.value === d.value) return no('SAME VALUE: ZERO WIDTH!');
    const live = this.liveMarks();
    if (live.some((m) => m.ids.includes(x) && m.ids.includes(y))) return no('ALREADY MARKED!');
    const k = [...MARK_LETTERS].findIndex((_, i) => !live.some((m) => m.k === i));
    if (k < 0) return no(`${MARK_LETTERS.length} PAIRS IS THE LIMIT!`);
    this.marks = [...this.marks.filter((m) => m.k !== k), { k, ids: [x, y], dmg: {} }];
    AU.fx('equip');
    this.emit('marked');
  },

  // ---------- the damage numpad ----------
  openNumpad(k) {
    const m = this.marks.find((q) => q.k === k);
    if (!m || !this.canNote) return;
    this.pad = { m, s: m.dmg[this.formIdx] || '' };
    $('np-title').innerText = `PAIR ${MARK_LETTERS[k]} DAMAGE`;
    $('numpad-modal').classList.remove('hidden');
    this.hideTip();
    AU.fx('open');
    this.renderNumpad();
    // ready to type, except on touch screens, where that would pop the keyboard over the numpad
    if (!(window.matchMedia && matchMedia('(pointer: coarse)').matches)) $('np-disp').focus();
  },
  renderNumpad() {
    const f = $('np-disp');
    if (f.value !== this.pad.s) f.value = this.pad.s;
  },
  padKey(k) {
    const P = this.pad;
    if (!P) return;
    if (k === 'OK') {
      const v = P.s.trim();
      if (v) P.m.dmg[this.formIdx] = v;
      else delete P.m.dmg[this.formIdx];
      this.closeNumpad();
      AU.fx('calcSet');
      this.renderMarks();
      if (v) this.emit('noted');
      return;
    }
    if (k === 'CANCEL') {
      this.closeNumpad();
      return AU.fx('close');
    }
    if (k === 'CLR') P.s = '';
    else if (k === 'DEL') P.s = P.s.slice(0, -1);
    else if (P.s.length < PAD_MAX) P.s += k;
    AU.fx(k === 'CLR' || k === 'DEL' ? 'back' : 'key', k.charCodeAt(0));
    this.renderNumpad();
  },
  closeNumpad() {
    this.pad = null;
    $('np-disp').blur();
    $('numpad-modal').classList.add('hidden');
  },
});

/* =====================================================================
   CARD DRAGGING
   Done with pointer events on purpose. The browser's built-in drag and drop hands control to the operating
   system until the drag ends; removing the dragged card from the page on drop could leave that session open,
   which froze all dragging (and shortcuts like Ctrl+C) in the whole browser. This never starts one.
   ===================================================================== */
// where the pointer is on the game picture, allowing for window size and the convex screen
const pointerApp = (cx, cy) => {
  const a = $('app-scaler').getBoundingClientRect(),
    s = a.width / 1280 || 1,
    p = [(cx - a.left) / s, (cy - a.top) / s];
  return LENS.on ? LENS.source(p[0], p[1]) : p;
};
// the element the player actually sees under the pointer
const underPointer = (cx, cy) => {
  const a = $('app-scaler').getBoundingClientRect(),
    s = a.width / 1280 || 1,
    [x, y] = pointerApp(cx, cy);
  return document.elementFromPoint(a.left + x * s, a.top + y * s);
};

Object.assign(Game.prototype, {
  bindDrag() {
    this.drag = null;
    document.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      this.dragCancel(); // a release we never heard about
      if (this.scene !== 'game' || this.state === 'over') return;
      const el = underPointer(e.clientX, e.clientY),
        card = el && el.closest('#hand-container .card'),
        slot = el && el.closest('#slot-a.filled, #slot-b.filled');
      let src = null;
      if (card && !card.classList.contains('discard') && !card.classList.contains('flying')) src = { id: card.dataset.id, el: card };
      else if (slot) {
        const from = slot.id === 'slot-a' ? 'a' : 'b',
          held = from === 'a' ? this.slotA : this.slotB;
        if (held) src = { id: held.id, el: slot, from };
      }
      if (!src) return;
      this.drag = { ...src, pid: e.pointerId, x0: e.clientX, y0: e.clientY, on: false, tilt: 0 };
    });
    window.addEventListener('pointermove', (e) => this.dragMove(e));
    window.addEventListener('pointerup', (e) => this.dragEnd(e));
    ['pointercancel', 'blur', 'contextmenu'].forEach((t) => window.addEventListener(t, () => this.dragCancel()));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.dragCancel();
    });
    document.addEventListener('dragstart', (e) => e.preventDefault()); // nothing in the game may start a native drag, images included
    // the click that the browser sends after a drag must not also select or press something
    window.addEventListener(
      'click',
      (e) => {
        if (this._dragClick && e.isTrusted) {
          this._dragClick = false;
          e.stopImmediatePropagation();
          e.preventDefault();
        }
      },
      true,
    );
  },
  dragMove(e) {
    const d = this.drag;
    if (!d || e.pointerId !== d.pid) return;
    if (!(e.buttons & 1)) return this.dragCancel();
    const card = this.dragCard(d);
    if (!card || this.scene !== 'game') return this.dragCancel();
    const [x, y] = pointerApp(e.clientX, e.clientY);
    if (!d.on) {
      if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 7) return;
      d.on = true;
      d.x = x;
      d.y = y;
      d.ghost = document.createElement('div');
      d.ghost.className = 'flyer dragged';
      d.ghost.innerHTML = faceHTML(card);
      $('vfx').appendChild(d.ghost);
      d.el.classList.add('dragging');
      this.hideTip();
      AU.fx('cardHover');
    }
    d.tilt = Math.max(-18, Math.min(18, d.tilt * 0.7 + (x - d.x) * 0.9));
    d.x = x;
    d.y = y;
    d.ghost.style.transform = `translate(${x - 46}px,${y - 64}px) rotate(${d.tilt.toFixed(1)}deg) scale(1.12)`;
    this.dragOver(this.slotAt(x, y));
  },
  // the card being dragged, if it is still where the drag picked it up
  dragCard(d) {
    if (!d.from) return this.cardById(d.id);
    const c = d.from === 'a' ? this.slotA : this.slotB;
    return c && c.id === d.id ? c : null;
  },
  // a card dragged out of a bound: onto the other bound it moves or swaps, anywhere else it goes home
  dropFromSlot(d, card, k) {
    if (k === d.from || (k && card.isPhantom)) return;
    const pose = { x: d.x, y: d.y, s: 1.12, r: d.tilt };
    if (!k) {
      if (!this.unloadHorse()) {
        if (d.from === 'a') this.slotA = null;
        else this.slotB = null;
      }
      this.returnToHand(card, $('slot-' + d.from), pose);
    } else {
      const other = k === 'a' ? this.slotA : this.slotB;
      if (other && other.isPhantom) return;
      if (k === 'a') [this.slotA, this.slotB] = [card, other];
      else [this.slotB, this.slotA] = [card, other];
      AU.fx('slotIn', +card.value);
    }
    this.updateSlotUI();
    this.renderHand();
    if (k) this.emit('slot', { k, value: card.value });
  },
  slotAt(x, y) {
    return (
      ['a', 'b'].find((k) => {
        const r = appRect($('slot-' + k)),
          m = 6;
        return x >= r.left - m && x <= r.left + r.width + m && y >= r.top - m && y <= r.top + r.height + m;
      }) || null
    );
  },
  dragOver(k) {
    const d = this.drag;
    if (!d || d.over === k) return;
    d.over = k;
    if (k) AU.fx('hover');
    ['a', 'b'].forEach((s) => $('slot-' + s).classList.toggle('drag-over', s === k));
  },
  // clears every trace of the drag and returns what it was
  dragClear() {
    const d = this.drag;
    if (!d) return null;
    this.dragOver(null);
    this.drag = null;
    if (d.ghost) d.ghost.remove();
    d.el.classList.remove('dragging');
    return d;
  },
  dragCancel() {
    const d = this.drag;
    if (!d) return;
    this.dragClear();
    if (d.on && !d.from) this.dragHome(d);
  },
  dragHome(d) {
    const card = this.cardById(d.id);
    if (!card || this.scene !== 'game') return;
    const tok = this.token;
    this.inAir.add(card.id);
    this.renderHand();
    JUICE.fly(card, { x: d.x, y: d.y, s: 1.12, r: d.tilt }, () => JUICE.handPose(this.cardEl(card.id))).then(() => {
      this.inAir.delete(card.id);
      if (tok === this.token) {
        const el = this.cardEl(card.id);
        if (el) el.classList.remove('flying');
      }
    });
  },
  dragEnd(e) {
    const d = this.drag;
    if (!d || e.pointerId !== d.pid) return;
    if (!d.on) {
      this.drag = null;
      return;
    } // a plain click: the click handler selects the card
    this._dragClick = true;
    setTimeout(() => {
      this._dragClick = false;
    }, 0);
    const k = this.slotAt(...pointerApp(e.clientX, e.clientY)),
      card = this.dragCard(d);
    this.dragClear();
    if (d.from) {
      if (card && this.state !== 'over' && this.scene === 'game') this.dropFromSlot(d, card, k);
      return;
    }
    if (!k || !card || this.state === 'over' || this.scene !== 'game') return this.dragHome(d);
    this.selectedId = null;
    ['a', 'b'].forEach((s) => $('slot-' + s).classList.remove('armed'));
    if (card.isJoker) this.askJoker(k, card);
    else this.fillSlot(k, card);
  },
});

/* =====================================================================
   PIXEL CURSORS  ·  16 x 16 art drawn at 32 x 32
   Drawn as an element rather than a CSS cursor image, so it can glow, squash and rattle.
   It sits outside the game picture: the convex screen never bends it, and the hotspot stays exact.
   ===================================================================== */
const CUR_PAL = { k: '#120d1e', w: '#fff4d6', s: '#cdbf95', y: '#ffd23f', o: '#f0a91c', r: '#ff4c5b', t: '#2ee6c0', g: '#3ddc84', b: '#4aa8ff' };
const HAND_OPEN = [
  '................',
  '.......kk.......',
  '....kk.kwk.kk...',
  '...kwwkkwkkwwk..',
  '...kwwkkwkkwwkk.',
  '....kwkkwkkwkkwk',
  '....kwwwwwwwwkwk',
  '.kk.kwwwwwwwwwwk',
  'kwwkkwwwwwwwwwwk',
  'kwwwkwwwwwwwwwk.',
  '.kwwwwwwwwwwwwk.',
  '..kwwwwwwwwwwk..',
  '...kwwwwwwwwwk..',
  '....kwwwwwwwk...',
  '....ksssssssk...',
  '....kkkkkkkkk...',
];
const CURSORS = {
  arrow: {
    hot: [1, 1],
    glow: '',
    art: [
      'kk..............',
      'kyk.............',
      'kwyk............',
      'kwwyk...........',
      'kwwwyk..........',
      'kwwwwyk.........',
      'kwwwwwyk........',
      'kwwwwwwyk.......',
      'kwwwwwwwyk......',
      'kwwwwwsssok.....',
      'kwwswwokkkk.....',
      'kwskkwsok.......',
      'ksk..kwsk.......',
      'kk...kwsok......',
      '......kssk......',
      '.......kk.......',
    ],
  },
  hand: {
    hot: [6, 1],
    glow: '#ffd23f',
    art: [
      '.....kk.........',
      '....kwwk........',
      '....kwwk........',
      '....kwwk........',
      '....kwwkkk......',
      '....kwwkwwkkk...',
      '....kwwkwwkwwkk.',
      'kkk.kwwkwwkwwkwk',
      'kwwkkwwwwwwwwkwk',
      'kwwwkwwwwwwwwwwk',
      '.kwwwwwwwwwwwwwk',
      '..kwwwwwwwwwwwk.',
      '..kwwwwwwwwwwwk.',
      '...kwwwwwwwwwk..',
      '....kyyyyyyyk...',
      '....kkkkkkkkk...',
    ],
  },
  grab: { hot: [8, 7], glow: '#2ee6c0', art: HAND_OPEN },
  grabbing: {
    hot: [8, 7],
    glow: '#2ee6c0',
    art: [
      '................',
      '................',
      '................',
      '................',
      '....kk.kk.kk....',
      '...kwwkwwkwwkk..',
      '...kwwwwwwwwkwk.',
      '..kkwwwwwwwwwwk.',
      '.kwwkwwwwwwwwwk.',
      '.kwwwwwwwwwwwwk.',
      '..kwwwwwwwwwwk..',
      '...kwwwwwwwwwk..',
      '....kwwwwwwwk...',
      '....kwwwwwwwk...',
      '....ktttttttk...',
      '....kkkkkkkkk...',
    ],
  },
  drop: {
    hot: [8, 8],
    glow: '#3ddc84',
    art: [
      '......kkkk......',
      '......kggk......',
      '......kggk......',
      '...kkkkggkkkk...',
      '...kggggggggk...',
      '...kkggggggkk...',
      'kkkk.kggggk.kkkk',
      'kwwk..kggk..kwwk',
      'kwk....kk....kwk',
      'kk............kk',
      '................',
      '................',
      'kk............kk',
      'kwk..........kwk',
      'kwwk........kwwk',
      'kkkk........kkkk',
    ],
  },
  target: {
    hot: [8, 8],
    glow: '#ffd23f',
    art: [
      '.......kk.......',
      '......kyyk......',
      '......kyyk......',
      '....kkkyykkk....',
      '...kyyk..kyyk...',
      '...kyk....kyk...',
      '.kkkk......kkkk.',
      'kyyy........yyyk',
      'kyyy........yyyk',
      '.kkkk......kkkk.',
      '...kyk....kyk...',
      '...kyyk..kyyk...',
      '....kkkyykkk....',
      '......kyyk......',
      '......kyyk......',
      '.......kk.......',
    ],
  },
  move: {
    hot: [8, 8],
    glow: '#4aa8ff',
    art: [
      '.......kk.......',
      '......kwwk......',
      '.....kwwwwk.....',
      '....kkkwwkkk....',
      '....k.kwwk.k....',
      '..kk..kwwk..kk..',
      '.kwkkkkwwkkkkwk.',
      'kwwwwwwwwwwwwwwk',
      'kwwwwwwwwwwwwwwk',
      '.kwkkkkwwkkkkwk.',
      '..kk..kwwk..kk..',
      '....k.kwwk.k....',
      '....kkkwwkkk....',
      '.....kwwwwk.....',
      '......kwwk......',
      '.......kk.......',
    ],
  },
  updown: {
    hot: [8, 8],
    glow: '#ffd23f',
    art: [
      '.......kk.......',
      '......kyyk......',
      '.....kyyyyk.....',
      '....kyyyyyyk....',
      '...kyyyyyyyyk...',
      '...kkkkyykkkk...',
      '......kyyk......',
      '......kyyk......',
      '......kyyk......',
      '......kyyk......',
      '...kkkkyykkkk...',
      '...kyyyyyyyyk...',
      '....kyyyyyyk....',
      '.....kyyyyk.....',
      '......kyyk......',
      '.......kk.......',
    ],
  },
  leftright: {
    hot: [8, 8],
    glow: '#ffd23f',
    art: [
      '................',
      '................',
      '................',
      '....kk....kk....',
      '...kyk....kyk...',
      '..kyyk....kyyk..',
      '.kyyykkkkkkyyyk.',
      'kyyyyyyyyyyyyyyk',
      'kyyyyyyyyyyyyyyk',
      '.kyyykkkkkkyyyk.',
      '..kyyk....kyyk..',
      '...kyk....kyk...',
      '....kk....kk....',
      '................',
      '................',
      '................',
    ],
  },
  no: {
    hot: [8, 8],
    glow: '#ff4c5b',
    art: [
      '.....kkkkkk.....',
      '...kkrrrrrrkk...',
      '..krrrrrrrrrrk..',
      '.krrrkkkkkkrrrk.',
      '.krrk......krrrk',
      'krrk......krrrrk',
      'krrk.....krrrkrk',
      'krrk....krrrkkrk',
      'krrk...krrrk.krk',
      'krrk..krrrk..krk',
      'krrrkkrrrk...krk',
      '.krrrrrrk...krrk',
      '.krrrrkkkkkkrrk.',
      '..krrrrrrrrrrk..',
      '...kkrrrrrrkk...',
      '.....kkkkkk.....',
    ],
  },
  help: {
    hot: [1, 1],
    glow: '#4aa8ff',
    art: [
      'kk..............',
      'kbk.............',
      'kwbk............',
      'kwwbk...........',
      'kwwwbk..........',
      'kwwwwbk..kkkk...',
      'kwwwwwbkkbbbbk..',
      'kwwwkkkkbkkkbbk.',
      'kwwkbk..kk..kbk.',
      'kwk.kwk....kbbk.',
      'kk..kkk...kbbk..',
      '.........kbbk...',
      '.........kkkk...',
      '.........kbbk...',
      '.........kkkk...',
      '................',
    ],
  },
  wait: {
    hot: [8, 8],
    glow: '#ffd23f',
    art: [
      '..kkkkkkkkkkkk..',
      '..koooooooooook.',
      '..kkkkkkkkkkkk..',
      '...kwwwwwwwwk...',
      '...kwyyyyyywk...',
      '....kwyyyywk....',
      '.....kwyywk.....',
      '......kyyk......',
      '......kyyk......',
      '.....kwyywk.....',
      '....kwwyywwk....',
      '...kwwyyyywwk...',
      '...kwyyyyyywk...',
      '..kkkkkkkkkkkk..',
      '..koooooooooook.',
      '..kkkkkkkkkkkk..',
    ],
  },
};

const CURSOR = {
  on: false,
  x: 0,
  y: 0,
  seen: false,
  state: '',
  flash: 0,
  rattle: 0,
  t: 0,
  init() {
    Object.values(CURSORS).forEach((c) => {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 16;
      const g = cv.getContext('2d');
      c.art.forEach((row, y) =>
        [...row].slice(0, 16).forEach((ch, x) => {
          if (CUR_PAL[ch]) {
            g.fillStyle = CUR_PAL[ch];
            g.fillRect(x, y, 1, 1);
          }
        }),
      );
      c.url = cv.toDataURL();
    });
    const el = (this.el = document.createElement('div'));
    el.id = 'cursor';
    el.className = 'hidden';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<img alt="">';
    document.body.appendChild(el);
    this.img = el.firstChild;
    const move = (e) => {
      if (e.pointerType === 'touch') {
        this.seen = false;
        return this.show();
      }
      this.x = e.clientX;
      this.y = e.clientY;
      this.seen = true;
      this.show();
      this.refresh();
      this.place();
    };
    window.addEventListener('pointermove', move, true);
    window.addEventListener(
      'pointerdown',
      (e) => {
        move(e);
        el.classList.add('press');
        this.refresh();
      },
      true,
    );
    ['pointerup', 'pointercancel', 'blur'].forEach((t) =>
      window.addEventListener(
        t,
        () => {
          el.classList.remove('press');
          this.refresh();
        },
        true,
      ),
    );
    document.documentElement.addEventListener('mouseleave', () => {
      this.seen = false;
      this.show();
    });
    // the cursor flashes along with what the game is saying
    const tone = {
        deny: '#ff4c5b',
        overkill: '#ff4c5b',
        fail: '#ff4c5b',
        block: '#22d3ee',
        perfect: '#3ddc84',
        hit: '#ffffff',
        buy: '#ffd23f',
        equip: '#2ee6c0',
        calcSet: '#3ddc84',
        slotIn: '#ffd23f',
      },
      fx = AU.fx;
    AU.fx = function (name, ...a) {
      if (tone[name]) CURSOR.react(tone[name], name === 'deny');
      return fx.call(this, name, ...a);
    };
  },
  set(on) {
    this.on = on;
    document.documentElement.classList.toggle('pixcur', on);
    this.show();
  },
  show() {
    if (this.el) this.el.classList.toggle('hidden', !(this.on && this.seen));
  },
  react(color, shake) {
    if (!this.el) return;
    this.flash = performance.now() + 260;
    this.el.style.setProperty('--flash', color);
    if (shake) this.rattle = performance.now() + 220;
  },
  // which cursor the thing under the pointer calls for
  pick() {
    if (game.drag && game.drag.on) return game.drag.over ? 'drop' : 'grabbing';
    if (game.isDraggingGraph) return 'grabbing';
    if ($('yscale').classList.contains('drag')) return 'updown';
    const el = underPointer(this.x, this.y);
    if (!el) return 'arrow';
    const c = (s) => el.closest(s);
    if (c('button:disabled,.item.off,.rjcard.used,.jpick.no,input:disabled')) return 'no';
    if (c('.slot')) return game.selectedId ? 'drop' : c('.slot.filled') ? 'grab' : 'target';
    if (c('#hand-container .card')) return 'grab';
    if (c('input[type=range]')) return 'leftright';
    if (c('button,.tab,.pk,.coll-item,.jpick,.rjbig,#menu-fan .card,.rjslot .rjcard')) return 'hand';
    if (c('#yscale')) return 'updown';
    if (c('#graph-wrap')) return 'move';
    if (c('[data-tip],[data-rj]')) return 'help';
    return game.scene === 'game' && game.state === 'resolving' && !c('.modal') ? 'wait' : 'arrow';
  },
  refresh() {
    if (!this.on || !this.seen) return;
    const s = this.pick();
    if (s === this.state) return;
    this.state = s;
    const C = CURSORS[s];
    this.img.src = C.url;
    this.el.dataset.c = s;
    this.el.style.setProperty('--glow', C.glow || 'transparent');
    this.place();
  },
  place(jx = 0, jy = 0) {
    const h = (CURSORS[this.state] || CURSORS.arrow).hot;
    this.el.style.transform = `translate(${this.x - h[0] * 2 + jx}px,${this.y - h[1] * 2 + jy}px)`;
  },
  frame(t) {
    if (!this.on || !this.seen) return;
    if (t - this.t > 90) {
      this.t = t;
      this.refresh();
    } // what is under a still pointer can change
    const juice = game.settings.juice;
    let jx = 0,
      jy = 0;
    if (juice && t < FX.shakeEnd) {
      const k = (Math.min(10, FX.shakeI * 0.45) * (FX.shakeEnd - t)) / FX.shakeDur;
      jx = Math.round((Math.random() - 0.5) * k * 2);
      jy = Math.round((Math.random() - 0.5) * k * 2);
    }
    if (juice && t < this.rattle) jx += Math.round(Math.sin(t / 14) * 4);
    this.el.classList.toggle('flash', t < this.flash);
    this.place(jx, jy);
  },
};

/* =====================================================================
   EASTER EGG  ·  turn all five menu cards into Jokers
   ===================================================================== */
// the OTWT logo
const OTWT_LOGO =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANgAAADYCAYAAACJIC3tAAAAAXNSR0IArs4c6QAAGElJREFUeJztXcmuIzkOVA3m4P//Wt+6DzUJaAguQYra0gyggXppLZSSIW6yu7VCoVAoFAqFQqFQKBQKhUKhUCgUCoVCoVAoFAqFwhn4s1sAFN/v9x/t88/nc81aCr+DI5XSIhOCIlzhBBylhBKxELJwfYtkhd04QgEzyUHHKpIVdmKr8kXJgPbr2xXRCjuwTek8ys+1Ra3e064IVtiBLUqHkiurXZGssAtLFQ4hDGqtKD6fzx9t/CJZYQf+u2oibzxECeMZv1A4Bf9ZMQlqub7f7z8eq8VhtH+hkInp7hJKLsti9X2RWx09WWm/chMLqzBV0TzJh0iRGY3NuPnAJRQKQ5gWg6Hkov+W2nPwWLVCYQemxGAeclHMtC5luQqrMTWLmEWuketPXCxWKKxCuuJpcY43zvKSERm/4rDCSqS6iJE4KOtS78hYhcIsTHERUesSdQmfzy33z1usLhSykWbBvK4helXKcu+eArU2VpGssAtLbnJQeGIu+qxiqMJNSCEYVfqMTGF0fGkuzdIVCrMw3YKNKnVPKnpX0SJQEaqwG1tcRBSSO9j/HXEVy70srMIUgkkKHFHsSF2tdQmSIlNhJ9IJhrplnt855C4Fe7+MWUQr7MD0L1z2pMiKkepHSAu34NgY7Eli0CSH1N57PzFLzkJBwxQLhtywoO2lcZD5ONdRk6kIVliFLRaMuwo1EidFis9FssIKLCGYlAHMvLBrffO5rFdhB1IIxinvSDbRQzKP5StyFVYj3YLRxET/3DvOaJv+9kfdYSzsQKqyeb7wqLWx2mp9GhOTaXW0QmEmlvzw6Eql1grRp7iII3LUwXAXpv1kwCpo3xejLuqIy+rFzn0onIMpL8WrXBH3kPbXfmNR+mZztlJ6f6dRG2f09yA98xXmYRbBWmtNVGjrRoZEFvTXf9E+o8qX9aM8o7JFvh9XWIOZBGsekiG/n4GQxUPIFlQ6zRp6rJg0TvSn5opo52HaRmsko0CuTiFKKf1tjYW6bci81jjeOTRoVhK9jlZkm4vZgf7zT5cVmZUgsNxPro/XAmYQTvpVLc/YHqIVyeZhRdq8/zPsAiJA4y2kLhaNr7San1eRNdkit1esNRbR8rFsQwnRKIZ/tyNCiEjcxEEby3qOgCNJNE5rDHHLqs3Dtk2khPt8Pv3zVBdxdkbPshJZmUxqeT0xWBMOAuuWTRFtDEdsnmTdPp9Pyq9SWcoYGa//ux9PcsMykw6WldRkkJJB0etsBR3Hbtj3++2t2rBFiyZSLEvAjYnGTF63NtpXcjGbQjJpjiKZD8f+ZMCD/1m3P91/GWPCmcGZV54+wldtHqWPElCL97j465Hj+az/FgJHulPudN6AY0+jx218rJjRVnR7tCtUFBKxRrJ4HowWxb0Z1MashcZpFaON4TWb4yFSBFqs5SlYexHJPkYsGO1vxZpemX4VS76ushJW1s4LaaxeMT3zjcqFkHnGIdPPS8efZdHfgFdtivceYgPjLTTbtip2k4AkUqysJ9cXzUpKMvwyXrcZGfWtkXuHo0XrCCKxEWJ1EAIWyXS8biNGEwXaWJ6bHyPzjiJL4aNXskbmfBtetwloajvazlPPiihZNnmj1g1ta83360R73eI9qWqujedmg4ToqZ8FlHDemE1r1xQL/8ske93CrRMbcSGRy7BSX69snv6esazxomtCSwBFsr941aKtl6rFVFpdiHseSXisUjKPW5iZOW2EZEj7t+M1i7VcQ+5FS88sgmW5WVF4x/ceBtx9Re9YVZj+i1csFDmxkZgBIZh1hcqaO0u5okrrORzQ0kTfN2r53orjL/tmIOsO3Si5JFki6OfxrOUj/LS59LmXuPSGhyTjjkL8DlxPsIwXNZrMkK5S0etFo3Jmol8zmhGU2rZujR7r/QskO+qle6HFUNItg76tNI70ueZSIe5QtquoyRUZRxuLi0Gjsd8vuYvXWrBZL4mewl5yabKO1NZmwnIbH0TKF9ze/JIlu5ZgKLzxCRdDeMk1Qsad0NzGT3eLXsqo9rCen7wPmbiSYB7rhShArzyIG8Sd5IgrSp+deHJTa6YRDbV6NLN4ukXPxHUE856YPfpAXHMDo26StxaHyr0SqPL3JJNiXe+6T9uLDFxHsAw8JzN1dxpj2Wg/7jk3Nn3uTRAga+D+nTGml2R9G9pXG4MrA7yNZFf5wdZJqr0wpLaTmdCQ5Oz/9oyLzJlJWo+clsvOvR+6F2/NLF5twTJfQjQjxrVBlDAyv3fOkfF6uagriBCKfq5ZxzfjGoJ5FdT6W/osQo4IqKKeonCca8d9nnVgWJ7H7bj2R2+oy9efkJqyel9k9MTlFEdzwaR5vXN6+0jzaeTn3G0t6aORlbqPtP8pB08UVxAsO4jflSaXUtRUPq4f99xDilmgJJAyiihG+5+GKwhG4b1J4HFX+r9nxAtIvBIdqx/PQzbt4EG8AS5zyFkircSiuYo3W7HjYzCk7sW9BCuGsJ7PzMw9z6kiZ8R/XK1PKh1ExpfmpGNxVg0h8NviseMJxmEkLpomlAMIsRqxRtZ/0lwW0TRljlhTrRSBxsfcem4l2REKJ8ETk1inIn3ubZ+FSAwWARK3RRMwGkbqZZx8J2ZaPbjOgiGbfOJp92VuOXCfSeBcP2Q+Tqk5i5alvJIVysjWnvheLVxHMAmZqXlrPC8QaynNn1FEtlxDTrmzrcWq+uJpONbkIu6hx53olcgbZGetA3HJEEtmxVzIGIiMo0ASFlwmUnuv2TLOxpEWDI0HrNM944TMOmWjwb2nDTofl8FExowAJYeUJLk9q3gkwSQgpzd95mnvjRtQWBZDyipmuIdIlrIFCIzObY2JzHdzLew4gmnWS0pbS2Nl+f1IEkLq5yGxJK9FOK0G2LteSNbuI1zojQKtfWn9OUt2ixU7jmAWOGWKpoS98CieVcuREgr9HH37EZcOzeDR8UeUOGIdLTf6RpJdR7CIokWtj/YZJZtnjg+5k8gRalR+7xhSXJZFMgorFnsLriEY6qvTZ14S9u4YHUeylJLbJ7lqWs2Hcwc9yRxpD7RYTxork2SWq2hZ/HapFbuGYG3D6abFMhkJCG2+EUhxl1bi4Pq3IMm8LqkHt1m4owg22x2JvJwPufng6Udl47KgmjWTsmcS2bk5OevmTTyg6/+SmyFcjQvdJ04OaV9OtmJHEYzDjhOLc/t6ZUEymBYQyyLJpsmptZXmR/pb7S1Cel1FKfHTuoPqBmt25ffBmpKapi91JJhGCRR90dL4SN3K87k1D6e82hzageAZM5MkpxLuGAuGnMSaq/EgqpzWuI24PVIfyQWMzofIolmy0RIG6ipKLiFqnS33kfvsVFL1OIZgKDxFShScwmnxTTSWs55H1uKVhcsoWuNoriLnOtO+mleRkbXMyHbOwnUE67FzQ2e9VNSqjVpkiWRI3GW1Q8oC6MHgXcNpuIpg9LT0psqtetGIPJ65I5BO+uyUN+pia8otZRPp+FrCA02wUFfxNMIdTzAp+5Tppo0i4qbNkIObA4kJUXdR6+uNoRBk1t524QiCWZtjJRZGxh5FhqvjaYMeMJp1Q6xRxP0aiVMti6XJMyMuz8IRBEOhBcje2tRMKzJjbK4uFE1weJMcPTKSEpF5uflHxlmFawjGuTrciXnqRs+AR7E5L8AqWksWCUlweNaBxmJU1pMslYRrCIbAQ7JdL2fkAJCUl0skzI4Ld+wffb9a6HAK+Y4nmJZ1OvUkWxH30fqcliH1pNsjrmNmuhzJKNKLByfjeIJRcEH+qFv4S24lBbd2NOHhubUSkQPtQ8sCGfJk4TqCPYjUtE7Y8FnIyqRx43zJzxZo/WbtMVIHPPH9Hk8wxGWxCpGzZPNgxcvPWiti1aznI/Nm3FLJkmkUxxOsxw2WaqRmdyrQpMns8kRkvt1W7Zqvq3yE37FoibWRSG3JMxYnJ1IwRttyyFT6/lqSdIGXXl2KzsF9xo17+gF2vAWTNtx7m2Pmi4hkMiN1nt2n8UqMHiwj/TJxPMF6oGlkLn29IviWgMY0CFGRC7bZsFL5WXMg40bm3nkwXUMw6h5St4TWhWifyHzWS5dOWU+80q+Hfi7FPp7sWYZyIV5EJglnZyRX4hqCNSdhvoGvs/Tg7v5xsmjyWAoyqoia0mfUgzJjW+4Zd4hlzXkKriJYEywZ/XxW7MIpBPripfoSMqfn85mn/shcEqEkaPvqmXe3NbyOYI2QTLpsyhEQSfly7TVLKCnMqhMXnWe08GwVmOkcmnXW3F/Peqza3Aku5nUEk6r4FFkB8+gLR9xEjcBWWnpl0B91aWl8Klkyz6F0i8t4RR3Mqo1YfZF2FiRLOGoZ6DN6+lrtEHmR56swQipuHBoycG1nZT4RHG/BNLdDczOkVH0kQEddUsnaeJIzUibUasd9HumHgO6jJq91UGjzcO/bap+xvkwcTzANnPJLsZRkySIJixVAFTKawcyUK9o3q3aH7ssOK3Y1wR5oCQqu3cgcUdCTHI3/kFPZU3dD5UT6RFwvbj3eDCMdD5Fv1+F5DcG0YqfXBbPaZMUJUt/MuJBbOyVmxnwzTn/pAEHnslL5X+be5GocQbCoAn+CF0s91iDj5Jt1ekoZ1QyFsjKimRlY2j5rz7nxVpPtCIJZ0DJ4VMm4/7gxrU2f8SK4dYzOI7mP3B5YiqsdVlJSI/vwQGMndP92Z02vINiDqE+9e5Pb5BsFkgJ6s2o7Y9QI6AGrtVsqWIerCEYhpcz3SeRDphVLE+qAeaKIWO3ZuJJgXLr3I9xNpO2RLNksa6ONm+kq7laqFRYj66bObBxDMCu54AmwOUuGVPx3YEUM8+vY+c6PIdgoNJcgctqtyPxpz27CzL2LxI9ZpYkMvIZgUSCZtVlznkayWfcXV60poyCfjWMJNiv+8cy5y93aQTKakctY+6x6HNeGXv5th7jLxxKMg7bZ0o2JjMziait2ErLIloXIQWn9PRNHEQy5RSE9kzJz3OZq88ywYlZ2U3IVd8cPEk6Vqx14SB1FMA+se4mNUdZdrpe33c6rPSi0LK/V1sLohd8Z192iOJ5gnnS95If39aHIZmekeZErSJa7OItskUMgKpN2pU2KpbLk34GjCWbdI9SuTtGXFr1a5am/RSGllZ/nX3IzfGZMKD3PtFC0b+RaF4ITiHc0wST0p1z04umoGxKZgzupPbKhd++8cmW28+wTYtW9qKtSBlDf3opTvMTTbn5I8iCuDtdPUyzNkmlyZcFjqSIkR+NL7/qQMGCHRTuOYBy0zZasmGYFoid4JHjmXB9r/uyis9fNtfYb6acdBLQduh8ITnALe1xBMASaheA+i1oAKVPpjSHQdpoli8aHWaWHEUuhHTpZJDnhdsyRBOMIoj37Ml8Nj1yZiZ6UUpbxw/wGIEpCyV2kctIkTiSrFyWctd+RdVrya/suZTkrTZ8Ai2TciW/Fbk14aVqBWOsbLRFIY2lF92gGVZJXc48zFJiWU7Lk3I1jCYZsFFUexJJFMkwe9wVJykRhkb0nlKe+hsxL981KAmWQOtoX8S5W4Si2U3CntmQVECVCLJY2d/+ZpGQZVkuC12L2bTVCWIeUBEmGrDVr+/vpfvDI2nPtfc3GsRYMheR3c//2bKyVKEHinuwXqcVl2nxUKalF4v6mYyIZ1BmWwpN9nSlHFEcTbKTuwrkz3jGthISm5LNcwiZYbSpzFgEo6TLHjsLj9u0m29EuYgPdRO15IwoZsQC0vZS95OYZAWp9PVY6qnDI/DPcYcs9bIKO9H08GeZsHG3BWsCKSaer5odziQKaZfS86Bkv0LK0dK1aW83KSW0tuSKu3AycIseD4wnGQXrhVOEpOJJ53A1r3Jb4UqXYUrPSEeWihEPJZ82RsQ8jZJFChNU43kVsijunuY/WxkpkRBIW0qmdmakaTaLMSrx4s7XRsgDtK5UIJNddGnule9husWDopnhiH0mB6elN3Uf6rG83I/aKtpMsEef+onNZiQ6rnwea9dLm35GK13DF/+GSQquBPOAsCm3L/W2lpbmUd98ny5JZ89M1aPNELB3tjyZPerebHk4zkiBNeTfcZ6txBMtRcMkFzX1Es4d9P3RupG9EqSTF4NyhXZkxCi0Z5E0Aedz2dsE+XeEiUvTkshIe9N/WuE87KfXrIU00wLaU0vp7JSyv4EHUkngORItMO/bpKgvWDMVHnqPQlNyTQPCcnoj1kuK/yBqzIVkOzSIhySNuLquNNe4qXBmD9ZAsyvPcOtW0GK4Jyq7FQ9apasHrUkURkQlpJ3kAqDzIXFYbhKCrcKWL6IG1wVGrQvtapOuTItwcmuupkV2TPQMjc1hehOXCIbGu5LmcgusI5kkmaC5K1HXjLKLlAnkzWhqBssjFHQ7SeqLjasSy2r2BXO1GgjVlI5EN9sRPUj/JGlGlsWIojrga+XbEEiNJGmQcNO7yZBZPwpUE44AopvXcOsklUkhj0OcWQTRreOLpnAVPTNUcCZ4TEkFXvzStBqY9txIPmhuK1Hw42aT4CXEHJdlGycfJQv89MgeSXPK4fdZ4kuxR+TPwGgvWA4nTIjUSreaDZiulrCTi8rzFikluYcQLeXCqC/kqgqEnbjQOk8bqx4uQrJedc0NvJZYmf1YiZUb7TFz54npoZPG6ipyrhMxl9ddcPWl++kxb+4iLKLm59N8j8zTw4Onh3T/EPd+B6y2YVjvypPTpmFLB9Olrpec9qXiPstyIbHJxbU/dp+st2APUSvSfWX0siybNL6Xlpb5W4mJWsC4lOTQZPPNbciOuOuphcIkNr7wzcL0Fi8JLGgtW0sRy9az4jGs7A1ljR8klQUtQRcdcgdcQTHqJ0exTVrwR6fdhCs/UJaUJkRFkklaTuW8j9Ues5uxDJhOvcREfRJIetJ/XsmlKwSULNHlQGTg50H7aeKM1tcbsKRoneQ47KVGljbcDr7FgCCJWTkp2WHMgyo+6jVSWvn+mZfMqZD8XlaV/xskekWdWLDoTryOY5Z9Ln6/O3KFzUJdLIpBFtkxXEnEDR/YTOfC0+bi/d+EIIWbA6ypy7fqxnn5S7UybNzOVHM0ujs6N1OMauFarFim51dIYXnlX4gghZiFLqbj0NapAdBxkPmQNUpoaW1kcljyjBwwlGNePi/FOdR+PEWQGMi0GtWKe8ZHTGBnHWzfyjD+yrsi8iGWS5MnazxU4RpBZQNwI1LJILiJywtJ5RpUgYg3R/lJBN0I8bk7LUnMkQ+U/iVztFwjWgm4N11YiTCSNjJzu2XFVRgo+MjZnHa0MIdfOcrtPI1f7FYK1CfEYMrbl4nhkjLhbsxHNFFpuoOUBePd1J44TaCYy3EWuj3dOyeKNJEOsfuihgMzjHUPaA2vNEvmiceYOHCnUTKwmGXLKagqo/Y3K6JEPGdsTs3J/9+00knn2SpNnJ67/XUQvtBR71NWK9JPS6p460ohiWYrqcYUl2bnir2evMqzsbrzuJgcC66V4Xlp2/IMmOEbGR8jl7UP/LcnPzaNZLjrW6YSi+EmCtaSkAfKyPcVjZIwIEazPuDERS8p9NnLgaMRsjAW8gWzHCzgb2cXo/hmXqkdrapJ7prlxI8T1EMvaA6Q2qK33Da7hg5+1YA+sUxNBryRcOr9XGE9q+Utuq3P9NUhro8+/3c13zdJp6PtF+6NtbyFX+8Ukxyz0JOgVVSOGZoGQJEYk2zditUbcaiRpo/W/FdecBKuQ6TI2osRa4XTEJYvKQ58h/S1449ev447nTZbrwc+7iBQZL1G7ldAEJbeyblxMFiEXdWNH0/3WnB/me2oaud6GIhiDLJJxsZnUVpq3j2s4ZdWQmRDR5Nbm/gpf+JTitTdZr1Yuoo2s2ABx0yxXUVIyK3UtuV+IS2bV5bTxNEKj5YtbifXgauFXIZtkEiFGYjI6Fh2PzouOocnlTbJ4CIiMfwOuX8AqZGa5NEXNSkKgpIjWoRAZJJn6Pm9zCSlesYiVmJlOlpQ8ksXTitiIHB6LEskcIu3egNcsZCVm12zQ2EUiAVrM5mIzlIgjNbHImLfidQtaiRXFUenUR5MESPs+Ve6xepFCd3SsW/HKRa3EyGk9i6CeeIirSc2QScJbifXg1YtbiROu+mjWzkpmRNL4Xjmkdm/G6xe4GiuJln3rxDtPxVo2fmahq3GTq6XVqzLJ9UvEevBzC96BE9xHC5rrmH0B+pfwk4veiRvIloVfJVWPn9+AXXg70Ypcf1GbsBlvI1oR6/9Rm3EgbiNdkUpGbczhOJVsRSoMtUkXYhfpilSFAgP05wUKhUKhUCgUCoVCoVAoFAqFQqFQKBRehH8BSPFMEbEvtCIAAAAASUVORK5CYII=';
const OTWT = {
  on: false,
  run: 0,
  timers: [],
  reset() {
    this.on = false;
    this.run++;
    this.timers.forEach(clearTimeout);
    this.timers = [];
  },
  // a letter card carries small copies in its corners like a number card; the blank one is the logo, in the middle
  face(l) {
    return `<div class="face otwt">${l ? `<span class="cn tl">${l}</span><span class="ltr">${l}</span><span class="cn br">${l}</span>` : `<img src="${OTWT_LOGO}" alt="OTWT logo">`}<div class="shine"></div></div>`;
  },
  check() {
    const cards = [...$('menu-fan').querySelectorAll('.card')];
    if (this.on || cards.length !== 5 || !cards.every((c) => c.querySelector('.face.joker'))) return;
    this.on = true;
    const run = ++this.run,
      later = (ms, f) =>
        this.timers.push(
          setTimeout(() => {
            if (run === this.run && game.scene === 'menu') f();
          }, ms),
        );
    AU.fx('joker');
    FX.pulse(3);
    cards.forEach((c, i) =>
      later(800 + i * 240, () => {
        c.querySelector('.face').outerHTML = OTWT.face(['O', 'T', '', 'W', 'T'][i]);
        c.classList.remove('flip');
        void c.offsetWidth;
        c.classList.add('flip');
        AU.fx('slotIn', i * 2);
        const [x, y] = centerOf('menu-fan');
        JUICE.ring(x + (i - 2) * 75, y, '#ffffff', 0.8);
      }),
    );
    later(800 + 5 * 240 + 150, () => {
      const [x, y] = centerOf('menu-fan');
      AU.fx('discover');
      FX.pulse(6);
      FX.shake(16, 400);
      BG.pulse = 1.2;
      confetti(x, y, ['#ffffff', '#cfd8ff', '#ffd23f'], 70);
    });
  },
};

/* =====================================================================
   TUTORIAL SCENE  ·  a guided run that drives the real game
   ===================================================================== */
const TL = (f, F, hp, hand, extra = {}) => ({
  fn: new CalcFn({ f, F, dom: extra.dom || ALL_VALUES, tier: extra.tier || 1, tech: extra.tech || 'Power rule' }),
  hp,
  hand: hand.map((v, i) => (v === 'J' ? { value: 'JOKER', isJoker: true } : { value: v, isJunk: !!(extra.junk && extra.junk.includes(i)) })),
  mods: extra.mods || [],
  armor: extra.armor || 0,
  heal: extra.heal || null,
  timer: extra.timer || 60,
  difficulty: 1,
});
const TUT_LEVELS = {
  l1: () => TL('2', '2x', 10, [0, 5, 2, 3, 4]),
  l2: () => TL('x', '1/2*x^2', 8, [0, 4, 0, 6]),
  joker: () => TL('2x', 'x^2', 49, [0, 'J', 3, 5, 6]),
  healer: () => TL('4', '4x', 20, [0, 9, 1, 8, 2, 9, 0, 7], { mods: ['healer'], heal: { amt: 2, every: 4 } }),
  morph: () => {
    const L = TL('2x', 'x^2', 19, [0, 3, 1, 6, 2], { mods: ['transformer'] });
    L.forms = [L.fn, new CalcFn({ f: '2', F: '2x', dom: ALL_VALUES, tier: 1 })];
    return L;
  },
  l3: () => TL('2x+1', 'x^2+x', 16, [1, 3, 0, 2, 5]),
  marks: () => TL('2x', 'x^2', 20, [1, 3, 2, 4, 0]),
  trig: () => TL('4+pi*cos(pi x/2)', '4x+2sin(pi x/2)', 10, [0, 3, 1, 2, 5], { tier: 4, tech: 'Trig' }),
  l4: () => TL('3x^2', 'x^3', 34, [1, 2, 4, 0, 3, 1], { mods: ['timed'], timer: 150, junk: [2, 5], tier: 2 }),
  l5: () => TL('x+1', '1/2*x^2+x', 6, [1, 3, 0, 4], { mods: ['explosive'] }),
  mods: () =>
    TL('8/(x ln(2))', '8ln(x)/ln(2)', 24, [1, 2, 8, 4, 2], { mods: ['armored', 'thief'], armor: 12, dom: [1, 2, 4, 8], tier: 4, tech: 'Logarithm' }),
  l6: () => TL('2x', 'x^2', 21, [0, 1, 7, 8]),
  skip: () =>
    TL('300/(9+8x-x^2)^(3/2)', '12(x-4)/sqrt(9+8x-x^2)', 25, [0, 1, 4, 8, 7, 4], { dom: [0, 1, 4, 7, 8], tier: 7, tech: 'Trig substitution' }),
};
const TOP = { x: 250, y: 160 },
  MID = { x: 590, y: 160 },
  LEFTLOW = { x: 250, y: 380 },
  CALC = { x: 164, y: 170 },
  HUBL = { x: 8, y: 400 },
  RIGHT = { x: 940, y: 200 };

// a copy of the game's plain data. Functions, class instances (CalcFn) and DOM nodes are shared, not copied.
const tutClone = (v, seen = new Map()) => {
  if (!v || typeof v !== 'object') return v;
  if (seen.has(v)) return seen.get(v);
  let out;
  if (Array.isArray(v)) {
    seen.set(v, (out = []));
    v.forEach((x) => out.push(tutClone(x, seen)));
  } else if (v instanceof Set) {
    seen.set(v, (out = new Set()));
    v.forEach((x) => out.add(tutClone(x, seen)));
  } else if (Object.getPrototypeOf(v) === Object.prototype) {
    seen.set(v, (out = {}));
    Object.keys(v).forEach((k) => (out[k] = tutClone(v[k], seen)));
  } else return v;
  return out;
};
// engine state that going back a step must leave alone
const TUT_KEEP = ['token', 'canvas', 'ctx', 'settings', 'drag', 'last', 'inAir', 'cheats', 'discovered', 'build', '_dev', '_scale', '_tipEl', '_dragClick'];

const TUT = {
  active: false,
  i: 0,
  steps: [
    {
      pos: { x: 480, y: 210 },
      level: 'l1',
      title: 'Welcome to Integreat!',
      ribbon: 'Tutorial: the basics',
      body: "I'm Riemann, your guide. Integreat is a roguelike where you beat enemies with <b>definite integrals</b>. I'll walk you through everything: fighting, scoring, the calculator, items, enemy modifiers, Riemann's Jokers, blinds, optional rounds and the shop. If I'm ever in your way, <b>drag</b> me somewhere else.",
    },
    {
      pos: MID,
      target: ['#enemy-win'],
      title: 'The enemy',
      body: 'Every enemy is a function. This one is <span class="math">f(x) = 2</span>. Its <b>HP</b> is the area you have to deal. To hurt it you integrate <span class="math">f</span> between two bounds: <b>damage = area under the curve</b>.',
    },
    {
      pos: { x: 590, y: 300 },
      target: ['#yscale'],
      title: 'The graph',
      body: "The graph fits itself to the enemy. Scroll to zoom, drag to pan, and use the <b>slider on the left</b> to stretch or squash the y-axis (AUTO resets it). When you set bounds, the area you're about to deal lights up. The ▾ button collapses the graph.",
    },
    {
      pos: MID,
      target: ['#hand-layer'],
      title: 'Your hand',
      body: "Your cards are the numbers you can use as bounds. Every hand hides one or more <b>Perfect Pairs</b>: bounds whose areas add up to exactly the enemy's HP. The rest is <b>junk</b> meant to throw you off. Hover a card to lift it.",
    },
    {
      pos: MID,
      target: ['#slot-a', '#slot-b'],
      title: 'Set the bounds',
      body: 'Put <b>0</b> in the lower bound <b>a</b> and <b>5</b> in the upper bound <b>b</b>. You can <b>drag</b> a card into a slot, or <b>click</b> a card to select it and then click a slot. Click a filled slot to send its card back.',
      wait: () => game.slotA && game.slotB && +game.slotA.value === 0 && +game.slotB.value === 5,
      waitText: 'PUT 0 IN a AND 5 IN b',
      skip: () => TUT.place(0, 5),
    },
    {
      pos: MID,
      target: ['#btn-integrate'],
      title: 'Integrate!',
      body: 'The console uses the Fundamental Theorem of Calculus: <span class="math">∫₀⁵ 2 dx = F(5) − F(0) = 10 − 0 = 10</span>. That\'s exactly the enemy\'s HP. Press <b>INTEGRATE!</b>',
      wait: (e) => e === 'levelDone',
      waitText: 'PRESS INTEGRATE',
    },
    {
      pos: TOP,
      target: ['#score-box', '#mult-box'],
      title: 'Perfect Kill!',
      body: 'Hitting <b>exactly 0 HP</b> is a <b>Perfect Kill</b>: you get your damage plus a big bonus (max HP × difficulty). Every attack also raises your <b>Mult</b> by 0.2 (0.1 per card). At the end of a round, score and mult decide how many coins you earn.',
    },
    {
      pos: MID,
      level: 'l2',
      target: ['#hand-layer'],
      title: 'Overkill',
      ribbon: 'Tutorial: overkill',
      body: 'Now <span class="math">f(x) = x</span> with 8 HP. 0 to 4 would be perfect, but this time try <b>0 and 6</b> to see an <b>Overkill</b>. The overkill penalty is proportional to the amount of extra damage you do relative to the enemy\'s max HP.',
      wait: (e) => e === 'levelDone',
      waitText: 'FINISH THE ENEMY',
    },
    {
      pos: TOP,
      target: ['#score-box'],
      title: 'Overkill penalty',
      body: "Overkills still kill, but they <b>cost score</b> instead of earning it, and the more you overshoot, the more you lose. A Perfect Kill is <b>always</b> possible with the cards you're dealt, and may require multiple attacks to achieve, so it's worth working out. Perfect kills only need <b>exactly 0 HP</b> with no overkill, so two or more attacks count even if they aren't the Perfect Pairs.",
    },
    {
      pos: MID,
      level: 'joker',
      target: ['.card .face.joker'],
      title: 'Joker cards',
      ribbon: 'Tutorial: Joker cards',
      body: 'The odd card out is a <b>Joker</b>. It can be <b>any number</b> this enemy allows. This enemy has 49 HP and <span class="math">F(x) = x²</span>, so 0 to 7 is perfect, but you have no 7. Put <b>0</b> in <b>a</b> and the <b>Joker</b> in <b>b</b>, choose <b>7</b>, then integrate. A Joker in a bound turns teal; click it to take it back.',
      wait: (e) => e === 'levelDone',
      waitText: 'USE THE JOKER AS A 7',
    },
    {
      pos: TOP,
      level: 'l3',
      target: ['#calc-btn'],
      title: 'The FTOC calculator',
      ribbon: 'Tutorial: the calculator',
      body: 'Harder functions mean harder arithmetic. The <b>FTOC Calculator</b> lets you type <b>your own antiderivative</b>, and the console then evaluates every pair of bounds with it. Open it now.',
      wait: (e) => e === 'calcOpen',
      waitText: 'OPEN THE CALCULATOR',
      skip: () => TUT.calc(),
    },
    {
      pos: CALC,
      target: ['#calc-win'],
      title: 'Type your antiderivative',
      body: 'This enemy is <span class="math">f(x) = 2x + 1</span>, so <span class="math">F(x) = x² + x</span>. Type <b>x²+x</b> on the keypad (or your keyboard) and press <b>SET F(x)</b>. If you type something wrong, the numbers will be wrong too!',
      wait: (e) => e === 'calcSet',
      waitText: 'SET YOUR F(x)',
      skip: () => {
        TUT.calc();
        game.calcToks = ['x', '^', '2', '+', 'x'];
        game.calcPos = 5;
        game.calcKey('SET');
      },
    },
    {
      pos: { x: 250, y: 250 },
      setup: () => {
        if (game.calcBig) game.setCalcBig(false);
      },
      target: ['#myf-btn'],
      title: 'See your F(x)',
      body: 'Once you have set a function, the graph can draw it. Press <b>SHOW MY ANTIDERIVATIVE</b>; press it again to get the enemy back. No area lights up on yours, because damage is only the area under the <b>enemy\'s</b> function.',
      wait: (e) => e === 'showMyF',
      waitText: 'SHOW YOUR ANTIDERIVATIVE',
      skip: () => game.toggleMyF(),
    },
    {
      pos: CALC,
      target: ['#calculation-preview'],
      title: 'Use it',
      body: 'The preview uses <b>your</b> F(x) too. It clears itself for every new enemy. This enemy has 16 HP and needs <b>two attacks</b>. Find the two pairs that add up to 16. (Hints in Options and the Brainpower item show the true F(x) and override yours.)',
      wait: (e) => e === 'levelDone',
      waitText: 'DEAL EXACTLY 16',
    },
    {
      pos: TOP,
      level: 'marks',
      noAttack: true,
      setup: () => $('calc-win').classList.add('hidden'),
      target: ['#mark-btn'],
      title: 'Mark your pairs',
      ribbon: 'Tutorial: card marks',
      body: 'Testing other pairs means taking cards out of the bounds, and it is easy to forget a good one. Put <b>1</b> and <b>3</b> in the bounds and press <b>MARK BOUNDS</b>, or press <b>MARK PAIR</b> and click the two cards. Each pair gets a letter and a colour, and a card in several pairs shows <b>every</b> letter.',
      wait: (e) => e === 'marked',
      waitText: 'MARK A PAIR',
      skip: () => {
        TUT.place(1, 3);
        game.markButton();
      },
    },
    {
      pos: { x: 130, y: 170 },
      noAttack: true,
      target: ['.markchip .dmg'],
      title: 'Damage notes',
      body: 'On <b>Normal</b> and easier you can note what a pair deals, so you do not have to remember it. <span class="math">F(x) = x²</span>, so 1 to 3 deals 9 − 1 = <b>8</b>. Press <b>+ DMG</b> on the pair, type your number and press <b>OK</b>. The game never fills it in for you.',
      wait: (e) => e === 'noted',
      waitText: 'WRITE DOWN THE DAMAGE',
      skip: () => {
        const m = game.liveMarks()[0];
        if (!m) return;
        game.openNumpad(m.k);
        game.pad.s = '8';
        game.padKey('OK');
      },
    },
    {
      pos: TOP,
      target: ['#mark-strip'],
      title: 'Marks stay put',
      body: 'Marks survive taking cards out of the bounds. Point at (or tap) a pair to light up its cards, and press <b>×</b> to remove it. <b>Hard</b> allows marks but no damage notes, <b>Master</b> and <b>Insane</b> allow neither, and the <b>Blank Slate</b> game modifier turns them off for an optional round. Now deal exactly <b>20</b>.',
      wait: (e) => e === 'levelDone',
      waitText: 'DEAL EXACTLY 20',
    },
    {
      pos: CALC,
      level: 'trig',
      setup: () => {
        if ($('calc-win').classList.contains('hidden')) game.toggleCalc();
      },
      target: ['#method-tag'],
      title: 'Stranger functions',
      ribbon: 'Tutorial: harder integrals',
      body: 'Enemy functions are generated fresh every time. Later rounds bring trig, logs, exponentials, u-substitution, integration by parts, partial fractions and trig substitution. The <b>method label</b> on the enemy names what it needs. Here <span class="math">F(x) = 4x + 2 sin(πx/2)</span>. Set it, then deal <b>10</b>.',
      wait: (e) => e === 'levelDone',
      waitText: 'BEAT THE WAVE',
    },
    {
      level: 'l4',
      setup: () => {
        $('calc-win').classList.add('hidden');
        ITEM_IDS.forEach((k) => (game.inventory[k] = 1));
        game.renderPowerups();
      },
      pos: LEFTLOW,
      target: ['#items-win'],
      title: 'Items',
      ribbon: 'Tutorial: items',
      body: 'Items are one-time power-ups from the shop, and here is one of each. <b>Hover</b> any of them to see what it does. <b>Nudge</b> and <b>Copy Machine</b> need you to select a card first. Use the <b>Quick Hint</b> (the light bulb) now: it highlights a perfect pair.',
      wait: (e, d) => e === 'itemUsed' && d === 'hint',
      waitText: 'USE QUICK HINT',
      skip: () => game.showHint(),
    },
    {
      pos: LEFTLOW,
      target: ['#timer-container'],
      title: 'Timed enemies',
      body: 'This enemy is <b>Timed</b>: when the clock hits 0, your round score resets and the next enemy arrives. Harder integrals grant more time. <b>Freeze Clock</b> stops it for 15 seconds, and a countdown shows how long you have left. Finish the enemy using the highlighted pair, then deal the rest.',
      wait: (e) => e === 'levelDone',
      waitText: 'BEAT THE ENEMY',
    },
    {
      pos: MID,
      level: 'l5',
      target: ['#emods'],
      title: 'Explosive enemies',
      ribbon: 'Tutorial: danger',
      body: '<b>Explosive</b> enemies punish mistakes: overkill one and it <b>detonates</b>, wiping your whole round score. Kill this one exactly (it has 6 HP and <span class="math">F(x) = x²/2 + x</span>).',
      wait: (e) => e === 'levelDone',
      waitText: 'DEFEAT THE EXPLOSIVE',
    },
    {
      pos: { x: 480, y: 190 },
      level: 'mods',
      target: ['#emods'],
      title: 'Enemy modifiers',
      ribbon: 'Tutorial: modifiers',
      body: () =>
        `Enemies can carry several modifiers at once, each with its own colour:<br>${[
          ['armored', 'blocks weak hits'],
          ['thief', 'steals coins until a Perfect Kill'],
          ['vampiric', 'drains your mult'],
          ['phantom', 'fades from sight'],
          ['healer', 'regains health'],
          ['transformer', 'changes function'],
        ]
          .map(([m, t]) => `<span style="display:flex;gap:6px;align-items:center;margin-top:5px">${modBadge(m)}<span style="flex:1;min-width:0">${t}</span></span>`)
          .join('')}<span style="display:block;margin-top:7px">Hover a badge in a fight to read the details.</span>`,
    },
    {
      pos: MID,
      target: ['#values-tag'],
      title: 'Values in play',
      body: 'Some functions only come out clean at certain numbers. The <b>CARDS</b> label (and the yellow dots on the graph) show which ones. This enemy is <b>Armored</b> and blocks hits under 12, and it is a <b>Thief</b>. With <span class="math">F(x) = 8 ln x / ln 2</span>, going from <b>1 to 8</b> deals exactly 24.',
      wait: (e) => e === 'levelDone',
      waitText: 'BREAK THE ARMOR',
    },
    {
      pos: MID,
      level: 'healer',
      target: ['#heal-tag'],
      title: 'Healers',
      ribbon: 'Tutorial: Healers',
      body: 'A <b>Healer</b> regains health once it\'s hurt, so chasing an exact kill is hard. You don\'t have to: overkilling a Healer <b>costs nothing</b> and still pays half the bonus, and you are dealt extra cards for it. This one has 20 HP and <span class="math">F(x) = 4x</span>. <b>Hit it hard and fast.</b>',
      wait: (e) => e === 'levelDone',
      waitText: 'BRUTE-FORCE THE HEALER',
    },
    {
      pos: MID,
      level: 'morph',
      target: ['#morph-tag'],
      title: 'Transformers',
      ribbon: 'Tutorial: Transformers',
      body: 'A <b>Transformer</b> becomes a <b>different function after every attack</b>. A Perfect Kill still exists, but in the right order. Now <span class="math">F(x) = x²</span>: deal 9 with <b>0 to 3</b>. It will turn into <span class="math">f(x) = 2</span>, and <b>1 to 6</b> deals the last 10.',
      wait: (e) => e === 'levelDone',
      waitText: '0 TO 3, THEN 1 TO 6',
    },
    {
      pos: TOP,
      target: ['#level-display'],
      title: 'Bosses',
      body: 'Every <b>3rd round is a Boss Round</b>: a single explosive boss, and later it carries more modifiers. Overkill a boss, or let a timed boss run out its clock, and <b>the run ends</b>. Running out of cards, or holding only cards of the same value, also ends the run.',
    },
    {
      pos: LEFTLOW,
      level: 'l6',
      setup: () => {
        game.ownedRJ = ['trojan', 'domain'];
        game.equipped = ['trojan', 'domain'];
        game.rjUsed = {};
        game.renderPowerups();
      },
      target: ['#rj-slots'],
      title: "Riemann's Jokers",
      ribbon: "Tutorial: Riemann's Jokers",
      body: "These dark cards are <b>Riemann's Jokers</b>: powerful effects with a limited number of uses each round (weaker cards get two or three, strong ones one), two equipped at a time to begin with. They come in <b>Common, Rare, Epic</b> and, very rarely, <b>Legendary</b>, which also cost <b>gems</b> every time you play them. No pair in this hand reaches 21 HP, so click <b>Trojan Horse</b>, click the big card to play it, and set <b>a = 2, b = 5</b>.",
      wait: (e) => e === 'horseLoaded',
      waitText: 'PLAY TROJAN HORSE',
      skip: () => {
        game.closeRJ();
        game.trojanPick = { a: 2, b: 5 };
        game.trojanConfirm();
      },
    },
    {
      pos: LEFTLOW,
      target: ['#btn-integrate'],
      title: 'Hidden inside the horse',
      body: "Trojan Horse loaded your bounds straight into the console without spending any cards. It only counts as used once you <b>integrate</b>: take a bound back out and both unload for free. Integrate to finish the enemy.",
      wait: (e) => e === 'levelDone',
      waitText: 'INTEGRATE',
    },
    {
      pos: { x: 250, y: 300 },
      level: 'skip',
      setup: () => {
        game.skips = 1;
        game.updateGlobalUI();
      },
      target: ['#skip-btn'],
      title: 'Skip tokens',
      ribbon: 'Tutorial: skips',
      body: 'Yikes. If an enemy looks hopeless, a <b>Skip</b> jumps straight past it. You get no score for it, and skips <b>never work on bosses</b>. They are bought with <b>gems</b>, which are hard to come by. I gave you one: press <b>SKIP LEVEL</b>.',
      wait: (e) => e === 'levelDone',
      waitText: 'PRESS SKIP LEVEL',
    },
    {
      pos: RIGHT,
      setup: () => {
        game.round = 3;
        game.blind = { n: 3, kind: 'std', coinMult: 1 };
        game.roundPar = 420;
        game.roundWorth = 16;
        game.roundScore = 390;
        game.displayRoundScore = 390;
        game.updateGlobalUI();
        game.showCashout('main');
      },
      title: 'Cashing out',
      ribbon: 'Tutorial: the hub',
      body: '<b>Coins = round value × performance × mult bonus.</b> Harder integrals and more modifiers raise the round value. Performance compares your score with Perfect Kills on everything. There is also a flat bonus for clearing the round. Press <b>CONTINUE</b>.',
      wait: (e) => e === 'hubOpen',
      waitText: 'PRESS CONTINUE',
      skip: () => {
        game.token++;
        game.leaveCashout('main');
      },
    },
    {
      pos: HUBL,
      setup: () => TUT.fakeHub(),
      target: ['#hub-rounds .blind.small', '#hub-rounds .blind.big'],
      title: 'Small blind or big blind?',
      body: 'Sometimes you choose your next main round. A <b>small blind</b> has more levels but easier integrals, and pays less. A <b>big blind</b> has fewer levels, tougher integrals and more modifiers, and pays more. The panel lists what you will face.',
    },
    {
      pos: HUBL,
      target: ['#hub-rounds .blind.opt'],
      title: 'Optional rounds',
      body: 'Teal blinds are <b>optional rounds</b>: hard levels with <b>win conditions</b> (never overkill, one attack per enemy, catch every thief...) and <b>game modifiers</b> like Fog, Dead Batteries or Blank Slate. Fail and you just come back here: <b>the run goes on</b>.',
    },
    {
      pos: HUBL,
      target: ['#hub-rounds .blind.opt .reward'],
      title: 'Gems',
      body: 'Optional rounds are the main source of <b style="color:#0f7d68">gems</b>: 1 for a classic trial, 2 for a mental trial, 3 for an optional boss, and one more if it has two or more harsh modifiers. Gems buy <b>Skips</b> and extra <b>Riemann\'s Joker slots</b> in the shop.',
    },
    {
      pos: HUBL,
      setup: () => {
        game.coins = Math.max(game.coins, 60);
        game.gems = Math.max(game.gems, SKIP_COST);
        game.stock = { packs: ['jesters', 'crate', 'riemann'], rj: ['diffuser', 'epsilon'] };
        game.updateGlobalUI();
        game.renderStatus();
      },
      target: ['#shop-tab'],
      title: 'The shop',
      body: 'Click the <b>SHOP</b> tab on the right. It expands and the blinds collapse. Your coins and gems always stay on the left.',
      wait: (e) => e === 'shopOpen',
      waitText: 'OPEN THE SHOP',
      skip: () => game.hubPane('shop'),
    },
    {
      pos: HUBL,
      target: ['#shop-packs'],
      title: 'Items and booster packs',
      body: "<b>Items</b> are always for sale. <b>Booster packs</b> appear at random. Some give permanent upgrades (Court Jesters, Fatality, Head Start...), others are packed with items, gems or a choice of Riemann's Jokers. Hover an upgrade in the <b>wallet</b> to see what it does. I gave you 60 coins: buy something!",
    },
    {
      pos: HUBL,
      target: ['#shop-gems'],
      title: 'The gem counter',
      body: "Gems are spent here. A <b>Skip Token</b> costs <b>8</b>. A <b>Riemann's Joker slot</b> lets you equip one more: the 3rd costs <b>25</b>, the 4th <b>50</b>, and the 5th and 6th <b>100</b> each.",
    },
    {
      pos: HUBL,
      target: ['.shoprj'],
      title: "Buying Riemann's Jokers",
      body: "Riemann's Jokers turn up here by chance; Rares and Epics are scarcer. <b>Hover a card</b> to read it. You keep the ones you buy for the whole run. Click <b>EQUIP</b> under a card to choose which ones you bring. A <b>Legendary</b> costs a fortune, but once it shows up it waits for you. Each new card goes into the <b>Collection</b> on the main menu.",
    },
    {
      pos: { x: 480, y: 200 },
      title: 'Difficulty',
      body: () =>
        `Pick a preset in <b>Options</b>:<br>${DIFF_IDS.map((id) => {
          const d = DIFFICULTY[id];
          return `<span style="display:block;margin-top:5px"><b style="background:${d.color};border:2px solid #120d1e;padding:0 5px">${d.name}</b> ${{ easy: 'hints and method labels', normal: 'method labels only', hard: 'no help, no damage notes', master: 'no help or marks, tougher enemies', insane: 'brutal, no marks, pays half' }[id]}</span>`;
        }).join(
          '',
        )}<span style="display:block;margin-top:7px">Master and Insane are chosen from the main menu and <b>stay locked</b> until the run ends.</span>`,
    },
    {
      pos: { x: 480, y: 200 },
      title: 'Infinity Mode',
      body: "Under the main menu buttons you can switch to <b>Infinity Mode</b>: one endless round at a difficulty you choose. There's no hub. You're paid <b>after every level</b>, and the shop opens <b>any time</b> from the Items menu. There are no gems, skips or slots: once per level you can <b>pay coins</b> to play any Riemann's Joker you own.",
    },
    {
      pos: { x: 480, y: 250 },
      title: "You're ready!",
      body: "That's everything: perfect pairs, Jokers, overkills, the calculator, card marks, items, enemy modifiers, bosses, Riemann's Jokers, skips, blinds, optional rounds, the shop and Infinity Mode. Good luck, and may your bounds be true.",
    },
  ],
  // timers wait while Riemann is explaining something (and while he is still talking)
  pausesTimers() {
    return this.active && (!this.cur().wait || this.typing);
  },
  place(a, b) {
    [game.slotA, game.slotB].forEach((c) => {
      if (c && !c.isPhantom && !game.cardById(c.id)) game.hand.push(c.isJoker ? { ...c, value: 'JOKER' } : c);
    });
    game.slotA = game.slotB = null;
    const f = (v) => game.hand.find((c) => c.value === v);
    game.fillSlot('a', f(a));
    game.fillSlot('b', f(b));
  },
  calc() {
    if ($('calc-win').classList.contains('hidden')) game.toggleCalc();
  },
  cur() {
    return this.steps[this.i];
  },
  start() {
    game.closeOverlays();
    game.token++;
    game.freshRun('tutorial');
    game.applySettings();
    game.round = 1;
    game.levelsPerRound = 1;
    game.levelInRound = 1;
    this.active = true;
    game.setScene('game');
    this.moved = null;
    this.history = [];
    this.go(0);
  },
  // how things stood when a step began, so BACK can return to it
  snapshot() {
    const data = {};
    Object.keys(game).forEach((k) => TUT_KEEP.includes(k) || (data[k] = game[k]));
    return {
      data: tutClone(data),
      lv: this._lv,
      log: $('message-log').innerHTML,
      ribbon: $('tutorial-msg').innerText,
      touring: $('status-win').classList.contains('touring'),
      calc: !$('calc-win').classList.contains('hidden'),
    };
  },
  back() {
    const snap = this.i > 0 && this.history[this.i - 1];
    if (!this.active || !snap) return;
    AU.fx('tab');
    game.dragCancel();
    game.token++; // drops whatever the current step had scheduled
    game.closeOverlays();
    game.inAir.clear();
    const scene = snap.data.scene;
    Object.assign(game, tutClone(snap.data));
    this._lv = snap.lv;
    $('tutorial-msg').innerText = snap.ribbon;
    $('status-win').classList.toggle('touring', snap.touring);
    game.setScene(scene);
    const sd = $('score-display');
    sd._anim = (sd._anim || 0) + 1;
    sd.innerText = game.displayRoundScore;
    $('domain-fx').classList.toggle('on', game.domainActive);
    $('calc-win').classList.toggle('hidden', !(snap.calc && scene === 'game'));
    if (scene === 'hub') game.hubPane(game.hubOpenPane || 'rounds');
    else if (game.fn) {
      game.renderEnemy();
      game.updateHPUI();
      game.updateSlotUI();
      game.renderHand();
      game.renderCalc(true);
      game.renderFx();
      $('fog').classList.toggle('hidden', !game.mod('fog'));
      $('timer-display').innerText = Math.ceil(game.levelTimer) + ' sec';
    }
    game.updateGlobalUI();
    game.renderStatus();
    game.renderPowerups();
    $('message-log').innerHTML = snap.log;
    this.go(this.i - 1, true);
  },
  go(i, returning) {
    // the snapshot is taken before this step's level and setup run, so both run again after BACK
    if (!returning) this.history[i] = this.snapshot();
    this.i = i;
    const s = this.cur();
    document.querySelectorAll('.tut-glow').forEach((e) => e.classList.remove('tut-glow'));
    if (s.level) {
      if (game.scene !== 'game') game.setScene('game');
      game.closeOverlays();
      game.loadData(TUT_LEVELS[s.level]());
      this._lv = i;
    }
    if (s.setup) s.setup();
    if (s.ribbon) {
      $('tutorial-msg').innerText = s.ribbon;
      $('status-win').classList.add('touring');
    }
    const b = $('tutorial-bubble');
    b.classList.remove('hidden');
    const w = $('tut-wrap');
    w.style.animation = 'none';
    void w.offsetWidth;
    w.style.animation = '';
    $('tut-step').innerText = `${i + 1}/${this.steps.length}`;
    $('tut-title').innerText = s.title;
    $('tut-body').innerHTML = typeof s.body === 'function' ? s.body() : s.body;
    this.speak();
    $('tut-wait').innerText = s.wait ? s.waitText || '' : '';
    $('tut-back').classList.toggle('hidden', !i);
    $('tut-next').classList.toggle('hidden', !!s.wait);
    $('tut-skipstep').classList.toggle('hidden', !s.wait);
    $('tut-next').innerText = i === this.steps.length - 1 ? 'FINISH' : 'NEXT';
    this.placeBubble();
    setTimeout(() => this.point(), 450);
    if (s.wait && s.wait('check')) setTimeout(() => this.advance(), 300);
  },
  // the expanded calculator fills the left of the screen, so Riemann moves over below the evaluation
  placeBubble() {
    if (!this.active) return;
    const b = $('tutorial-bubble'),
      big = game.calcBig && !$('calc-win').classList.contains('hidden'),
      p = this.cur().pos;
    const at = this.moved || { x: big ? 932 : p.x, y: big ? Math.min(430, 796 - b.offsetHeight) : p.y };
    this.moveBubble(at.x, at.y);
  },
  // keeps the card on screen, whatever its height
  moveBubble(x, y) {
    const b = $('tutorial-bubble'),
      nx = Math.max(0, Math.min(1280 - b.offsetWidth, x)),
      ny = Math.max(0, Math.min(800 - b.offsetHeight, y));
    b.style.left = nx + 'px';
    b.style.top = ny + 'px';
    return { x: nx, y: ny };
  },
  // once the player drags the card it stays where they put it; a double click sends it back
  bindBubble() {
    const b = $('tutorial-bubble');
    let d = null;
    b.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !e.isPrimary || e.target.closest('button')) return;
      const [x, y] = pointerApp(e.clientX, e.clientY);
      d = { pid: e.pointerId, x0: e.clientX, y0: e.clientY, dx: x - b.offsetLeft, dy: y - b.offsetTop, on: false };
    });
    const end = (e) => {
      if (!d || e.pointerId !== d.pid) return;
      if (d.on) {
        b.classList.remove('dragging');
        game._dragClick = true; // the click that follows a drag must not skip the typing
        setTimeout(() => (game._dragClick = false), 0);
      }
      d = null;
    };
    window.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.pid) return;
      if (!(e.buttons & 1)) return end(e);
      if (!d.on) {
        if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 7) return;
        d.on = true;
        b.classList.add('dragging');
      }
      const [x, y] = pointerApp(e.clientX, e.clientY);
      this.moved = this.moveBubble(x - d.dx, y - d.dy);
    });
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    b.addEventListener('dblclick', (e) => {
      if (e.target.closest('button')) return;
      this.moved = null;
      this.placeBubble();
    });
  },
  point() {
    const s = this.cur(),
      arrow = $('tut-arrow');
    arrow.classList.add('hidden');
    if (!this.active || !s.target) return;
    let first = null;
    s.target.forEach((sel) => {
      const el = document.querySelector(sel);
      if (el && el.offsetParent !== null) {
        el.classList.add('tut-glow');
        first = first || el;
      }
    });
    if (first) {
      const sc = first.closest('.shopmain,.shoprj');
      if (sc && sc !== first)
        sc.scrollTop += Math.max(0, first.getBoundingClientRect().bottom - sc.getBoundingClientRect().bottom + 8) / game.getScale();
      const r = appRect(first);
      arrow.style.left = r.left + r.width / 2 - 11 + 'px';
      arrow.style.top = Math.max(0, r.top - 34) + 'px';
      arrow.classList.remove('hidden');
    }
  },
  // words appear one by one while Riemann mumbles along; clicking the bubble shows the rest at once
  speak() {
    clearInterval(this._talk);
    const body = $('tut-body'),
      words = [];
    this.typing = false;
    if (!JUICE.on) return AU.fx('open');
    const walk = (n) => {
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const f = document.createDocumentFragment();
          c.data.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) return f.append(w);
            const e = document.createElement('span');
            e.className = 'tw';
            e.textContent = w;
            words.push(e);
            f.append(e);
          });
          c.replaceWith(f);
        } else if (c.nodeType === 1) {
          if (c.matches('.badge,.math')) {
            c.classList.add('tw');
            words.push(c);
          } else walk(c);
        }
      });
    };
    walk(body);
    let i = 0;
    this.typing = true;
    $('mascot').classList.add('talk');
    this._talk = setInterval(() => {
      if (i >= words.length) return this.hush();
      words[i].classList.add('in');
      if (i % 2 === 0) AU.fx('voice', words[i].textContent.charCodeAt(0) || i, 60);
      i++;
    }, 42);
  },
  hush() {
    clearInterval(this._talk);
    this.typing = false;
    $('tut-body')
      .querySelectorAll('.tw')
      .forEach((e) => e.classList.add('in'));
    $('mascot').classList.remove('talk');
  },
  // skip one step: do what it asks for, so the next step starts from the right place
  skipStep() {
    const s = this.cur(),
      i = this.i;
    if (!this.active || !s.wait) return;
    AU.fx('skip');
    if (s.skip) s.skip();
    else {
      game.token++;
      game.state = 'idle';
      ['joker-modal', 'trojan-modal', 'rj-zoom'].forEach((id) => $(id).classList.add('hidden'));
    }
    if (this.i === i) this.advance();
  },
  next() {
    if (!this.cur().wait) this.advance();
  },
  advance() {
    if (this.i + 1 < this.steps.length) this.go(this.i + 1);
    else this.finish();
  },
  on(evt, data) {
    if (!this.active) return;
    const s = this.cur();
    if (s.wait && s.wait(evt, data)) {
      this.advanceSoon();
    } else if (evt === 'slot' || evt === 'shopOpen' || evt === 'hubOpen') setTimeout(() => this.point(), 80);
  },
  advanceSoon() {
    const idx = this.i;
    setTimeout(() => {
      if (this.active && this.i === idx) this.advance();
    }, 700);
  },
  retry(reason) {
    game.state = 'idle';
    game.token++;
    banner('TRY AGAIN', reason.toUpperCase(), 'fail');
    let j = this.i;
    while (j > 0 && !this.steps[j].level) j--;
    const at = this.i;
    setTimeout(() => this.active && this.i === at && this.go(j), 900);
  },
  // a realistic hub for the lesson: a small/big choice, one classic trial and one optional boss
  fakeHub() {
    game.round = 3;
    game.plan = { n: 4, options: [game.makeBlind(4, 'small'), game.makeBlind(4, 'big')] };
    game.opts = [game.makeTrial('classic', { wins: ['noOverkill'], mods: ['perfectCoin', 'fog'] }), game.makeTrial('boss', { mods: ['noCalc'] })];
    game.renderRounds();
    game.renderStatus();
  },
  stop() {
    this.active = false;
    clearInterval(this._talk);
    this.typing = false;
    $('tutorial-bubble').classList.add('hidden');
    $('tut-arrow').classList.add('hidden');
    $('tutorial-msg').innerText = '';
    $('status-win').classList.remove('touring');
    document.querySelectorAll('.tut-glow').forEach((e) => e.classList.remove('tut-glow'));
  },
  quit() {
    game.toMenu();
  },
  finish() {
    game.toMenu();
    banner('TUTORIAL COMPLETE', 'NOW START A REAL RUN', 'win');
  },
};

window.TUT = TUT;

/* =====================================================================
   BOOT
   ===================================================================== */
hydrateSprites();
['app-scaler', 'glass', 'screen'].forEach((id) =>
  $(id).addEventListener('scroll', (e) => {
    e.target.scrollTop = 0;
    e.target.scrollLeft = 0;
  }),
);
LENS.init();
AU.init();
const game = new Game();
window.game = game;
BG.init();
MOTES.init();
JUICE.init();
CURSOR.init();
game.applySettings();
TUT.bindBubble();
{
  const cv = $('sketch-canvas');
  cv.addEventListener('pointerdown', (e) => game.sketchPoint(e, true));
  cv.addEventListener('pointermove', (e) => game.sketchPoint(e));
  ['pointerup', 'pointercancel'].forEach((t) => cv.addEventListener(t, () => game.sketch && (game.sketch.last = null)));
}
$('tut-body').parentElement.addEventListener('click', (e) => {
  if (TUT.typing && !e.target.closest('button')) TUT.hush();
});
['fullscreenchange', 'webkitfullscreenchange'].forEach((e) =>
  document.addEventListener(e, () => {
    game.resizeGame();
    if (!$('settings-modal').classList.contains('hidden')) game.renderSettings();
  }),
);
game.setScene('menu');
(function frame(t) {
  BG.frame(t);
  MOTES.frame(t);
  FX.frame(t);
  game.loop(t);
  JUICE.frame(t);
  CURSOR.frame(t);
  requestAnimationFrame(frame);
})(performance.now());
