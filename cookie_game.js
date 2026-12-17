let state = {
  cookies: 0, totalCookies: 0, clicks: 0, goldenClicks: 0,
  prestige: 0, boughtUps: [], unlockedAchs: [],
  blds: JSON.parse(JSON.stringify(BUILDINGS))
};
let multMode = 1, cpsMult = 1, clickMult = 1, buffSec = 0;

function fmt(n) {
  if (n < 10000) return Math.floor(n).toLocaleString();
  const u = ['', '万', '億', '兆', '京', '垓'];
  const t = Math.floor(Math.log10(n) / 4);
  return t >= u.length ? n.toExponential(2) : (n / Math.pow(10, t * 4)).toFixed(2) + u[t];
}

function getBldMult(id) {
  let m = 1;
  UPGRADES.forEach(u => {
    if (state.boughtUps.includes(u.id) && u.target === id) m *= u.mult;
  });
  return m;
}

function getMilkBonus() {
  return 1 + state.unlockedAchs.length * 0.04;
}

function getPrestigeBonus() {
  return 1 + state.prestige * 0.1;
}

function getTotalCpS() {
  let total = 0;
  state.blds.forEach(b => {
    total += b.count * b.baseCps * getBldMult(b.id);
  });
  return total * getMilkBonus() * getPrestigeBonus() * cpsMult;
}

function getClickPower() {
  const cMult = getBldMult('cursor');
  const cpsPart = getTotalCpS() * 0.02;
  return Math.max(1, (1 * cMult + cpsPart) * getMilkBonus() * getPrestigeBonus() * clickMult);
}

function getBldCost(bld, amt) {
  let sum = 0;
  for (let i = 0; i < amt; i++) {
    sum += Math.floor(bld.baseCost * Math.pow(1.15, bld.count + i));
  }
  return sum;
}

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2400);
}

function renderCursorRing() {
  const ring = document.getElementById('cursor-ring');
  const count = Math.min(36, getBldCount(state, 'cursor'));
  ring.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const deg = (360 / count) * i;
    const rad = (deg * Math.PI) / 180;
    const x = 117 + Math.cos(rad) * 106 - 8;
    const y = 117 + Math.sin(rad) * 106 - 8;
    const span = document.createElement('span');
    span.className = 'mini-pointer';
    span.textContent = '👆';
    span.style.left = `${x}px`;
    span.style.top = `${y}px`;
    span.style.transform = `rotate(${deg - 90}deg)`;
    ring.appendChild(span);
  }
}

function renderShowcase() {
  const box = document.getElementById('building-showcase');
  box.innerHTML = '';
  state.blds.forEach(b => {
    if (b.id === 'cursor' || b.count === 0) return;
    const row = document.createElement('div');
    row.className = 'show-row';
    const icons = b.icon.repeat(Math.min(28, b.count));
    row.innerHTML = `<div class="show-head"><span>${b.name} (${b.count})</span><span>毎秒 +${fmt(b.count * b.baseCps * getBldMult(b.id) * getMilkBonus() * getPrestigeBonus() * cpsMult)}</span></div><div class="show-icons">${icons}</div>`;
    box.appendChild(row);
  });
  if (!box.innerHTML) {
    box.innerHTML = '<div style="text-align:center;color:#bcaaa4;padding:30px;font-size:0.85rem;">右側の店舗で「グランマ」や「クッキー農場」を購入すると、ここに施設が並びます！</div>';
  }
}
function renderStore() {
  const upGrid = document.getElementById('upgrade-grid');
  upGrid.innerHTML = '';
  UPGRADES.forEach(u => {
    if (state.boughtUps.includes(u.id)) return;
    if (getBldCount(state, u.target) < u.req) return;
    const tile = document.createElement('div');
    tile.className = 'up-tile'; tile.id = `up-${u.id}`;
    tile.title = `${u.name} (価格: ${fmt(u.cost)})\n${u.desc}`;
    tile.textContent = u.icon;
    tile.onclick = () => {
      if (state.cookies < u.cost) return toast('クッキーが足りません！');
      state.cookies -= u.cost; state.boughtUps.push(u.id);
      toast(`✨ アップグレード「${u.name}」を購入！`);
      renderStore(); renderCursorRing(); renderShowcase(); updateUI();
    };
    upGrid.appendChild(tile);
  });

  const bList = document.getElementById('building-list');
  bList.innerHTML = '';
  state.blds.forEach(b => {
    const row = document.createElement('div');
    row.className = 'bld-row'; row.id = `bld-${b.id}`;
    row.title = `${b.name}: ${b.desc}`;
    row.innerHTML = `<div class="bld-left"><div class="bld-icon">${b.icon}</div><div><div class="bld-name">${b.name}</div><div class="bld-cost">🍪 0</div></div></div><div class="bld-count">${b.count}</div>`;
    row.onclick = () => {
      const cost = getBldCost(b, multMode);
      if (state.cookies < cost) return;
      state.cookies -= cost; b.count += multMode;
      renderStore(); renderCursorRing(); renderShowcase(); updateUI();
    };
    bList.appendChild(row);
  });
}

