// ファイターキャラクターSVG（口開閉・満腹表情対応）
function getFighterSVG(isOpen, isFull) {
  const faceColor = isFull ? '#ef9a9a' : '#ffcc80';
  const mouth = isFull
    ? `<path d="M82 82 Q100 72 118 82" stroke="#5d4037" stroke-width="4" fill="none" stroke-linecap="round"/>`
    : isOpen
      ? `<ellipse cx="100" cy="80" rx="18" ry="15" fill="#b71c1c"/><path d="M88 86 Q100 94 112 86" fill="#ff8a80"/>`
      : `<path d="M84 78 Q100 88 116 78" stroke="#5d4037" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const eyes = isFull
    ? `<path d="M72 56 L84 62 M84 56 L72 62 M116 56 L128 62 M128 56 L116 62" stroke="#3e2723" stroke-width="3"/>`
    : `<circle cx="78" cy="58" r="5" fill="#3e2723"/><circle cx="122" cy="58" r="5" fill="#3e2723"/>`;
  return `<svg viewBox="0 0 200 160">
    <path d="M45 155 Q45 110 100 110 Q155 110 155 155 Z" fill="#d84315"/>
    <circle cx="100" cy="65" r="44" fill="${faceColor}" stroke="#e65100" stroke-width="2"/>
    <path d="M56 52 Q100 18 144 52 L140 34 Q100 10 60 34 Z" fill="#3e2723"/>
    <rect x="55" y="42" width="90" height="10" rx="4" fill="#fff" stroke="#d32f2f" stroke-width="2"/>
    ${eyes}${mouth}
  </svg>`;
}

// カスタムSVG料理イラスト
function getFoodSVG(lv, ratio) {
  const plate = `<ellipse cx="100" cy="148" rx="84" ry="22" fill="#fff" stroke="#d7ccc8" stroke-width="3"/><ellipse cx="100" cy="146" rx="62" ry="14" fill="none" stroke="#efebe9" stroke-width="2"/>`;
  const scale = Math.max(0.35, 0.35 + ratio * 0.65);
  let dish = '';
  if (lv === 1) {
    dish = `<path d="M100 50 L150 140 Q100 152 50 140 Z" fill="#fafafa" stroke="#e0e0e0" stroke-width="2"/><path d="M80 105 L120 105 L124 144 Q100 150 76 144 Z" fill="#212121"/>`;
  } else if (lv === 2) {
    dish = `<rect x="48" y="114" width="104" height="16" rx="8" fill="#5d2906"/><path d="M48 106 Q100 116 152 106" stroke="#66bb6a" stroke-width="8" fill="none"/><path d="M50 102 Q50 54 100 54 Q150 54 150 102 Z" fill="#e6a15c"/>`;
  } else if (lv === 3) {
    dish = `<path d="M44 95 Q47 148 100 148 Q153 148 156 95 Z" fill="#d32f2f"/><ellipse cx="100" cy="95" rx="56" ry="15" fill="#ffb74d"/><circle cx="76" cy="88" r="13" fill="#d7ccc8"/><circle cx="122" cy="86" r="11" fill="#fff"/>`;
  } else if (lv === 4) {
    dish = `<path d="M46 110 Q42 80 95 78 Q154 75 154 115 Q148 140 95 138 Z" fill="#6d2113"/><circle cx="100" cy="105" r="10" fill="#fff59d"/>`;
  } else if (lv === 5) {
    dish = `<ellipse cx="100" cy="132" rx="50" ry="13" fill="#d9822b"/><ellipse cx="100" cy="114" rx="48" ry="13" fill="#e69138"/><ellipse cx="100" cy="96" rx="46" ry="13" fill="#f6b26b"/><rect x="90" y="80" width="20" height="9" fill="#fff176"/>`;
  } else {
    dish = `<path d="M46 134 Q100 60 154 134 Z" fill="#ffd54f" stroke="#ff8f00" stroke-width="3"/><circle cx="100" cy="88" r="13" fill="#e53935"/><polygon points="68,66 82,46 100,62 118,46 132,66" fill="#ffb300"/>`;
  }
  return `<svg viewBox="0 0 200 185">${plate}<g transform="translate(100,140) scale(${scale}) translate(-100,-140)">${dish}</g></svg>`;
}

const FOOD_STAGES = [
  { lv: 1, name: '塩むすび', hp: 10, reward: 15, nextCost: 200 },
  { lv: 2, name: 'ジャンボバーガー', hp: 60, reward: 110, nextCost: 1500 },
  { lv: 3, name: '山盛りチャーシューメン', hp: 350, reward: 800, nextCost: 12000 },
  { lv: 4, name: '特大A5ステーキ', hp: 2200, reward: 6000, nextCost: 100000 },
  { lv: 5, name: '黄金タワーパンケーキ', hp: 15000, reward: 48000, nextCost: 1000000 },
  { lv: 6, name: '伝説の王冠フルコース', hp: 120000, reward: 420000, nextCost: 15000000 }
];

// 本家フードファイタークリッカー風の4大ステータス育成
const SHOP_ITEMS = [
  { id: 'bite', code: '噛力', name: '噛む力（咀嚼パワー）', baseCost: 15, val: 1, count: 0, desc: '一口で食べる量 +1' },
  { id: 'stomach', code: '胃袋', name: '胃袋の最大サイズ', baseCost: 25, val: 50, count: 0, desc: '胃袋の限界容量 +50' },
  { id: 'digest', code: '消化', name: '超速消化酵素', baseCost: 40, val: 5, count: 0, desc: '毎秒の胃袋消化量 +5' },
  { id: 'speed', code: '自動', name: 'オート咀嚼スピード', baseCost: 60, val: 1, count: 0, desc: '毎秒の自動食べる量 +1' }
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
  { name: '世界王者戦・丸焼きドラゴン', hp: 650000, reward: 4500000 }
];
