// カスタムSVG料理イラスト生成関数（絵文字なし・本格ベクターイラスト）
function getFoodSVG(lv) {
  const plate = `<ellipse cx="100" cy="150" rx="86" ry="24" fill="#fff" stroke="#d7ccc8" stroke-width="3"/><ellipse cx="100" cy="148" rx="64" ry="15" fill="none" stroke="#efebe9" stroke-width="2"/>`;
  if (lv === 1) { // 塩むすび
    return `<svg viewBox="0 0 200 200">${plate}<path d="M100 48 L152 142 Q100 155 48 142 Z" fill="#fafafa" stroke="#e0e0e0" stroke-width="2"/><path d="M78 105 L122 105 L126 146 Q100 152 74 146 Z" fill="#212121"/></svg>`;
  } else if (lv === 2) { // ジャンボハンバーガー
    return `<svg viewBox="0 0 200 200">${plate}<path d="M50 130 Q100 148 150 130 L145 142 Q100 155 55 142 Z" fill="#e6a15c"/><rect x="46" y="114" width="108" height="16" rx="8" fill="#5d2906"/><polygon points="48,114 152,114 135,126 65,114" fill="#ffca28"/><path d="M46 105 Q100 115 154 105" stroke="#66bb6a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M48 102 Q48 52 100 52 Q152 52 152 102 Z" fill="#e6a15c"/><ellipse cx="85" cy="70" rx="4" ry="2" fill="#fff8e1"/><ellipse cx="115" cy="68" rx="4" ry="2" fill="#fff8e1"/><ellipse cx="100" cy="82" rx="4" ry="2" fill="#fff8e1"/></svg>`;
  } else if (lv === 3) { // 山盛りチャーシューメン
    return `<svg viewBox="0 0 200 200">${plate}<path d="M42 95 Q45 152 100 152 Q155 152 158 95 Z" fill="#d32f2f" stroke="#b71c1c" stroke-width="2"/><ellipse cx="100" cy="95" rx="58" ry="16" fill="#ffb74d"/><path d="M60 95 Q80 75 100 95 Q120 75 140 95" stroke="#fff176" stroke-width="6" fill="none"/><circle cx="75" cy="88" r="14" fill="#d7ccc8" stroke="#8d6e63" stroke-width="3"/><circle cx="122" cy="85" r="12" fill="#fff" stroke="#ffb300" stroke-width="2"/><circle cx="122" cy="85" r="6" fill="#ff8f00"/></svg>`;
  } else if (lv === 4) { // 特大A5サーロインステーキ
    return `<svg viewBox="0 0 200 200">${plate}<path d="M45 110 Q40 80 95 78 Q155 75 155 115 Q150 142 95 140 Q48 140 45 110 Z" fill="#6d2113" stroke="#4e160c" stroke-width="3"/><path d="M65 88 L85 130 M90 85 L110 132 M115 86 L135 128" stroke="#3e0e06" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="105" r="10" fill="#fff59d"/><circle cx="135" cy="128" r="9" fill="#43a047"/></svg>`;
  } else if (lv === 5) { // 黄金タワーパンケーキ
    return `<svg viewBox="0 0 200 200">${plate}<ellipse cx="100" cy="134" rx="52" ry="14" fill="#d9822b"/><ellipse cx="100" cy="118" rx="50" ry="14" fill="#e69138"/><ellipse cx="100" cy="102" rx="48" ry="14" fill="#f0a04b"/><ellipse cx="100" cy="86" rx="46" ry="14" fill="#f6b26b"/><path d="M65 86 Q100 98 135 86 Q128 115 120 105 Q100 125 85 102 Z" fill="#8d4004"/><rect x="90" y="72" width="20" height="10" rx="2" fill="#fff176"/></svg>`;
  } else { // Lv.6以上: 伝説の黄金王冠フルコース
    return `<svg viewBox="0 0 200 200">${plate}<path d="M45 135 Q100 60 155 135 Z" fill="#ffd54f" stroke="#ff8f00" stroke-width="3"/><circle cx="100" cy="88" r="14" fill="#e53935"/><polygon points="65,65 80,45 100,62 120,45 135,65" fill="#ffb300" stroke="#ff6f00" stroke-width="2"/><circle cx="100" cy="120" r="10" fill="#fff"/><circle cx="75" cy="126" r="8" fill="#43a047"/><circle cx="125" cy="126" r="8" fill="#8e24aa"/></svg>`;
  }
}

const FOOD_STAGES = [
  { lv: 1, name: '塩むすび', mult: 1, cost: 200 },
  { lv: 2, name: 'ジャンボハンバーガー', mult: 3, cost: 1500 },
  { lv: 3, name: '山盛りチャーシューメン', mult: 10, cost: 12000 },
  { lv: 4, name: '特大A5サーロインステーキ', mult: 35, cost: 100000 },
  { lv: 5, name: '黄金タワーパンケーキ', mult: 120, cost: 1000000 },
  { lv: 6, name: '伝説の黄金王冠フルコース', mult: 500, cost: 15000000 },
  { lv: 7, name: '銀河系ビッグバン丼', mult: 2500, cost: 250000000 }
];

const SHOP_ITEMS = [
  { id: 'jaw', code: 'JAW', name: '鋼鉄のアゴ鍛錬', baseCost: 15, cps: 0.5, count: 0, desc: '咀嚼スピード大幅アップ' },
  { id: 'water', code: 'H2O', name: '高速水流し込み', baseCost: 100, cps: 4, count: 0, desc: '水で喉に流し込む秘技' },
  { id: 'stomach', code: 'CAP', name: '無限胃袋ストレッチ', baseCost: 500, cps: 18, count: 0, desc: '胃袋容量＋自動消化アップ' },
  { id: 'spice', code: 'HOT', name: '味変スパイス職人', baseCost: 2500, cps: 85, count: 0, desc: '飽きずに無限に食べられる' },
  { id: 'robot', code: 'BOT', name: '全自動口元運搬アーム', baseCost: 12000, cps: 400, count: 0, desc: '休むことなく口へ運ぶ' },
  { id: 'blackhole', code: 'BH', name: 'ブラックホール胃袋', baseCost: 75000, cps: 2200, count: 0, desc: 'すべてを吸い込む異次元の胃' }
];

const GACHA_POOL = [
  { id: 'g1', name: '七味唐辛子', rar: 'N', bonus: 0.08 },
  { id: 'g2', name: '特濃マヨネーズ', rar: 'N', bonus: 0.08 },
  { id: 'g3', name: '漢方の高級胃薬', rar: 'R', bonus: 0.25 },
  { id: 'g4', name: '応援ハムスター', rar: 'R', bonus: 0.25 },
  { id: 'g5', name: '黄金のトリュフ塩', rar: 'SR', bonus: 0.60 },
  { id: 'g6', name: 'フードファイター神', rar: 'UR', bonus: 2.00 }
];

const CHAMP_BOSSES = [
  { name: '町内早食い大会・カツ丼3杯', hp: 500, reward: 2000 },
  { name: '県大会・メガ盛りカレー5kg', hp: 5000, reward: 25000 },
  { name: '全国選手権・100段パンケーキ', hp: 60000, reward: 300000 },
  { name: '世界王者決定戦・丸焼きドラゴン', hp: 800000, reward: 5000000 },
  { name: '宇宙グランプリ・惑星サイズ寿司', hp: 15000000, reward: 100000000 }
];
