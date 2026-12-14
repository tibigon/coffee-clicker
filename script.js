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
function updateUI() {
  document.getElementById('coffee-count').textContent = formatNum(gameState.coffees);
  const cps = getTotalCPS();
  document.getElementById('cps').textContent = cps < 100 ? cps.toFixed(1) : formatNum(cps);
  document.getElementById('cpc').textContent = formatNum(getClickPower());

  const badge = document.getElementById('prestige-badge');
  if (gameState.prestigePoints > 0) {
    badge.classList.remove('hidden');
    document.getElementById('prestige-bonus').textContent = (gameState.prestigePoints * 10).toLocaleString();
  } else {
    badge.classList.add('hidden');
  }

  document.getElementById('achieve-count').textContent = gameState.unlockedAchievements.length;
  document.getElementById('achieve-total').textContent = ACHIEVEMENTS.length;
  document.getElementById('menu-count').textContent = gameState.unlockedMenus.length;
  document.getElementById('menu-total').textContent = MENU_LIST.length;

  document.getElementById('barista-lv').textContent = gameState.baristaLv;
  document.getElementById('barista-bonus').textContent = getBaristaBonusRate();
  const tCost = getTrainCost();
  document.getElementById('train-cost').textContent = formatNum(tCost);
  document.getElementById('train-btn').disabled = gameState.coffees < tCost;

  updateRank();

  const currentMult = getTotalMultiplier() / feverMult;
  gameState.upgrades.forEach(item => {
    const cost = getBulkCost(item, buyMultiplier);
    const el = document.getElementById(`item-${item.id}`);
    if (el) {
      el.querySelector('.item-cost').textContent = `💰 ${formatNum(cost)} 杯 (×${buyMultiplier})`;
      el.querySelector('.item-count').textContent = item.count;
      const itemCps = item.cps * item.mult * currentMult;
      const cpsStr = itemCps < 100 ? itemCps.toFixed(1) : formatNum(itemCps);
      el.querySelector('.item-desc').textContent = `${item.desc} (+${cpsStr}/秒)`;
      el.classList.toggle('disabled', gameState.coffees < cost);
    }
  });

  gameState.research.forEach(res => {
    const el = document.getElementById(`res-${res.id}`);
    if (el && !res.bought) el.classList.toggle('disabled', gameState.coffees < res.cost);
  });
}

function renderShop() {
  const shopListEl = document.getElementById('shop-list');
  shopListEl.innerHTML = '';
  gameState.upgrades.forEach(item => {
    const div = document.createElement('div');
    div.className = 'shop-item disabled';
    div.id = `item-${item.id}`;
    div.innerHTML = `
      <div class="item-info">
        <div class="item-icon">${item.icon}</div>
        <div class="item-details">
          <h3>${item.name}</h3>
          <p class="item-desc">${item.desc}</p>
          <div class="item-cost">💰 ${formatNum(getBulkCost(item, buyMultiplier))} 杯</div>
        </div>
      </div>
      <div class="item-count">${item.count}</div>
    `;
    div.addEventListener('click', () => {
      const cost = getBulkCost(item, buyMultiplier);
      if (gameState.coffees >= cost) {
        gameState.coffees -= cost;
        item.count += buyMultiplier;
        playSound('buy');
        checkUnlocks();
        updateUI();
      }
    });
    shopListEl.appendChild(div);
  });
}
function renderResearch() {
  const resListEl = document.getElementById('research-list');
  resListEl.innerHTML = '';
  const available = gameState.research.filter(r => !r.bought);
  if (available.length === 0) {
    resListEl.innerHTML = '<p style="color:#7a4e31; font-size:0.85rem; padding:10px;">🎉 すべての研究が完了しました！</p>';
    return;
  }
  available.forEach(res => {
    const div = document.createElement('div');
    div.className = 'research-card disabled';
    div.id = `res-${res.id}`;
    div.innerHTML = `
      <div class="research-top"><span>${res.icon}</span><span>${res.name}</span></div>
      <div class="research-desc">${res.desc}</div>
      <div class="research-cost">💰 ${formatNum(res.cost)} 杯</div>
    `;
    div.addEventListener('click', () => {
      if (res.bought || gameState.coffees < res.cost) return;
      gameState.coffees -= res.cost;
      res.bought = true;
      if (res.type === 'click') gameState.baseClickPower *= res.mult;
      else if (res.type === 'upgrade') {
        const target = gameState.upgrades.find(u => u.id === res.target);
        if (target) target.mult *= res.mult;
      } else if (res.type === 'global') gameState.globalMult *= res.mult;
      playSound('buy');
      showToast(`🔬 研究完了: ${res.name}！`);
      renderResearch();
      updateUI();
    });
    resListEl.appendChild(div);
  });
}

