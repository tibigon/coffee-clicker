let state = {
  money: 0, totalMoney: 0, plates: 0, dishLv: 1,
  dishHp: 20, dishMax: 20, mouth: 0, stomach: 0,
  prestige: 0, champLv: 0, gacha: {}, gachaPulls: 0,
  boughtUps: [],
  facs: JSON.parse(JSON.stringify(FACILITIES))
};
let multMode = 1, fever = 1, feverSec = 0, drinkCd = 0, champTimer = null;

function fmt(n) {
  if (n < 10000) return Math.floor(n).toLocaleString();
  const u = ['', '万', '億', '兆', '京', '垓'];
  const t = Math.floor(Math.log10(n) / 4);
  return t >= u.length ? n.toExponential(2) : (n / Math.pow(10, t * 4)).toFixed(2) + u[t];
}

function getFacVal(id) {
  const f = state.facs.find(x => x.id === id);
  return f ? f.count * f.val : 0;
}

function getUpMult(type) {
  let m = 1;
  UPGRADES.forEach(u => {
    if (state.boughtUps.includes(u.id) && (u.type === type || u.type === 'global')) m *= u.mult;
  });
  return m;
}

function getGlobalBonus() {
  let gB = 0;
  GACHA_ITEMS.forEach(g => { const c = state.gacha[g.id] || 0; if (c > 0) gB += g.bonus * (1 + (c - 1) * 0.3); });
  return (1 + state.prestige * 0.25) * (1 + state.champLv * 0.3) * (1 + gB) * fever;
}

function getBitePower() {
  return Math.max(1, Math.floor((2 + getFacVal('f_bite')) * getUpMult('bite') * getGlobalBonus()));
}
function getMouthMax() { return 25 + getFacVal('f_mouth'); }
function getStomachMax() { return Math.floor((120 + getFacVal('f_stomach')) * getUpMult('stomach')); }
function getDigestRate() { return Math.floor((10 + getFacVal('f_digest')) * getUpMult('digest') * getGlobalBonus()); }
function getAutoCPS() {
  const base = getFacVal('f_auto1') + getFacVal('f_auto2') + getFacVal('f_auto3') + getFacVal('f_auto4');
  return Math.floor(base * getUpMult('auto') * getGlobalBonus());
}

function getCost(fac, amt) {
  let sum = 0;
  for (let i = 0; i < amt; i++) sum += Math.floor(fac.baseCost * Math.pow(1.16, fac.count + i));
  return sum;
}

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

function setDish(lv) {
  const d = DISH_LIST.find(x => x.lv === lv) || DISH_LIST[DISH_LIST.length - 1];
  state.dishLv = d.lv; state.dishMax = d.hp; state.dishHp = d.hp;
}

