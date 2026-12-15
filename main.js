let state = {
  money: 0, totalMoney: 0, plates: 0, foodLv: 1,
  dishHp: 10, dishMaxHp: 10, stomach: 0,
  prestige: 0, champLv: 0, gacha: {}, gachaPulls: 0,
  items: JSON.parse(JSON.stringify(SHOP_ITEMS))
};
let buyMult = 1, fever = 1, feverSec = 0, champTimer = null, isMouthOpen = false;
let skillState = { rush: 0, rushCd: 0, waterCd: 0, spice: 0, spiceCd: 0 };

function fmt(n) {
  if (n < 10000) return Math.floor(n).toLocaleString();
  const u = ['', '万', '億', '兆', '京', '垓'];
  const t = Math.floor(Math.log10(n) / 4);
  return t >= u.length ? n.toExponential(2) : (n / Math.pow(10, t * 4)).toFixed(2) + u[t];
}

function getMult() {
  let gBonus = 0;
  GACHA_POOL.forEach(g => { const c = state.gacha[g.id] || 0; if (c > 0) gBonus += g.bonus * (1 + (c - 1) * 0.3); });
  return (1 + state.prestige * 0.2) * (1 + state.champLv * 0.25) * (1 + gBonus) * fever;
}

function getStat(id) {
  const it = state.items.find(x => x.id === id);
  return it ? it.count * it.val : 0;
}

function getBitePower() {
  const rushMult = skillState.rush > 0 ? 5 : 1;
  return Math.max(1, Math.floor((1 + getStat('bite') + getStat('bite2')) * getMult() * rushMult));
}
function getStomachMax() { return 100 + getStat('stomach') + getStat('stomach2'); }
function getDigestRate() { return (10 + getStat('digest') + getStat('digest2')) * getMult(); }
function getAutoBite() {
  const rushMult = skillState.rush > 0 ? 5 : 1;
  return (getStat('speed') + getStat('speed2')) * getMult() * rushMult;
}

function getCost(item, amt) {
  let sum = 0;
  for (let i = 0; i < amt; i++) sum += Math.floor(item.baseCost * Math.pow(1.18, item.count + i));
  return sum;
}

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

function setDish(lv) {
  const st = FOOD_STAGES.find(f => f.lv === lv) || FOOD_STAGES[FOOD_STAGES.length - 1];
  state.foodLv = st.lv; state.dishMaxHp = st.hp; state.dishHp = st.hp;
}

function eatFood(amount) {
  const maxStomach = getStomachMax();
  if (state.stomach >= maxStomach) return false;
  const actualEat = Math.min(amount, state.dishHp, maxStomach - state.stomach);
  state.dishHp -= actualEat;
  state.stomach += actualEat;

  if (state.dishHp <= 0) {
    const st = FOOD_STAGES.find(f => f.lv === state.foodLv) || FOOD_STAGES[FOOD_STAGES.length - 1];
    const spiceMult = skillState.spice > 0 ? 3 : 1;
    const reward = Math.floor(st.reward * getMult() * spiceMult);
    state.money += reward; state.totalMoney += reward; state.plates++;
    state.dishHp = state.dishMaxHp;
  }
  return true;
}

function renderPlateStack() {
  const box = document.getElementById('plate-stack');
  if (!box) return;
  const count = Math.min(18, state.plates % 20 || (state.plates > 0 ? 18 : 0));
  let svg = `<svg viewBox="0 0 80 150">`;
  for (let i = 0; i < count; i++) {
    svg += `<ellipse cx="40" cy="${140 - i * 7}" rx="34" ry="5" fill="#fff" stroke="#bcaaa4" stroke-width="1.5"/>`;
  }
  box.innerHTML = svg + `</svg>`;
}
function getRankInfo() {
  const p = state.plates;
  if (p >= 5000) return { lv: 3, title: '🌌 宇宙大食い神' };
  if (p >= 500) return { lv: 2, title: '👑 世界フードファイト王者' };
  if (p >= 50) return { lv: 1, title: '🔥 全国選抜大食い選手' };
  return { lv: 0, title: '町内の腹ペコ少年' };
}