function renderMenus() {
  const grid = document.getElementById('menu-grid');
  grid.innerHTML = '';
  MENU_LIST.forEach(m => {
    const unlocked = gameState.unlockedMenus.includes(m.id);
    const div = document.createElement('div');
    div.className = `achieve-item ${unlocked ? 'unlocked' : 'locked'}`;
    div.innerHTML = `
      <div class="achieve-title">${unlocked ? m.icon : '❓'} ${unlocked ? m.name : '未発見のメニュー'}</div>
      <div class="achieve-desc">${unlocked ? m.desc : `累計 ${formatNum(m.req)} 杯で解放`}</div>
    `;
    grid.appendChild(div);
  });
}

function renderAchievements() {
  const grid = document.getElementById('achieve-grid');
  grid.innerHTML = '';
  ACHIEVEMENTS.forEach(ach => {
    const unlocked = gameState.unlockedAchievements.includes(ach.id);
    const div = document.createElement('div');
    div.className = `achieve-item ${unlocked ? 'unlocked' : 'locked'}`;
    div.innerHTML = `
      <div class="achieve-title">${unlocked ? '🏆' : '🔒'} ${ach.name}</div>
      <div class="achieve-desc">${ach.desc}</div>
    `;
    grid.appendChild(div);
  });
}

document.getElementById('train-btn').addEventListener('click', () => {
  const cost = getTrainCost();
  if (gameState.coffees >= cost) {
    gameState.coffees -= cost;
    gameState.baristaLv++;
    playSound('buy');
    showToast(`🧑‍🍳 看板バリスタが Lv.${gameState.baristaLv} に成長！`);
    checkUnlocks();
    updateUI();
  }
});