function consumeFood(amount) {
  const maxS = getStomachMax();
  if (state.stomach >= maxS) return false;
  const eat = Math.min(amount, state.dishHp, maxS - state.stomach);
  state.dishHp -= eat;
  state.mouth += eat;

  const maxM = getMouthMax();
  if (state.mouth >= maxM) {
    state.stomach = Math.min(maxS, state.stomach + state.mouth);
    state.mouth = 0;
  }

  if (state.dishHp <= 0) {
    const d = DISH_LIST.find(x => x.lv === state.dishLv) || DISH_LIST[DISH_LIST.length - 1];
    const reward = Math.floor(d.reward * getGlobalBonus() * getUpMult('global'));
    state.money += reward; state.totalMoney += reward; state.plates++;
    state.dishHp = state.dishMax;
  }
  return true;
}
function updateUI() {
  const d = DISH_LIST.find(x => x.lv === state.dishLv) || DISH_LIST[DISH_LIST.length - 1];
  document.getElementById('food-title').textContent = `Lv.${d.lv} ${d.name}`;
  document.getElementById('money').textContent = fmt(state.money);
  document.getElementById('cps').textContent = fmt(getAutoCPS());
  document.getElementById('cpc').textContent = fmt(getBitePower());
  document.getElementById('plates').textContent = fmt(state.plates);

  document.getElementById('dish-hp').textContent = fmt(Math.ceil(state.dishHp));
  document.getElementById('dish-max').textContent = fmt(state.dishMax);
  document.getElementById('dish-bar').style.width = `${Math.max(0, (state.dishHp / state.dishMax) * 100)}%`;

  const maxM = getMouthMax();
  document.getElementById('mouth-cur').textContent = fmt(Math.floor(state.mouth));
  document.getElementById('mouth-max').textContent = fmt(maxM);
  document.getElementById('mouth-bar').style.width = `${Math.min(100, (state.mouth / maxM) * 100)}%`;

  const maxS = getStomachMax();
  const isFull = state.stomach >= maxS * 0.98;
  document.getElementById('digest-rate').textContent = fmt(getDigestRate());
  document.getElementById('stomach-cur').textContent = fmt(Math.floor(state.stomach));
  document.getElementById('stomach-max').textContent = fmt(maxS);
  const sBar = document.getElementById('stomach-bar');
  sBar.style.width = `${Math.min(100, (state.stomach / maxS) * 100)}%`;
  sBar.classList.toggle('full', isFull);

  document.getElementById('eat-btn').innerHTML = getDeliciousFoodSVG(state.dishLv, state.dishHp / state.dishMax);

  const nextD = DISH_LIST.find(x => x.lv === state.dishLv + 1);
  const evoBtn = document.getElementById('evolve-btn');
  if (nextD) {
    evoBtn.innerHTML = `✨ 「${nextD.name}」へ進化 (💰 ${fmt(d.nextCost)}円)`;
    evoBtn.disabled = state.money < d.nextCost;
  } else {
    evoBtn.textContent = '👑 最高峰の美食に到達！';
    evoBtn.disabled = true;
  }

  state.facs.forEach(f => {
    const el = document.getElementById(`fac-${f.id}`);
    const cost = getCost(f, multMode);
    if (el) {
      el.querySelector('.shop-cost').textContent = `💰 ${fmt(cost)} 円 (×${multMode})`;
      el.querySelector('.shop-lv').textContent = f.count;
      el.classList.toggle('disabled', state.money < cost);
    }
  });
  UPGRADES.forEach(u => {
    const el = document.getElementById(`up-${u.id}`);
    if (el) el.classList.toggle('disabled', state.money < u.cost);
  });
}

