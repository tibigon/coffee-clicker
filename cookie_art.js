// 1. 立体的な焼きたてチョコチップクッキーSVG
function getCookieSVG(isGolden = false) {
  const c1 = isGolden ? '#fff59d' : '#e5a35c';
  const c2 = isGolden ? '#fbc02d' : '#bf7430';
  const c3 = isGolden ? '#f57f17' : '#7a3b10';
  const chip = isGolden ? '#e65100' : '#361808';
  const chipHi = isGolden ? '#ffe082' : '#5e2c12';
  return `<svg viewBox="0 0 200 200">
    <defs>
      <radialGradient id="ckG_${isGolden}" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="${c1}"/><stop offset="65%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/>
      </radialGradient>
      <filter id="ckSh_${isGolden}"><feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#1a0900" flood-opacity="0.6"/></filter>
    </defs>
    <path filter="url(#ckSh_${isGolden})" d="M100,10 C134,9 161,23 178,48 C193,69 194,98 187,127 C179,157 156,182 123,189 C92,196 60,188 36,166 C13,145 6,113 13,81 C19,49 42,22 74,14 Z" fill="url(#ckG_${isGolden})" stroke="${c3}" stroke-width="3.5"/>
    <circle cx="65" cy="54" r="12" fill="${chip}"/><circle cx="62" cy="51" r="4" fill="${chipHi}"/>
    <circle cx="132" cy="48" r="11" fill="${chip}"/><circle cx="129" cy="45" r="3.5" fill="${chipHi}"/>
    <circle cx="96" cy="86" r="14" fill="${chip}"/><circle cx="92" cy="82" r="4.5" fill="${chipHi}"/>
    <circle cx="48" cy="112" r="11" fill="${chip}"/><circle cx="45" cy="109" r="3.5" fill="${chipHi}"/>
    <circle cx="148" cy="106" r="13" fill="${chip}"/><circle cx="144" cy="102" r="4" fill="${chipHi}"/>
    <circle cx="80" cy="145" r="12" fill="${chip}"/><circle cx="77" cy="142" r="4" fill="${chipHi}"/>
    <circle cx="130" cy="150" r="11" fill="${chip}"/><circle cx="127" cy="147" r="3.5" fill="${chipHi}"/>
    <circle cx="105" cy="120" r="6" fill="${chip}"/><circle cx="78" cy="72" r="5" fill="${chip}"/>
  </svg>`;
}