function checkAchievements() {
  let added = false;
  ACHIEVEMENTS.forEach(a => {
    if (!state.unlockedAchs.includes(a.id) && a.check(state)) {
      state.unlockedAchs.push(a.id);
      toast(`🏆 実績解除: ${a.name}`);
      added = true;
    }
  });
  if (added) renderStatsAndAchs();
}

function renderStatsAndAchs() {
  const pct = Math.round((state.unlockedAchs.length / ACHIEVEMENTS.length) * 100);
  document.getElementById('ach-count').textContent = state.unlockedAchs.length;
  document.getElementById('milk-pct').textContent = pct;
  document.getElementById('milk-wave').style.height = `${15 + pct * 0.75}%`;

  const grid = document.getElementById('ach-grid');
  grid.innerHTML = ACHIEVEMENTS.map(a => {
    const ok = state.unlockedAchs.includes(a.id);
    return `<div class="ach-card ${ok ? 'unlocked' : 'locked'}"><b>${ok ? '🏆' : '🔒'} ${a.name}</b><br>${a.desc}</div>`;
  }).join('');
}

function updateUI() {
  const cps = getTotalCpS();
  document.getElementById('cookies').textContent = fmt(state.cookies);
  document.getElementById('cps').textContent = cps < 10 ? cps.toFixed(1) : fmt(cps);
  document.getElementById('heavenly-chips').textContent = fmt(state.prestige);
  document.getElementById('cur-prestige').textContent = fmt(state.prestige);
  document.getElementById('cur-pbonus').textContent = fmt(state.prestige * 10);

  const gain = state.totalCookies < 1000000 ? 0 : Math.max(0, Math.floor(Math.cbrt(state.totalCookies / 1000000)) - state.prestige);
  document.getElementById('gain-prestige').textContent = `+${fmt(gain)}`;

  document.getElementById('stats-box').innerHTML = `
    現在所持クッキー: <b>${fmt(state.cookies)}</b><br>
    累計焼いたクッキー: <b>${fmt(state.totalCookies)}</b><br>
    1クリックあたりの生産量: <b>${fmt(getClickPower())}</b><br>
    総クリック回数: <b>${fmt(state.clicks)}</b> 回 ｜ ゴールデンクッキー: <b>${state.goldenClicks}</b> 回
  `;

  UPGRADES.forEach(u => {
    const el = document.getElementById(`up-${u.id}`);
    if (el) {
      el.classList.toggle('affordable', state.cookies >= u.cost);
      el.classList.toggle('locked', state.cookies < u.cost);
    }
  });
  state.blds.forEach(b => {
    const el = document.getElementById(`bld-${b.id}`);
    const cost = getBldCost(b, multMode);
    if (el) {
      el.querySelector('.bld-cost').textContent = `🍪 ${fmt(cost)}`;
      el.querySelector('.bld-count').textContent = b.count;
      el.classList.toggle('locked', state.cookies < cost);
    }
  });
}

document.getElementById('big-cookie').innerHTML = getCookieSVG(false);
document.getElementById('big-cookie').onclick = (e) => {
  const p = getClickPower();
  state.cookies += p; state.totalCookies += p; state.clicks++;
  const pop = document.createElement('div'); pop.className = 'pop-text'; pop.textContent = `+${fmt(p)}`;
  pop.style.left = `${e.clientX - 20}px`; pop.style.top = `${e.clientY - 25}px`;
  document.body.appendChild(pop); setTimeout(() => pop.remove(), 900);
  checkAchievements(); updateUI();
};