function updateUI() {
  const st = FOOD_STAGES.find(f => f.lv === state.foodLv) || FOOD_STAGES[FOOD_STAGES.length - 1];
  const rank = getRankInfo();
  document.getElementById('fighter-rank').textContent = rank.title;
  document.getElementById('food-title').textContent = `Lv.${st.lv} ${st.name}`;
  document.getElementById('plates-count').textContent = fmt(state.plates);
  document.getElementById('dish-hp').textContent = fmt(Math.ceil(state.dishHp));
  document.getElementById('dish-max-hp').textContent = fmt(state.dishMaxHp);
  document.getElementById('dish-hp-bar').style.width = `${Math.max(0, (state.dishHp / state.dishMaxHp) * 100)}%`;

  const maxS = getStomachMax();
  const isFull = state.stomach >= maxS * 0.98;
  document.getElementById('stomach-cur').textContent = fmt(Math.floor(state.stomach));
  document.getElementById('stomach-max').textContent = fmt(maxS);
  const sBar = document.getElementById('stomach-bar');
  sBar.style.width = `${Math.min(100, (state.stomach / maxS) * 100)}%`;
  sBar.classList.toggle('full', isFull);
  document.getElementById('digest-status').textContent = isFull ? '⚠️ 満腹限界！水飲みか消化待ち' : `消化: ${fmt(getDigestRate())}/秒`;

  document.getElementById('money').textContent = fmt(state.money);
  document.getElementById('fighter-box').innerHTML = getFighterSVG(isMouthOpen, isFull, rank.lv);
  document.getElementById('eat-btn').innerHTML = getFoodSVG(state.foodLv, state.dishHp / state.dishMaxHp);
  renderPlateStack();

  const nextSt = FOOD_STAGES.find(f => f.lv === state.foodLv + 1);
  const evoBtn = document.getElementById('evolve-btn');
  if (nextSt) {
    evoBtn.innerHTML = `✨ 「${nextSt.name}」へ進化 (${fmt(st.nextCost)}円)`;
    evoBtn.disabled = state.money < st.nextCost;
  } else {
    evoBtn.textContent = '👑 最高ランク料理に到達！';
    evoBtn.disabled = true;
  }

  state.items.forEach(it => {
    const el = document.getElementById(`shop-${it.id}`);
    const cost = getCost(it, buyMult);
    if (el) {
      el.querySelector('.item-cost').textContent = `💰 ${fmt(cost)} 円 (×${buyMult})`;
      el.querySelector('.item-count').textContent = `Lv.${it.count}`;
      el.classList.toggle('disabled', state.money < cost);
    }
  });
}

