// 1. 立体的な焼きたてチョコチップクッキーSVG（焼き目・ツヤ・影つき）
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

// 2. 絵文字ゼロ！施設・スキル・農園の専用描き下ろしSVGイラスト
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
    star: `<svg viewBox="0 0 64 64"><polygon points="32,4 39,23 59,23 43,35 49,55 32,43 15,55 21,35 5,23 25,23" fill="#ffd54f" stroke="#ff6f00" stroke-width="2.5"/></svg>`,
    clover: `<svg viewBox="0 0 64 64"><circle cx="24" cy="24" r="10" fill="#66bb6a" stroke="#1b5e20" stroke-width="2"/><circle cx="40" cy="24" r="10" fill="#66bb6a" stroke="#1b5e20" stroke-width="2"/><circle cx="24" cy="40" r="10" fill="#66bb6a" stroke="#1b5e20" stroke-width="2"/><circle cx="40" cy="40" r="10" fill="#ffd54f" stroke="#f57f17" stroke-width="2"/><path d="M32 42 Q34 56 26 60" stroke="#2e7d32" stroke-width="3" fill="none"/></svg>`,
    dragon: `<svg viewBox="0 0 64 64"><path d="M16 44 Q12 20 32 14 Q48 18 46 38 L54 32 L48 48 L18 50 Z" fill="#ff7043" stroke="#bf360c" stroke-width="2.5"/><polygon points="26,16 22,6 32,14" fill="#ffd54f"/><polygon points="38,16 42,6 32,14" fill="#ffd54f"/><circle cx="38" cy="26" r="3" fill="#fff"/></svg>`,
    sugar: `<svg viewBox="0 0 64 64"><polygon points="32,8 52,20 52,44 32,56 12,44 12,20" fill="#e1f5fe" stroke="#0288d1" stroke-width="2.5"/><polyline points="12,20 32,32 52,20" fill="none" stroke="#4fc3f7" stroke-width="2"/><line x1="32" y1="32" x2="32" y2="56" stroke="#4fc3f7" stroke-width="2"/></svg>`
  };
  return arts[id] || arts.cursor;
}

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
  { id: 'time', name: 'タイムマシン', baseCost: 14000000000000, baseCps: 65000000, count: 0, lv: 1, desc: '過去の食べられたクッキーを取り戻します。' }
];

const UPGRADES = [
  { id: 'u_c1', name: '強化人差し指', art: 'cursor', cost: 100, target: 'cursor', mult: 2, req: 1, desc: 'クリックとカーソル効率2倍' },
  { id: 'u_c2', name: '手根管防止クリーム', art: 'cursor', cost: 500, target: 'cursor', mult: 2, req: 5, desc: 'クリックとカーソル効率2倍' },
  { id: 'u_g1', name: '特製の麺棒', art: 'grandma', cost: 1000, target: 'grandma', mult: 2, req: 1, desc: 'グランマ効率2倍' },
  { id: 'u_g2', name: '潤滑剤入り義歯', art: 'grandma', cost: 5000, target: 'grandma', mult: 2, req: 5, desc: 'グランマ効率2倍' },
  { id: 'u_f1', name: '格安のクワ', art: 'farm', cost: 11000, target: 'farm', mult: 2, req: 1, desc: '農場効率2倍' },
  { id: 'u_f2', name: '遺伝子組換え小麦', art: 'farm', cost: 55000, target: 'farm', mult: 2, req: 10, desc: '農場効率2倍' },
  { id: 'u_m1', name: '糖分たっぷりガス', art: 'mine', cost: 120000, target: 'mine', mult: 2, req: 1, desc: '鉱山効率2倍' },
  { id: 'u_fa1', name: '頑丈なベルトコンベア', art: 'factory', cost: 1300000, target: 'factory', mult: 2, req: 1, desc: '工場効率2倍' },
  { id: 'u_apoc1', name: 'ビンゴセンター＆研究施設', art: 'grandma', cost: 2500000, target: 'grandma', mult: 2, req: 15, desc: 'グランマ効率2倍＆禁断の研究を解放' },
  { id: 'u_apoc2', name: 'ワンマインド（集合意識）', art: 'portal', cost: 16000000, target: 'grandma', mult: 3, req: 20, desc: 'グランマポカリプス発生！リンクラー出現＆グランマ3倍' },
  { id: 'u_pledge', name: 'エルダーの誓約（一時鎮静）', art: 'temple', cost: 50000000, target: 'global', mult: 1.1, req: 1, desc: 'グランマたちの怒りを鎮め、全生産+10%' },
  { id: 'u_b1', name: '高利回りチョコ預金', art: 'bank', cost: 14000000, target: 'bank', mult: 2, req: 1, desc: '銀行効率2倍' },
  { id: 'u_t1', name: '黄金のクッキー像', art: 'temple', cost: 200000000, target: 'temple', mult: 2, req: 1, desc: '神殿効率2倍' },
  { id: 'u_w1', name: '尖った魔法の帽子', art: 'wizard', cost: 3300000000, target: 'wizard', mult: 2, req: 1, desc: '魔法使いの塔効率2倍' },
  { id: 'u_s1', name: 'ワープエンジン', art: 'ship', cost: 51000000000, target: 'ship', mult: 2, req: 1, desc: '宇宙船効率2倍' },
  { id: 'u_a1', name: '賢者のクッキー石', art: 'alchemy', cost: 750000000000, target: 'alchemy', mult: 2, req: 1, desc: '錬金術ラボ効率2倍' }
];