// 2. 全18施設＋特殊アイコン専用SVGイラスト
function getArtSVG(id) {
  const arts = {
    cursor: `<svg viewBox="0 0 64 64"><polygon points="18,8 18,48 28,39 36,55 43,51 35,35 48,35" fill="#fff" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/></svg>`,
    grandma: `<svg viewBox="0 0 64 64"><circle cx="32" cy="14" r="10" fill="#cfd8dc" stroke="#37474f" stroke-width="2.5"/><circle cx="32" cy="34" r="16" fill="#ffccbc" stroke="#5d4037" stroke-width="2.5"/><path d="M16 30 Q32 16 48 30" fill="#eceff1" stroke="#37474f" stroke-width="2.5"/><circle cx="26" cy="33" r="4.5" fill="#fff" stroke="#37474f" stroke-width="2"/><circle cx="38" cy="33" r="4.5" fill="#fff" stroke="#37474f" stroke-width="2"/><line x1="30.5" y1="33" x2="33.5" y2="33" stroke="#37474f" stroke-width="2"/><path d="M27 42 Q32 46 37 42" stroke="#5d4037" stroke-width="2" fill="none"/><path d="M14 58 Q32 46 50 58" fill="#7e57c2" stroke="#311b92" stroke-width="2.5"/></svg>`,
    farm: `<svg viewBox="0 0 64 64"><rect x="12" y="30" width="40" height="24" fill="#b71c1c" stroke="#3e0000" stroke-width="2.5"/><polygon points="8,30 32,12 56,30" fill="#5d4037" stroke="#260e04" stroke-width="2.5"/><rect x="25" y="38" width="14" height="16" fill="#3e2723"/><line x1="25" y1="38" x2="39" y2="54" stroke="#d7ccc8" stroke-width="2"/><line x1="39" y1="38" x2="25" y2="54" stroke="#d7ccc8" stroke-width="2"/><rect x="4" y="52" width="56" height="6" fill="#fbc02d"/></svg>`,
    mine: `<svg viewBox="0 0 64 64"><path d="M8 54 Q32 10 56 54 Z" fill="#4e342e" stroke="#260e04" stroke-width="2.5"/><path d="M20 54 Q32 28 44 54 Z" fill="#1a0f0a"/><polygon points="26,34 32,26 38,34" fill="#ffd54f"/><rect x="18" y="46" width="28" height="8" rx="2" fill="#78909c" stroke="#263238" stroke-width="2"/></svg>`,
    factory: `<svg viewBox="0 0 64 64"><rect x="14" y="10" width="8" height="22" fill="#455a64" stroke="#1c313a" stroke-width="2"/><rect x="28" y="14" width="8" height="18" fill="#455a64" stroke="#1c313a" stroke-width="2"/><rect x="10" y="30" width="44" height="24" fill="#8d6e63" stroke="#3e2723" stroke-width="2.5"/><rect x="16" y="36" width="8" height="8" fill="#ffd54f"/><rect x="28" y="36" width="8" height="8" fill="#ffd54f"/><rect x="40" y="36" width="8" height="8" fill="#ffd54f"/></svg>`,
    bank: `<svg viewBox="0 0 64 64"><polygon points="8,24 32,8 56,24" fill="#cfd8dc" stroke="#37474f" stroke-width="2.5"/><rect x="12" y="24" width="40" height="5" fill="#90a4ae"/><rect x="16" y="29" width="6" height="20" fill="#eceff1"/><rect x="29" y="29" width="6" height="20" fill="#eceff1"/><rect x="42" y="29" width="6" height="20" fill="#eceff1"/><rect x="10" y="49" width="44" height="6" fill="#78909c" stroke="#263238" stroke-width="2"/></svg>`,
    temple: `<svg viewBox="0 0 64 64"><polygon points="10,22 32,10 54,22" fill="#d84315" stroke="#4e1600" stroke-width="2.5"/><rect x="18" y="22" width="6" height="28" fill="#bf360c"/><rect x="40" y="22" width="6" height="28" fill="#bf360c"/><circle cx="32" cy="34" r="6" fill="#ffd54f"/><rect x="12" y="50" width="40" height="6" fill="#5d4037"/></svg>`,
    wizard: `<svg viewBox="0 0 64 64"><polygon points="18,56 26,24 38,24 46,56" fill="#5e35b1" stroke="#1a0033" stroke-width="2.5"/><polygon points="16,24 32,6 48,24" fill="#311b92" stroke="#ffd54f" stroke-width="2"/><circle cx="32" cy="36" r="5" fill="#ffd54f"/></svg>`,
    ship: `<svg viewBox="0 0 64 64"><path d="M32 6 Q46 24 44 46 L20 46 Q18 24 32 6 Z" fill="#eceff1" stroke="#263238" stroke-width="2.5"/><polygon points="20,36 10,48 20,46" fill="#d32f2f"/><polygon points="44,36 54,48 44,46" fill="#d32f2f"/><circle cx="32" cy="26" r="5" fill="#29b6f6"/><polygon points="26,46 32,58 38,46" fill="#ff9800"/></svg>`,
    alchemy: `<svg viewBox="0 0 64 64"><rect x="27" y="10" width="10" height="12" fill="#b0bec5" stroke="#263238" stroke-width="2"/><path d="M27 22 L14 52 Q14 56 20 56 L44 56 Q50 56 50 52 L37 22 Z" fill="#80deea" stroke="#006064" stroke-width="2.5"/><path d="M18 44 L46 44 L48 53 L16 53 Z" fill="#ffb300"/></svg>`,
    portal: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#1a0033" stroke="#ab47bc" stroke-width="3"/><circle cx="32" cy="32" r="16" fill="none" stroke="#ea80fc" stroke-width="3" stroke-dasharray="6 4"/><circle cx="32" cy="32" r="7" fill="#fff"/></svg>`,
    time: `<svg viewBox="0 0 64 64"><rect x="16" y="8" width="32" height="5" fill="#8d6e63"/><rect x="16" y="51" width="32" height="5" fill="#8d6e63"/><polygon points="20,13 44,13 32,32" fill="#ffe082" stroke="#5d4037" stroke-width="2"/><polygon points="32,32 20,51 44,51" fill="#ffb300" stroke="#5d4037" stroke-width="2"/></svg>`,
    antimatter: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="10" fill="#ff1744"/><ellipse cx="32" cy="32" rx="26" ry="9" fill="none" stroke="#00e5ff" stroke-width="2.5" transform="rotate(30 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="9" fill="none" stroke="#00e5ff" stroke-width="2.5" transform="rotate(-30 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="9" fill="none" stroke="#ffd54f" stroke-width="2" transform="rotate(90 32 32)"/></svg>`,
    prism: `<svg viewBox="0 0 64 64"><line x1="4" y1="36" x2="24" y2="32" stroke="#fff" stroke-width="3"/><line x1="40" y1="28" x2="60" y2="18" stroke="#ff5252" stroke-width="2.5"/><line x1="42" y1="32" x2="60" y2="32" stroke="#ffd740" stroke-width="2.5"/><line x1="40" y1="36" x2="60" y2="46" stroke="#40c4ff" stroke-width="2.5"/><polygon points="32,12 14,50 50,50" fill="rgba(128,222,234,0.55)" stroke="#80deea" stroke-width="3"/></svg>`,
    chancemaker: `<svg viewBox="0 0 64 64"><rect x="12" y="12" width="40" height="40" rx="8" fill="#43a047" stroke="#ffd54f" stroke-width="3"/><circle cx="23" cy="23" r="4" fill="#fff"/><circle cx="41" cy="23" r="4" fill="#fff"/><circle cx="32" cy="32" r="4" fill="#ffd54f"/><circle cx="23" cy="41" r="4" fill="#fff"/><circle cx="41" cy="41" r="4" fill="#fff"/></svg>`,
    fractal: `<svg viewBox="0 0 64 64"><polygon points="32,8 54,48 10,48" fill="none" stroke="#ffd54f" stroke-width="2.5"/><polygon points="32,48 43,28 21,28" fill="none" stroke="#4fc3f7" stroke-width="2"/><polygon points="32,18 37,28 27,28" fill="#ea80fc"/></svg>`,
    jsconsole: `<svg viewBox="0 0 64 64"><rect x="8" y="12" width="48" height="40" rx="5" fill="#102027" stroke="#ffd54f" stroke-width="2.5"/><rect x="8" y="12" width="48" height="9" fill="#37474f"/><polyline points="16,30 24,36 16,42" fill="none" stroke="#69f0ae" stroke-width="3"/><line x1="28" y1="42" x2="44" y2="42" stroke="#ffd54f" stroke-width="3"/></svg>`,
    idleverse: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#120024" stroke="#e040fb" stroke-width="2.5"/><circle cx="24" cy="26" r="9" fill="#29b6f6" opacity="0.8"/><circle cx="40" cy="36" r="8" fill="#ffb300" opacity="0.85"/><path d="M10 32 Q32 14 54 32 Q32 50 10 32" fill="none" stroke="#fff" stroke-width="1.8"/></svg>`,
    star: `<svg viewBox="0 0 64 64"><polygon points="32,4 39,23 59,23 43,35 49,55 32,43 15,55 21,35 5,23 25,23" fill="#ffd54f" stroke="#ff6f00" stroke-width="2.5"/></svg>`,
    clover: `<svg viewBox="0 0 64 64"><circle cx="24" cy="24" r="10" fill="#66bb6a" stroke="#1b5e20" stroke-width="2"/><circle cx="40" cy="24" r="10" fill="#66bb6a" stroke="#1b5e20" stroke-width="2"/><circle cx="24" cy="40" r="10" fill="#66bb6a" stroke="#1b5e20" stroke-width="2"/><circle cx="40" cy="40" r="10" fill="#ffd54f" stroke="#f57f17" stroke-width="2"/><path d="M32 42 Q34 56 26 60" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`,
    dragon: `<svg viewBox="0 0 64 64"><path d="M16 44 Q12 20 32 14 Q48 18 46 38 L54 32 L48 48 L18 50 Z" fill="#ff7043" stroke="#bf360c" stroke-width="2.5"/><polygon points="26,16 22,6 32,14" fill="#ffd54f"/><polygon points="38,16 42,6 32,14" fill="#ffd54f"/><circle cx="38" cy="26" r="3" fill="#fff"/></svg>`,
    sugar: `<svg viewBox="0 0 64 64"><polygon points="32,8 52,20 52,44 32,56 12,44 12,20" fill="#e1f5fe" stroke="#0288d1" stroke-width="2.5"/><polyline points="12,20 32,32 52,20" fill="none" stroke="#4fc3f7" stroke-width="2"/><line x1="32" y1="32" x2="32" y2="56" stroke="#4fc3f7" stroke-width="2"/></svg>`
  };
  return arts[id] || arts.cursor;
}

