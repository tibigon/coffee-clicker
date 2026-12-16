// 本物の料理らしい立体グラデーション・照り・具材を描き込んだSVGイラスト生成
function getDeliciousFoodSVG(lv, ratio) {
  const eatX = 32 + Math.max(0.05, Math.min(1, ratio)) * 145;
  const clip = `<clipPath id="biteMask"><path d="M0,0 L${eatX},0 Q${eatX - 14},30 ${eatX},60 Q${eatX - 16},95 ${eatX},130 Q${eatX - 12},165 ${eatX},200 L0,200 Z"/></clipPath>`;

  const defs = `<defs>
    ${clip}
    <radialGradient id="plateGrad" cx="50%" cy="45%" r="50%"><stop offset="0%" stop-color="#ffffff"/><stop offset="80%" stop-color="#f5ebe0"/><stop offset="100%" stop-color="#d5bdaf"/></radialGradient>
    <linearGradient id="bunGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f4a261"/><stop offset="60%" stop-color="#e76f51"/><stop offset="100%" stop-color="#bc472b"/></linearGradient>
    <linearGradient id="meatGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7f2b14"/><stop offset="50%" stop-color="#581808"/><stop offset="100%" stop-color="#330b02"/></linearGradient>
    <linearGradient id="cheeseGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd166"/><stop offset="100%" stop-color="#f4a261"/></linearGradient>
    <radialGradient id="glazeGrad" cx="40%" cy="35%" r="60%"><stop offset="0%" stop-color="#ff9f1c"/><stop offset="70%" stop-color="#bf360c"/><stop offset="100%" stop-color="#6d1b00"/></radialGradient>
  </defs>`;

  const plate = `<ellipse cx="105" cy="158" rx="92" ry="24" fill="url(#plateGrad)" stroke="#c8b6a6" stroke-width="2.5"/><ellipse cx="105" cy="155" rx="68" ry="15" fill="none" stroke="#e6ccb2" stroke-width="1.5"/>`;
  let food = '';
  const type = ((lv - 1) % 8) + 1;

  if (type === 1) {
    food = `<path d="M46 135 Q105 152 164 135 L158 148 Q105 162 52 148 Z" fill="url(#bunGrad)"/><rect x="42" y="116" width="126" height="20" rx="10" fill="url(#meatGrad)"/><path d="M44 116 L166 116 L142 132 L105 120 L68 132 Z" fill="url(#cheeseGrad)"/><path d="M42 108 Q65 118 85 108 Q105 118 125 108 Q145 118 168 108" stroke="#52b788" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="48" y="98" width="114" height="8" rx="4" fill="#e63946"/><path d="M45 98 Q45 42 105 42 Q165 42 165 98 Z" fill="url(#bunGrad)"/><path d="M62 62 Q105 46 148 62" stroke="#fff3b0" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.5"/><ellipse cx="82" cy="66" rx="4" ry="2" fill="#fff8e1"/><ellipse cx="108" cy="58" rx="4" ry="2" fill="#fff8e1"/><ellipse cx="130" cy="68" rx="4" ry="2" fill="#fff8e1"/>`;
  } else if (type === 2) {
    food = `<ellipse cx="105" cy="118" rx="76" ry="38" fill="#e09f3e" stroke="#bc6c25" stroke-width="3"/><ellipse cx="105" cy="115" rx="66" ry="31" fill="url(#cheeseGrad)"/><ellipse cx="82" cy="108" rx="11" ry="6" fill="#9e2a2b"/><ellipse cx="126" cy="106" rx="11" ry="6" fill="#9e2a2b"/><ellipse cx="105" cy="126" rx="12" ry="6" fill="#9e2a2b"/><ellipse cx="72" cy="124" rx="9" ry="5" fill="#9e2a2b"/><ellipse cx="134" cy="123" rx="9" ry="5" fill="#9e2a2b"/><circle cx="98" cy="102" r="4" fill="#386641"/><circle cx="116" cy="118" r="4" fill="#386641"/>`;
  } else if (type === 3) {
    food = `<path d="M38 96 Q42 158 105 158 Q168 158 172 96 Z" fill="#9e2a2b" stroke="#540b0e" stroke-width="2.5"/><ellipse cx="105" cy="96" rx="67" ry="18" fill="#f4a261"/><path d="M55 96 Q75 82 95 96 Q115 82 135 96 Q148 86 156 96" stroke="#ffe169" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="76" cy="88" rx="18" ry="11" fill="#d4a373" stroke="#7f4f24" stroke-width="2.5"/><ellipse cx="130" cy="86" rx="15" ry="10" fill="#ffffff" stroke="#ffb703" stroke-width="2"/><ellipse cx="130" cy="86" rx="7" ry="5" fill="#fb8500"/><rect x="96" y="72" width="16" height="14" rx="2" fill="#2b2d42"/>`;
  } else if (type === 4) {
    food = `<path d="M42 115 Q38 78 100 76 Q168 74 168 118 Q162 148 100 146 Q45 145 42 115 Z" fill="url(#meatGrad)" stroke="#330b02" stroke-width="2.5"/><path d="M62 86 L86 136 M90 84 L114 138 M118 85 L142 135" stroke="#240701" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="105" cy="106" rx="14" ry="8" fill="#fff3b0" stroke="#e09f3e" stroke-width="1.5"/><circle cx="144" cy="132" r="11" fill="#386641"/><circle cx="64" cy="134" r="9" fill="#e63946"/>`;
  } else if (type === 5) {
    food = `<ellipse cx="105" cy="115" rx="58" ry="34" fill="url(#glazeGrad)" stroke="#6d1b00" stroke-width="2"/><path d="M52 126 L28 108 M158 126 L182 108" stroke="#fff8e1" stroke-width="10" stroke-linecap="round"/><path d="M72 94 Q105 82 138 94" stroke="#ffd166" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.6"/><circle cx="52" cy="136" r="10" fill="#52b788"/><circle cx="158" cy="136" r="10" fill="#e63946"/>`;
  } else if (type === 6) {
    food = `<rect x="44" y="108" width="122" height="32" rx="6" fill="#d4a373" stroke="#7f4f24" stroke-width="2.5"/><g transform="translate(56,94)"><rect x="0" y="10" width="28" height="12" rx="4" fill="#fff"/><path d="M-2 10 Q14 0 30 10 Z" fill="#d62828"/></g><g transform="translate(91,94)"><rect x="0" y="10" width="28" height="12" rx="4" fill="#fff"/><path d="M-2 10 Q14 0 30 10 Z" fill="#f77f00"/></g><g transform="translate(126,94)"><rect x="0" y="10" width="28" height="12" rx="4" fill="#fff"/><path d="M-2 10 Q14 0 30 10 Z" fill="#fcbf49"/></g>`;
  } else if (type === 7) {
    food = `<rect x="48" y="118" width="114" height="24" rx="4" fill="#fff8e1" stroke="#e6ccb2" stroke-width="2"/><rect x="48" y="128" width="114" height="5" fill="#e63946"/><rect x="60" y="92" width="90" height="26" rx="4" fill="#fff8e1" stroke="#e6ccb2" stroke-width="2"/><rect x="60" y="103" width="90" height="5" fill="#e63946"/><path d="M95 92 Q105 64 115 92 Z" fill="#d62828"/><path d="M75 92 Q83 72 91 92 Z" fill="#d62828"/><path d="M119 92 Q127 72 135 92 Z" fill="#d62828"/>`;
  } else {
    food = `<path d="M44 142 Q105 62 166 142 Z" fill="url(#cheeseGrad)" stroke="#e65100" stroke-width="3"/><polygon points="72,68 86,44 105,62 124,44 138,68" fill="#ffd166" stroke="#d97724" stroke-width="2.5"/><circle cx="105" cy="94" r="14" fill="#d62828"/><circle cx="76" cy="124" r="11" fill="#52b788"/><circle cx="134" cy="124" r="11" fill="#4cc9f0"/>`;
  }

  return `<svg viewBox="0 0 210 190">${defs}${plate}<g clip-path="url(#biteMask)">${food}</g></svg>`;
}