document.querySelectorAll('.nav-tab[data-tab]').forEach(btn => btn.onclick = () => {
  document.querySelectorAll('.nav-tab[data-tab]').forEach(x => x.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.center-body').forEach(v => v.classList.add('hidden'));
  document.getElementById(btn.dataset.tab).classList.remove('hidden');
});

document.querySelectorAll('.mult-btn').forEach(btn => btn.onclick = () => {
  document.querySelectorAll('.mult-btn').forEach(x => x.classList.remove('active'));
  btn.classList.add('active'); multMode = parseInt(btn.dataset.m, 10); updateUI();
});

document.getElementById('ascend-btn').onclick = () => {
  const gain = state.totalCookies < 1000000 ? 0 : Math.max(0, Math.floor(Math.cbrt(state.totalCookies / 1000000)) - state.prestige);
  if (gain <= 0) return toast('昇天には累計100万クッキー以上が必要です！');
  if (!confirm(`昇天して名声レベル +${gain}（生産力 +${gain * 10}%）を獲得しますか？`)) return;
  state.prestige += gain; state.cookies = 0; state.boughtUps = [];
  state.blds = JSON.parse(JSON.stringify(BUILDINGS));
  renderStore(); renderCursorRing(); renderShowcase(); updateUI();
  toast(`👼 天界へ昇天完了！名声レベルが ${state.prestige} になりました！`);
};

document.getElementById('save-btn').onclick = () => { localStorage.setItem('pureCookieSave', JSON.stringify(state)); toast('💾 セーブしました！'); };
document.getElementById('reset-btn').onclick = () => { if (confirm('すべてのセーブデータを消去しますか？')) { localStorage.removeItem('pureCookieSave'); location.reload(); } };

const saved = localStorage.getItem('pureCookieSave');
if (saved) Object.assign(state, JSON.parse(saved));
renderStore(); renderCursorRing(); renderShowcase(); renderStatsAndAchs(); updateUI();

setInterval(() => {
  const gain = getTotalCpS() / 10;
  if (gain > 0) { state.cookies += gain; state.totalCookies += gain; checkAchievements(); }
  updateUI();
}, 100);

setInterval(() => {
  if (buffSec > 0) {
    buffSec--; document.getElementById('buff-sec').textContent = buffSec;
    if (buffSec <= 0) { cpsMult = 1; clickMult = 1; document.getElementById('buff-bar').classList.add('hidden'); }
  }
  if (Math.random() < 0.04 && !document.querySelector('.golden-cookie')) {
    const gc = document.createElement('div'); gc.className = 'golden-cookie';
    gc.innerHTML = getCookieSVG(true);
    gc.style.left = `${Math.random() * (window.innerWidth - 100) + 20}px`;
    gc.style.top = `${Math.random() * (window.innerHeight - 120) + 30}px`;
    gc.onclick = () => {
      gc.remove(); state.goldenClicks++; checkAchievements();
      const r = Math.random();
      if (r < 0.4) {
        cpsMult = 7; buffSec = 77;
        document.getElementById('buff-name').textContent = 'フィーバー（CpS 7倍）';
        document.getElementById('buff-bar').classList.remove('hidden');
        toast('✨ ゴールデンクッキー！77秒間、生産力7倍！');
      } else if (r < 0.75) {
        clickMult = 777; buffSec = 13;
        document.getElementById('buff-name').textContent = 'クリックフレンジー（クリック777倍）';
        document.getElementById('buff-bar').classList.remove('hidden');
        toast('🔥 クリックフレンジー！13秒間クリック力777倍！');
      } else {
        const bonus = Math.max(100, getTotalCpS() * 900);
        state.cookies += bonus; state.totalCookies += bonus;
        toast(`🍀 ラッキー！+${fmt(bonus)} クッキー獲得！`);
      }
      updateUI();
    };
    document.body.appendChild(gc); setTimeout(() => { if (gc.parentNode) gc.remove(); }, 12000);
  }
}, 1000);

setInterval(() => {
  document.getElementById('news-ticker').textContent = NEWS_LIST[Math.floor(Math.random() * NEWS_LIST.length)];
  localStorage.setItem('pureCookieSave', JSON.stringify(state));
}, 15000);
