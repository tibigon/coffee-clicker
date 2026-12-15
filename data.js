// ファイターキャラクターSVG（口開閉・満腹表情・成長ランクによる衣装＆オーラ進化対応）
function getFighterSVG(isOpen, isFull, rankLv = 0) {
  const faceColor = isFull ? '#ef9a9a' : '#ffcc80';
  const shirtColor = rankLv >= 3 ? '#ffb300' : rankLv >= 2 ? '#6a1b9a' : rankLv >= 1 ? '#1565c0' : '#d84315';
  const bandColor = rankLv >= 2 ? '#ffd54f' : '#ffffff';
  const aura = rankLv >= 2 ? `<circle cx="100" cy="80" r="68" fill="none" stroke="#ffca28" stroke-width="4" stroke-dasharray="10 6" opacity="0.8"/>` : '';
  const crown = rankLv >= 3 ? `<polygon points="72,22 84,6 100,18 116,6 128,22" fill="#ffd54f" stroke="#ff6f00" stroke-width="2"/>` : '';

  const mouth = isFull
    ? `<path d="M82 82 Q100 72 118 82" stroke="#5d4037" stroke-width="4" fill="none" stroke-linecap="round"/>`
    : isOpen
      ? `<ellipse cx="100" cy="80" rx="18" ry="15" fill="#b71c1c"/><path d="M88 86 Q100 94 112 86" fill="#ff8a80"/>`
      : `<path d="M84 78 Q100 88 116 78" stroke="#5d4037" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const eyes = isFull
    ? `<path d="M72 56 L84 62 M84 56 L72 62 M116 56 L128 62 M128 56 L116 62" stroke="#3e2723" stroke-width="3"/>`
    : `<circle cx="78" cy="58" r="5" fill="#3e2723"/><circle cx="122" cy="58" r="5" fill="#3e2723"/>`;

  return `<svg viewBox="0 0 200 160">
    ${aura}
    <path d="M40 155 Q40 108 100 108 Q160 108 160 155 Z" fill="${shirtColor}"/>
    <circle cx="100" cy="65" r="44" fill="${faceColor}" stroke="#e65100" stroke-width="2"/>
    <path d="M56 52 Q100 18 144 52 L140 34 Q100 10 60 34 Z" fill="#3e2723"/>
    <rect x="55" y="42" width="90" height="10" rx="4" fill="${bandColor}" stroke="#d32f2f" stroke-width="2"/>
    ${crown}${eyes}${mouth}
  </svg>`;
}

// カスタムSVG料理イラスト（全12段階）
function getFoodSVG(lv, ratio) {
  const plate = `<ellipse cx="100" cy="148" rx="84" ry="22" fill="#fff" stroke="#d7ccc8" stroke-width="3"/><ellipse cx="100" cy="146" rx="62" ry="14" fill="none" stroke="#efebe9" stroke-width="2"/>`;
  const scale = Math.max(0.35, 0.35 + ratio * 0.65);
  let dish = '';
  if (lv === 1) dish = `<path d="M100 50 L150 140 Q100 152 50 140 Z" fill="#fafafa" stroke="#e0e0e0" stroke-width="2"/><path d="M80 105 L120 105 L124 144 Q100 150 76 144 Z" fill="#212121"/>`;
  else if (lv === 2) dish = `<rect x="48" y="114" width="104" height="16" rx="8" fill="#5d2906"/><path d="M48 106 Q100 116 152 106" stroke="#66bb6a" stroke-width="8" fill="none"/><path d="M50 102 Q50 54 100 54 Q150 54 150 102 Z" fill="#e6a15c"/>`;
  else if (lv === 3) dish = `<path d="M44 95 Q47 148 100 148 Q153 148 156 95 Z" fill="#d32f2f"/><ellipse cx="100" cy="95" rx="56" ry="15" fill="#ffb74d"/><circle cx="76" cy="88" r="13" fill="#d7ccc8"/><circle cx="122" cy="86" r="11" fill="#fff"/>`;
  else if (lv === 4) dish = `<path d="M46 110 Q42 80 95 78 Q154 75 154 115 Q148 140 95 138 Z" fill="#6d2113"/><circle cx="100" cy="105" r="10" fill="#fff59d"/>`;
  else if (lv === 5) dish = `<ellipse cx="100" cy="132" rx="50" ry="13" fill="#d9822b"/><ellipse cx="100" cy="114" rx="48" ry="13" fill="#e69138"/><ellipse cx="100" cy="96" rx="46" ry="13" fill="#f6b26b"/><rect x="90" y="80" width="20" height="9" fill="#fff176"/>`;
  else if (lv === 6) dish = `<path d="M46 134 Q100 60 154 134 Z" fill="#ffd54f" stroke="#ff8f00" stroke-width="3"/><circle cx="100" cy="88" r="13" fill="#e53935"/><polygon points="68,66 82,46 100,62 118,46 132,66" fill="#ffb300"/>`;
  else if (lv === 7) dish = `<ellipse cx="100" cy="122" rx="64" ry="24" fill="#8d6e63" stroke="#4e342e" stroke-width="4"/><rect x="65" y="102" width="30" height="14" rx="6" fill="#ff5252"/><rect x="105" y="102" width="30" height="14" rx="6" fill="#ffab40"/><rect x="85" y="116" width="30" height="14" rx="6" fill="#fff59d"/>`;
  else if (lv === 8) dish = `<path d="M40 135 Q100 55 160 135 Z" fill="#6d4c41"/><path d="M60 120 Q100 70 140 120 Z" fill="#fff"/><rect x="70" y="92" width="60" height="18" rx="6" fill="#d84315" stroke="#ffb300" stroke-width="2"/>`;
  else if (lv === 9) dish = `<ellipse cx="100" cy="112" rx="52" ry="30" fill="#bf360c" stroke="#870000" stroke-width="2"/><path d="M52 120 L32 105 M148 120 L168 105" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="100" cy="105" r="12" fill="#ffca28"/>`;
  else if (lv === 10) dish = `<path d="M32 115 Q100 158 168 115 L152 138 Q100 162 48 138 Z" fill="#5d4037"/><path d="M100 50 L100 115 M100 55 L138 78 L100 95 Z" fill="#fff" stroke="#d32f2f" stroke-width="2"/><circle cx="78" cy="115" r="14" fill="#ff7043"/><circle cx="122" cy="115" r="14" fill="#29b6f6"/>`;
  else if (lv === 11) dish = `<rect x="58" y="116" width="84" height="20" rx="6" fill="#4e342e"/><rect x="64" y="94" width="72" height="20" rx="6" fill="#6d4c41"/><rect x="70" y="72" width="60" height="20" rx="6" fill="#8d6e63"/><polygon points="100,40 112,68 88,68" fill="#ff3d00"/>`;
  else dish = `<circle cx="100" cy="100" r="46" fill="#311b92" stroke="#ffd54f" stroke-width="4"/><ellipse cx="100" cy="100" rx="76" ry="20" fill="none" stroke="#ffca28" stroke-width="4" transform="rotate(-18 100 100)"/><circle cx="100" cy="100" r="18" fill="#ffea00"/><circle cx="72" cy="86" r="7" fill="#00e5ff"/><circle cx="128" cy="112" r="9" fill="#ff4081"/>`;
  return `<svg viewBox="0 0 200 185">${plate}<g transform="translate(100,140) scale(${scale}) translate(-100,-140)">${dish}</g></svg>`;
}

const FOOD_STAGES = [
  { lv: 1, name: '塩むすび', hp: 10, reward: 15, nextCost: 200 },
  { lv: 2, name: 'ジャンボバーガー', hp: 60, reward: 110, nextCost: 1500 },
  { lv: 3, name: '山盛りチャーシューメン', hp: 350, reward: 800, nextCost: 12000 },
  { lv: 4, name: '特大A5ステーキ', hp: 2200, reward: 6000, nextCost: 100000 },
  { lv: 5, name: '黄金タワーパンケーキ', hp: 15000, reward: 48000, nextCost: 1000000 },
  { lv: 6, name: '伝説の王冠フルコース', hp: 120000, reward: 420000, nextCost: 15000000 },
  { lv: 7, name: '特上寿司桶盛り', hp: 950000, reward: 3800000, nextCost: 180000000 },
  { lv: 8, name: '黄金カツカレーマウンテン', hp: 8000000, reward: 35000000, nextCost: 2200000000 },
  { lv: 9, name: '巨大ローストターキー丸焼き', hp: 70000000, reward: 320000000, nextCost: 30000000000 },
  { lv: 10, name: '竜宮城・豪華海鮮舟盛り', hp: 650000000, reward: 3000000000, nextCost: 450000000000 },
  { lv: 11, name: '天空のドラゴンステーキタワー', hp: 6000000000, reward: 28000000000, nextCost: 7000000000000 },
  { lv: 12, name: '宇宙ビッグバン・フルコース', hp: 60000000000, reward: 300000000000, nextCost: 0 }
];

const SHOP_ITEMS = [
  { id: 'bite', code: '噛力', name: '噛む力（咀嚼パワー）', baseCost: 15, val: 1, count: 0, desc: '一口で食べる量 +1' },
  { id: 'stomach', code: '胃袋', name: '胃袋の最大サイズ', baseCost: 25, val: 50, count: 0, desc: '胃袋の限界容量 +50' },
  { id: 'digest', code: '消化', name: '超速消化酵素', baseCost: 40, val: 5, count: 0, desc: '毎秒の胃袋消化量 +5' },
  { id: 'speed', code: '自動', name: 'オート咀嚼スピード', baseCost: 60, val: 1, count: 0, desc: '毎秒の自動食べる量 +1' },
  { id: 'bite2', code: '剛顎', name: '鋼鉄の顎トレーニング', baseCost: 500, val: 15, count: 0, desc: '一口で食べる量 +15' },
  { id: 'stomach2', code: '拡張', name: 'ブラックホール胃袋拡張', baseCost: 800, val: 600, count: 0, desc: '胃袋の限界容量 +600' },
  { id: 'digest2', code: '代謝', name: '秘伝の漢方消化ドリンク', baseCost: 1200, val: 120, count: 0, desc: '毎秒の胃袋消化量 +120' },
  { id: 'speed2', code: '機械', name: '全自動口元運搬アーム', baseCost: 2000, val: 45, count: 0, desc: '毎秒の自動食べる量 +45' }
];

const GACHA_POOL = [
  { id: 'g1', name: '七味唐辛子', rar: 'N', bonus: 0.10 },
  { id: 'g2', name: '特濃マヨネーズ', rar: 'N', bonus: 0.10 },
  { id: 'g3', name: '漢方の高級胃薬', rar: 'R', bonus: 0.30 },
  { id: 'g4', name: '応援ハムスター', rar: 'R', bonus: 0.30 },
  { id: 'g5', name: '黄金のトリュフ塩', rar: 'SR', bonus: 0.75 },
  { id: 'g6', name: 'フードファイター神', rar: 'UR', bonus: 2.50 }
];

const CHAMP_BOSSES = [
  { name: '町内早食い・カツ丼3杯', hp: 300, reward: 1500 },
  { name: '県大会・メガ盛りカレー5kg', hp: 3500, reward: 20000 },
  { name: '全国大会・100段パンケーキ', hp: 45000, reward: 280000 },
  { name: '世界王者戦・丸焼きドラゴン', hp: 650000, reward: 4500000 },
  { name: '銀河グランプリ・惑星フルコース', hp: 12000000, reward: 80000000 }
];
