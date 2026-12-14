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

const MENU_LIST = [
  { id: 'm_1', name: 'ブレンドコーヒー', icon: '☕', req: 0, desc: 'すべての始まりとなる基本の一杯' },
  { id: 'm_2', name: 'アイスコーヒー', icon: '🧊', req: 50, desc: '急冷で香りを閉じ込めた爽快な味' },
  { id: 'm_3', name: 'カフェラテ', icon: '🥛', req: 300, desc: 'きめ細かいスチームミルクとの調和' },
  { id: 'm_4', name: 'エスプレッソ', icon: '🥃', req: 1500, desc: '濃厚なクレマが自慢のイタリアの味' },
  { id: 'm_5', name: 'キャラメルマキアート', icon: '🍯', req: 8000, desc: '甘い香りとほろ苦さの贅沢な一杯' },
  { id: 'm_6', name: 'ウインナーコーヒー', icon: '🍦', req: 35000, desc: 'たっぷりホイップが溶け合う至福' },
  { id: 'm_7', name: '水出しダッチコーヒー', icon: '💧', req: 150000, desc: '一滴ずつ数時間かけて抽出した芸術品' },
  { id: 'm_8', name: 'ブルーマウンテン', icon: '🏔️', req: 600000, desc: '黄金のバランスを誇るコーヒーの王様' },
  { id: 'm_9', name: 'コピ・ルアク', icon: '👑', req: 2500000, desc: '幻の希少豆が生み出す芳醇なアロマ' },
  { id: 'm_10', name: '無重力エアロプレス', icon: '🚀', req: 15000000, desc: '軌道上ステーション限定の特製抽出' },
  { id: 'm_11', name: '星屑のダークロースト', icon: '✨', req: 100000000, desc: '隕石の熱で焙煎した銀河の味わい' },
  { id: 'm_12', name: '真理のエリクサー', icon: '🌌', req: 1000000000, desc: '一口飲めば宇宙のすべてを理解する一杯' }
];

const ACHIEVEMENTS = [
  { id: 'a_1', name: '最初の一杯', desc: 'コーヒーを1杯淹れる', check: s => s.totalEarned >= 1 },
  { id: 'a_100', name: '街の小さなカフェ', desc: '累計100杯生産', check: s => s.totalEarned >= 100 },
  { id: 'a_10k', name: '行列のできる人気店', desc: '累計1万杯生産', check: s => s.totalEarned >= 10000 },
  { id: 'a_1m', name: 'カフェ王への道', desc: '累計100万杯生産', check: s => s.totalEarned >= 1000000 },
  { id: 'a_100m', name: '地球規模のコーヒー帝国', desc: '累計1億杯生産', check: s => s.totalEarned >= 100000000 },
  { id: 'a_click100', name: '腱鞘炎の予感', desc: '手動で100回クリック', check: s => s.totalClicks >= 100 },
  { id: 'a_barista5', name: '一流の指導者', desc: '看板バリスタをLv.5にする', check: s => s.baristaLv >= 5 },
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
  coffees: 0, totalEarned: 0, totalClicks: 0, baseClickPower: 1, globalMult: 1,
  baristaLv: 1, prestigePoints: 0, lastSaveTime: Date.now(),
  unlockedMenus: ['m_1'], unlockedAchievements: [],
  upgrades: JSON.parse(JSON.stringify(INITIAL_UPGRADES)),
  research: JSON.parse(JSON.stringify(INITIAL_RESEARCH))
};

let buyMultiplier = 1, feverMult = 1, feverTimer = 0, isSushidaLinked = false;

