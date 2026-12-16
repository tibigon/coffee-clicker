// === 本家『フードファイタークリッカー』完全再現リフォームパック ===
(function() {
  // 1. 本家風ステータス（口の中ゲージ・ダイヤ・衣装・家具）
  let ff = JSON.parse(localStorage.getItem('ffRemakeSave') || 'null') || {
    mouth: 0,
    mouthMax: 20,
    gems: 10,
    outfit: 0,
    room: 0,
    swallowLv: 0
  };
  function saveFF() { localStorage.setItem('ffRemakeSave', JSON.stringify(ff)); }

  const OUTFITS = [
    { name: '白Tシャツ', color: '#eceff1', cost: 0, bonus: 1.0 },
    { name: '情熱の赤パーカー', color: '#e53935', cost: 15, bonus: 1.5 },
    { name: '大食い道場の黒帯道着', color: '#263238', cost: 50, bonus: 2.5 },
    { name: '黄金の王者マント', color: '#ffb300', cost: 150, bonus: 5.0 }
  ];

  // 2. 背景ルーム＋ファイター＋口の中ゲージの統合ビジュアル構築
  const tableSec = document.querySelector('.table-section');
  if (tableSec) {
    tableSec.style.background = 'linear-gradient(180deg, #ffe0b2 0%, #ffcc80 55%, #8d6e63 55%, #5d4037 100%)';
  }

  // 口の中（咀嚼）ゲージを胃袋ゲージの上に追加
  const stomachWrap = document.querySelector('.stomach-wrap');
  const mouthWrap = document.createElement('div');
  mouthWrap.style.cssText = 'width:90%; margin-bottom:6px;';
  mouthWrap.innerHTML = `
    <div style="display:flex; justify-content:space-between; font-size:0.74rem; font-weight:bold; color:#bf360c;">
      <span>👄 口の中の量（満タンでゴックン飲み込み！）: <span id="m-cur">0</span> / <span id="m-max">20</span></span>
      <span>💎 ダイヤ: <strong id="gem-cnt">10</strong></span>
    </div>
    <div style="width:100%; height:10px; background:#ffe0b2; border-radius:8px; overflow:hidden; border:1px solid #ff8a65;">
      <div id="m-bar" style="width:0%; height:100%; background:linear-gradient(90deg,#ff7043,#d84315); transition:width 0.08s;"></div>
    </div>
  `;
  if (stomachWrap) stomachWrap.parentNode.insertBefore(mouthWrap, stomachWrap);

  // 3. 食べるたびに「1個ずつ・1切れずつ」ハッキリ減る料理イラストに上書き
  getFoodSVG = function(lv, ratio) {
    const plate = `<ellipse cx="100" cy="148" rx="88" ry="22" fill="#fff" stroke="#bcaaa4" stroke-width="3"/><ellipse cx="100" cy="146" rx="66" ry="14" fill="none" stroke="#efebe9" stroke-width="2"/>`;
    const totalPieces = 8;
    const remainPieces = Math.max(1, Math.ceil(ratio * totalPieces));
    let piecesSVG = '';

    // 料理の残り割合に応じて「並んだ塊・切れ端」が1個ずつ消えていく表現
    const coords = [
      [100, 128], [72, 126], [128, 126], [86, 108],
      [114, 108], [62, 110], [138, 110], [100, 88]
    ];
    const palette = ['#fafafa', '#e6a15c', '#ffb74d', '#8d4004', '#f6b26b', '#ffd54f', '#ff7043', '#d84315'];
    const c = palette[(lv - 1) % palette.length];

    for (let i = 0; i < remainPieces; i++) {
      const [x, y] = coords[i];
      if (lv === 1) {
        // おにぎりが8個山積みになっていて1個ずつ減る
        piecesSVG += `<g transform="translate(${x},${y})"><polygon points="0,-18 18,12 -18,12" fill="#fff" stroke="#ccc" stroke-width="2"/><rect x="-7" y="2" width="14" height="10" fill="#212121"/></g>`;
      } else if (lv === 2) {
        // ミニバーガーが8個並んでいて1個ずつ減る
        piecesSVG += `<g transform="translate(${x},${y})"><rect x="-16" y="-2" width="32" height="7" rx="3" fill="#5d2906"/><path d="M-16,-2 Q0,-18 16,-2 Z" fill="#e6a15c"/><rect x="-15" y="5" width="30" height="5" rx="2" fill="#e6a15c"/></g>`;
      } else {
        // 豪華な肉の塊・寿司・ケーキピースが1個ずつ消える
        piecesSVG += `<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="18" ry="12" fill="${c}" stroke="#5d4037" stroke-width="2"/><circle cx="-4" cy="-3" r="4" fill="#fff8e1" opacity="0.7"/></g>`;
      }
    }
    return `<svg viewBox="0 0 200 185">${plate}${piecesSVG}</svg>`;
  };

  // 4. 部屋背景つきファイターSVGに上書き（口に頬張るとほっぺが膨らむ）
  getFighterSVG = function(isOpen, isFull, rankLv = 0) {
    const outfit = OUTFITS[ff.outfit] || OUTFITS[0];
    const cheekSize = 6 + Math.min(12, (ff.mouth / ff.mouthMax) * 12);
    const faceColor = isFull ? '#ef9a9a' : '#ffcc80';
    const mouth = isFull
      ? `<path d="M82 84 Q100 72 118 84" stroke="#5d4037" stroke-width="4" fill="none"/>`
      : isOpen
        ? `<ellipse cx="100" cy="80" rx="19" ry="16" fill="#b71c1c"/><ellipse cx="100" cy="86" rx="11" ry="6" fill="#ff8a80"/>`
        : `<path d="M84 78 Q100 88 116 78" stroke="#5d4037" stroke-width="4" fill="none"/>`;

    return `<svg viewBox="0 0 240 150">
      <!-- 部屋の背景（窓とトロフィー棚） -->
      <rect x="10" y="10" width="55" height="65" rx="4" fill="#e1f5fe" stroke="#8d6e63" stroke-width="3"/>
      <line x1="37" y1="10" x2="37" y2="75" stroke="#8d6e63" stroke-width="2"/>
      <rect x="175" y="25" width="55" height="8" fill="#6d4c41"/>
      <polygon points="195,25 205,25 202,10 198,10" fill="#ffd54f"/>
      <!-- ファイター本体 -->
      <path d="M55 150 Q55 105 120 105 Q185 105 185 150 Z" fill="${outfit.color}" stroke="#3e2723" stroke-width="2"/>
      <circle cx="120" cy="65" r="42" fill="${faceColor}" stroke="#e65100" stroke-width="2"/>
      <!-- 頬張りほっぺ -->
      <circle cx="86" cy="76" r="${cheekSize}" fill="#ffab91" opacity="0.85"/>
      <circle cx="154" cy="76" r="${cheekSize}" fill="#ffab91" opacity="0.85"/>
      <!-- 髪＆ハチマキ -->
      <path d="M78 52 Q120 18 162 52 L158 32 Q120 8 82 32 Z" fill="#212121"/>
      <rect x="77" y="42" width="86" height="9" rx="4" fill="#fff" stroke="#d32f2f" stroke-width="2"/>
      <circle cx="100" cy="58" r="5" fill="#212121"/><circle cx="140" cy="58" r="5" fill="#212121"/>
      <g transform="translate(20,0)">${mouth}</g>
    </svg>`;
  };

  // 5. 「食べる→口に溜まる→ゴックン飲み込み」の2段階ロジック
  const origEat = eatFood;
  eatFood = function(amount) {
    const maxS = getStomachMax();
    if (state.stomach >= maxS) return false;

    const actual = Math.min(amount, state.dishHp, maxS - state.stomach);
    state.dishHp -= actual;
    ff.mouth += actual;

    // 口がいっぱいになったら「ゴックン！」と胃袋へ落ちる
    if (ff.mouth >= ff.mouthMax) {
      state.stomach = Math.min(maxS, state.stomach + ff.mouth);
      ff.mouth = 0;
    }

    if (state.dishHp <= 0) {
      const st = FOOD_STAGES.find(f => f.lv === state.foodLv) || FOOD_STAGES[FOOD_STAGES.length - 1];
      const spiceMult = (typeof skillState !== 'undefined' && skillState.spice > 0) ? 3 : 1;
      const outfitBonus = (OUTFITS[ff.outfit] || OUTFITS[0]).bonus;
      const reward = Math.floor(st.reward * getMult() * spiceMult * outfitBonus);
      state.money += reward; state.totalMoney += reward; state.plates++;
      state.dishHp = state.dishMaxHp;
      if (state.plates % 10 === 0) { ff.gems += 2; toast('💎 10皿完食ボーナス！ダイヤ +2個！'); }
    }
    saveFF();
    return true;
  };

  // 6. コスチューム着せ替え＆飲み込み力強化ボタンを追加
  const controls = document.querySelector('.controls');
  if (controls) {
    const outfitBtn = document.createElement('button');
    outfitBtn.className = 'sub-btn';
    outfitBtn.style.cssText = 'background:#f3e5f5; border-color:#ce93d8; color:#6a1b9a;';
    outfitBtn.textContent = '👕 衣装＆口容量UP';
    outfitBtn.onclick = () => {
      const nextO = OUTFITS[ff.outfit + 1];
      const mouthCost = 5 + ff.swallowLv * 5;
      const html = `
        <p style="margin-bottom:10px;">所持ダイヤ: <strong>💎 ${ff.gems}個</strong></p>
        <div style="background:white; padding:10px; border-radius:10px; margin-bottom:10px; border:1px solid #ddd;">
          <b>👄 口の最大容量アップ（現在: ${ff.mouthMax}）</b><br>
          <button id="up-mouth-btn" class="btn-primary" style="margin-top:6px;">容量2倍化 (💎 ${mouthCost}個)</button>
        </div>
        <div style="background:white; padding:10px; border-radius:10px; border:1px solid #ddd;">
          <b>👕 ファイター衣装（現在: ${OUTFITS[ff.outfit].name} / 賞金×${OUTFITS[ff.outfit].bonus}）</b><br>
          ${nextO ? `<button id="up-outfit-btn" class="btn-primary" style="margin-top:6px;">「${nextO.name}」に着替える (💎 ${nextO.cost}個)</button>` : '<p style="color:#d97724;font-weight:bold;margin-top:5px;">👑 最高ランク衣装を着用中！</p>'}
        </div>
      `;
      openModal('👕 ファイター強化＆着せ替え', html);
      document.getElementById('up-mouth-btn').onclick = () => {
        if (ff.gems < mouthCost) return toast('💎 ダイヤが足りません（10皿完食ごとに+2個）');
        ff.gems -= mouthCost; ff.swallowLv++; ff.mouthMax = Math.floor(ff.mouthMax * 2.2);
        saveFF(); outfitBtn.onclick(); updateUI();
      };
      if (nextO) {
        document.getElementById('up-outfit-btn').onclick = () => {
          if (ff.gems < nextO.cost) return toast('💎 ダイヤが足りません');
          ff.gems -= nextO.cost; ff.outfit++;
          saveFF(); outfitBtn.onclick(); updateUI(); toast(`👕 ${nextO.name}に着替えました！`);
        };
      }
    };
    controls.appendChild(outfitBtn);
  }

  const origUpdate = updateUI;
  updateUI = function() {
    origUpdate();
    const mCur = document.getElementById('m-cur');
    if (mCur) {
      mCur.textContent = fmt(Math.floor(ff.mouth));
      document.getElementById('m-max').textContent = fmt(ff.mouthMax);
      document.getElementById('m-bar').style.width = `${Math.min(100, (ff.mouth / ff.mouthMax) * 100)}%`;
      document.getElementById('gem-cnt').textContent = ff.gems;
    }
  };

  updateUI();
})();