// 放射状宇宙スキルツリー座標（中央50%,50%から放射状に広がる星座配置）
const HEAVENLY_SKILLS = [
  { id: 'h_legacy', name: '天界の遺産', art: 'star', x: 50, y: 50, cost: 1, req: null, desc: '転生後の全生産力 +25% ＆ 初期クッキー1,000枚支給' },
  { id: 'h_twin', name: '双子の門', art: 'grandma', x: 24, y: 34, cost: 5, req: 'h_legacy', desc: 'グランマと農場の生産効率が永続で 2倍' },
  { id: 'h_golden', name: '黄金の四つ葉', art: 'clover', x: 76, y: 34, cost: 15, req: 'h_legacy', desc: 'ゴールデンクッキーの出現率 2倍 ＆ 効果時間 +30%' },
  { id: 'h_synergy', name: '天界のシナジー', art: 'portal', x: 20, y: 74, cost: 40, req: 'h_twin', desc: '所持している施設総数に応じて全CpSが大幅上昇' },
  { id: 'h_dragon', name: '竜の卵（クラムブロール）', art: 'dragon', x: 80, y: 74, cost: 25, req: 'h_golden', desc: 'クッキードラゴンのオーラ効果を 2倍 に強化' },
  { id: 'h_sugar', name: '甘い天啓', art: 'sugar', x: 50, y: 86, cost: 100, req: 'h_synergy', desc: '砂糖玉（シュガーランプ）の成長速度 2倍' }
];

const SEEDS = [
  { id: 'wheat', name: 'ベーカー小麦', art: 'farm', cost: 500, growSec: 15, rewardMult: 60, desc: '15秒で育ち、60秒分のCpSを収穫' },
  { id: 'thumb', name: 'サムコーン', art: 'alchemy', cost: 5000, growSec: 25, rewardMult: 150, desc: '25秒で育ち、150秒分のCpSを収穫' },
  { id: 'clover', name: 'ゴールデンクローバー', art: 'clover', cost: 50000, growSec: 40, rewardMult: 400, desc: '40秒で育ち、400秒分のCpS＋フィーバー発動' }
];

const DRAGON_LEVELS = [
  { lv: 0, name: '卵の状態', cost: 100000, aura: 'なし' },
  { lv: 1, name: 'ベビー・クラムブロール', cost: 10000000, aura: '「龍の収穫」：全CpS +50%' },
  { lv: 2, name: '若きクッキードラゴン', cost: 1000000000, aura: '「龍の息吹」：全CpS +150% ＆ クリック力 2倍' },
  { lv: 3, name: '伝説の聖龍クラムブロール', cost: 100000000000, aura: '「Radiant Appetite」：全CpS 2倍（合計+300%）' }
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
  { id: 'a20', name: '黄金の幸運', desc: 'ゴールデンクッキーを1回クリック', check: s => s.goldenClicks >= 1 }
];

const NEWS_LIST = [
  '地元の子どもたちから「ここのクッキーが一番おいしい！」と大評判です。',
  '近所のグランマたちが秘伝のクッキーレシピを語り合っています。',
  '「世界がクッキーで埋め尽くされる日が来るかもしれない」と科学者が警告。',
  'クッキー農園で黄金に輝く巨大な小麦が発見されました。',
  '魔法使いの塔から「うっかり巨大クッキーを召喚してしまった」との報告。'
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