// 3. 全18種類の施設（建物）
const BUILDINGS = [
  { id: 'cursor', name: 'カーソル', baseCost: 15, baseCps: 0.1, count: 0, lv: 1, desc: '10秒ごとに自動で1回クリック。' },
  { id: 'grandma', name: 'グランマ', baseCost: 100, baseCps: 1, count: 0, lv: 1, desc: '愛情込めてクッキーを焼く優しいおばあちゃん。' },
  { id: 'farm', name: '農場', baseCost: 1100, baseCps: 8, count: 0, lv: 1, desc: 'クッキーの種を育てて収穫（農園ミニゲーム解放）。' },
  { id: 'mine', name: '鉱山', baseCost: 12000, baseCps: 47, count: 0, lv: 1, desc: 'チョコチップと砂糖の鉱脈を採掘します。' },
  { id: 'factory', name: '工場', baseCost: 130000, baseCps: 260, count: 0, lv: 1, desc: '巨大ラインで大量生産します。' },
  { id: 'bank', name: '銀行', baseCost: 1400000, baseCps: 1400, count: 0, lv: 1, desc: 'クッキーの利子でクッキーを増やします。' },
  { id: 'temple', name: '神殿', baseCost: 20000000, baseCps: 7800, count: 0, lv: 1, desc: '古代のチョコ神の祝福を受けます。' },
  { id: 'wizard', name: '魔法使いの塔', baseCost: 330000000, baseCps: 44000, count: 0, lv: 1, desc: '魔法の呪文でクッキーを召喚します。' },
  { id: 'ship', name: '宇宙船', baseCost: 5100000000, baseCps: 260000, count: 0, lv: 1, desc: 'クッキー惑星から新鮮なクッキーを輸送。' },
  { id: 'alchemy', name: '錬金術ラボ', baseCost: 75000000000, baseCps: 1600000, count: 0, lv: 1, desc: '黄金をクッキーへと錬成します。' },
  { id: 'portal', name: 'ポータル', baseCost: 1000000000000, baseCps: 10000000, count: 0, lv: 1, desc: '異次元のクッキーバースへの扉を開きます。' },
  { id: 'time', name: 'タイムマシン', baseCost: 14000000000000, baseCps: 65000000, count: 0, lv: 1, desc: '過去の食べられたクッキーを取り戻します。' },
  { id: 'antimatter', name: '反物質コンデンサー', baseCost: 170000000000000, baseCps: 430000000, count: 0, lv: 1, desc: '宇宙の反物質を凝縮して超高密度クッキーへ変換。' },
  { id: 'prism', name: 'プリズム', baseCost: 2100000000000000, baseCps: 2900000000, count: 0, lv: 1, desc: '光そのものを屈折させて純粋なクッキーを結晶化。' },
  { id: 'chancemaker', name: 'チャンスメーカー', baseCost: 26000000000000000, baseCps: 21000000000, count: 0, lv: 1, desc: 'あり得ない奇跡の確率からクッキーを自然発生。' },
  { id: 'fractal', name: 'フラクタルエンジン', baseCost: 310000000000000000, baseCps: 150000000000, count: 0, lv: 1, desc: 'クッキーのチョコチップの中に無限のクッキーを生成。' },
  { id: 'jsconsole', name: 'JavaScriptコンソール', baseCost: 7100000000000000000, baseCps: 1100000000000, count: 0, lv: 1, desc: 'ゲームのソースコード自体を書き換えてクッキーを創造。' },
  { id: 'idleverse', name: 'アイドルバース', baseCost: 120000000000000000000, baseCps: 8300000000000, count: 0, lv: 1, desc: '無数の並行宇宙を丸ごとクッキーへと変換する究極機関。' }
];
// 4. 全18施設×6段階＋特殊研究・全体強化（合計120種以上のアップグレード）
const UPGRADES = (() => {
  const list = [
    { id: 'u_apoc1', name: 'ビンゴセンター＆研究施設', art: 'grandma', cost: 2500000, target: 'grandma', mult: 2, req: 15, desc: 'グランマ効率2倍＆禁断の研究を解放' },
    { id: 'u_apoc2', name: 'ワンマインド（集合意識）', art: 'portal', cost: 16000000, target: 'grandma', mult: 3, req: 20, desc: 'グランマポカリプス発生！リンクラー出現＆グランマ3倍' },
    { id: 'u_pledge', name: 'エルダーの誓約（一時鎮静）', art: 'temple', cost: 50000000, target: 'global', mult: 1.15, req: 1, desc: 'グランマたちの怒りを鎮め、全生産+15%' }
  ];

  const tierNames = ['強化型', '超伝導', '量子圧縮', '天界祝福', '次元超越', 'オメガ究極'];
  const tierReq = [1, 5, 15, 30, 50, 100];
  const tierCostMult = [10, 50, 500, 10000, 500000, 50000000];

  BUILDINGS.forEach(b => {
    for (let t = 0; t < 6; t++) {
      list.push({
        id: `u_${b.id}_${t + 1}`,
        name: `${tierNames[t]}${b.name}`,
        art: b.id,
        cost: Math.floor(b.baseCost * tierCostMult[t]),
        target: b.id,
        mult: 2,
        req: tierReq[t],
        desc: `${b.name}の生産効率が 2倍 になる（所持数 ${tierReq[t]}個で解放）`
      });
    }
  });

  // 全体CpS＆クリック強化クッキーシリーズ（12種）
  const globalCookies = [
    { id: 'u_g_choc', name: 'ダークチョコチップクッキー', cost: 100000, mult: 1.15, req: 10, desc: '全生産力 +15%' },
    { id: 'u_g_white', name: 'ホワイトチョコチップクッキー', cost: 5000000, mult: 1.2, req: 25, desc: '全生産力 +20%' },
    { id: 'u_g_macadamia', name: 'マカダミアナッツクッキー', cost: 250000000, mult: 1.25, req: 50, desc: '全生産力 +25%' },
    { id: 'u_g_matcha', name: '宇治抹茶プレミアムクッキー', cost: 10000000000, mult: 1.3, req: 80, desc: '全生産力 +30%' },
    { id: 'u_g_gold', name: '純金箔ラグジュアリークッキー', cost: 500000000000, mult: 1.4, req: 120, desc: '全生産力 +40%' },
    { id: 'u_g_star', name: '星屑のギャラクシークッキー', cost: 25000000000000, mult: 1.5, req: 180, desc: '全生産力 +50%' },
    { id: 'u_g_void', name: '虚無のダークマタークッキー', cost: 1000000000000000, mult: 1.75, req: 250, desc: '全生産力 +75%' },
    { id: 'u_g_omega', name: '創世のオメガクッキー', cost: 100000000000000000, mult: 2.0, req: 350, desc: '全生産力 2倍！' }
  ];
  globalCookies.forEach(g => {
    list.push({ id: g.id, name: g.name, art: 'star', cost: g.cost, target: 'global', mult: g.mult, req: g.req, desc: g.desc });
  });

  return list;
})();