function renderShop() {
  const shelf = document.getElementById('upgrade-shelf'); shelf.innerHTML = '';
  const avail = UPGRADES.filter(u => !state.boughtUps.includes(u.id));
  if (avail.length === 0) shelf.innerHTML = '<div style="font-size:0.8rem;color:#8c4a27;padding:10px;">🎉 全レシピ研究完了！</div>';
  avail.forEach(u => {
    const div = document.createElement('div'); div.className = 'up-card disabled'; div.id = `up-${u.id}`;
    div.innerHTML = `<b>${u.name}</b><p>${u.desc}</p><span>💰 ${fmt(u.cost)}円</span>`;
    div.onclick = () => {
      if (state.money < u.cost) return;
      state.money -= u.cost; state.boughtUps.push(u.id);
      toast(`🔬 ${u.name} を習得！`); renderShop(); updateUI();
    };
    shelf.appendChild(div);
  });

  const list = document.getElementById('shop-list'); list.innerHTML = '';
  state.facs.forEach(f => {
    const div = document.createElement('div'); div.className = 'shop-row disabled'; div.id = `fac-${f.id}`;
    div.innerHTML = `<div class="shop-left"><div class="shop-tag">${f.tag}</div><div class="shop-info"><h3>${f.name}</h3><p>${f.desc}</p><div class="shop-cost">💰 0</div></div></div><div class="shop-lv">${f.count}</div>`;
    div.onclick = () => {
      const cost = getCost(f, multMode);
      if (state.money >= cost) { state.money -= cost; f.count += multMode; updateUI(); }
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
  const power = getBitePower();
  if (!consumeFood(power)) return toast('⚠️ 胃袋が限界です！氷水リセットか消化を待とう');
  const num = document.createElement('div'); num.className = 'floating-num'; num.textContent = `-${fmt(power)}g`;
  num.style.left = `${e.clientX - 20}px`; num.style.top = `${e.clientY - 20}px`;
  document.body.appendChild(num); setTimeout(() => num.remove(), 750);
  updateUI();
};

document.getElementById('evolve-btn').onclick = () => {
  const d = DISH_LIST.find(x => x.lv === state.dishLv);
  if (d && state.money >= d.nextCost && state.dishLv < DISH_LIST.length) {
    state.money -= d.nextCost; setDish(state.dishLv + 1);
    toast('✨ 新しい絶品料理へグレードアップ！'); updateUI();
  }
};

document.getElementById('drink-btn').onclick = () => {
  if (drinkCd > 0) return toast(`氷水補充中... あと${drinkCd}秒`);
  state.stomach = Math.floor(state.stomach * 0.4); drinkCd = 15;
  toast('🥤 氷水ガブ飲み！胃袋の満腹度が60%回復！'); updateUI();
};

document.querySelectorAll('.m-btn').forEach(b => b.onclick = () => {
  document.querySelectorAll('.m-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); multMode = parseInt(b.dataset.m, 10); updateUI();
});

document.getElementById('champ-btn').onclick = () => {
  const targetHp = Math.floor(500 * Math.pow(8, state.champLv));
  const reward = Math.floor(2500 * Math.pow(9, state.champLv));
  let hp = targetHp, sec = 25;
  openModal(`🏆 大食い選手権 Lv.${state.champLv + 1}`, `<p>制限時間: <b id="c-sec">25</b>秒 ｜ 残り量: <b id="c-hp">${fmt(hp)}</b> g</p><button id="c-eat" class="btn-go" style="margin:14px 0;font-size:1.1rem;">全力で食べ尽くす！</button>`);
  document.getElementById('c-eat').onclick = () => {
    hp -= getBitePower() * 2;
    if (hp <= 0) {
      clearInterval(champTimer); state.champLv++; state.money += reward; state.totalMoney += reward;
      document.getElementById('modal').classList.add('hidden');
      toast(`🏆 優勝！賞金 +${fmt(reward)}円 ＆ 全効率+30%！`); updateUI();
    } else document.getElementById('c-hp').textContent = fmt(hp);
  };
  clearInterval(champTimer);
  champTimer = setInterval(() => {
    sec--; const el = document.getElementById('c-sec');
    if (!el) return clearInterval(champTimer);
    el.textContent = sec;
    if (sec <= 0) { clearInterval(champTimer); document.getElementById('modal').classList.add('hidden'); toast('時間切れ！能力を鍛えて再挑戦しよう'); }
  }, 1000);
};

document.getElementById('gacha-btn').onclick = () => {
  const cost = Math.floor(400 * Math.pow(1.15, state.gachaPulls));
  const cards = GACHA_ITEMS.map(g => {
    const c = state.gacha[g.id] || 0;
    return `<div class="g-item ${c > 0 ? 'ok' : 'no'}"><b>[${g.rar}] ${c > 0 ? g.name : '？？？'}</b><br>${c > 0 ? `+${c - 1}凸 (効率+${Math.round(g.bonus * (1 + (c - 1) * 0.3) * 100)}%)` : '未所持'}</div>`;
  }).join('');
  openModal('🎰 秘伝の調味料ガチャ', `<button id="do-gacha" class="btn-go">1回引く (💰${fmt(cost)}円)</button><div class="grid-box">${cards}</div>`);
  document.getElementById('do-gacha').onclick = () => {
    if (state.money < cost) return toast('所持金が足りません');
    state.money -= cost; state.gachaPulls++;
    const r = Math.random(), rar = r < 0.05 ? 'UR' : r < 0.2 ? 'SR' : r < 0.55 ? 'R' : 'N';
    const pool = GACHA_ITEMS.filter(x => x.rar === rar), pick = pool[Math.floor(Math.random() * pool.length)];
    state.gacha[pick.id] = (state.gacha[pick.id] || 0) + 1;
    toast(`[${pick.rar}] ${pick.name} を獲得！`); document.getElementById('gacha-btn').click(); updateUI();
  };
};

document.getElementById('prestige-btn').onclick = () => {
  const gain = state.totalMoney < 100000 ? 0 : Math.max(0, Math.floor(Math.sqrt(state.totalMoney / 100000)) - state.prestige);
  openModal('👑 伝説の転生', `<p>現在名声: <b>${state.prestige}</b> (+${state.prestige * 25}%)<br>獲得予定: <b>+${gain}</b></p><button id="do-pres" class="btn-go" style="margin-top:12px;">転生を実行する</button>`);
  document.getElementById('do-pres').onclick = () => {
    if (gain <= 0) return toast('累計10万円以上の獲得が必要です');
    state.prestige += gain; state.money = 0; state.stomach = 0; state.mouth = 0; setDish(1);
    state.boughtUps = []; state.facs = JSON.parse(JSON.stringify(FACILITIES));
    document.getElementById('modal').classList.add('hidden'); renderShop(); updateUI(); toast(`転生完了！名声 +${gain}`);
  };
};

document.getElementById('dex-btn').onclick = () => {
  const html = DISH_LIST.map(d => `<div class="g-item ${state.dishLv >= d.lv ? 'ok' : 'no'}"><b>Lv.${d.lv} ${state.dishLv >= d.lv ? d.name : '？？？'}</b><br>完食賞金: ${fmt(d.reward)}円</div>`).join('');
  openModal('📖 絶品料理図鑑', `<div class="grid-box">${html}</div>`);
};

document.getElementById('modal-close').onclick = () => { clearInterval(champTimer); document.getElementById('modal').classList.add('hidden'); };
document.getElementById('save-btn').onclick = () => { localStorage.setItem('ffCookieSave', JSON.stringify(state)); toast('💾 セーブしました！'); };
document.getElementById('reset-btn').onclick = () => { if (confirm('初期化しますか？')) { localStorage.removeItem('ffCookieSave'); location.reload(); } };

const saved = localStorage.getItem('ffCookieSave');
if (saved) Object.assign(state, JSON.parse(saved));
renderShop(); updateUI();

setInterval(() => {
  const dig = getDigestRate() / 10;
  if (state.stomach > 0) state.stomach = Math.max(0, state.stomach - dig);
  const auto = getAutoCPS() / 10;
  if (auto > 0) consumeFood(auto);
  updateUI();
}, 100);

setInterval(() => {
  if (drinkCd > 0) { drinkCd--; document.getElementById('drink-btn').textContent = drinkCd > 0 ? `🥤 補充中(${drinkCd}s)` : '🥤 氷水で胃袋リセット'; }
  if (feverSec > 0) {
    feverSec--; document.getElementById('fever-time').textContent = feverSec;
    if (feverSec <= 0) { fever = 1; document.getElementById('fever-banner').classList.add('hidden'); }
  }
  if (Math.random() < 0.04 && !document.querySelector('.golden-food')) {
    const gb = document.createElement('div'); gb.className = 'golden-food';
    gb.innerHTML = getDeliciousFoodSVG(1, 1);
    gb.style.left = `${Math.random() * (window.innerWidth - 100) + 30}px`;
    gb.style.top = `${Math.random() * (window.innerHeight - 120) + 40}px`;
    gb.onclick = () => { gb.remove(); fever = 7; feverSec = 25; document.getElementById('fever-banner').classList.remove('hidden'); toast('🔥 ゴールデンバーガー！25秒間7倍フィーバー！'); };
    document.body.appendChild(gb); setTimeout(() => { if (gb.parentNode) gb.remove(); }, 10000);
  }
}, 1000);

setInterval(() => localStorage.setItem('ffCookieSave', JSON.stringify(state)), 15000);
