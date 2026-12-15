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
  { id: 'r_all1', name: '伝説のブレンド', icon: '👑', cost: 100000, type: 'global', mult: 1.5, bought: false, desc: '全生産効率 1.5倍' }
];

const MENU_LIST = [
  { id: 'm_1', name: 'ブレンドコーヒー', icon: '☕', req: 0, desc: '基本の一杯' },
  { id: 'm_2', name: 'アイスコーヒー', icon: '🧊', req: 50, desc: '急冷で香りを閉じ込めた味' },
  { id: 'm_3', name: 'カフェラテ', icon: '🥛', req: 300, desc: 'きめ細かいミルクとの調和' },
  { id: 'm_4', name: 'エスプレッソ', icon: '🥃', req: 1500, desc: '濃厚なクレマが自慢' },
  { id: 'm_5', name: 'キャラメルマキアート', icon: '🍯', req: 8000, desc: '甘い香りとほろ苦さ' },
  { id: 'm_6', name: 'ウインナーコーヒー', icon: '🍦', req: 35000, desc: 'たっぷりホイップの至福' },
  { id: 'm_7', name: '水出しダッチ', icon: '💧', req: 150000, desc: '数時間かけて抽出した芸術品' },
  { id: 'm_8', name: 'ブルーマウンテン', icon: '🏔️', req: 600000, desc: '黄金のバランスの王様' },
  { id: 'm_9', name: 'コピ・ルアク', icon: '👑', req: 2500000, desc: '幻の希少豆のアロマ' },
  { id: 'm_10', name: '無重力エアロプレス', icon: '🚀', req: 15000000, desc: '軌道上限定抽出' },
  { id: 'm_11', name: '星屑のダークロースト', icon: '✨', req: 100000000, desc: '銀河の味わい' },
  { id: 'm_12', name: '真理のエリクサー', icon: '🌌', req: 1000000000, desc: '宇宙のすべてを理解する一杯' }
];

const ACHIEVEMENTS = [
  { id: 'a_1', name: '最初の一杯', desc: 'コーヒーを1杯淹れる', check: s => s.totalEarned >= 1 },
  { id: 'a_100', name: '街の小さなカフェ', desc: '累計100杯生産', check: s => s.totalEarned >= 100 },
  { id: 'a_10k', name: '行列のできる人気店', desc: '累計1万杯生産', check: s => s.totalEarned >= 10000 },
  { id: 'a_1m', name: 'カフェ王への道', desc: '累計100万杯生産', check: s => s.totalEarned >= 1000000 },
  { id: 'a_100m', name: '地球規模の帝国', desc: '累計1億杯生産', check: s => s.totalEarned >= 100000000 },
  { id: 'a_click100', name: '腱鞘炎の予感', desc: '100回クリック', check: s => s.totalClicks >= 100 },
  { id: 'a_barista5', name: '一流の指導者', desc: '看板バリスタLv.5', check: s => s.baristaLv >= 5 },
  { id: 'a_prestige1', name: '新たなる伝説', desc: '初めて転生を行う', check: s => s.prestigePoints >= 1 }
];

const GACHA_POOL = [
  { id: 'g_1', name: '見習い猫スタッフ', icon: '🐱', rarity: 'N', bonus: 0.05 },
  { id: 'g_2', name: 'ブラジル完熟豆', icon: '🫘', rarity: 'N', bonus: 0.05 },
  { id: 'g_3', name: '純喫茶のマスター', icon: '🧔', rarity: 'R', bonus: 0.15 },
  { id: 'g_4', name: '黄金のサイフォン', icon: '⏳', rarity: 'R', bonus: 0.15 },
  { id: 'g_5', name: 'ラテアートの魔女', icon: '🧙‍♀️', rarity: 'SR', bonus: 0.40 },
  { id: 'g_6', name: '天空のブルマン', icon: '🏔️', rarity: 'SR', bonus: 0.40 },
  { id: 'g_7', name: '覚醒コーヒー神', icon: '👑', rarity: 'UR', bonus: 1.50 },
  { id: 'g_8', name: '無限抽出の賢者石', icon: '💎', rarity: 'UR', bonus: 1.50 }
];