// 5. 全300スキル・12銀河スパイラルアームの放射状宇宙スキルツリー（4400x4400座標）
const HEAVENLY_SKILLS = (() => {
  const skills = [
    { id: 'h_legacy', name: '天界の遺産', art: 'star', x: 2200, y: 2200, cost: 1, req: null, type: 'cps', val: 0.25, desc: '転生後の全CpS +25% ＆ 初期クッキー1,000枚支給' }
  ];

  // 12系統の銀河ブランチ（各25階層 × 12本 ＝ 300ノード ＋ 中心核1 ＝ 301ノード）
  const branches = [
    { key: 'cps', title: '天界の祝福', art: 'star', type: 'cps', val: 0.15, desc: '全CpSが永続で +15%' },
    { key: 'click', title: '神聖なる指先', art: 'cursor', type: 'click', val: 0.25, desc: 'クリック生産力とカーソル効率 +25%' },
    { key: 'grandma', title: '長老の叡智', art: 'grandma', type: 'bld_grandma', val: 0.35, desc: 'グランマの生産効率が永続で +35%' },
    { key: 'farm', title: '豊穣の星雲', art: 'farm', type: 'bld_farm', val: 0.35, desc: '農場と農園収穫効率が永続で +35%' },
    { key: 'industry', title: '銀河重工業', art: 'factory', type: 'bld_industry', val: 0.3, desc: '鉱山・工場・銀行の効率 +30%' },
    { key: 'magic', title: '星間魔導院', art: 'wizard', type: 'bld_magic', val: 0.3, desc: '神殿・魔法使い・宇宙船の効率 +30%' },
    { key: 'cosmic', title: '次元超越炉', art: 'portal', type: 'bld_cosmic', val: 0.3, desc: '錬金・ポータル・タイムマシンの効率 +30%' },
    { key: 'hyper', title: '超宇宙機関', art: 'idleverse', type: 'bld_hyper', val: 0.35, desc: '反物質〜アイドルバースの効率 +35%' },
    { key: 'golden', title: '黄金の四つ葉', art: 'clover', type: 'golden', val: 0.08, desc: 'ゴールデンクッキー出現率＆効果時間 +8%' },
    { key: 'discount', title: '神聖建築割引', art: 'bank', type: 'discount', val: 0.015, desc: '全施設の購入コストがさらに 1.5% OFF' },
    { key: 'dragon', title: '聖龍の血脈', art: 'dragon', type: 'dragon', val: 0.12, desc: 'ドラゴンオーラ＆ミルクボーナス +12%' },
    { key: 'sugar', title: '結晶化の天啓', art: 'sugar', type: 'sugar', val: 0.1, desc: '砂糖玉成長速度＆所持砂糖玉ボーナス強化' }
  ];

  const CX = 2200, CY = 2200;
  branches.forEach((br, bIdx) => {
    const baseAngle = (Math.PI * 2 / branches.length) * bIdx;
    let prevId = 'h_legacy';

    for (let step = 1; step <= 25; step++) {
      const id = `h_${br.key}_${step}`;
      // 放射状に広がりつつ美しい銀河スパイラルを描く座標計算
      const radius = 175 + step * 78;
      const spiralTwist = step * 0.055 + (step % 2 === 0 ? 0.035 : -0.035);
      const angle = baseAngle + spiralTwist;
      const x = Math.round(CX + Math.cos(angle) * radius);
      const y = Math.round(CY + Math.sin(angle) * radius);

      // 段階的に上がるチップコスト（1〜数万チップまで幅広く遊べるバランス）
      const cost = Math.max(1, Math.floor(Math.pow(1.42, step) * (1 + (bIdx % 3) * 0.25)));
      const roman = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV','Ω'][step - 1];

      skills.push({
        id,
        name: `${br.title} ${roman}`,
        art: br.art,
        x,
        y,
        cost,
        req: prevId,
        type: br.type,
        val: br.val,
        desc: br.desc
      });
      prevId = id;
    }
  });

  return skills;
})();

