// ゲーム状態
let gameState = {
  coffees: 0,
  clickPower: 1,
  upgrades: [
    { id: 'drip', name: 'ハンドドリップ', icon: '🫖', baseCost: 15, cps: 0.5, count: 0, desc: '丁寧に1杯ずつ抽出' },
    { id: 'grinder', name: '電動ミル', icon: '⚙️', baseCost: 100, cps: 3, count: 0, desc: '豆を素早く挽く' },
    { id: 'barista', name: '新人バリスタ', icon: '🧑‍🍳', baseCost: 500, cps: 12, count: 0, desc: '笑顔でコーヒーを提供' },
    { id: 'espresso', name: 'エスプレッソマシン', icon: '🤖', baseCost: 2000, cps: 45, count: 0, desc: '本格クレマを高速抽出' },
    { id: 'roastery', name: '自家焙煎所', icon: '🔥', baseCost: 10000, cps: 200, count: 0, desc: '香ばしい豆を大量生産' },
    { id: 'chain', name: '全国チェーン展開', icon: '🏢', baseCost: 50000, cps: 1000, count: 0, desc: '世界中にカフェを出店' }
  ]
};

// Web Audio API で効果音を生成（外部ファイル不要）
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  if (type === 'click') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(500, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
  } else if (type === 'buy') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(400, audioCtx.currentTime);
    osc.frequency.setValueAtTime(600, audioCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.2);
  }
}

// DOM要素
const coffeeCountEl = document.getElementById('coffee-count');
const cpsEl = document.getElementById('cps');
const coffeeBtn = document.getElementById('coffee-btn');
const shopListEl = document.getElementById('shop-list');
const toastEl = document.getElementById('toast');

// コスト計算（購入ごとに1.15倍）
function getCost(item) {
  return Math.floor(item.baseCost * Math.pow(1.15, item.count));
}

// 合計CPS計算
function getTotalCPS() {
  return gameState.upgrades.reduce((sum, item) => sum + (item.cps * item.count), 0);
}

// 画面更新
function updateUI() {
  coffeeCountEl.textContent = Math.floor(gameState.coffees).toLocaleString();
  cpsEl.textContent = getTotalCPS().toFixed(1);

  gameState.upgrades.forEach(item => {
    const cost = getCost(item);
    const el = document.getElementById(`item-${item.id}`);
    if (el) {
      el.querySelector('.item-cost').textContent = `💰 ${cost.toLocaleString()} 杯`;
      el.querySelector('.item-count').textContent = item.count;
      if (gameState.coffees >= cost) {
        el.classList.remove('disabled');
      } else {
        el.classList.add('disabled');
      }
    }
  });
}

// ショップ初期描画
function renderShop() {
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
          <p>${item.desc} (+${item.cps}/秒)</p>
          <div class="item-cost">💰 ${getCost(item).toLocaleString()} 杯</div>
        </div>
      </div>
      <div class="item-count">${item.count}</div>
    `;
    div.addEventListener('click', () => buyUpgrade(item.id));
    shopListEl.appendChild(div);
  });
}

// アップグレード購入
function buyUpgrade(id) {
  const item = gameState.upgrades.find(u => u.id === id);
  const cost = getCost(item);
  if (gameState.coffees >= cost) {
    gameState.coffees -= cost;
    item.count++;
    playSound('buy');
    updateUI();
  }
}

// 浮遊テキスト演出
function spawnFloatingText(x, y, text) {
  const el = document.createElement('div');
  el.className = 'floating-text';
  el.textContent = text;
  el.style.left = `${x - 20}px`;
  el.style.top = `${y - 20}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

// コーヒーボタンクリック
coffeeBtn.addEventListener('click', (e) => {
  gameState.coffees += gameState.clickPower;
  playSound('click');
  spawnFloatingText(e.clientX, e.clientY, `+${gameState.clickPower}`);
  updateUI();
});

// セーブ＆ロード
function saveGame(showMsg = false) {
  localStorage.setItem('coffeeClickerSave', JSON.stringify(gameState));
  if (showMsg) {
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 2000);
  }
}

function loadGame() {
  const saved = localStorage.getItem('coffeeClickerSave');
  if (saved) {
    const parsed = JSON.parse(saved);
    gameState.coffees = parsed.coffees || 0;
    gameState.clickPower = parsed.clickPower || 1;
    if (parsed.upgrades) {
      parsed.upgrades.forEach(savedItem => {
        const target = gameState.upgrades.find(u => u.id === savedItem.id);
        if (target) target.count = savedItem.count;
      });
    }
  }
}

document.getElementById('save-btn').addEventListener('click', () => saveGame(true));
document.getElementById('reset-btn').addEventListener('click', () => {
  if (confirm('本当にデータを初期化しますか？')) {
    localStorage.removeItem('coffeeClickerSave');
    location.reload();
  }
});

// メインループ（0.1秒ごとに加算）
setInterval(() => {
  const cps = getTotalCPS();
  if (cps > 0) {
    gameState.coffees += cps / 10;
    updateUI();
  }
}, 100);

// 15秒ごとにオートセーブ
setInterval(() => saveGame(false), 15000);

// 初期化
loadGame();
renderShop();
updateUI();
