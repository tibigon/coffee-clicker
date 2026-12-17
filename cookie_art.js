// 本家クッキークリッカー風の立体焼きたてチョコチップクッキーSVG
function getCookieSVG(isGolden = false) {
  const c1 = isGolden ? '#fff59d' : '#e6a15c';
  const c2 = isGolden ? '#fbc02d' : '#c67c3b';
  const c3 = isGolden ? '#f57f17' : '#8d4a1b';
  const chip = isGolden ? '#ff8f00' : '#3e1e0c';
  return `<svg viewBox="0 0 200 200">
    <defs>
      <radialGradient id="ck_${isGolden}" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="68%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="${c3}"/>
      </radialGradient>
    </defs>
    <path d="M100,12 C132,11 158,24 176,48 C191,68 193,96 186,125 C178,155 156,181 124,188 C94,195 62,188 38,167 C15,147 8,115 14,83 C20,51 42,24 73,16 C82,13 91,12 100,12 Z" fill="url(#ck_${isGolden})" stroke="${c3}" stroke-width="3"/>
    <path d="M45,45 Q95,22 148,48" stroke="#fff8e1" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.35"/>
    <ellipse cx="68" cy="56" rx="11" ry="8" transform="rotate(-20 68 56)" fill="${chip}"/>
    <ellipse cx="126" cy="52" rx="10" ry="7" transform="rotate(15 126 52)" fill="${chip}"/>
    <ellipse cx="98" cy="88" rx="13" ry="9" transform="rotate(10 98 88)" fill="${chip}"/>
    <ellipse cx="52" cy="108" rx="10" ry="8" transform="rotate(-12 52 108)" fill="${chip}"/>
    <ellipse cx="146" cy="102" rx="12" ry="9" transform="rotate(25 146 102)" fill="${chip}"/>
    <ellipse cx="82" cy="142" rx="11" ry="8" transform="rotate(-15 82 142)" fill="${chip}"/>
    <ellipse cx="132" cy="148" rx="10" ry="7" transform="rotate(18 132 148)" fill="${chip}"/>
    <circle cx="105" cy="118" r="5" fill="${chip}"/>
    <circle cx="84" cy="70" r="4" fill="${chip}"/>
    <circle cx="122" cy="122" r="4.5" fill="${chip}"/>
  </svg>`;
}

const BUILDINGS = [
  { id: 'cursor', name: 'カーソル', icon: '👆', baseCost: 15, baseCps: 0.1, count: 0, desc: '10秒ごとに自動で1回クリックします。' },
  { id: 'grandma', name: 'グランマ', icon: '👵', baseCost: 100, baseCps: 1, count: 0, desc: '愛情たっぷりのクッキーを焼く優しいおばあちゃん。' },
  { id: 'farm', name: 'クッキー農場', icon: '🌾', baseCost: 1100, baseCps: 8, count: 0, desc: 'クッキーの種から新鮮なクッキーを収穫します。' },
  { id: 'mine', name: 'チョコ鉱山', icon: '⛏️', baseCost: 12000, baseCps: 47, count: 0, desc: '地下深くから最高級チョコチップを採掘します。' },
  { id: 'factory', name: 'クッキー工場', icon: '🏭', baseCost: 130000, baseCps: 260, count: 0, desc: '巨大ラインでクッキーを大量生産します。' },
  { id: 'bank', name: 'クッキー銀行', icon: '🏛️', baseCost: 1400000, baseCps: 1400, count: 0, desc: 'クッキーの利子でさらにクッキーを生み出します。' },
  { id: 'temple', name: 'クッキー神殿', icon: '⛩️', baseCost: 20000000, baseCps: 7800, count: 0, desc: '古代のチョコの神から恵みを授かります。' },
  { id: 'wizard', name: '魔法使いの塔', icon: '🧙', baseCost: 330000000, baseCps: 44000, count: 0, desc: '禁断の錬金術で空気からクッキーを召喚します。' }
];

