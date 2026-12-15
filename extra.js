// === 本家フードファイター再現拡張（飲み物回復・料理★熟練度・ゴールデンバーガー） ===
(function() {
  // 拡張データの初期化
  let ex = JSON.parse(localStorage.getItem('ffExtraSave') || 'null') || {
    dishKills: {}, // lv: 完食数
    drinkType: 0   // 0:お水, 1:コーラ, 2:特濃黒烏龍茶
  };
  let drinkCd = 0, goldenFever = 0;

  const DRINKS = [
    { name: 'お冷（水）', color: '#4fc3f7', heal: 0.30, cost: 0 },
    { name: '炭酸コーラ', color: '#5d4037', heal: 0.55, cost: 5000 },
    { name: '特濃黒烏龍茶', color: '#bf360c', heal: 0.85, cost: 100000 }
  ];

  function saveEx() { localStorage.setItem('ffExtraSave', JSON.stringify(ex)); }

  // 1. テーブルに「飲み物グラス（カスタムSVG）」と「料理★熟練度バッジ」を追加
  const plateWrap = document.querySelector('.plate-wrapper');
  const drinkBtn = document.createElement('button');
  drinkBtn.id = 'drink-btn';
  drinkBtn.style.cssText = 'width:68px; height:120px; background:none; border:none; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:flex-end;';
  if (plateWrap) plateWrap.appendChild(drinkBtn);

  const dishInfo = document.querySelector('.dish-info');
  const starBadge = document.createElement('div');
  starBadge.id = 'dish-star-badge';
  starBadge.style.cssText = 'font-size:0.8rem; font-weight:bold; color:#e65100; margin-bottom:2px;';
  if (dishInfo) dishInfo.insertBefore(starBadge, dishInfo.firstChild);

  function getDishStar(lv) {
    const k = ex.dishKills[lv] || 0;
    if (k >= 500) return 5;
    if (k >= 150) return 4;
    if (k >= 50) return 3;
    if (k >= 10) return 2;
    return 1;
  }

  function renderDrink() {
    const d = DRINKS[ex.drinkType];
    const fillH = drinkCd > 0 ? Math.max(10, 65 - drinkCd * 4) : 65;
    drinkBtn.innerHTML = `
      <svg viewBox="0 0 60 90" style="width:54px;height:80px;">
        <polygon points="12,15 48,15 43,80 17,80" fill="rgba(255,255,255,0.6)" stroke="#90a4ae" stroke-width="2"/>
        <polygon points="15,${80 - fillH} 45,${80 - fillH} 42,78 18,78" fill="${d.color}" opacity="0.85"/>
      </svg>
      <span style="font-size:0.68rem; font-weight:bold; color:#0277bd;">${drinkCd > 0 ? drinkCd + 's' : d.name}</span>
    `;
  }

  drinkBtn.onclick = () => {
    if (drinkCd > 0) return toast('飲み物を補充中です！');
    const d = DRINKS[ex.drinkType];
    state.stomach = Math.max(0, Math.floor(state.stomach * (1 - d.heal)));
    drinkCd = 12;
    toast(`🥤 ${d.name}をゴクゴク！胃袋が${Math.round(d.heal * 100)}%スッキリ！`);
    renderDrink(); updateUI();
  };

  // ドリンクアップグレードボタンをコントロールに追加
  const controls = document.querySelector('.controls');
  if (controls) {
    const upDrinkBtn = document.createElement('button');
    upDrinkBtn.className = 'sub-btn';
    upDrinkBtn.style.cssText = 'background:#e1f5fe; border-color:#4fc3f7; color:#01579b;';
    upDrinkBtn.textContent = '🥤 飲み物強化';
    upDrinkBtn.onclick = () => {
      const next = DRINKS[ex.drinkType + 1];
      if (!next) return toast('最高級の特濃黒烏龍茶です！');
      if (state.money < next.cost) return toast(`${next.name}には ${fmt(next.cost)}円 必要です`);
      state.money -= next.cost; ex.drinkType++;
      saveEx(); renderDrink(); updateUI();
      toast(`🥤 飲み物が「${next.name}」に進化！`);
    };
    controls.appendChild(upDrinkBtn);
  }

  // 2. 元の食べる処理・倍率に「料理★熟練度」と「ゴールデンフィーバー」を合算
  const prevGetMult = getMult;
  getMult = function() {
    const star = getDishStar(state.foodLv);
    const starMult = 1 + (star - 1) * 0.35; // ★1つにつき+35%
    const gMult = goldenFever > 0 ? 5 : 1;
    return prevGetMult() * starMult * gMult;
  };

  const prevEat = eatFood;
  eatFood = function(amt) {
    const before = state.plates;
    const res = prevEat(amt);
    if (state.plates > before) {
      ex.dishKills[state.foodLv] = (ex.dishKills[state.foodLv] || 0) + 1;
      saveEx();
    }
    return res;
  };

  const prevUpdate = updateUI;
  updateUI = function() {
    prevUpdate();
    const star = getDishStar(state.foodLv);
    const kills = ex.dishKills[state.foodLv] || 0;
    starBadge.textContent = `${'★'.repeat(star)}${'☆'.repeat(5 - star)} 熟練度 (完食:${kills}皿 / 効率+${(star - 1) * 35}%)`;
  };

  // 3. ゴールデンバーガー出現イベント
  function spawnGoldenBurger() {
    if (document.querySelector('.golden-burger')) return;
    const b = document.createElement('div');
    b.className = 'golden-burger';
    b.innerHTML = `<svg viewBox="0 0 100 100"><rect x="15" y="55" width="70" height="14" rx="7" fill="#ffb300"/><path d="M15 50 Q50 15 85 50 Z" fill="#ffd54f" stroke="#ff6f00" stroke-width="3"/><circle cx="50" cy="35" r="5" fill="#fff"/></svg>`;
    b.style.left = `${Math.random() * (window.innerWidth - 100) + 30}px`;
    b.style.top = `${Math.random() * (window.innerHeight - 120) + 40}px`;
    b.onclick = () => {
      b.remove(); goldenFever = 20;
      document.getElementById('fever-banner').classList.remove('hidden');
      toast('🍔 ゴールデンバーガー獲得！20秒間 爆食フィーバー(5倍)！');
    };
    document.body.appendChild(b);
    setTimeout(() => { if (b.parentNode) b.remove(); }, 10000);
  }

  setInterval(() => { if (Math.random() < 0.5) spawnGoldenBurger(); }, 35000);
  setInterval(() => {
    if (drinkCd > 0) { drinkCd--; renderDrink(); }
    if (goldenFever > 0) {
      goldenFever--;
      document.getElementById('fever-time').textContent = goldenFever;
      if (goldenFever <= 0) document.getElementById('fever-banner').classList.add('hidden');
    }
  }, 1000);

  renderDrink(); updateUI();
})();