function formatNum(num) {
  if (num < 10000) return Math.floor(num).toLocaleString();
  const units = ['', '万', '億', '兆', '京', '垓'];
  const tier = Math.floor(Math.log10(num) / 4);
  if (tier >= units.length) return num.toExponential(2);
  return (num / Math.pow(10, tier * 4)).toFixed(2) + units[tier];
}

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  const now = audioCtx.currentTime;
  if (type === 'click') {
    osc.type = 'sine'; osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.06);
    gain.gain.setValueAtTime(0.12, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);
    osc.start(); osc.stop(now + 0.06);
  } else if (type === 'buy') {
    osc.type = 'triangle'; osc.frequency.setValueAtTime(440, now); osc.frequency.setValueAtTime(660, now + 0.08);
    gain.gain.setValueAtTime(0.18, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
    osc.start(); osc.stop(now + 0.18);
  } else if (type === 'golden') {
    osc.type = 'sine'; osc.frequency.setValueAtTime(587.33, now); osc.frequency.setValueAtTime(880, now + 0.1);
    gain.gain.setValueAtTime(0.25, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
    osc.start(); osc.stop(now + 0.45);
  }
}

function getTotalMultiplier() {
  const prestigeMult = 1 + (gameState.prestigePoints * 0.1);
  const achieveMult = 1 + (gameState.unlockedAchievements.length * 0.02);
  const menuMult = 1 + ((gameState.unlockedMenus.length - 1) * 0.05);
  const baristaMult = 1 + ((gameState.baristaLv - 1) * 0.15);
  const collabMult = isSushidaLinked ? 1.25 : 1;
  return gameState.globalMult * prestigeMult * achieveMult * menuMult * baristaMult * collabMult * feverMult;
}

function getClickPower() { return Math.max(1, Math.floor(gameState.baseClickPower * getTotalMultiplier())); }
function getTotalCPS() { return gameState.upgrades.reduce((s, i) => s + (i.cps * i.mult * i.count), 0) * getTotalMultiplier(); }
function getTrainCost() { return Math.floor(50 * Math.pow(1.6, gameState.baristaLv - 1)); }
function getBulkCost(item, amount) {
  let total = 0;
  for (let i = 0; i < amount; i++) total += Math.floor(item.baseCost * Math.pow(1.15, item.count + i));
  return total;
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}
function checkUnlocks() {
  MENU_LIST.forEach(m => {
    if (!gameState.unlockedMenus.includes(m.id) && gameState.totalEarned >= m.req) {
      gameState.unlockedMenus.push(m.id);
      playSound('golden');
      showToast(`📖 新メニュー: ${m.name}！(生産+5%)`);
    }
  });
  ACHIEVEMENTS.forEach(a => {
    if (!gameState.unlockedAchievements.includes(a.id) && a.check(gameState)) {
      gameState.unlockedAchievements.push(a.id);
      playSound('golden');
      showToast(`🏆 実績解除: ${a.name}！(生産+2%)`);
    }
  });
}

function updateRank() {
  const t = gameState.totalEarned;
  let rank = '見習いバリスタの屋台', icon = '☕';
  if (t >= 100000000) { rank = '🌌 宇宙コーヒー神殿'; icon = '🏆'; }
  else if (t >= 1000000) { rank = '👑 世界最高峰の焙煎帝国'; icon = '🫖'; }
  else if (t >= 50000) { rank = '🏢 有名カフェチェーン本店'; icon = '🧋'; }
  else if (t >= 2000) { rank = '✨ 路地裏の本格ロースタリー'; icon = '☕'; }
  document.getElementById('cafe-rank').textContent = rank;
  document.getElementById('coffee-btn').textContent = icon;
}

function updateUI() {
  document.getElementById('coffee-count').textContent = formatNum(gameState.coffees);
  const cps = getTotalCPS();
  document.getElementById('cps').textContent = cps < 100 ? cps.toFixed(1) : formatNum(cps);
  document.getElementById('cpc').textContent = formatNum(getClickPower());
  document.getElementById('achieve-count').textContent = gameState.unlockedAchievements.length;
  document.getElementById('achieve-total').textContent = ACHIEVEMENTS.length;
  document.getElementById('menu-count').textContent = gameState.unlockedMenus.length;
  document.getElementById('menu-total').textContent = MENU_LIST.length;
  document.getElementById('barista-lv').textContent = gameState.baristaLv;
  document.getElementById('barista-bonus').textContent = (gameState.baristaLv - 1) * 15;
  const tCost = getTrainCost();
  document.getElementById('train-cost').textContent = formatNum(tCost);
  document.getElementById('train-btn').disabled = gameState.coffees < tCost;

  const badge = document.getElementById('prestige-badge');
  if (gameState.prestigePoints > 0) {
    badge.classList.remove('hidden');
    document.getElementById('prestige-bonus').textContent = (gameState.prestigePoints * 10).toLocaleString();
  } else badge.classList.add('hidden');

  updateRank();

  const mult = getTotalMultiplier() / feverMult;
  gameState.upgrades.forEach(item => {
    const cost = getBulkCost(item, buyMultiplier);
    const el = document.getElementById(`item-${item.id}`);
    if (el) {
      el.querySelector('.item-cost').textContent = `💰 ${formatNum(cost)} 杯 (×${buyMultiplier})`;
      el.querySelector('.item-count').textContent = item.count;
      const c = item.cps * item.mult * mult;
      el.querySelector('.item-desc').textContent = `${item.desc} (+${c < 100 ? c.toFixed(1) : formatNum(c)}/秒)`;
      el.classList.toggle('disabled', gameState.coffees < cost);
    }
  });

  gameState.research.forEach(r => {
    const el = document.getElementById(`res-${r.id}`);
    if (el && !r.bought) el.classList.toggle('disabled', gameState.coffees < r.cost);
  });
}

function renderAll() {
  const shop = document.getElementById('shop-list');
  shop.innerHTML = '';
  gameState.upgrades.forEach(item => {
    const div = document.createElement('div');
    div.className = 'shop-item disabled';
    div.id = `item-${item.id}`;
    div.innerHTML = `<div class="item-info"><div class="item-icon">${item.icon}</div><div class="item-details"><h3>${item.name}</h3><p class="item-desc">${item.desc}</p><div class="item-cost">💰 0</div></div></div><div class="item-count">${item.count}</div>`;
    div.onclick = () => {
      const cost = getBulkCost(item, buyMultiplier);
      if (gameState.coffees >= cost) { gameState.coffees -= cost; item.count += buyMultiplier; playSound('buy'); checkUnlocks(); updateUI(); }
    };
    shop.appendChild(div);
  });

  const resList = document.getElementById('research-list');
  resList.innerHTML = '';
  const avail = gameState.research.filter(r => !r.bought);
  if (avail.length === 0) resList.innerHTML = '<p style="color:#7a4e31; font-size:0.85rem; padding:10px;">🎉 すべての研究が完了しました！</p>';
  avail.forEach(r => {
    const div = document.createElement('div');
    div.className = 'research-card disabled';
    div.id = `res-${r.id}`;
    div.innerHTML = `<div class="research-top">${r.icon} ${r.name}</div><div class="research-desc">${r.desc}</div><div class="research-cost">💰 ${formatNum(r.cost)} 杯</div>`;
    div.onclick = () => {
      if (gameState.coffees < r.cost) return;
      gameState.coffees -= r.cost; r.bought = true;
      if (r.type === 'click') gameState.baseClickPower *= r.mult;
      else if (r.type === 'upgrade') gameState.upgrades.find(u => u.id === r.target).mult *= r.mult;
      else if (r.type === 'global') gameState.globalMult *= r.mult;
      playSound('buy'); showToast(`🔬 研究完了: ${r.name}`); renderAll(); updateUI();
    };
    resList.appendChild(div);
  });
}

document.getElementById('coffee-btn').onclick = (e) => {
  const gain = getClickPower();
  gameState.coffees += gain; gameState.totalEarned += gain; gameState.totalClicks++;
  playSound('click');
  const el = document.createElement('div');
  el.className = 'floating-text'; el.textContent = `+${formatNum(gain)}`;
  el.style.left = `${e.clientX - 20}px`; el.style.top = `${e.clientY - 20}px`;
  document.body.appendChild(el); setTimeout(() => el.remove(), 800);
  checkUnlocks(); updateUI();
};

document.getElementById('train-btn').onclick = () => {
  const cost = getTrainCost();
  if (gameState.coffees >= cost) { gameState.coffees -= cost; gameState.baristaLv++; playSound('buy'); checkUnlocks(); updateUI(); }
};

document.querySelectorAll('.mode-btn').forEach(b => b.onclick = () => {
  document.querySelectorAll('.mode-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); buyMultiplier = parseInt(b.dataset.mult, 10); updateUI();
});

document.getElementById('menu-btn').onclick = () => {
  const g = document.getElementById('menu-grid'); g.innerHTML = '';
  MENU_LIST.forEach(m => {
    const ok = gameState.unlockedMenus.includes(m.id);
    g.innerHTML += `<div class="achieve-item ${ok?'unlocked':'locked'}"><b>${ok?m.icon:'❓'} ${ok?m.name:'未発見'}</b><p style="font-size:0.75rem">${ok?m.desc:'累計'+formatNum(m.req)+'杯で解放'}</p></div>`;
  });
  document.getElementById('menu-modal').classList.remove('hidden');
};
document.getElementById('close-menu').onclick = () => document.getElementById('menu-modal').classList.add('hidden');

document.getElementById('achieve-btn').onclick = () => {
  const g = document.getElementById('achieve-grid'); g.innerHTML = '';
  ACHIEVEMENTS.forEach(a => {
    const ok = gameState.unlockedAchievements.includes(a.id);
    g.innerHTML += `<div class="achieve-item ${ok?'unlocked':'locked'}"><b>${ok?'🏆':'🔒'} ${a.name}</b><p style="font-size:0.75rem">${a.desc}</p></div>`;
  });
  document.getElementById('achieve-modal').classList.remove('hidden');
};
document.getElementById('close-achieve').onclick = () => document.getElementById('achieve-modal').classList.add('hidden');
document.getElementById('close-offline').onclick = () => document.getElementById('offline-modal').classList.add('hidden');

document.getElementById('prestige-btn').onclick = () => {
  const gain = gameState.totalEarned < 1000000 ? 0 : Math.max(0, Math.floor(Math.sqrt(gameState.totalEarned / 1000000)) - gameState.prestigePoints);
  document.getElementById('current-prestige').textContent = gameState.prestigePoints;
  document.getElementById('current-bonus').textContent = gameState.prestigePoints * 10;
  document.getElementById('gain-prestige').textContent = `+${gain}`;
  document.getElementById('prestige-modal').classList.remove('hidden');
};
document.getElementById('cancel-prestige').onclick = () => document.getElementById('prestige-modal').classList.add('hidden');
document.getElementById('confirm-prestige').onclick = () => {
  const gain = gameState.totalEarned < 1000000 ? 0 : Math.max(0, Math.floor(Math.sqrt(gameState.totalEarned / 1000000)) - gameState.prestigePoints);
  if (gain <= 0) return alert('累計100万杯以上の生産が必要です！');
  gameState.prestigePoints += gain; gameState.coffees = 0; gameState.baseClickPower = 1; gameState.globalMult = 1; gameState.baristaLv = 1;
  gameState.upgrades = JSON.parse(JSON.stringify(INITIAL_UPGRADES)); gameState.research = JSON.parse(JSON.stringify(INITIAL_RESEARCH));
  document.getElementById('prestige-modal').classList.add('hidden'); playSound('golden'); checkUnlocks(); renderAll(); updateUI();
};

function spawnGoldenBean() {
  if (document.querySelector('.golden-bean')) return;
  const bean = document.createElement('div');
  bean.className = 'golden-bean'; bean.textContent = '✨🫘';
  bean.style.left = `${Math.random() * (window.innerWidth - 100) + 30}px`;
  bean.style.top = `${Math.random() * (window.innerHeight - 100) + 30}px`;
  bean.onclick = () => {
    playSound('golden'); bean.remove(); feverMult = 7; feverTimer = 30;
    document.getElementById('fever-banner').classList.remove('hidden');
    document.querySelector('.coffee-section').classList.add('fever-active');
    showToast('🔥 ゴールデンフィーバー！30秒間 生産力7倍！'); updateUI();
  };
  document.body.appendChild(bean);
  setTimeout(() => { if (bean.parentNode) bean.remove(); }, 12000);
}
setInterval(() => { if (Math.random() < 0.6) spawnGoldenBean(); }, 45000);

function checkSushidaCollab() {
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k !== 'coffeeClickerUltimate' && (k.toLowerCase().includes('sushi') || (localStorage.getItem(k) || '').includes('寿司'))) isSushidaLinked = true;
  }
}
if (document.getElementById('collab-btn')) {
  document.getElementById('collab-btn').onclick = () => {
    checkSushidaCollab();
    document.getElementById('collab-status').textContent = isSushidaLinked ? '✨ 連携完了！(全生産+25%)' : '未検出';
    document.getElementById('collab-modal').classList.remove('hidden');
  };
  document.getElementById('check-collab-btn').onclick = () => {
    checkSushidaCollab();
    updateUI();
    showToast(isSushidaLinked ? '🍣 連携完了！' : '未検出です');
  };
  document.getElementById('close-collab').onclick = () => {
    document.getElementById('collab-modal').classList.add('hidden');
  };
}