const DECOR_LIST = [
  { id: 'd_default', name: 'クラシック木目調', icon: '🪵', cost: 0, theme: '', bonus: 0, desc: '基本の内装' },
  { id: 'd_antique', name: '英国アンティーク', icon: '🛋️', cost: 3000, theme: 'theme-antique', bonus: 0.20, desc: '全生産+20%' },
  { id: 'd_cat', name: 'もふもふ猫カフェ', icon: '🐈', cost: 15000, theme: 'theme-cat', bonus: 0.50, desc: '全生産+50%' },
  { id: 'd_neon', name: 'サイバーネオン喫茶', icon: '🌃', cost: 80000, theme: 'theme-neon', bonus: 1.00, desc: '全生産+100%' },
  { id: 'd_space', name: '銀河展望ラウンジ', icon: '🌌', cost: 500000, theme: 'theme-space', bonus: 2.50, desc: '全生産+250%' }
];

const BOSS_NAMES = ['居眠りスライム', 'うとうとゴブリン', '二度寝ゴーレム', '徹夜明けの亡霊', '深淵の睡魔ドラゴン', '永眠の魔王'];
const NEWS_LIST = [
  '📰 地元の常連客が「ここのコーヒーがないと朝が始まらない」と絶賛しています。',
  '📰 コーヒーの香りに誘われて、近所の猫たちが店先に集まっています。',
  '📰 グルメ雑誌の「今行くべきカフェ特集」でトップページに掲載されました！',
  '📰 国際宇宙ステーションの飛行士から大量のデリバリー注文が入りました！'
];

let gameState = {
  coffees: 0, totalEarned: 0, totalClicks: 0, baseClickPower: 1, globalMult: 1,
  baristaLv: 1, prestigePoints: 0, lastSaveTime: Date.now(),
  unlockedMenus: ['m_1'], unlockedAchievements: [],
  upgrades: JSON.parse(JSON.stringify(INITIAL_UPGRADES)),
  research: JSON.parse(JSON.stringify(INITIAL_RESEARCH)),
  gachaCounts: {}, gachaPulls: 0, dgFloor: 1, dgHp: 100, dgMaxHp: 100, dgKills: 0,
  customBlend: null, unlockedDecors: ['d_default'], activeTheme: ''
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
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination);
  const now = audioCtx.currentTime;
  if (type === 'click') {
    osc.type = 'sine'; osc.frequency.setValueAtTime(520, now); osc.frequency.exponentialRampToValueAtTime(840, now + 0.06);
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
  let mult = gameState.globalMult * (1 + gameState.prestigePoints * 0.1) * (1 + gameState.unlockedAchievements.length * 0.02)
           * (1 + (gameState.unlockedMenus.length - 1) * 0.05) * (1 + (gameState.baristaLv - 1) * 0.15)
           * (isSushidaLinked ? 1.25 : 1) * feverMult;
  let gachaBonus = 0;
  GACHA_POOL.forEach(g => { const cnt = gameState.gachaCounts[g.id] || 0; if (cnt > 0) gachaBonus += g.bonus * (1 + (cnt - 1) * 0.25); });
  mult *= (1 + gachaBonus) * (1 + gameState.dgKills * 0.03);
  if (gameState.customBlend) mult *= 1.30;
  let decorBonus = 0;
  DECOR_LIST.forEach(d => { if (gameState.unlockedDecors.includes(d.id)) decorBonus += d.bonus; });
  return mult * (1 + decorBonus);
}