const SEEDS = [
  { id: 'wheat', name: 'ベーカー小麦', art: 'farm', cost: 500, growSec: 15, rewardMult: 60, desc: '15秒で育ち、60秒分のCpSを収穫' },
  { id: 'thumb', name: 'サムコーン', art: 'alchemy', cost: 5000, growSec: 25, rewardMult: 150, desc: '25秒で育ち、150秒分のCpSを収穫' },
  { id: 'clover', name: 'ゴールデンクローバー', art: 'clover', cost: 50000, growSec: 40, rewardMult: 400, desc: '40秒で育ち、400秒分のCpS＋フィーバー発動' }
];

const DRAGON_LEVELS = [
  { lv: 0, name: '卵の状態', cost: 100000, aura: 'なし' },
  { lv: 1, name: 'ベビー・クラムブロール', cost: 10000000, aura: '「龍の収穫」：全CpS +50%' },
  { lv: 2, name: '若きクッキードラゴン', cost: 1000000000, aura: '「龍の息吹」：全CpS +150% ＆ クリック力 2倍' },
  { lv: 3, name: '伝説の聖龍クラムブロール', cost: 100000000000, aura: '「Radiant Appetite」：全CpS 2倍（合計+300%）' },
  { lv: 4, name: '創世の宇宙龍バハムート・クッキー', cost: 100000000000000, aura: '「Cosmic Baker」：全CpS 4倍 ＆ クリック力 5倍' }
];