document.getElementById('save-btn').onclick = () => {
  gameState.lastSaveTime = Date.now();
  localStorage.setItem('coffeeClickerUltimate', JSON.stringify(gameState));
  showToast('💾 セーブしました！');
};

document.getElementById('reset-btn').onclick = () => {
  if (confirm('完全に初期化しますか？')) {
    localStorage.removeItem('coffeeClickerUltimate');
    location.reload();
  }
};

let newsIdx = 0;
setInterval(() => {
  newsIdx = (newsIdx + 1) % NEWS_LIST.length;
  document.getElementById('news-text').textContent = NEWS_LIST[newsIdx];
}, 12000);

const saved = localStorage.getItem('coffeeClickerUltimate');
if (saved) {
  Object.assign(gameState, JSON.parse(saved));
  const elapsedSec = Math.floor((Date.now() - (gameState.lastSaveTime || Date.now())) / 1000);
  const cps = getTotalCPS();
  if (elapsedSec >= 60 && cps > 0) {
    const cappedSec = Math.min(elapsedSec, 43200);
    const offlineGain = Math.floor(cps * cappedSec * 0.5);
    if (offlineGain > 0) {
      gameState.coffees += offlineGain;
      gameState.totalEarned += offlineGain;
      document.getElementById('offline-time').textContent = Math.floor(cappedSec / 60);
      document.getElementById('offline-gain').textContent = formatNum(offlineGain);
      document.getElementById('offline-modal').classList.remove('hidden');
    }
  }
}

checkSushidaCollab();
renderAll();
updateUI();

setInterval(() => {
  const cps = getTotalCPS();
  if (cps > 0) {
    gameState.coffees += cps / 10;
    gameState.totalEarned += cps / 10;
    checkUnlocks();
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

setInterval(() => {
  gameState.lastSaveTime = Date.now();
  localStorage.setItem('coffeeClickerUltimate', JSON.stringify(gameState));
}, 15000);

