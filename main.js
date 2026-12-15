let state = {
  kcal: 0, total: 0, foodLv: 1, stomach: 0, stomachMax: 100,
  prestige: 0, champLv: 0, gacha: {}, gachaPulls: 0,
  items: JSON.parse(JSON.stringify(SHOP_ITEMS))
};
let buyMult = 1, fever = 1, feverSec = 0, champTimer = null;

function fmt(n) {
  if (n < 10000) return Math.floor(n).toLocaleString();
  const u = ['', '万', '億', '兆', '京', '垓'];
  const t = Math.floor(Math.log10(n) / 4);
  return t >= u.length ? n.toExponential(2) : (n / Math.pow(10, t * 4)).toFixed(2) + u[t];
}

function getMult() {
  const fMult = (FOOD_STAGES.find(f => f.lv === state.foodLv) || FOOD_STAGES[FOOD_STAGES.length - 1]).mult;
  let gBonus = 0;
  GACHA_POOL.forEach(g => { const c = state.gacha[g.id] || 0; if (c > 0) gBonus += g.bonus * (1 + (c - 1) * 0.3); });
  return fMult * (1 + state.prestige * 0.15) * (1 + state.champLv * 0.2) * (1 + gBonus) * fever;
}

function getCPC() { return Math.max(1, Math.floor(getMult())); }
function getCPS() { return state.items.reduce((s, i) => s + i.cps * i.count, 0) * getMult(); }
function getCost(item, amt) {
  let sum = 0;
  for (let i = 0; i < amt; i++) sum += Math.floor(item.baseCost * Math.pow(1.15, item.count + i));
  return sum;
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

function addKcal(amt) {
  state.kcal += amt; state.total += amt; state.stomach += amt;
  if (state.stomach >= state.stomachMax) {
    const bonus = Math.floor(state.stomachMax * 0.5);
    state.kcal += bonus; state.total += bonus;
    state.stomach = 0; state.stomachMax = Math.floor(state.stomachMax * 1.35);
    toast(`満腹消化ボーナス！ +${fmt(bonus)} kcal`);
  }
}

function updateUI() {
  const stage = FOOD_STAGES.find(f => f.lv === state.foodLv) || FOOD_STAGES[FOOD_STAGES.length - 1];
  document.getElementById('food-title').textContent = `Lv.${stage.lv} ${stage.name}`;
  document.getElementById('kcal').textContent = fmt(state.kcal);
  const cps = getCPS();
  document.getElementById('cps').textContent = cps < 100 ? cps.toFixed(1) : fmt(cps);
  document.getElementById('cpc').textContent = fmt(getCPC());
  document.getElementById('stomach-cur').textContent = fmt(state.stomach);
  document.getElementById('stomach-max').textContent = fmt(state.stomachMax);
  document.getElementById('stomach-bar').style.width = `${Math.min(100, (state.stomach / state.stomachMax) * 100)}%`;

  const nextStage = FOOD_STAGES.find(f => f.lv === state.foodLv + 1);
  const evoBtn = document.getElementById('evolve-btn');
  if (nextStage) {
    evoBtn.innerHTML = `✨ 「${nextStage.name}」へ進化 (💰 ${fmt(stage.cost)} kcal)`;
    evoBtn.disabled = state.kcal < stage.cost;
  } else {
    evoBtn.textContent = '👑 最高ランク料理に到達！';
    evoBtn.disabled = true;
  }

  state.items.forEach(it => {
    const el = document.getElementById(`shop-${it.id}`);
    const cost = getCost(it, buyMult);
    if (el) {
      el.querySelector('.item-cost').textContent = `💰 ${fmt(cost)} kcal (×${buyMult})`;
      el.querySelector('.item-count').textContent = it.count;
      el.classList.toggle('disabled', state.kcal < cost);
    }
  });
}

function renderShop() {
  const list = document.getElementById('shop-list'); list.innerHTML = '';
  state.items.forEach(it => {
    const div = document.createElement('div');
    div.className = 'shop-item disabled'; div.id = `shop-${it.id}`;
    div.innerHTML = `<div class="item-info"><div class="item-badge">${it.code}</div><div class="item-details"><h3>${it.name}</h3><p>${it.desc} (+${it.cps}/秒)</p><div class="item-cost">💰 0</div></div></div><div class="item-count">${it.count}</div>`;
    div.onclick = () => {
      const cost = getCost(it, buyMult);
      if (state.kcal >= cost) { state.kcal -= cost; it.count += buyMult; updateUI(); }
    };
    list.appendChild(div);
  });
}

function openModal(title, html) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = html;
  document.getElementById('modal').classList.remove('hidden');
}

document.getElementById('eat-btn').onclick = (e) => {
  const gain = getCPC(); addKcal(gain);
  const t = document.createElement('div'); t.className = 'floating-text'; t.textContent = `+${fmt(gain)}`;
  t.style.left = `${e.clientX - 20}px`; t.style.top = `${e.clientY - 20}px`;
  document.body.appendChild(t); setTimeout(() => t.remove(), 750);
  updateUI();
};

document.getElementById('evolve-btn').onclick = () => {
  const stage = FOOD_STAGES.find(f => f.lv === state.foodLv);
  if (stage && state.kcal >= stage.cost && state.foodLv < FOOD_STAGES.length) {
    state.kcal -= stage.cost; state.foodLv++;
    document.getElementById('eat-btn').innerHTML = getFoodSVG(state.foodLv);
    toast(`料理が進化しました！`); updateUI();
  }
};