function renderShop() {
  const list = document.getElementById('shop-list'); list.innerHTML = '';
  state.items.forEach(it => {
    const div = document.createElement('div');
    div.className = 'shop-item disabled'; div.id = `shop-${it.id}`;
    div.innerHTML = `<div class="item-info"><div class="item-badge">${it.code}</div><div class="item-details"><h3>${it.name}</h3><p>${it.desc}</p><div class="item-cost">💰 0</div></div></div><div class="item-count">Lv.${it.count}</div>`;
    div.onclick = () => {
      const cost = getCost(it, buyMult);
      if (state.money >= cost) { state.money -= cost; it.count += buyMult; updateUI(); }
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
  if (!eatFood(power)) return toast('⚠️ 胃袋がいっぱいです！氷水ガブ飲みか消化を待とう');

  isMouthOpen = true;
  document.getElementById('fighter-box').classList.add('chewing');
  setTimeout(() => { isMouthOpen = false; document.getElementById('fighter-box').classList.remove('chewing'); updateUI(); }, 100);

  const t = document.createElement('div'); t.className = 'floating-text'; t.textContent = `-${fmt(power)}g`;
  t.style.left = `${e.clientX - 20}px`; t.style.top = `${e.clientY - 20}px`;
  document.body.appendChild(t); setTimeout(() => t.remove(), 700);
  updateUI();
};

document.getElementById('evolve-btn').onclick = () => {
  const st = FOOD_STAGES.find(f => f.lv === state.foodLv);
  if (st && state.money >= st.nextCost && state.foodLv < FOOD_STAGES.length) {
    state.money -= st.nextCost; setDish(state.foodLv + 1);
    toast(`✨ 料理がランクアップしました！`); updateUI();
  }
};

document.getElementById('sk-rush').onclick = () => {
  if (skillState.rushCd > 0) return;
  skillState.rush = 10; skillState.rushCd = 35;
  toast('🔥 爆食ラッシュ発動！10秒間スピード＆噛む力5倍！');
};

document.getElementById('sk-water').onclick = () => {
  if (skillState.waterCd > 0) return;
  state.stomach = Math.floor(state.stomach * 0.5); skillState.waterCd = 20;
  toast('💧 氷水ガブ飲み！胃袋の満腹度が半分に回復！'); updateUI();
};

document.getElementById('sk-spice').onclick = () => {
  if (skillState.spiceCd > 0) return;
  skillState.spice = 15; skillState.spiceCd = 45;
  toast('🌶️ 激辛スパイス発動！15秒間 完食賞金3倍！');
};

document.querySelectorAll('.mode-btn').forEach(b => b.onclick = () => {
  document.querySelectorAll('.mode-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); buyMult = parseInt(b.dataset.mult, 10); updateUI();
});
document.getElementById('champ-btn').onclick = () => {
  const boss = CHAMP_BOSSES[Math.min(state.champLv, CHAMP_BOSSES.length - 1)];
  let hp = boss.hp, sec = 30;
  openModal(`🏆 ${boss.name}`, `<p>制限時間: <b id="c-sec">30</b>秒 ｜ 残り量: <b id="c-hp">${fmt(hp)}</b> g</p><button id="c-eat" class="btn-primary" style="margin:12px 0;font-size:1.1rem;">全力でかぶりつく！</button>`);
  document.getElementById('c-eat').onclick = () => {
    hp -= getBitePower() * 2;
    if (hp <= 0) {
      clearInterval(champTimer); state.champLv++; state.money += boss.reward; state.totalMoney += boss.reward;
      document.getElementById('modal').classList.add('hidden');
      toast(`🏆 大会優勝！賞金 +${fmt(boss.reward)}円 ＆ 全効率+25%！`); updateUI();
    } else document.getElementById('c-hp').textContent = fmt(hp);
  };
  clearInterval(champTimer);
  champTimer = setInterval(() => {
    sec--; const sEl = document.getElementById('c-sec');
    if (!sEl) return clearInterval(champTimer);
    sEl.textContent = sec;
    if (sec <= 0) { clearInterval(champTimer); document.getElementById('modal').classList.add('hidden'); toast('時間切れ！能力を鍛えて再挑戦しよう'); }
  }, 1000);
};

document.getElementById('gacha-btn').onclick = () => {
  const cost = Math.floor(400 * Math.pow(1.12, state.gachaPulls));
  const cards = GACHA_POOL.map(g => {
    const c = state.gacha[g.id] || 0;
    return `<div class="grid-card ${c > 0 ? 'unlocked' : 'locked'}"><b>[${g.rar}] ${c > 0 ? g.name : '？？？'}</b><br>${c > 0 ? `+${c - 1}凸 (効率+${Math.round(g.bonus * (1 + (c - 1) * 0.3) * 100)}%)` : '未所持'}</div>`;
  }).join('');
  openModal('🎰 秘伝の調味料ガチャ', `<button id="do-gacha" class="btn-primary">1回引く (💰${fmt(cost)}円)</button><div class="grid-list">${cards}</div>`);
  document.getElementById('do-gacha').onclick = () => {
    if (state.money < cost) return toast('所持金が足りません');
    state.money -= cost; state.gachaPulls++;
    const r = Math.random(), rar = r < 0.05 ? 'UR' : r < 0.2 ? 'SR' : r < 0.55 ? 'R' : 'N';
    const pool = GACHA_POOL.filter(x => x.rar === rar), pick = pool[Math.floor(Math.random() * pool.length)];
    state.gacha[pick.id] = (state.gacha[pick.id] || 0) + 1;
    toast(`[${pick.rar}] ${pick.name} を獲得！`); document.getElementById('gacha-btn').click(); updateUI();
  };
};

document.getElementById('dex-btn').onclick = () => {
  const html = FOOD_STAGES.map(f => `<div class="grid-card ${state.foodLv >= f.lv ? 'unlocked' : 'locked'}"><b>Lv.${f.lv} ${state.foodLv >= f.lv ? f.name : '？？？'}</b><br>完食報酬: ${fmt(f.reward)}円</div>`).join('');
  openModal('📖 完食料理図鑑', `<div class="grid-list">${html}</div>`);
};

document.getElementById('prestige-btn').onclick = () => {
  const gain = state.totalMoney < 100000 ? 0 : Math.max(0, Math.floor(Math.sqrt(state.totalMoney / 100000)) - state.prestige);
  openModal('👑 伝説の転生', `<p>現在名声: <b>${state.prestige}</b> (+${state.prestige * 20}%)<br>獲得予定: <b>+${gain}</b></p><button id="do-pres" class="btn-primary" style="margin-top:10px;">転生を実行</button>`);
  document.getElementById('do-pres').onclick = () => {
    if (gain <= 0) return toast('累計10万円以上の獲得が必要です');
    state.prestige += gain; state.money = 0; state.stomach = 0; setDish(1);
    state.items = JSON.parse(JSON.stringify(SHOP_ITEMS));
    document.getElementById('modal').classList.add('hidden'); renderShop(); updateUI(); toast(`転生完了！名声 +${gain}`);
  };
};

document.getElementById('modal-close').onclick = () => { clearInterval(champTimer); document.getElementById('modal').classList.add('hidden'); };
document.getElementById('save-btn').onclick = () => { localStorage.setItem('foodFighterUltimateSave', JSON.stringify(state)); toast('保存しました'); };
document.getElementById('reset-btn').onclick = () => { if (confirm('初期化しますか？')) { localStorage.removeItem('foodFighterUltimateSave'); location.reload(); } };

const saved = localStorage.getItem('foodFighterUltimateSave');
if (saved) Object.assign(state, JSON.parse(saved));
SHOP_ITEMS.forEach(initIt => { if (!state.items.find(x => x.id === initIt.id)) state.items.push(JSON.parse(JSON.stringify(initIt))); });
renderShop(); updateUI();

setInterval(() => {
  const digest = getDigestRate() / 10;
  if (state.stomach > 0) state.stomach = Math.max(0, state.stomach - digest);
  const auto = getAutoBite() / 10;
  if (auto > 0) eatFood(auto);
  updateUI();
}, 100);

setInterval(() => {
  if (skillState.rush > 0) skillState.rush--;
  if (skillState.rushCd > 0) skillState.rushCd--;
  if (skillState.waterCd > 0) skillState.waterCd--;
  if (skillState.spice > 0) skillState.spice--;
  if (skillState.spiceCd > 0) skillState.spiceCd--;
  const b1 = document.getElementById('sk-rush'), b2 = document.getElementById('sk-water'), b3 = document.getElementById('sk-spice');
  if (b1) {
    b1.textContent = skillState.rush > 0 ? `🔥 発動中(${skillState.rush}s)` : skillState.rushCd > 0 ? `🔥 準備(${skillState.rushCd}s)` : '🔥 爆食ラッシュ';
    b1.disabled = skillState.rushCd > 0;
    b2.textContent = skillState.waterCd > 0 ? `💧 準備(${skillState.waterCd}s)` : '💧 氷水ガブ飲み';
    b2.disabled = skillState.waterCd > 0;
    b3.textContent = skillState.spice > 0 ? `🌶️ 賞金3倍(${skillState.spice}s)` : skillState.spiceCd > 0 ? `🌶️ 準備(${skillState.spiceCd}s)` : '🌶️ 賞金3倍';
    b3.disabled = skillState.spiceCd > 0;
  }
}, 1000);

setInterval(() => localStorage.setItem('foodFighterUltimateSave', JSON.stringify(state)), 15000);