const UPGRADES = [
  { id: 'u_c1', name: '強化人差し指', icon: '👆', cost: 100, target: 'cursor', mult: 2, req: 1, desc: 'クリックとカーソルの効率が2倍になる。' },
  { id: 'u_c2', name: '手根管防止クリーム', icon: '🧴', cost: 500, target: 'cursor', mult: 2, req: 5, desc: 'クリックとカーソルの効率がさらに2倍になる。' },
  { id: 'u_g1', name: '特製の麺棒', icon: '🥖', cost: 1000, target: 'grandma', mult: 2, req: 1, desc: 'グランマの生産効率が2倍になる。' },
  { id: 'u_g2', name: '潤滑剤入り義歯', icon: '🦷', cost: 5000, target: 'grandma', mult: 2, req: 5, desc: 'グランマの生産効率がさらに2倍になる。' },
  { id: 'u_f1', name: '格安のクワ', icon: '🌾', cost: 11000, target: 'farm', mult: 2, req: 1, desc: 'クッキー農場の生産効率が2倍になる。' },
  { id: 'u_m1', name: '糖分たっぷりガス', icon: '⛏️', cost: 120000, target: 'mine', mult: 2, req: 1, desc: 'チョコ鉱山の生産効率が2倍になる。' },
  { id: 'u_fa1', name: '頑丈なベルトコンベア', icon: '🏭', cost: 1300000, target: 'factory', mult: 2, req: 1, desc: 'クッキー工場の生産効率が2倍になる。' },
  { id: 'u_b1', name: '高利回りチョコ預金', icon: '🏛️', cost: 14000000, target: 'bank', mult: 2, req: 1, desc: 'クッキー銀行の生産効率が2倍になる。' },
  { id: 'u_t1', name: '黄金のクッキー像', icon: '⛩️', cost: 200000000, target: 'temple', mult: 2, req: 1, desc: 'クッキー神殿の生産効率が2倍になる。' },
  { id: 'u_w1', name: '尖った魔法の帽子', icon: '🧙', cost: 3300000000, target: 'wizard', mult: 2, req: 1, desc: '魔法使いの塔の生産効率が2倍になる。' }
];

const ACHIEVEMENTS = [
  { id: 'a1', name: '焼きたての一歩', desc: 'クッキーを1枚焼く', check: s => s.totalCookies >= 1 },
  { id: 'a2', name: '町内の人気店', desc: '累計1,000クッキー達成', check: s => s.totalCookies >= 1000 },
  { id: 'a3', name: 'クッキー大富豪', desc: '累計100万クッキー達成', check: s => s.totalCookies >= 1000000 },
  { id: 'a4', name: 'クッキー帝国', desc: '累計10億クッキー達成', check: s => s.totalCookies >= 1000000000 },
  { id: 'a5', name: '連打の達人', desc: '100回クリックする', check: s => s.clicks >= 100 },
  { id: 'a6', name: '指先の魔術師', desc: '1,000回クリックする', check: s => s.clicks >= 1000 },
  { id: 'a7', name: 'カーソル軍団', desc: 'カーソルを10個所有', check: s => getBldCount(s, 'cursor') >= 10 },
  { id: 'a8', name: 'グランマのお茶会', desc: 'グランマを10人雇用', check: s => getBldCount(s, 'grandma') >= 10 },
  { id: 'a9', name: '農業革命', desc: 'クッキー農場を10個所有', check: s => getBldCount(s, 'farm') >= 10 },
  { id: 'a10', name: 'ゴールドラッシュ', desc: 'チョコ鉱山を10個所有', check: s => getBldCount(s, 'mine') >= 10 },
  { id: 'a11', name: '産業革命', desc: 'クッキー工場を10個所有', check: s => getBldCount(s, 'factory') >= 10 },
  { id: 'a12', name: '金融王', desc: 'クッキー銀行を10個所有', check: s => getBldCount(s, 'bank') >= 10 },
  { id: 'a13', name: '神々の祝福', desc: 'クッキー神殿を10個所有', check: s => getBldCount(s, 'temple') >= 10 },
  { id: 'a14', name: '大魔導師', desc: '魔法使いの塔を10個所有', check: s => getBldCount(s, 'wizard') >= 10 },
  { id: 'a15', name: '研究熱心', desc: 'アップグレードを5個購入', check: s => s.boughtUps.length >= 5 },
  { id: 'a16', name: '黄金の幸運', desc: 'ゴールデンクッキーをクリック', check: s => s.goldenClicks >= 1 }
];

const NEWS_LIST = [
  '地元の子どもたちから「ここのクッキーが一番おいしい！」と大評判です。',
  '近所のおばあちゃんたちが秘伝のクッキーレシピを語り合っています。',
  '「世界がクッキーで埋め尽くされる日が来るかもしれない」と科学者が警告。',
  'チョコチップの採掘量が過去最高を記録！甘い香りが地下から漂っています。',
  'クッキー銀行が「クッキー本位制」の導入を正式に発表しました。',
  '魔法使いの塔から「うっかり巨大クッキーを召喚してしまった」との報告。'
];

function getBldCount(s, id) {
  const b = s.blds.find(x => x.id === id);
  return b ? b.count : 0;
}