document.getElementById('coffee-btn').addEventListener('click', (e) => {
  const gain = getClickPower();
  gameState.coffees += gain;
  gameState.totalEarned += gain;
  gameState.totalClicks++;
  playSound('click');

  const el = document.createElement('div');
  el.className = 'floating-text';
  el.textContent = `+${formatNum(gain)}`;
  el.style.left = `${e.clientX - 20}px`;
  el.style.top = `${e.clientY - 20}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);

  for (let i = 0; i < 3; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = '🫘';
    p.style.left = `${e.clientX}px`;
    p.style.top = `${e.clientY}px`;
    p.style.setProperty('--dx', `${(Math.random() - 0.5) * 140}px`);
    p.style.setProperty('--dy', `${(Math.random() - 0.8) * 140}px`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 700);
  }
  checkUnlocks();
  updateUI();
});
function spawnGoldenBean() {
  if (document.querySelector('.golden-bean')) return;
  const bean = document.createElement('div');
  bean.className = 'golden-bean';
  bean.textContent = '✨🫘';
  bean.style.left = `${Math.random() * (window.innerWidth - 100) + 30}px`;
  bean.style.top = `${Math.random() * (window.innerHeight - 100) + 30}px`;
  bean.addEventListener('click', () => {
    playSound('golden');
    bean.remove();
    feverMult = 7;
    feverTimer = 30;
    document.getElementById('fever-banner').classList.remove('hidden');
    document.querySelector('.coffee-section').classList.add('fever-active');
    showToast('🔥 ゴールデンフィーバー！30秒間 生産力7倍！');
    updateUI();
  });
  document.body.appendChild(bean);
  setTimeout(() => { if (bean.parentNode) bean.remove(); }, 12000);
}
setInterval(() => { if (Math.random() < 0.6) spawnGoldenBean(); }, 45000);

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buyMultiplier = parseInt(btn.dataset.mult, 10);
    updateUI();
  });
});

document.getElementById('menu-btn').addEventListener('click', () => {
  renderMenus();
  document.getElementById('menu-modal').classList.remove('hidden');
});
document.getElementById('close-menu').addEventListener('click', () => document.getElementById('menu-modal').classList.add('hidden'));
document.getElementById('achieve-btn').addEventListener('click', () => {
  renderAchievements();
  document.getElementById('achieve-modal').classList.remove('hidden');
});
document.getElementById('close-achieve').addEventListener('click', () => document.getElementById('achieve-modal').classList.add('hidden'));
document.getElementById('close-offline').addEventListener('click', () => document.getElementById('offline-modal').classList.add('hidden'));

function calcGainPrestige() {
  if (gameState.totalEarned < 1000000) return 0;
  return Math.max(0, Math.floor(Math.sqrt(gameState.totalEarned / 1000000)) - gameState.prestigePoints);
}

document.getElementById('prestige-btn').addEventListener('click', () => {
  document.getElementById('current-prestige').textContent = gameState.prestigePoints.toLocaleString();
  document.getElementById('current-bonus').textContent = (gameState.prestigePoints * 10).toLocaleString();
  document.getElementById('gain-prestige').textContent = `+${calcGainPrestige().toLocaleString()}`;
  document.getElementById('prestige-modal').classList.remove('hidden');
});
document.getElementById('cancel-prestige').addEventListener('click', () => document.getElementById('prestige-modal').classList.add('hidden'));
document.getElementById('confirm-prestige').addEventListener('click', () => {
  const gain = calcGainPrestige();
  if (gain <= 0) return alert('名声ポイントを獲得するには、累計100万杯以上の生産が必要です！');
  gameState.prestigePoints += gain;
  gameState.coffees = 0;
  gameState.baseClickPower = 1;
  gameState.globalMult = 1;
  gameState.baristaLv = 1;
  gameState.upgrades = JSON.parse(JSON.stringify(INITIAL_UPGRADES));
  gameState.research = JSON.parse(JSON.stringify(INITIAL_RESEARCH));
  document.getElementById('prestige-modal').classList.add('hidden');
  playSound('golden');
  checkUnlocks();
  saveGame(false);
  renderResearch(); renderShop(); updateUI();
  showToast(`👑 転生完了！名声 +${gain}pt 獲得！`);
});

let newsIdx = 0;
setInterval(() => {
  newsIdx = (newsIdx + 1) % NEWS_LIST.length;
  document.getElementById('news-text').textContent = NEWS_LIST[newsIdx];
}, 12000);

function showToast(msg) {
  const toastEl = document.getElementById('toast');
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2500);
}

function saveGame(showMsg = false) {
  gameState.lastSaveTime = Date.now();
  localStorage.setItem('coffeeClickerUltimate', JSON.stringify(gameState));
  if (showMsg) showToast('💾 セーブしました！');
}

function loadGame() {
  const saved = localStorage.getItem('coffeeClickerUltimate');
  if (saved) {
    Object.assign(gameState, JSON.parse(saved));
    INITIAL_UPGRADES.forEach(u => { if (!gameState.upgrades.find(x => x.id === u.id)) gameState.upgrades.push(JSON.parse(JSON.stringify(u))); });
    INITIAL_RESEARCH.forEach(r => { if (!gameState.research.find(x => x.id === r.id)) gameState.research.push(JSON.parse(JSON.stringify(r))); });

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
}

document.getElementById('save-btn').addEventListener('click', () => saveGame(true));
document.getElementById('reset-btn').addEventListener('click', () => {
  if (confirm('図鑑や実績・名声も含めて完全に初期化しますか？')) {
    localStorage.removeItem('coffeeClickerUltimate');
    location.reload();
  }
});

setInterval(() => {
  const cps = getTotalCPS();
  if (cps > 0) {
    const earned = cps / 10;
    gameState.coffees += earned;
    gameState.totalEarned += earned;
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

setInterval(() => saveGame(false), 15000);

loadGame();
renderMenus();
renderAchievements();
renderResearch();
renderShop();
updateUI();