document.querySelectorAll('.mode-btn').forEach(b => b.onclick = () => {
  document.querySelectorAll('.mode-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); buyMult = parseInt(b.dataset.mult, 10); updateUI();
});

document.getElementById('champ-btn').onclick = () => {
  const boss = CHAMP_BOSSES[Math.min(state.champLv, CHAMP_BOSSES.length - 1)];
  let hp = boss.hp, sec = 30;
  openModal(`🏆 ${boss.name}`, `<p>制限時間: <b id="c-sec">30</b>秒 ｜ 残り量: <b id="c-hp">${fmt(hp)}</b> kcal</p><button id="c-eat" class="btn-primary" style="margin:12px 0;font-size:1.1rem;">全力で食べる！</button>`);
  document.getElementById('c-eat').onclick = () => {
    hp -= getCPC() * 2;
    if (hp <= 0) {
      clearInterval(champTimer); state.champLv++; addKcal(boss.reward);
      document.getElementById('modal').classList.add('hidden');
      toast(`大会優勝！報酬 +${fmt(boss.reward)} kcal ＆ 全効率+20%！`); updateUI();
    } else document.getElementById('c-hp').textContent = fmt(hp);
  };
  clearInterval(champTimer);
  champTimer = setInterval(() => {
    sec--; const sEl = document.getElementById('c-sec');
    if (!sEl) return clearInterval(champTimer);
    sEl.textContent = sec;
    if (sec <= 0) { clearInterval(champTimer); document.getElementById('modal').classList.add('hidden'); toast('時間切れ！スキルを鍛えて再挑戦しよう'); }
  }, 1000);
};

document.getElementById('gacha-btn').onclick = () => {
  const cost = Math.floor(400 * Math.pow(1.1, state.gachaPulls));
  const cards = GACHA_POOL.map(g => {
    const c = state.gacha[g.id] || 0;
    return `<div class="grid-card ${c > 0 ? 'unlocked' : 'locked'}"><b>[${g.rar}] ${c > 0 ? g.name : '？？？'}</b><br>${c > 0 ? `+${c - 1}凸 (効率+${Math.round(g.bonus * (1 + (c - 1) * 0.3) * 100)}%)` : '未所持'}</div>`;
  }).join('');
  openModal('🎰 秘伝の調味料ガチャ', `<button id="do-gacha" class="btn-primary">1回引く (💰${fmt(cost)} kcal)</button><div class="grid-list">${cards}</div>`);
  document.getElementById('do-gacha').onclick = () => {
    if (state.kcal < cost) return toast('kcalが足りません');
    state.kcal -= cost; state.gachaPulls++;
    const r = Math.random(), rar = r < 0.05 ? 'UR' : r < 0.2 ? 'SR' : r < 0.55 ? 'R' : 'N';
    const pool = GACHA_POOL.filter(x => x.rar === rar), pick = pool[Math.floor(Math.random() * pool.length)];
    state.gacha[pick.id] = (state.gacha[pick.id] || 0) + 1;
    toast(`[${pick.rar}] ${pick.name} を獲得！`); document.getElementById('gacha-btn').click(); updateUI();
  };
};

document.getElementById('dex-btn').onclick = () => {
  const html = FOOD_STAGES.map(f => `<div class="grid-card ${state.foodLv >= f.lv ? 'unlocked' : 'locked'}"><b>Lv.${f.lv} ${state.foodLv >= f.lv ? f.name : '？？？'}</b><br>基本倍率: ×${f.mult}</div>`).join('');
  openModal('📖 完食料理図鑑', `<div class="grid-list">${html}</div>`);
};

document.getElementById('prestige-btn').onclick = () => {
  const gain = state.total < 1000000 ? 0 : Math.max(0, Math.floor(Math.sqrt(state.total / 1000000)) - state.prestige);
  openModal('👑 伝説の転生', `<p>現在名声: <b>${state.prestige}</b> (+${state.prestige * 15}%)<br>獲得予定: <b>+${gain}</b></p><button id="do-pres" class="btn-primary" style="margin-top:10px;">転生を実行</button>`);
  document.getElementById('do-pres').onclick = () => {
    if (gain <= 0) return toast('累計100万kcal必要です');
    state.prestige += gain; state.kcal = 0; state.foodLv = 1; state.stomach = 0; state.stomachMax = 100;
    state.items = JSON.parse(JSON.stringify(SHOP_ITEMS));
    document.getElementById('eat-btn').innerHTML = getFoodSVG(1);
    document.getElementById('modal').classList.add('hidden'); renderShop(); updateUI(); toast(`転生完了！名声 +${gain}`);
  };
};

document.getElementById('modal-close').onclick = () => { clearInterval(champTimer); document.getElementById('modal').classList.add('hidden'); };
document.getElementById('save-btn').onclick = () => { localStorage.setItem('foodFighterSave', JSON.stringify(state)); toast('保存しました'); };
document.getElementById('reset-btn').onclick = () => { if (confirm('初期化しますか？')) { localStorage.removeItem('foodFighterSave'); location.reload(); } };

const saved = localStorage.getItem('foodFighterSave');
if (saved) Object.assign(state, JSON.parse(saved));
document.getElementById('eat-btn').innerHTML = getFoodSVG(state.foodLv);
renderShop(); updateUI();

setInterval(() => { const cps = getCPS(); if (cps > 0) { addKcal(cps / 10); updateUI(); } }, 100);
setInterval(() => localStorage.setItem('foodFighterSave', JSON.stringify(state)), 15000);
