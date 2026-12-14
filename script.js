const INITIAL_UPGRADES = [
  { id: 'drip', name: 'ハンドドリップ', icon: '🫖', baseCost: 15, cps: 0.5, count: 0, mult: 1, desc: '丁寧に1杯ずつ抽出' },
  { id: 'grinder', name: '電動ミル', icon: '⚙️', baseCost: 100, cps: 3, count: 0, mult: 1, desc: '豆を素早く挽く' },
  { id: 'barista', name: '新人バリスタ', icon: '🧑‍🍳', baseCost: 500, cps: 12, count: 0, mult: 1, desc: '笑顔でコーヒーを提供' },
  { id: 'espresso', name: 'エスプレッソマシン', icon: '🤖', baseCost: 2000, cps: 45, count: 0, mult: 1, desc: '本格クレマを高速抽出' },
  { id: 'roastery', name: '自家焙煎所', icon: '🔥', baseCost: 10000, cps: 200, count: 0, mult: 1, desc: '香ばしい豆を大量生産' },
  { id: 'chain', name: '全国チェーン展開', icon: '🏢', baseCost: 50000, cps: 1000, count: 0, mult: 1, desc: '世界中にカフェを出店' },
  { id: 'satellite', name: '軌道上カフェ衛星', icon: '🛰️', baseCost: 300000, cps: 6500, count: 0, mult: 1, desc: '無重力で究極の抽出' },
  { id: 'dimension', name: '異次元コーヒー炉', icon: '🌌', baseCost: 2000000, cps: 45000, count: 0, mult: 1, desc: '別宇宙から無限に抽出' }
];

const INITIAL_RESEARCH = [
  { id: 'r_click1', name: 'こだわりの豆', icon: '🫘', cost: 100, type: 'click', mult: 2, bought: false, desc: 'クリック生産量 2倍' },
  { id: 'r_drip1', name: '黄金比レシピ', icon: '📜', cost: 300, type: 'upgrade', target: 'drip', mult: 2, bought: false, desc: 'ハンドドリップ効率 2倍' },
  { id: 'r_click2', name: 'バリスタの極意', icon: '✨', cost: 1500, type: 'click', mult: 2, bought: false, desc: 'クリック生産量 2倍' },
  { id: 'r_barista1', name: 'ラテアート研修', icon: '🎨', cost: 5000, type: 'upgrade', target: 'barista', mult: 2, bought: false, desc: 'バリスタ効率 2倍' },
  { id: 'r_espresso1', name: '高圧スチーム', icon: '💨', cost: 20000, type: 'upgrade', target: 'espresso', mult: 2, bought: false, desc: 'エスプレッソ効率 2倍' },
  { id: 'r_all1', name: '伝説のブレンド', icon: '👑', cost: 100000, type: 'global', mult: 1.5, bought: false, desc: '全生産効率 1.5倍' },
  { id: 'r_click3', name: '神速ハンドドリップ', icon: '⚡', cost: 500000, type: 'click', mult: 3, bought: false, desc: 'クリック生産量 3倍' },
  { id: 'r_all2', name: '宇宙規格コーヒー豆', icon: '🌠', cost: 2500000, type: 'global', mult: 2, bought: false, desc: '全生産効率 2倍' }
];

const ACHIEVEMENTS = [
  { id: 'a_1', name: '最初の一杯', desc: 'コーヒーを1杯淹れる', check: s => s.totalEarned >= 1 },
  { id: 'a_100', name: '街の小さなカフェ', desc: '累計100杯生産', check: s => s.totalEarned >= 100 },
  { id: 'a_10k', name: '行列のできる人気店', desc: '累計1万杯生産', check: s => s.totalEarned >= 10000 },
  { id: 'a_1m', name: 'カフェ王への道', desc: '累計100万杯生産', check: s => s.totalEarned >= 1000000 },
  { id: 'a_100m', name: '地球規模のコーヒー帝国', desc: '累計1億杯生産', check: s => s.totalEarned >= 100000000 },
  { id: 'a_click100', name: '腱鞘炎の予感', desc: '手動で100回クリック', check: s => s.totalClicks >= 100 },
  { id: 'a_barista10', name: '活気ある職場', desc: '新人バリスタを10人雇用', check: s => (s.upgrades.find(u => u.id === 'barista')?.count || 0) >= 10 },
  { id: 'a_prestige1', name: '新たなる伝説', desc: '初めて転生を行う', check: s => s.prestigePoints >= 1 }
];

const NEWS_LIST = [
  '📰 地元の常連客が「ここのコーヒーがないと朝が始まらない」と絶賛しています。',
  '📰 コーヒーの香りに誘われて、近所の猫たちが店先に集まっています。',
  '📰 グルメ雑誌の「今行くべきカフェ特集」でトップページに掲載されました！',
  '📰 科学者たちが「コーヒーには宇宙の真理が詰まっている」と発表しました。',
  '📰 隣町のカフェがあなたの店のレシピを偵察しに来ているようです…。',
  '📰 国際宇宙ステーションの飛行士から大量のデリバリー注文が入りました！'
];