const DISH_LIST = [
  { lv: 1, name: '特製ベーコンチーズバーガー', hp: 20, reward: 25, nextCost: 250 },
  { lv: 2, name: 'とろ〜りペパロニピザホール', hp: 120, reward: 180, nextCost: 1800 },
  { lv: 3, name: '濃厚チャーシュー味玉ラーメン', hp: 750, reward: 1300, nextCost: 14000 },
  { lv: 4, name: '霜降りA5サーロインステーキ', hp: 4800, reward: 9500, nextCost: 110000 },
  { lv: 5, name: '黄金のローストチキン丸焼き', hp: 32000, reward: 72000, nextCost: 900000 },
  { lv: 6, name: '特上本マグロ＆大トロ寿司盛り', hp: 220000, reward: 550000, nextCost: 7500000 },
  { lv: 7, name: '豪華苺たっぷり3段ショートケーキ', hp: 1600000, reward: 4500000, nextCost: 65000000 },
  { lv: 8, name: '伝説の黄金王冠フルコース', hp: 12000000, reward: 38000000, nextCost: 600000000 },
  { lv: 9, name: '超巨大ダブルチーズバーガー塔', hp: 95000000, reward: 320000000, nextCost: 5500000000 },
  { lv: 10, name: '宇宙美食神アルティメット晩餐', hp: 800000000, reward: 2800000000, nextCost: 0 }
];