const ACHIEVEMENTS = [
  { id: 'a1', name: '焼きたての一歩', desc: 'クッキーを1枚焼く', check: s => s.totalCookies >= 1 },
  { id: 'a2', name: '町内の人気店', desc: '累計1,000クッキー', check: s => s.totalCookies >= 1000 },
  { id: 'a3', name: 'クッキー大富豪', desc: '累計100万クッキー', check: s => s.totalCookies >= 1000000 },
  { id: 'a4', name: 'クッキー帝国', desc: '累計10億クッキー', check: s => s.totalCookies >= 1000000000 },
  { id: 'a5', name: '宇宙規模のベーカリー', desc: '累計1兆クッキー', check: s => s.totalCookies >= 1000000000000 },
  { id: 'a6', name: '連打の達人', desc: '100回クリックする', check: s => s.clicks >= 100 },
  { id: 'a7', name: '指先の魔術師', desc: '1,000回クリックする', check: s => s.clicks >= 1000 },
  { id: 'a8', name: 'カーソル軍団', desc: 'カーソル10個所有', check: s => getBldCount(s, 'cursor') >= 10 },
  { id: 'a9', name: 'グランマのお茶会', desc: 'グランマ10人雇用', check: s => getBldCount(s, 'grandma') >= 10 },
  { id: 'a10', name: '農業革命', desc: '農場10個所有', check: s => getBldCount(s, 'farm') >= 10 },
  { id: 'a11', name: 'ゴールドラッシュ', desc: '鉱山10個所有', check: s => getBldCount(s, 'mine') >= 10 },
  { id: 'a12', name: '産業革命', desc: '工場10個所有', check: s => getBldCount(s, 'factory') >= 10 },
  { id: 'a13', name: '金融王', desc: '銀行10個所有', check: s => getBldCount(s, 'bank') >= 10 },
  { id: 'a14', name: '神々の祝福', desc: '神殿10個所有', check: s => getBldCount(s, 'temple') >= 10 },
  { id: 'a15', name: '大魔導師', desc: '魔法使いの塔10個所有', check: s => getBldCount(s, 'wizard') >= 10 },
  { id: 'a16', name: '銀河開拓者', desc: '宇宙船10機所有', check: s => getBldCount(s, 'ship') >= 10 },
  { id: 'a17', name: '禁断の集合意識', desc: 'グランマポカリプスを起こす', check: s => s.boughtUps.includes('u_apoc2') },
  { id: 'a18', name: '砂糖の錬金術', desc: '施設レベルを上げる', check: s => s.blds.some(b => b.lv > 1) },
  { id: 'a19', name: '龍の飼い主', desc: 'ドラゴンを育成する', check: s => s.dragonLv >= 1 },
  { id: 'a20', name: '黄金の幸運', desc: 'ゴールデンクッキーを1回クリック', check: s => s.goldenClicks >= 1 },
  { id: 'a21', name: '反物質の支配者', desc: '反物質コンデンサーを1個所有', check: s => getBldCount(s, 'antimatter') >= 1 },
  { id: 'a22', name: '光の錬金術師', desc: 'プリズムを1個所有', check: s => getBldCount(s, 'prism') >= 1 },
  { id: 'a23', name: '無限フラクタル', desc: 'フラクタルエンジンを1個所有', check: s => getBldCount(s, 'fractal') >= 1 },
  { id: 'a24', name: '並行宇宙の覇者', desc: 'アイドルバースを1個所有', check: s => getBldCount(s, 'idleverse') >= 1 }
];

const NEWS_LIST = [
  '地元の子どもたちから「ここのクッキーが一番おいしい！」と大評判です。',
  '近所のグランマたちが秘伝のクッキーレシピを語り合っています。',
  '「世界がクッキーで埋め尽くされる日が来るかもしれない」と科学者が警告。',
  'クッキー農園で黄金に輝く巨大な小麦が発見されました。',
  '魔法使いの塔から「うっかり巨大クッキーを召喚してしまった」との報告。',
  '反物質コンデンサー研究所「チョコチップの反粒子を安定化させました！」',
  '並行宇宙観測局「隣の宇宙もすでにあなたのベーカリーに買収されています」'
];
const APOC_NEWS = [
  'グランマたちが一斉にこちらを見つめている……「もっと焼くのだ……」',
  'ニュース速報：世界中のクッキー生地が脈動を始めました！',
  '「私たちはひとつ。グランマは永遠なり。」'
];

function getBldCount(s, id) {
  const b = s.blds.find(x => x.id === id);
  return b ? b.count : 0;
}