function getClickPower() { return Math.max(1, Math.floor(gameState.baseClickPower * getTotalMultiplier())); }
function getTotalCPS() { return gameState.upgrades.reduce((s, i) => s + (i.cps * i.mult * i.count), 0) * getTotalMultiplier(); }
function getTrainCost() { return Math.floor(50 * Math.pow(1.6, gameState.baristaLv - 1)); }
function getGachaCost() { return Math.floor(500 * Math.pow(1.08, gameState.gachaPulls)); }
function getDungeonAtk() { return Math.floor(gameState.baristaLv * 5 + Object.values(gameState.gachaCounts).reduce((a, b) => a + b, 0) * 8 + getClickPower() * 0.2); }
function getBulkCost(item, amount) {
  let total = 0;
  for (let i = 0; i < amount; i++) total += Math.floor(item.baseCost * Math.pow(1.15, item.count + i));
  return total;
}
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}
function checkUnlocks() {
  MENU_LIST.forEach(m => {
    if (!gameState.unlockedMenus.includes(m.id) && gameState.totalEarned >= m.req) {
      gameState.unlockedMenus.push(m.id); playSound('golden'); showToast(`📖 新メニュー: ${m.name}！(生産+5%)`);
    }
  });
  ACHIEVEMENTS.forEach(a => {
    if (!gameState.unlockedAchievements.includes(a.id) && a.check(gameState)) {
      gameState.unlockedAchievements.push(a.id); playSound('golden'); showToast(`🏆 実績解除: ${a.name}！(生産+2%)`);
    }
  });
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

  const t = gameState.totalEarned;
  let rank = '見習いバリスタの屋台';
  if (t >= 100000000) rank = '🌌 宇宙コーヒー神殿';
  else if (t >= 1000000) rank = '👑 世界最高峰の焙煎帝国';
  else if (t >= 50000) rank = '🏢 有名カフェチェーン本店';
  else if (t >= 2000) rank = '✨ 路地裏の本格ロースタリー';
  document.getElementById('cafe-rank').textContent = rank;

  const cupBtn = document.getElementById('coffee-btn');
  cupBtn.classList.remove('rank-aura-1', 'rank-aura-2', 'rank-aura-3');
  if (t >= 100000000) cupBtn.classList.add('rank-aura-3');
  else if (t >= 1000000) cupBtn.classList.add('rank-aura-2');
  else if (t >= 50000) cupBtn.classList.add('rank-aura-1');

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
  const shop = document.getElementById('shop-list'); shop.innerHTML = '';
  gameState.upgrades.forEach(item => {
    const div = document.createElement('div'); div.className = 'shop-item disabled'; div.id = `item-${item.id}`;
    div.innerHTML = `<div class="item-info"><div class="item-icon">${item.icon}</div><div class="item-details"><h3>${item.name}</h3><p class="item-desc">${item.desc}</p><div class="item-cost">💰 0</div></div></div><div class="item-count">${item.count}</div>`;
    div.onclick = () => {
      const cost = getBulkCost(item, buyMultiplier);
      if (gameState.coffees >= cost) { gameState.coffees -= cost; item.count += buyMultiplier; playSound('buy'); checkUnlocks(); updateUI(); }
    };
    shop.appendChild(div);
  });
  const resList = document.getElementById('research-list'); resList.innerHTML = '';
  const avail = gameState.research.filter(r => !r.bought);
  if (avail.length === 0) resList.innerHTML = '<p style="color:#7a4e31;font-size:0.85rem;padding:10px;">🎉 全研究完了！</p>';
  avail.forEach(r => {
    const div = document.createElement('div'); div.className = 'research-card disabled'; div.id = `res-${r.id}`;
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
function pullGacha(times) {
  const unit = getGachaCost(), total = times === 10 ? Math.floor(unit * 9) : unit;
  if (gameState.coffees < total) return showToast('☕ コーヒーが足りません！');
  gameState.coffees -= total; gameState.gachaPulls += times;
  let res = [];
  for (let i = 0; i < times; i++) {
    const r = Math.random(), rar = r < 0.04 ? 'UR' : r < 0.18 ? 'SR' : r < 0.50 ? 'R' : 'N';
    const cands = GACHA_POOL.filter(x => x.rarity === rar), p = cands[Math.floor(Math.random() * cands.length)];
    gameState.gachaCounts[p.id] = (gameState.gachaCounts[p.id] || 0) + 1;
    res.push(`[${p.rarity}]${p.icon}${p.name}`);
  }
  playSound('golden'); document.getElementById('gacha-result').textContent = '結果: ' + res.join(' / ');
  renderGacha(); updateUI();
}
function renderGacha() {
  const c1 = getGachaCost();
  document.getElementById('gacha-cost-1').textContent = formatNum(c1);
  document.getElementById('gacha-cost-10').textContent = formatNum(Math.floor(c1 * 9));
  const g = document.getElementById('gacha-grid'); g.innerHTML = '';
  GACHA_POOL.forEach(x => {
    const cnt = gameState.gachaCounts[x.id] || 0, b = cnt > 0 ? Math.round(x.bonus * (1 + (cnt - 1) * 0.25) * 100) : 0;
    g.innerHTML += `<div class="achieve-item ${cnt > 0 ? 'unlocked rarity-' + x.rarity : 'locked'}"><b>[${x.rarity}] ${cnt > 0 ? x.icon + x.name : '？？？'}</b><p style="font-size:0.72rem">${cnt > 0 ? `限界突破:+${cnt - 1}凸 (+${b}%)` : '未召喚'}</p></div>`;
  });
}

function damageBoss(dmg) {
  gameState.dgHp -= dmg;
  if (gameState.dgHp <= 0) {
    gameState.dgKills++; gameState.dgFloor++;
    const rew = Math.floor(1000 * Math.pow(1.4, gameState.dgFloor - 1));
    gameState.coffees += rew; gameState.totalEarned += rew;
    gameState.dgMaxHp = Math.floor(100 * Math.pow(1.45, gameState.dgFloor - 1)); gameState.dgHp = gameState.dgMaxHp;
  }
  document.getElementById('dg-floor').textContent = gameState.dgFloor;
  document.getElementById('dg-boss-name').textContent = `${BOSS_NAMES[(gameState.dgFloor - 1) % BOSS_NAMES.length]} Lv.${gameState.dgFloor}`;
  document.getElementById('dg-hp').textContent = formatNum(Math.max(0, gameState.dgHp));
  document.getElementById('dg-max-hp').textContent = formatNum(gameState.dgMaxHp);
  document.getElementById('dg-hp-bar').style.width = `${Math.max(0, (gameState.dgHp / gameState.dgMaxHp) * 100)}%`;
  document.getElementById('dg-atk').textContent = formatNum(getDungeonAtk());
  document.getElementById('dg-bonus').textContent = gameState.dgKills * 3;
}

function renderCustom() {
  if (gameState.customBlend) document.getElementById('current-blend-display').textContent = `看板:『${gameState.customBlend.name}』(${gameState.customBlend.bean}/全生産+30%)`;
  const g = document.getElementById('decor-grid'); g.innerHTML = '';
  DECOR_LIST.forEach(d => {
    const own = gameState.unlockedDecors.includes(d.id), eq = gameState.activeTheme === d.theme;
    const div = document.createElement('div'); div.className = `achieve-item ${own ? 'unlocked' : ''}`; div.style.cursor = 'pointer';
    div.innerHTML = `<b>${d.icon} ${d.name}</b><p style="font-size:0.72rem">${d.desc}</p><b style="font-size:0.75rem;color:#d97724">${eq ? '✨適用中' : own ? '模様替え' : '💰' + formatNum(d.cost)}</b>`;
    div.onclick = () => {
      if (own) { document.body.className = d.theme; gameState.activeTheme = d.theme; renderCustom(); }
      else if (gameState.coffees >= d.cost) { gameState.coffees -= d.cost; gameState.unlockedDecors.push(d.id); document.body.className = d.theme; gameState.activeTheme = d.theme; playSound('buy'); renderCustom(); updateUI(); }
    };
    g.appendChild(div);
  });
}

document.getElementById('coffee-btn').onclick = (e) => {
  const gain = getClickPower(); gameState.coffees += gain; gameState.totalEarned += gain; gameState.totalClicks++; playSound('click');
  const el = document.createElement('div'); el.className = 'floating-text'; el.textContent = `+${formatNum(gain)}`;
  el.style.left = `${e.clientX - 20}px`; el.style.top = `${e.clientY - 20}px`; document.body.appendChild(el); setTimeout(() => el.remove(), 800);
  checkUnlocks(); updateUI();
};
document.getElementById('train-btn').onclick = () => { const c = getTrainCost(); if (gameState.coffees >= c) { gameState.coffees -= c; gameState.baristaLv++; playSound('buy'); checkUnlocks(); updateUI(); } };
document.querySelectorAll('.mode-btn').forEach(b => b.onclick = () => { document.querySelectorAll('.mode-btn').forEach(x => x.classList.remove('active')); b.classList.add('active'); buyMultiplier = parseInt(b.dataset.mult, 10); updateUI(); });

document.getElementById('gacha-btn').onclick = () => { renderGacha(); document.getElementById('gacha-modal').classList.remove('hidden'); };
document.getElementById('close-gacha').onclick = () => document.getElementById('gacha-modal').classList.add('hidden');
document.getElementById('pull-1-btn').onclick = () => pullGacha(1);
document.getElementById('pull-10-btn').onclick = () => pullGacha(10);

document.getElementById('dungeon-btn').onclick = () => { damageBoss(0); document.getElementById('dungeon-modal').classList.remove('hidden'); };
document.getElementById('close-dungeon').onclick = () => document.getElementById('dungeon-modal').classList.add('hidden');
document.getElementById('dg-attack-btn').onclick = () => { playSound('click'); damageBoss(getClickPower()); updateUI(); };

document.getElementById('custom-btn').onclick = () => { renderCustom(); document.getElementById('custom-modal').classList.remove('hidden'); };
document.getElementById('close-custom').onclick = () => document.getElementById('custom-modal').classList.add('hidden');
document.getElementById('create-blend-btn').onclick = () => {
  const n = document.getElementById('blend-name-input').value.trim(), b = document.getElementById('blend-bean-select').value;
  if (!n || gameState.coffees < 2000) return showToast('ブレンド名入力＆2,000杯必要です');
  gameState.coffees -= 2000; gameState.customBlend = { name: n, bean: b }; playSound('golden'); renderCustom(); updateUI();
};

document.getElementById('menu-btn').onclick = () => { const g = document.getElementById('menu-grid'); g.innerHTML = ''; MENU_LIST.forEach(m => { const ok = gameState.unlockedMenus.includes(m.id); g.innerHTML += `<div class="achieve-item ${ok?'unlocked':'locked'}"><b>${ok?m.icon:'❓'} ${ok?m.name:'未発見'}</b><p style="font-size:0.75rem">${ok?m.desc:'累計'+formatNum(m.req)+'杯'}</p></div>`; }); document.getElementById('menu-modal').classList.remove('hidden'); };
document.getElementById('close-menu').onclick = () => document.getElementById('menu-modal').classList.add('hidden');
document.getElementById('achieve-btn').onclick = () => { const g = document.getElementById('achieve-grid'); g.innerHTML = ''; ACHIEVEMENTS.forEach(a => { const ok = gameState.unlockedAchievements.includes(a.id); g.innerHTML += `<div class="achieve-item ${ok?'unlocked':'locked'}"><b>${ok?'🏆':'🔒'} ${a.name}</b><p style="font-size:0.75rem">${a.desc}</p></div>`; }); document.getElementById('achieve-modal').classList.remove('hidden'); };
document.getElementById('close-achieve').onclick = () => document.getElementById('achieve-modal').classList.add('hidden');
document.getElementById('close-offline').onclick = () => document.getElementById('offline-modal').classList.add('hidden');

document.getElementById('prestige-btn').onclick = () => { const gain = gameState.totalEarned < 1000000 ? 0 : Math.max(0, Math.floor(Math.sqrt(gameState.totalEarned / 1000000)) - gameState.prestigePoints); document.getElementById('current-prestige').textContent = gameState.prestigePoints; document.getElementById('current-bonus').textContent = gameState.prestigePoints * 10; document.getElementById('gain-prestige').textContent = `+${gain}`; document.getElementById('prestige-modal').classList.remove('hidden'); };
document.getElementById('cancel-prestige').onclick = () => document.getElementById('prestige-modal').classList.add('hidden');
document.getElementById('confirm-prestige').onclick = () => { const gain = gameState.totalEarned < 1000000 ? 0 : Math.max(0, Math.floor(Math.sqrt(gameState.totalEarned / 1000000)) - gameState.prestigePoints); if (gain <= 0) return alert('累計100万杯必要です'); gameState.prestigePoints += gain; gameState.coffees = 0; gameState.baseClickPower = 1; gameState.globalMult = 1; gameState.baristaLv = 1; gameState.upgrades = JSON.parse(JSON.stringify(INITIAL_UPGRADES)); gameState.research = JSON.parse(JSON.stringify(INITIAL_RESEARCH)); document.getElementById('prestige-modal').classList.add('hidden'); playSound('golden'); checkUnlocks(); renderAll(); updateUI(); };

for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k !== 'coffeeClickerUltimate' && (k.toLowerCase().includes('sushi') || (localStorage.getItem(k) || '').includes('寿司'))) isSushidaLinked = true; }
if (document.getElementById('collab-btn')) {
  document.getElementById('collab-btn').onclick = () => { document.getElementById('collab-status').textContent = isSushidaLinked ? '✨ 連携完了！(全生産+25%)' : '未検出'; document.getElementById('collab-modal').classList.remove('hidden'); };
  document.getElementById('check-collab-btn').onclick = () => { updateUI(); showToast(isSushidaLinked ? '🍣 連携完了！' : '未検出'); };
  document.getElementById('close-collab').onclick = () => document.getElementById('collab-modal').classList.add('hidden');
}

document.getElementById('save-btn').onclick = () => { gameState.lastSaveTime = Date.now(); localStorage.setItem('coffeeClickerUltimate', JSON.stringify(gameState)); showToast('💾 セーブしました！'); };
document.getElementById('reset-btn').onclick = () => { if (confirm('初期化しますか？')) { localStorage.removeItem('coffeeClickerUltimate'); location.reload(); } };

const saved = localStorage.getItem('coffeeClickerUltimate');
if (saved) Object.assign(gameState, JSON.parse(saved));
document.body.className = gameState.activeTheme || '';
renderAll(); updateUI();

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
  damageBoss(getDungeonAtk());
}, 1000);

setInterval(() => {
  gameState.lastSaveTime = Date.now();
  localStorage.setItem('coffeeClickerUltimate', JSON.stringify(gameState));
}, 15000);