let gameState = {
  coffees: 0,
  totalEarned: 0,
  totalClicks: 0,
  baseClickPower: 1,
  globalMult: 1,
  prestigePoints: 0,
  unlockedAchievements: [],
  upgrades: JSON.parse(JSON.stringify(INITIAL_UPGRADES)),
  research: JSON.parse(JSON.stringify(INITIAL_RESEARCH))
};

let buyMultiplier = 1;
let feverMult = 1;
let feverTimer = 0;

// 日本語単位フォーマット（万・億・兆・京）
function formatNum(num) {
  if (num < 10000) return Math.floor(num).toLocaleString();
  const units = ['', '万', '億', '兆', '京', '垓'];
  const tier = Math.floor(Math.log10(num) / 4);
  if (tier >= units.length) return num.toExponential(2);
  const scale = Math.pow(10, tier * 4);
  const scaled = num / scale;
  return scaled.toFixed(2) + units[tier];
}

// 効果音
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  const now = audioCtx.currentTime;

  if (type === 'click') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.06);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);
    osc.start(); osc.stop(now + 0.06);
  } else if (type === 'buy') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(660, now + 0.08);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
    osc.start(); osc.stop(now + 0.18);
  } else if (type === 'golden') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.setValueAtTime(880, now + 0.1);
    osc.frequency.setValueAtTime(1174.66, now + 0.2);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
    osc.start(); osc.stop(now + 0.45);
  }
}

function getTotalMultiplier() {
  const prestigeMult = 1 + (gameState.prestigePoints * 0.1);
  const achieveMult = 1 + (gameState.unlockedAchievements.length * 0.02);
  return gameState.globalMult * prestigeMult * achieveMult * feverMult;
}

function getClickPower() {
  return Math.max(1, Math.floor(gameState.baseClickPower * getTotalMultiplier()));
}

function getTotalCPS() {
  const rawCps = gameState.upgrades.reduce((sum, item) => sum + (item.cps * item.mult * item.count), 0);
  return rawCps * getTotalMultiplier();
}

// まとめ買いコスト計算
function getBulkCost(item, amount) {
  let total = 0;
  for (let i = 0; i < amount; i++) {
    total += Math.floor(item.baseCost * Math.pow(1.15, item.count + i));
  }
  return total;
}

function updateRank() {
  const t = gameState.totalEarned;
  let rank = '見習いバリスタの屋台';
  let icon = '☕';
  if (t >= 100000000) { rank = '🌌 宇宙コーヒー神殿'; icon = '🏆'; }
  else if (t >= 1000000) { rank = '👑 世界最高峰の焙煎帝国'; icon = '🫖'; }
  else if (t >= 50000) { rank = '🏢 有名カフェチェーン本店'; icon = '🧋'; }
  else if (t >= 2000) { rank = '✨ 路地裏の本格ロースタリー'; icon = '☕'; }
  document.getElementById('cafe-rank').textContent = rank;
  document.getElementById('coffee-btn').textContent = icon;
}
function loadGame() {
  const saved = localStorage.getItem('coffeeClickerGrandMaster');
  if (saved) {
    const parsed = JSON.parse(saved);
    Object.assign(gameState, parsed);
    INITIAL_UPGRADES.forEach(initU => {
      if (!gameState.upgrades.find(u => u.id === initU.id)) {
        gameState.upgrades.push(JSON.parse(JSON.stringify(initU)));
      }
    });
    INITIAL_RESEARCH.forEach(initR => {
      if (!gameState.research.find(r => r.id === initR.id)) {
        gameState.research.push(JSON.parse(JSON.stringify(initR)));
      }
    });
  }
}

document.getElementById('save-btn').addEventListener('click', () => saveGame(true));
document.getElementById('reset-btn').addEventListener('click', () => {
  if (confirm('実績や名声ポイントも含めて完全に初期化しますか？')) {
    localStorage.removeItem('coffeeClickerGrandMaster');
    location.reload();
  }
});
setInterval(() => {
  const cps = getTotalCPS();
  if (cps > 0) {
    const earned = cps / 10;
    gameState.coffees += earned;
    gameState.totalEarned += earned;
    checkAchievements();
    updateUI();
  }
}, 100);

setInterval(() => {
  if (feverTimer > 0) {
    feverTimer--;
    document.getElementById('fever-time').textContent = feverTimer;
    if (feverTimer <= 0) {
      feverMult = 1;
      document.getElementById('fever-banner').classList.add('hidden');
      document.querySelector('.coffee-section').classList.remove('fever-active');
      updateUI();
    }
  }
}, 1000);

setInterval(() => saveGame(false), 15000);

loadGame();
renderAchievements();
renderResearch();
renderShop();
updateUI();
