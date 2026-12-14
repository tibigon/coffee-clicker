const INITIAL_UPGRADES = [
  { id: 'drip', name: 'ハンドドリップ', icon: '🫖', baseCost: 15, cps: 0.5, count: 0, mult: 1, desc: '丁寧に1杯ずつ抽出' },
  { id: 'grinder', name: '電動ミル', icon: '⚙️', baseCost: 100, cps: 3, count: 0, mult: 1, desc: '豆を素早く挽く' },
  { id: 'barista', name: '新人バリスタ', icon: '🧑‍🍳', baseCost: 500, cps: 12, count: 0, mult: 1, desc: '笑顔でコーヒーを提供' },
  { id: 'espresso', name: 'エスプレッソマシン', icon: '🤖', baseCost: 2000, cps: 45, count: 0, mult: 1, desc: '本格クレマを高速抽出' },
  { id: 'roastery', name: '自家焙煎所', icon: '🔥', baseCost: 10000, cps: 200, count: 0, mult: 1, desc: '香ばしい豆を大量生産' },
  { id: 'chain', name: '全国チェーン展開', icon: '🏢', baseCost: 50000, cps: 1000, count: 0, mult: 1, desc: '世界中にカフェを出店' }
];

const INITIAL_RESEARCH = [
  { id: 'r_click1', name: 'こだわりの豆', icon: '🫘', cost: 100, type: 'click', mult: 2, bought: false, desc: 'クリック生産量 2倍' },
  { id: 'r_drip1', name: '黄金比レシピ', icon: '📜', cost: 300, type: 'upgrade', target: 'drip', mult: 2, bought: false, desc: 'ハンドドリップ効率 2倍' },
  { id: 'r_click2', name: 'バリスタの極意', icon: '✨', cost: 1500, type: 'click', mult: 2, bought: false, desc: 'クリック生産量 2倍' },
  { id: 'r_barista1', name: 'ラテアート研修', icon: '🎨', cost: 5000, type: 'upgrade', target: 'barista', mult: 2, bought: false, desc: 'バリスタ効率 2倍' },
  { id: 'r_espresso1', name: '高圧スチーム', icon: '💨', cost: 20000, type: 'upgrade', target: 'espresso', mult: 2, bought: false, desc: 'エスプレッソ効率 2倍' },
  { id: 'r_all1', name: '伝説のブレンド', icon: '👑', cost: 100000, type: 'global', mult: 1.5, bought: false, desc: '全生産効率 1.5倍' }
];

let gameState = {
  coffees: 0,
  totalEarned: 0,
  baseClickPower: 1,
  globalMult: 1,
  prestigePoints: 0,
  upgrades: JSON.parse(JSON.stringify(INITIAL_UPGRADES)),
  research: JSON.parse(JSON.stringify(INITIAL_RESEARCH))
};

let feverMult = 1;
let feverTimer = 0;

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
    osc.frequency.exponentialRampToValueAtTime(820, now + 0.07);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.07);
    osc.start(); osc.stop(now + 0.07);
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

function getPrestigeMultiplier() {
  return 1 + (gameState.prestigePoints * 0.1);
}

function getClickPower() {
  return Math.floor(gameState.baseClickPower * gameState.globalMult * getPrestigeMultiplier() * feverMult);
}

function getTotalCPS() {
  const rawCps = gameState.upgrades.reduce((sum, item) => sum + (item.cps * item.mult * item.count), 0);
  return rawCps * gameState.globalMult * getPrestigeMultiplier() * feverMult;
}

function getCost(item) {
  return Math.floor(item.baseCost * Math.pow(1.15, item.count));
}

