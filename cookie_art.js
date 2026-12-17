function getCookieSVG(isGolden = false) {
  const c1 = isGolden ? '#fff59d' : '#e6a15c';
  const c2 = isGolden ? '#fbc02d' : '#c67c3b';
  const c3 = isGolden ? '#f57f17' : '#8d4a1b';
  const chip = isGolden ? '#ff8f00' : '#3e1e0c';
  return `<svg viewBox="0 0 200 200">
    <defs>
      <radialGradient id="ck_${isGolden}" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="${c1}"/><stop offset="68%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/>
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
  </svg>`;
}

const BUILDINGS = [
  { id: 'cursor', name: 'カーソル', icon: '👆', baseCost: 15, baseCps: 0.1, count: 0, lv: 1, desc: '10秒ごとに自動で1回クリック。' },
  { id: 'grandma', name: 'グランマ', icon: '👵', baseCost: 100, baseCps: 1, count: 0, lv: 1, desc: '愛情込めてクッキーを焼く優しいおばあちゃん。' },
  { id: 'farm', name: '農場', icon: '🌾', baseCost: 1100, baseCps: 8, count: 0, lv: 1, desc: 'クッキーの種を育てて収穫（農園ミニゲーム解放）。' },
  { id: 'mine', name: '鉱山', icon: '⛏️', baseCost: 12000, baseCps: 47, count: 0, lv: 1, desc: 'チョコチップと砂糖の鉱脈を採掘します。' },
  { id: 'factory', name: '工場', icon: '🏭', baseCost: 130000, baseCps: 260, count: 0, lv: 1, desc: '巨大ラインで大量生産します。' },
  { id: 'bank', name: '銀行', icon: '🏛️', baseCost: 1400000, baseCps: 1400, count: 0, lv: 1, desc: 'クッキーの利子でクッキーを増やします。' },
  { id: 'temple', name: '神殿', icon: '⛩️', baseCost: 20000000, baseCps: 7800, count: 0, lv: 1, desc: '古代のチョコ神の祝福を受けます。' },
  { id: 'wizard', name: '魔法使いの塔', icon: '🧙', baseCost: 330000000, baseCps: 44000, count: 0, lv: 1, desc: '魔法の呪文でクッキーを召喚します。' },
  { id: 'ship', name: '宇宙船', icon: '🚀', baseCost: 5100000000, baseCps: 260000, count: 0, lv: 1, desc: 'クッキー惑星から新鮮なクッキーを輸送。' },
  { id: 'alchemy', name: '錬金術ラボ', icon: '⚗️', baseCost: 75000000000, baseCps: 1600000, count: 0, lv: 1, desc: '黄金をクッキーへと錬成します。' },
  { id: 'portal', name: 'ポータル', icon: '🌀', baseCost: 1000000000000, baseCps: 10000000, count: 0, lv: 1, desc: '異次元のクッキーバースへの扉を開きます。' },
  { id: 'time', name: 'タイムマシン', icon: '⏳', baseCost: 14000000000000, baseCps: 65000000, count: 0, lv: 1, desc: '過去の食べられたクッキーを取り戻します。' }
];
const UPGRADES = [
  { id: 'u_c1', name: '強化人差し指', icon: '👆', cost: 100, target: 'cursor', mult: 2, req: 1, desc: 'クリックとカーソル効率2倍' },
  { id: 'u_c2', name: '手根管防止クリーム', icon: '🧴', cost: 500, target: 'cursor', mult: 2, req: 5, desc: 'クリックとカーソル効率2倍' },
  { id: 'u_g1', name: '特製の麺棒', icon: '🥖', cost: 1000, target: 'grandma', mult: 2, req: 1, desc: 'グランマ効率2倍' },
  { id: 'u_g2', name: '潤滑剤入り義歯', icon: '🦷', cost: 5000, target: 'grandma', mult: 2, req: 5, desc: 'グランマ効率2倍' },
  { id: 'u_f1', name: '格安のクワ', icon: '🌾', cost: 11000, target: 'farm', mult: 2, req: 1, desc: '農場効率2倍' },
  { id: 'u_f2', name: '遺伝子組換え小麦', icon: '🌱', cost: 55000, target: 'farm', mult: 2, req: 10, desc: '農場効率2倍' },
  { id: 'u_m1', name: '糖分たっぷりガス', icon: '⛏️', cost: 120000, target: 'mine', mult: 2, req: 1, desc: '鉱山効率2倍' },
  { id: 'u_fa1', name: '頑丈なベルトコンベア', icon: '🏭', cost: 1300000, target: 'factory', mult: 2, req: 1, desc: '工場効率2倍' },
  { id: 'u_apoc1', name: 'ビンゴセンター＆研究施設', icon: '🔬', cost: 2500000, target: 'grandma', mult: 2, req: 15, desc: 'グランマ効率2倍＆禁断の研究を解放' },
  { id: 'u_apoc2', name: 'ワンマインド（集合意識）', icon: '👁️', cost: 16000000, target: 'grandma', mult: 3, req: 20, desc: '⚠️ グランマポカリプス発生！リンクラー出現＆グランマ3倍' },
  { id: 'u_pledge', name: 'エルダーの誓約（一時鎮静）', icon: '🕊️', cost: 50000000, target: 'global', mult: 1.1, req: 1, desc: 'グランマたちの怒りを鎮め、全生産+10%' },
  { id: 'u_b1', name: '高利回りチョコ預金', icon: '🏛️', cost: 14000000, target: 'bank', mult: 2, req: 1, desc: '銀行効率2倍' },
  { id: 'u_t1', name: '黄金のクッキー像', icon: '⛩️', cost: 200000000, target: 'temple', mult: 2, req: 1, desc: '神殿効率2倍' },
  { id: 'u_w1', name: '尖った魔法の帽子', icon: '🧙', cost: 3300000000, target: 'wizard', mult: 2, req: 1, desc: '魔法使いの塔効率2倍' },
  { id: 'u_s1', name: 'ワープエンジン', icon: '🚀', cost: 51000000000, target: 'ship', mult: 2, req: 1, desc: '宇宙船効率2倍' },
  { id: 'u_a1', name: '賢者のクッキー石', icon: '⚗️', cost: 750000000000, target: 'alchemy', mult: 2, req: 1, desc: '錬金術ラボ効率2倍' }
];