const UPGRADES = [
  { id: 'u1', name: '鋼鉄の奥歯', cost: 150, type: 'bite', mult: 2, desc: '一口の噛む力 2倍' },
  { id: 'u2', name: '特濃消化酵素', cost: 600, type: 'digest', mult: 2, desc: '胃袋の消化速度 2倍' },
  { id: 'u3', name: '大食い呼吸法', cost: 2500, type: 'auto', mult: 2, desc: '自動爆食スピード 2倍' },
  { id: 'u4', name: '黄金の胃袋拡張', cost: 12000, type: 'stomach', mult: 2, desc: '胃袋の限界容量 2倍' },
  { id: 'u5', name: '味変スパイス秘伝', cost: 60000, type: 'global', mult: 2, desc: '全効率＆獲得賞金 2倍' },
  { id: 'u6', name: 'フードファイトの極意', cost: 350000, type: 'global', mult: 3, desc: '全効率＆獲得賞金 3倍' }
];

const FACILITIES = [
  { id: 'f_bite', tag: '噛力', name: '咀嚼筋トレーニング', baseCost: 15, val: 2, count: 0, desc: '一口で食べる量 +2g' },
  { id: 'f_mouth', tag: '口腔', name: '頬張りキャパシティ拡張', baseCost: 30, val: 15, count: 0, desc: '一度に口に入る量 +15g' },
  { id: 'f_stomach', tag: '胃袋', name: '無限胃袋ストレッチ', baseCost: 50, val: 80, count: 0, desc: '胃袋の限界容量 +80g' },
  { id: 'f_digest', tag: '消化', name: '超代謝ドリンク補給', baseCost: 80, val: 12, count: 0, desc: '毎秒の胃袋消化 +12g' },
  { id: 'f_auto1', tag: '助手', name: 'わんこそば給仕スタッフ', baseCost: 120, val: 5, count: 0, desc: '毎秒の自動爆食 +5g' },
  { id: 'f_auto2', tag: '機械', name: '全自動口元運搬アーム', baseCost: 850, val: 40, count: 0, desc: '毎秒の自動爆食 +40g' },
  { id: 'f_auto3', tag: '厨房', name: '24時間稼働メガキッチン', baseCost: 6500, val: 320, count: 0, desc: '毎秒の自動爆食 +320g' },
  { id: 'f_auto4', tag: '異次元', name: 'ブラックホール胃袋転送', baseCost: 55000, val: 2800, count: 0, desc: '毎秒の自動爆食 +2,800g' }
];

const GACHA_ITEMS = [
  { id: 'g1', name: '七味唐辛子', rar: 'N', bonus: 0.15 },
  { id: 'g2', name: '特濃マヨネーズ', rar: 'N', bonus: 0.15 },
  { id: 'g3', name: '漢方の高級胃薬', rar: 'R', bonus: 0.40 },
  { id: 'g4', name: '応援ハムスター', rar: 'R', bonus: 0.40 },
  { id: 'g5', name: '黄金のトリュフ塩', rar: 'SR', bonus: 1.00 },
  { id: 'g6', name: 'フードファイター神', rar: 'UR', bonus: 3.00 }
];