function updateUI() {
  document.getElementById('coffee-count').textContent = Math.floor(gameState.coffees).toLocaleString();
  document.getElementById('cps').textContent = getTotalCPS().toFixed(1);
  document.getElementById('cpc').textContent = getClickPower().toLocaleString();

  const badge = document.getElementById('prestige-badge');
  if (gameState.prestigePoints > 0) {
    badge.classList.remove('hidden');
    document.getElementById('prestige-bonus').textContent = (gameState.prestigePoints * 10).toLocaleString();
  } else {
    badge.classList.add('hidden');
  }

  gameState.upgrades.forEach(item => {
    const cost = getCost(item);
    const el = document.getElementById(`item-${item.id}`);
    if (el) {
      el.querySelector('.item-cost').textContent = `💰 ${cost.toLocaleString()} 杯`;
      el.querySelector('.item-count').textContent = item.count;
      const itemCps = (item.cps * item.mult * gameState.globalMult * getPrestigeMultiplier()).toFixed(1);
      el.querySelector('.item-desc').textContent = `${item.desc} (+${itemCps}/秒)`;
      el.classList.toggle('disabled', gameState.coffees < cost);
    }
  });

  gameState.research.forEach(res => {
    const el = document.getElementById(`res-${res.id}`);
    if (el && !res.bought) {
      el.classList.toggle('disabled', gameState.coffees < res.cost);
    }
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
          <div class="item-cost">💰 ${getCost(item).toLocaleString()} 杯</div>
        </div>
      </div>
      <div class="item-count">${item.count}</div>
    `;
    div.addEventListener('click', () => {
      const cost = getCost(item);
      if (gameState.coffees >= cost) {
        gameState.coffees -= cost;
        item.count++;
        playSound('buy');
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
    resListEl.innerHTML = '<p style="color:#8c5a32; font-size:0.85rem; padding:10px;">🎉 すべての研究が完了しました！</p>';
    return;
  }

  available.forEach(res => {
    const div = document.createElement('div');
    div.className = 'research-card disabled';
    div.id = `res-${res.id}`;
    div.innerHTML = `
      <div class="research-top"><span>${res.icon}</span><span>${res.name}</span></div>
      <div class="research-desc">${res.desc}</div>
      <div class="research-cost">💰 ${res.cost.toLocaleString()} 杯</div>
    `;
    div.addEventListener('click', () => buyResearch(res.id));
    resListEl.appendChild(div);
  });
}
function buyResearch(id) {
  const res = gameState.research.find(r => r.id === id);
  if (!res || res.bought || gameState.coffees < res.cost) return;

  gameState.coffees -= res.cost;
  res.bought = true;

  if (res.type === 'click') {
    gameState.baseClickPower *= res.mult;
  } else if (res.type === 'upgrade') {
    const target = gameState.upgrades.find(u => u.id === res.target);
    if (target) target.mult *= res.mult;
  } else if (res.type === 'global') {
    gameState.globalMult *= res.mult;
  }

  playSound('buy');
  showToast(`🔬 研究完了: ${res.name}！`);
  renderResearch();
  updateUI();
}

function spawnGoldenBean() {
  if (document.querySelector('.golden-bean')) return;

  const bean = document.createElement('div');
  bean.className = 'golden-bean';
  bean.textContent = '✨🫘';
  bean.title = 'クリックでフィーバー発動！';

  const x = Math.random() * (window.innerWidth - 100) + 30;
  const y = Math.random() * (window.innerHeight - 100) + 30;
  bean.style.left = `${x}px`;
  bean.style.top = `${y}px`;

  bean.addEventListener('click', () => {
    playSound('golden');
    bean.remove();
    activateFever();
  });

  document.body.appendChild(bean);

  setTimeout(() => {
    if (bean.parentNode) bean.remove();
  }, 12000);
}

function activateFever() {
  feverMult = 7;
  feverTimer = 30;
  document.getElementById('fever-banner').classList.remove('hidden');
  document.querySelector('.coffee-section').classList.add('fever-active');
  showToast('🔥 ゴールデンフィーバー！30秒間 生産力7倍！');
  updateUI();
}

setInterval(() => {
  if (Math.random() < 0.6) spawnGoldenBean();
}, 45000);

document.getElementById('coffee-btn').addEventListener('click', (e) => {
  const gain = getClickPower();
  gameState.coffees += gain;
  gameState.totalEarned += gain;
  playSound('click');

  const el = document.createElement('div');
  el.className = 'floating-text';
  el.textContent = `+${gain.toLocaleString()}`;
  el.style.left = `${e.clientX - 20}px`;
  el.style.top = `${e.clientY - 20}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);

  updateUI();
});

function calcGainPrestige() {
  if (gameState.totalEarned < 1000000) return 0;
  const totalPossible = Math.floor(Math.sqrt(gameState.totalEarned / 1000000));
  return Math.max(0, totalPossible - gameState.prestigePoints);
}

document.getElementById('prestige-btn').addEventListener('click', () => {
  const gain = calcGainPrestige();
  document.getElementById('current-prestige').textContent = gameState.prestigePoints.toLocaleString();
  document.getElementById('current-bonus').textContent = (gameState.prestigePoints * 10).toLocaleString();
  document.getElementById('gain-prestige').textContent = `+${gain.toLocaleString()}`;
  document.getElementById('prestige-modal').classList.remove('hidden');
});

document.getElementById('cancel-prestige').addEventListener('click', () => {
  document.getElementById('prestige-modal').classList.add('hidden');
});

document.getElementById('confirm-prestige').addEventListener('click', () => {
  const gain = calcGainPrestige();
  if (gain <= 0) {
    alert('名声ポイントを獲得するには、累計100万杯以上のコーヒーを生産する必要があります！');
    return;
  }

  gameState.prestigePoints += gain;
  gameState.coffees = 0;
  gameState.baseClickPower = 1;
  gameState.globalMult = 1;
  gameState.upgrades = JSON.parse(JSON.stringify(INITIAL_UPGRADES));
  gameState.research = JSON.parse(JSON.stringify(INITIAL_RESEARCH));

  document.getElementById('prestige-modal').classList.add('hidden');
  playSound('golden');
  saveGame(false);
  renderResearch();
  renderShop();
  updateUI();
  showToast(`👑 転生完了！名声 +${gain}pt 獲得！`);
});

function showToast(msg) {
  const toastEl = document.getElementById('toast');
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2500);
}

function saveGame(showMsg = false) {
  localStorage.setItem('coffeeClickerDeluxe', JSON.stringify(gameState));
  if (showMsg) showToast('💾 セーブしました！');
}

function loadGame() {
  const saved = localStorage.getItem('coffeeClickerDeluxe');
  if (saved) {
    const parsed = JSON.parse(saved);
    Object.assign(gameState, parsed);
  }
}

document.getElementById('save-btn').addEventListener('click', () => saveGame(true));
document.getElementById('reset-btn').addEventListener('click', () => {
  if (confirm('名声ポイントも含めて完全に初期化しますか？')) {
    localStorage.removeItem('coffeeClickerDeluxe');
    location.reload();
  }
});

setInterval(() => {
  const cps = getTotalCPS();
  if (cps > 0) {
    const earned = cps / 10;
    gameState.coffees += earned;
    gameState.totalEarned += earned;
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
renderResearch();
renderShop();
updateUI();