const HEAVENLY_SKILLS = [
  { id: 'h_legacy', name: '天界の遺産', cost: 1, req: null, desc: '転生後の全生産力 +25% ＆ 初期クッキー1,000枚支給' },
  { id: 'h_twin', name: '双子の門', cost: 5, req: 'h_legacy', desc: 'グランマと農場の生産効率が永続で 2倍' },
  { id: 'h_golden', name: '黄金の四つ葉', cost: 15, req: 'h_legacy', desc: 'ゴールデンクッキーの出現率 2倍 ＆ 効果時間 +30%' },
  { id: 'h_synergy', name: '天界のシナジー', cost: 40, req: 'h_twin', desc: '所持している施設総数に応じて全CpSが大幅上昇' },
  { id: 'h_dragon', name: '竜の卵（クラムブロール）', cost: 25, req: 'h_golden', desc: 'クッキードラゴンのオーラ効果を 2倍 に強化' },
  { id: 'h_sugar', name: '甘い天啓', cost: 100, req: 'h_synergy', desc: '砂糖玉（シュガーランプ）の成長速度 2倍' }
];

const SEEDS = [
  { id: 'wheat', name: 'ベーカー小麦', icon: '🌾', cost: 500, growSec: 15, rewardMult: 60, desc: '15秒で育ち、60秒分のCpSを収穫' },
  { id: 'thumb', name: 'サムコーン', icon: '🌽', cost: 5000, growSec: 25, rewardMult: 150, desc: '25秒で育ち、150秒分のCpSを収穫' },
  { id: 'clover', name: 'ゴールデンクローバー', icon: '🍀', cost: 50000, growSec: 40, rewardMult: 400, desc: '40秒で育ち、400秒分のCpS＋フィーバー発動' }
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
  '👁️ グランマたちが一斉にこちらを見つめている……「もっと焼くのだ……」',
  '👁️ ニュース速報：世界中のクッキー生地が脈動を始めました！',
  '👁️ 「私たちはひとつ。グランマは永遠なり。」'
];

function getBldCount(s, id) {
  const b = s.blds.find(x => x.id === id);
  return b ? b.count : 0;
}
