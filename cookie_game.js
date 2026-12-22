// 🔊 Web Audio API サウンドエンジン（音声ファイル不要・完全プログラム合成）
let soundEnabled = localStorage.getItem('cc_sound') !== 'off';
let audioCtx = null;

function playSound(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;

    const tone = (freq, endFreq, dur, wave = 'sine', vol = 0.12, delay = 0) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + delay);
      if (endFreq && endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + delay + dur);
      gain.gain.setValueAtTime(vol, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur);
    };

    if (type === 'click') tone(520 + Math.random() * 140, 260, 0.055, 'triangle', 0.09);
    else if (type === 'buy') { tone(440, 660, 0.08, 'sine', 0.11); tone(660, 880, 0.1, 'sine', 0.11, 0.06); }
    else if (type === 'golden') { [523, 659, 784, 1046].forEach((f, i) => tone(f, f * 1.05, 0.16, 'sine', 0.13, i * 0.07)); }
    else if (type === 'spell') { tone(300, 900, 0.28, 'sawtooth', 0.09); }
    else if (type === 'jump') { tone(260, 580, 0.14, 'square', 0.07); }
    else if (type === 'coin') { tone(987, 1318, 0.11, 'sine', 0.09); }
    else if (type === 'hit') { tone(180, 55, 0.25, 'sawtooth', 0.14); }
    else if (type === 'reel') { tone(320, 220, 0.05, 'triangle', 0.07); }
    else if (type === 'jackpot') { [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => tone(f, f, 0.2, 'triangle', 0.15, i * 0.08)); }
    else if (type === 'craft') { tone(330, 440, 0.1, 'square', 0.08); tone(554, 880, 0.2, 'triangle', 0.12, 0.1); }
  } catch (e) {}
}

let state = {
  cookies: 0, totalCookies: 0, clicks: 0, goldenClicks: 0,
  prestige: 0, chips: 0, heavenlyBought: [],
  boughtUps: [], unlockedAchs: [],
  sugarLumps: 0, sugarSec: 60, dragonLv: 0,
  selectedSeed: 'wheat', garden: Array(12).fill(null), wrinklers: [],
  mp: 100, spellsCast: 0,
  pantheon: { diamond: null, ruby: null, jade: null },
  selectedGod: null,
  dungeonFloor: 1, enemyHp: 100, enemyMaxHp: 100, relics: [],
  season: 'normal', seasonBought: [],
  runnerBest: 0,
  mats: { m_sugar: 0, m_cacao: 0, m_butter: 0, m_scale: 0 },
  crafts: {},
  blds: JSON.parse(JSON.stringify(BUILDINGS))
};
let multMode = 1, cpsMult = 1, clickMult = 1, spellDiscountSec = 0, buffSec = 0;

function fmt(n) {
  if (!n || isNaN(n) || n < 0) return '0';
  if (n < 10000) return Math.floor(n).toLocaleString();
  const u = ['', '万', '億', '兆', '京', '垓', '𥝱', '穣', '溝', '澗', '正', '載'];
  const t = Math.floor(Math.log10(n) / 4);
  return t >= u.length ? n.toExponential(2) : (n / Math.pow(10, t * 4)).toFixed(2) + u[t];
}

function hasH(id) { return state.heavenlyBought.includes(id); }

function getHeavenlyBonuses() {
  const b = {
    cps: 0, click: 0, bld_grandma: 0, bld_farm: 0,
    bld_industry: 0, bld_magic: 0, bld_cosmic: 0, bld_hyper: 0,
    golden: 0, discount: 0, dragon: 0, sugar: 0
  };
  state.heavenlyBought.forEach(id => {
    const sk = HEAVENLY_SKILLS.find(x => x.id === id);
    if (sk && b[sk.type] !== undefined) b[sk.type] += sk.val;
  });
  return b;
}

function getPantheonPower(godId) {
  if (!state.pantheon) return 0;
  if (state.pantheon.diamond === godId) return 1.0;
  if (state.pantheon.ruby === godId) return 0.65;
  if (state.pantheon.jade === godId) return 0.35;
  return 0;
}

function getRelicCpsBonus() {
  return (state.relics || []).reduce((sum, id) => {
    const r = RELICS.find(x => x.id === id);
    return sum + (r ? r.cpsBonus : 0);
  }, 0);
}

function getCraftBonuses() {
  let cpsAdd = 0, clickAdd = 0;
  if (typeof CRAFT_ITEMS !== 'undefined') {
    CRAFT_ITEMS.forEach(it => {
      const lv = (state.crafts && state.crafts[it.id]) || 0;
      if (lv > 0) {
        cpsAdd += it.cpsAdd * lv;
        clickAdd += it.clickAdd * lv;
      }
    });
  }
  return { cpsAdd, clickAdd };
}

function getSeasonMult() {
  const selebr = 1 + getPantheonPower('g_selebr') * 0.4;
  let m = 1;
  (state.seasonBought || []).forEach(id => {
    const sc = SEASON_COOKIES.find(x => x.id === id);
    if (sc) m *= (1 + (sc.mult - 1) * selebr);
  });
  return m;
}

function getBldMult(id) {
  let m = 1;
  const b = state.blds.find(x => x.id === id);
  if (b) m *= (1 + (b.lv - 1) * 0.15);
  UPGRADES.forEach(u => {
    if (state.boughtUps.includes(u.id) && (u.target === id || u.target === 'global')) m *= u.mult;
  });

  const hb = getHeavenlyBonuses();
  const muri = getPantheonPower('g_muri');
  if (id === 'cursor') m *= (1 + hb.click);
  if (id === 'grandma') m *= (1 + hb.bld_grandma + muri * 1.2);
  if (id === 'farm') m *= (1 + hb.bld_farm + muri * 1.2);
  if (['mine', 'factory', 'bank'].includes(id)) m *= (1 + hb.bld_industry);
  if (['temple', 'wizard', 'ship'].includes(id)) m *= (1 + hb.bld_magic);
  if (['alchemy', 'portal', 'time'].includes(id)) m *= (1 + hb.bld_cosmic);
  if (['antimatter', 'prism', 'chancemaker', 'fractal', 'jsconsole', 'idleverse'].includes(id)) m *= (1 + hb.bld_hyper);
  return m;
}

function getDragonMult() {
  const hb = getHeavenlyBonuses();
  const base = state.dragonLv === 1 ? 0.5 : state.dragonLv === 2 ? 1.5 : state.dragonLv === 3 ? 3.0 : state.dragonLv >= 4 ? 7.0 : 0;
  return 1 + base * (1 + hb.dragon);
}

function getTotalCpS() {
  let total = 0, totalBlds = 0;
  state.blds.forEach(b => {
    total += b.count * b.baseCps * getBldMult(b.id);
    totalBlds += b.count;
  });
  const hb = getHeavenlyBonuses();
  const cb = getCraftBonuses();
  const selebr = 1 + getPantheonPower('g_selebr') * 0.4;
  const holo = 1 + getPantheonPower('g_holo') * 0.45;
  const milkB = 1 + state.unlockedAchs.length * 0.04 * (1 + hb.dragon * 0.5) * selebr;
  const presB = 1 + state.prestige * 0.1 + hb.cps;
  const sugarB = 1 + Math.min(300, state.sugarLumps) * (hb.sugar * 0.15);
  const synB = 1 + totalBlds * (hb.cps * 0.002);
  const relicB = 1 + getRelicCpsBonus();
  const runB = 1 + (state.runnerBest || 0) * 0.002;
  const craftB = 1 + cb.cpsAdd;
  return total * milkB * presB * sugarB * synB * relicB * runB * craftB * holo * getSeasonMult() * getDragonMult() * cpsMult;
}

function getClickPower() {
  const hb = getHeavenlyBonuses();
  const cb = getCraftBonuses();
  const godz = 1 + getPantheonPower('g_godz') * 1.5;
  const cMult = getBldMult('cursor');
  const dClick = state.dragonLv >= 4 ? 5 : state.dragonLv >= 2 ? 2 : 1;
  return Math.max(1, (1 * cMult + getTotalCpS() * 0.025) * (1 + hb.click) * (1 + cb.clickAdd) * godz * dClick * clickMult);
}

function getBldCost(bld, amt) {
  const hb = getHeavenlyBonuses();
  const rigi = getPantheonPower('g_rigi') * 0.15;
  const spDisc = spellDiscountSec > 0 ? 0.3 : 0;
  const disc = Math.max(0.2, 1 - hb.discount - rigi - spDisc);
  let sum = 0;
  for (let i = 0; i < amt; i++) sum += Math.floor(bld.baseCost * Math.pow(1.15, bld.count + i) * disc);
  return Math.max(1, sum);
}

function isApocalypse() { return state.boughtUps.includes('u_apoc2') && !state.boughtUps.includes('u_pledge'); }

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2300);
}

function grantRandomMaterial(amt = 1) {
  if (!state.mats) state.mats = { m_sugar: 0, m_cacao: 0, m_butter: 0, m_scale: 0 };
  const keys = ['m_sugar', 'm_cacao', 'm_butter', 'm_scale'];
  const weights = [0.38, 0.32, 0.20, 0.10];
  const r = Math.random();
  let acc = 0, chosen = 'm_sugar';
  for (let i = 0; i < keys.length; i++) {
    acc += weights[i];
    if (r <= acc) { chosen = keys[i]; break; }
  }
  state.mats[chosen] = (state.mats[chosen] || 0) + amt;
  return chosen;
}

function spawnGoldenCookie() {
  if (document.querySelector('.golden-cookie')) return;
  const hb = getHeavenlyBonuses();
  const gc = document.createElement('div'); gc.className = 'golden-cookie'; gc.innerHTML = getCookieSVG(true);
  gc.style.left = `${Math.random() * (window.innerWidth - 100) + 20}px`;
  gc.style.top = `${Math.random() * (window.innerHeight - 120) + 30}px`;
  gc.onclick = () => {
    playSound('golden');
    gc.remove(); state.goldenClicks++; checkAchievements();
    grantRandomMaterial(1);
    const durMult = 1 + hb.golden;
    const r = Math.random();
    if (r < 0.45) {
      cpsMult = 7; buffSec = Math.floor(77 * durMult);
      document.getElementById('buff-name').textContent = 'フィーバー（CpS 7倍）';
      document.getElementById('buff-bar').classList.remove('hidden');
      toast(`フィーバー！${buffSec}秒間、生産力7倍＋クラフト素材GET！`);
    } else if (r < 0.8) {
      clickMult = 777; buffSec = Math.floor(13 * durMult);
      document.getElementById('buff-name').textContent = 'クリックフレンジー（777倍）';
      document.getElementById('buff-bar').classList.remove('hidden');
      toast(`クリックフレンジー！${buffSec}秒間クリック777倍！`);
    } else {
      const bonus = Math.max(150, getTotalCpS() * 900 * (1 + hb.golden * 0.5));
      state.cookies += bonus; state.totalCookies += bonus;
      toast(`ラッキー！+${fmt(bonus)} クッキー＆素材獲得！`);
    }
    saveGame(); updateUI();
  };
  document.body.appendChild(gc); setTimeout(() => { if (gc.parentNode) gc.remove(); }, 12000);
}

function mountCosmicTree(containerEl, onSkillBought) {
  if (!containerEl) return;
  let scale = 0.68, panX = 0, panY = 0, isDragging = false, startX = 0, startY = 0;

  containerEl.className = 'radial-viewport';
  containerEl.innerHTML = `
    <div class="radial-controls">
      <span id="tree-counter" style="font-size:0.72rem;color:#ffd54f;font-weight:bold;margin-right:4px;">習得: ${state.heavenlyBought.length}/${HEAVENLY_SKILLS.length}</span>
      <button class="radial-ctrl-btn" data-act="in" tabindex="-1">＋</button>
      <button class="radial-ctrl-btn" data-act="out" tabindex="-1">－</button>
      <button class="radial-ctrl-btn" data-act="center" tabindex="-1">中心へ</button>
    </div>
    <div class="radial-hint">🖱️ ドラッグで銀河移動 ／ ホイール・＋－で拡大縮小（全${HEAVENLY_SKILLS.length}スキル）</div>
    <div class="radial-canvas">
      <svg class="radial-lines"></svg>
      <div class="radial-nodes-layer"></div>
    </div>
  `;

  const canvas = containerEl.querySelector('.radial-canvas');
  const svgEl = containerEl.querySelector('.radial-lines');
  const nodesLayer = containerEl.querySelector('.radial-nodes-layer');
  const counterEl = containerEl.querySelector('#tree-counter');

  const centerMap = () => {
    const rect = containerEl.getBoundingClientRect();
    panX = (rect.width || 560) / 2 - 2200 * scale;
    panY = (rect.height || 480) / 2 - 2200 * scale;
    renderVisible();
  };

  const renderVisible = () => {
    canvas.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    counterEl.textContent = `習得: ${state.heavenlyBought.length}/${HEAVENLY_SKILLS.length}`;
    const rect = containerEl.getBoundingClientRect();
    const vw = rect.width || 600, vh = rect.height || 500, pad = 260;
    const minX = (-panX) / scale - pad, maxX = (-panX + vw) / scale + pad;
    const minY = (-panY) / scale - pad, maxY = (-panY + vh) / scale + pad;

    const visibleSkills = HEAVENLY_SKILLS.filter(s => s.x >= minX && s.x <= maxX && s.y >= minY && s.y <= maxY);
    const visIds = new Set(visibleSkills.map(s => s.id));

    svgEl.innerHTML = HEAVENLY_SKILLS.filter(s => s.req).map(sk => {
      const parent = HEAVENLY_SKILLS.find(p => p.id === sk.req);
      if (!parent || (!visIds.has(sk.id) && !visIds.has(parent.id))) return '';
      const active = hasH(parent.id), bought = hasH(sk.id);
      const color = bought ? '#ffd54f' : active ? '#4fc3f7' : '#263238';
      return `<line x1="${parent.x}" y1="${parent.y}" x2="${sk.x}" y2="${sk.y}" stroke="${color}" stroke-width="${bought ? 3.5 : 2}" ${active ? '' : 'stroke-dasharray="6 6"'} />`;
    }).join('');

    nodesLayer.innerHTML = visibleSkills.map(sk => {
      const bought = hasH(sk.id), unlocked = !sk.req || hasH(sk.req);
      return `
        <div class="radial-node ${bought ? 'bought' : unlocked ? '' : 'locked'}" data-id="${sk.id}" style="left:${sk.x}px;top:${sk.y}px;" title="${sk.desc}">
          <div class="radial-node-icon">${getArtSVG(sk.art || 'star')}</div>
          <b style="color:${bought ? '#ffd54f' : '#fff'};">${sk.name}</b><br>
          <span style="color:#81d4fa;font-weight:bold;">${bought ? '習得済' : fmt(sk.cost) + ' チップ'}</span>
          <p style="margin-top:2px;font-size:0.6rem;color:#cfd8dc;line-height:1.2;">${sk.desc}</p>
        </div>
      `;
    }).join('');

    nodesLayer.querySelectorAll('.radial-node').forEach(node => {
      node.onclick = (e) => {
        e.stopPropagation();
        const sk = HEAVENLY_SKILLS.find(x => x.id === node.dataset.id);
        if (!sk || hasH(sk.id) || (sk.req && !hasH(sk.req))) return;
        if (state.chips < sk.cost) return toast('ヘブンリーチップスが足りません！');
        playSound('buy');
        state.chips -= sk.cost;
        state.heavenlyBought.push(sk.id);
        saveGame();
        toast(`天界スキル「${sk.name}」を習得！`);
        renderVisible();
        if (typeof onSkillBought === 'function') onSkillBought();
      };
    });
  };

  containerEl.onpointerdown = (e) => {
    if (e.target.closest('.radial-node') || e.target.closest('.radial-controls')) return;
    isDragging = true; startX = e.clientX - panX; startY = e.clientY - panY;
    containerEl.setPointerCapture(e.pointerId);
  };
  containerEl.onpointermove = (e) => {
    if (!isDragging) return;
    panX = e.clientX - startX; panY = e.clientY - startY;
    renderVisible();
  };
  containerEl.onpointerup = () => { isDragging = false; };
  containerEl.onwheel = (e) => {
    e.preventDefault();
    const prev = scale;
    scale = Math.min(1.3, Math.max(0.28, scale * (e.deltaY < 0 ? 1.12 : 0.88)));
    const rect = containerEl.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    panX = mx - (mx - panX) * (scale / prev);
    panY = my - (my - panY) * (scale / prev);
    renderVisible();
  };
  containerEl.querySelectorAll('.radial-ctrl-btn').forEach(b => {
    b.onclick = (e) => {
      e.stopPropagation();
      if (b.dataset.act === 'center') { scale = 0.68; centerMap(); return; }
      const rect = containerEl.getBoundingClientRect();
      const cx = (rect.width || 560) / 2, cy = (rect.height || 480) / 2, prev = scale;
      scale = b.dataset.act === 'in' ? Math.min(1.3, scale * 1.2) : Math.max(0.28, scale * 0.82);
      panX = cx - (cx - panX) * (scale / prev);
      panY = cy - (cy - panY) * (scale / prev);
      renderVisible();
    };
  });
  requestAnimationFrame(centerMap);
}
// =========================================================
// 🎮 2D横スクロールアクション「クッキーランナー」エンジン
// =========================================================
let runnerState = {
  running: false, rafId: null,
  playerY: 140, vy: 0, jumps: 0,
  dist: 0, coins: 0, speed: 4.5,
  obstacles: [], items: [], particles: [], spawnTimer: 0
};

function initRunnerGame() {
  const canvas = document.getElementById('runner-canvas');
  const startBtn = document.getElementById('runner-start-btn');
  const overlay = document.getElementById('runner-overlay');
  if (!canvas || !startBtn || !overlay) return;
  const ctx = canvas.getContext('2d');

  const jumpAction = () => {
    if (!runnerState.running) return;
    if (runnerState.jumps < 2) {
      runnerState.vy = runnerState.jumps === 0 ? -9.8 : -8.5;
      runnerState.jumps++;
      playSound('jump');
      for (let i = 0; i < 6; i++) {
        runnerState.particles.push({
          x: 70, y: runnerState.playerY + 28,
          vx: -Math.random() * 3 - 1, vy: (Math.random() - 0.5) * 3,
          life: 20, color: runnerState.jumps === 2 ? '#4fc3f7' : '#ffd54f'
        });
      }
    }
  };

  canvas.onpointerdown = (e) => { e.preventDefault(); jumpAction(); };

  startBtn.onclick = () => {
    runnerState = {
      running: true, rafId: null,
      playerY: 145, vy: 0, jumps: 0,
      dist: 0, coins: 0, speed: 4.6,
      obstacles: [], items: [], particles: [], spawnTimer: 40
    };
    overlay.classList.add('hidden');
    playSound('buy');
    loopRunner();
  };

  function endRunner() {
    runnerState.running = false;
    if (runnerState.rafId) cancelAnimationFrame(runnerState.rafId);
    playSound('hit');

    const mDist = Math.floor(runnerState.dist);
    const bootsLv = (state.crafts && state.crafts.eq_boots) || 0;
    const rewardMult = 1 + bootsLv;
    const reward = Math.max(500, Math.floor((mDist * 15 + runnerState.coins * 80 + getTotalCpS() * (mDist * 0.12)) * rewardMult));
    state.cookies += reward;
    state.totalCookies += reward;

    let matMsg = '';
    if (mDist >= 60 || runnerState.coins >= 5) {
      const matId = grantRandomMaterial(1 + Math.floor(mDist / 150));
      const mInfo = (typeof CRAFT_MATERIALS !== 'undefined') ? CRAFT_MATERIALS.find(x => x.id === matId) : null;
      if (mInfo) matMsg = ` ＋ レア素材「${mInfo.name}」獲得！`;
    }

    if (mDist > (state.runnerBest || 0)) {
      state.runnerBest = mDist;
      toast(`🏆 新記録 ${mDist}m 達成！永続CpSボーナス上昇！`);
    }

    saveGame();
    updateUI();
    renderArcadeTab();

    document.getElementById('runner-last-res').innerHTML =
      `走行距離: <b style="color:#ffd54f;">${mDist}m</b> ｜ コイン: <b>${runnerState.coins}枚</b><br>獲得報酬: <b style="color:#81c784;">+${fmt(reward)} クッキー</b>${matMsg}`;
    overlay.classList.remove('hidden');
  }

  function loopRunner() {
    if (!runnerState.running) return;
    const W = canvas.width, H = canvas.height, groundY = 175;

    runnerState.dist += runnerState.speed * 0.12;
    runnerState.speed = Math.min(10.5, 4.6 + runnerState.dist * 0.004);

    // 物理演算
    runnerState.vy += 0.55;
    runnerState.playerY += runnerState.vy;
    if (runnerState.playerY >= groundY - 30) {
      runnerState.playerY = groundY - 30;
      runnerState.vy = 0;
      runnerState.jumps = 0;
    }

    // 障害物＆アイテム生成
    runnerState.spawnTimer--;
    if (runnerState.spawnTimer <= 0) {
      const isTall = Math.random() < 0.35 && runnerState.dist > 50;
      const obsH = isTall ? 46 : 28;
      runnerState.obstacles.push({ x: W + 20, y: groundY - obsH, w: 22, h: obsH, tall: isTall });
      runnerState.spawnTimer = Math.max(48, Math.floor(95 - runnerState.speed * 4 + Math.random() * 35));

      // コイン・アイテム配置
      const arcY = groundY - obsH - 42 - Math.random() * 25;
      runnerState.items.push({ x: W + 26, y: arcY, r: 9, rare: Math.random() < 0.22 });
    }

    // 背景描画
    ctx.fillStyle = '#0b192c';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1e3a5f';
    for (let i = 0; i < 6; i++) {
      const sx = ((i * 110 - runnerState.dist * 4) % (W + 110) + (W + 110)) % (W + 110) - 20;
      ctx.fillRect(sx, 25 + (i % 3) * 28, 3, 3);
    }
    // 地面
    ctx.fillStyle = '#4e342e';
    ctx.fillRect(0, groundY, W, H - groundY);
    ctx.fillStyle = '#8d6e63';
    ctx.fillRect(0, groundY, W, 4);

    // 障害物移動＆当たり判定
    const px = 65, py = runnerState.playerY, pr = 15;
    for (let i = runnerState.obstacles.length - 1; i >= 0; i--) {
      const o = runnerState.obstacles[i];
      o.x -= runnerState.speed;
      ctx.fillStyle = o.tall ? '#d32f2f' : '#ff7043';
      ctx.beginPath();
      ctx.moveTo(o.x, o.y + o.h);
      ctx.lineTo(o.x + o.w / 2, o.y);
      ctx.lineTo(o.x + o.w, o.y + o.h);
      ctx.closePath();
      ctx.fill();

      if (px + pr - 4 > o.x && px - pr + 4 < o.x + o.w && py + 30 - 3 > o.y) {
        endRunner();
        return;
      }
      if (o.x + o.w < -20) runnerState.obstacles.splice(i, 1);
    }

    // アイテム移動＆取得判定
    for (let i = runnerState.items.length - 1; i >= 0; i--) {
      const it = runnerState.items[i];
      it.x -= runnerState.speed;
      ctx.fillStyle = it.rare ? '#4fc3f7' : '#ffd54f';
      ctx.beginPath();
      ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const dx = px - it.x, dy = (py + 15) - it.y;
      if (Math.hypot(dx, dy) < pr + it.r) {
        playSound('coin');
        runnerState.coins += it.rare ? 5 : 1;
        if (it.rare) grantRandomMaterial(1);
        runnerState.items.splice(i, 1);
        continue;
      }
      if (it.x < -20) runnerState.items.splice(i, 1);
    }

    // パーティクル
    for (let i = runnerState.particles.length - 1; i >= 0; i--) {
      const pt = runnerState.particles[i];
      pt.x += pt.vx; pt.y += pt.vy; pt.life--;
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, 4, 4);
      if (pt.life <= 0) runnerState.particles.splice(i, 1);
    }

    // 勇者クッキー描画
    ctx.fillStyle = '#d98a3c';
    ctx.beginPath();
    ctx.arc(px, py + 15, pr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5d2e0a';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#361808';
    ctx.fillRect(px - 6, py + 9, 4, 4);
    ctx.fillRect(px + 3, py + 16, 4, 4);
    ctx.fillStyle = '#fff';
    ctx.fillRect(px + 4, py + 8, 4, 4);

    // HUD
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`距離: ${Math.floor(runnerState.dist)}m   コイン: ${runnerState.coins}`, 12, 20);

    runnerState.rafId = requestAnimationFrame(loopRunner);
  }
}

// =========================================================
// 🎰 3リール回転式クッキースロット＆クッキークラフト描画
// =========================================================
let slotBetPct = 0.01;
let isSpinning = false;

function renderArcadeTab() {
  const best = state.runnerBest || 0;
  const bestEl = document.getElementById('run-best-label');
  if (bestEl) bestEl.textContent = `最高記録: ${best}m (永続CpS +${(best * 0.2).toFixed(1)}%)`;

  const betAmt = Math.max(10, Math.floor(state.cookies * slotBetPct));
  const betLabel = document.getElementById('slot-bet-label');
  if (betLabel) betLabel.textContent = `賭け金: ${fmt(betAmt)} クッキー`;

  // クラフト素材バー
  const matBar = document.getElementById('mat-bar');
  if (matBar && typeof CRAFT_MATERIALS !== 'undefined') {
    if (!state.mats) state.mats = { m_sugar: 0, m_cacao: 0, m_butter: 0, m_scale: 0 };
    matBar.innerHTML = CRAFT_MATERIALS.map(m =>
      `<span class="mat-chip">${m.name}: <b>${state.mats[m.id] || 0}</b>個</span>`
    ).join('');
  }

  // クラフト装備カード
  const craftGrid = document.getElementById('craft-grid');
  if (craftGrid && typeof CRAFT_ITEMS !== 'undefined') {
    if (!state.crafts) state.crafts = {};
    craftGrid.innerHTML = CRAFT_ITEMS.map(it => {
      const lv = state.crafts[it.id] || 0;
      const mult = lv + 1;
      const costStr = Object.entries(it.cost).map(([k, v]) => {
        const mObj = CRAFT_MATERIALS.find(x => x.id === k);
        return `${mObj ? mObj.name.slice(0, 4) : k}×${v * mult}`;
      }).join(' ');
      return `
        <div class="craft-card ${lv > 0 ? 'crafted' : ''}" data-id="${it.id}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b style="color:#ffd54f;">🔨 ${it.name}</b>
            <span style="color:#81d4fa;font-weight:bold;">Lv.${lv}/10</span>
          </div>
          <p style="color:#cfd8dc;font-size:0.64rem;margin:3px 0;">${it.desc}</p>
          <div style="color:#a5d6a7;font-size:0.64rem;font-weight:bold;">${lv >= 10 ? '✨ 最大強化完了' : '必要: ' + costStr}</div>
        </div>
      `;
    }).join('');

    craftGrid.querySelectorAll('.craft-card').forEach(card => {
      card.onclick = () => {
        const it = CRAFT_ITEMS.find(x => x.id === card.dataset.id);
        if (!it) return;
        const lv = state.crafts[it.id] || 0;
        if (lv >= 10) return toast('すでに最大Lv.10まで錬成済みです！');
        const mult = lv + 1;
        for (const [k, v] of Object.entries(it.cost)) {
          if ((state.mats[k] || 0) < v * mult) return toast('クラフト素材が足りません！2Dランナーやスロットで集めよう！');
        }
        for (const [k, v] of Object.entries(it.cost)) {
          state.mats[k] -= v * mult;
        }
        state.crafts[it.id] = lv + 1;
        playSound('craft');
        saveGame();
        renderArcadeTab();
        updateUI();
        toast(`🔨 「${it.name}」を Lv.${lv + 1} に錬成強化しました！`);
      };
    });
  }
}

function setupSlotAndSound() {
  const soundBtn = document.getElementById('sound-btn');
  if (soundBtn) {
    soundBtn.textContent = soundEnabled ? '🔊 音ON' : '🔇 音OFF';
    soundBtn.onclick = () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem('cc_sound', soundEnabled ? 'on' : 'off');
      soundBtn.textContent = soundEnabled ? '🔊 音ON' : '🔇 音OFF';
      if (soundEnabled) playSound('buy');
    };
  }

  document.querySelectorAll('.slot-bet-btn').forEach(b => {
    b.onclick = () => {
      document.querySelectorAll('.slot-bet-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      slotBetPct = parseFloat(b.dataset.pct);
      renderArcadeTab();
    };
  });

  const spinBtn = document.getElementById('slot-spin-btn');
  if (spinBtn) {
    spinBtn.onclick = () => {
      if (isSpinning) return;
      const bet = Math.max(10, Math.floor(state.cookies * slotBetPct));
      if (state.cookies < bet) return toast('クッキーが足りません！');

      state.cookies -= bet;
      isSpinning = true;
      updateUI();
      const msgEl = document.getElementById('slot-msg');
      msgEl.textContent = '🎰 回転中...';

      const diceLv = (state.crafts && state.crafts.eq_dice) || 0;
      const symbols = ['🍪', '🍒', '🔔', '🍬', '💎', '👑', '7️⃣'];
      const reels = [document.getElementById('reel-0'), document.getElementById('reel-1'), document.getElementById('reel-2')];

      const pickSymbol = () => {
        const r = Math.random();
        const boost = diceLv * 0.015;
        if (r < 0.04 + boost) return '7️⃣';
        if (r < 0.12 + boost * 2) return '👑';
        if (r < 0.24 + boost * 2) return '💎';
        if (r < 0.38 + boost * 2) return '🍬';
        if (r < 0.58) return '🔔';
        if (r < 0.78) return '🍒';
        return '🍪';
      };

      const finalRes = [pickSymbol(), pickSymbol(), pickSymbol()];
      let ticks = 0;
      const iv = setInterval(() => {
        ticks++;
        playSound('reel');
        if (ticks < 10) reels[0].textContent = symbols[ticks % symbols.length];
        else reels[0].textContent = finalRes[0];

        if (ticks < 16) reels[1].textContent = symbols[(ticks + 2) % symbols.length];
        else reels[1].textContent = finalRes[1];

        if (ticks < 22) reels[2].textContent = symbols[(ticks + 4) % symbols.length];
        else {
          reels[2].textContent = finalRes[2];
          clearInterval(iv);
          isSpinning = false;
          evaluateSlot(finalRes, bet);
        }
      }, 65);
    };
  }
}

function evaluateSlot(res, bet) {
  const msgEl = document.getElementById('slot-msg');
  const [a, b, c] = res;
  if (a === b && b === c) {
    playSound('jackpot');
    grantRandomMaterial(2);
    if (a === '7️⃣') {
      const win = bet * 500;
      state.cookies += win; state.totalCookies += win;
      cpsMult = 77; buffSec = 45;
      document.getElementById('buff-name').textContent = 'スロット777大当たり（77倍フィーバー）';
      document.getElementById('buff-bar').classList.remove('hidden');
      msgEl.innerHTML = `<b style="color:#ffd54f;">🎊 777 JACKPOT!! +${fmt(win)} クッキー ＆ 77倍フィーバー！</b>`;
    } else if (a === '👑') {
      const win = bet * 100;
      state.cookies += win; state.totalCookies += win;
      msgEl.innerHTML = `<b style="color:#ffd54f;">👑 王冠揃い！100倍配当 +${fmt(win)} クッキー！</b>`;
    } else if (a === '💎') {
      state.chips += 5; state.prestige += 5;
      const win = bet * 30;
      state.cookies += win; state.totalCookies += win;
      msgEl.innerHTML = `<b style="color:#81d4fa;">💎 ダイヤ揃い！天界チップ+5枚 ＆ +${fmt(win)} クッキー！</b>`;
    } else if (a === '🍬') {
      state.sugarLumps += 3;
      const win = bet * 20;
      state.cookies += win; state.totalCookies += win;
      msgEl.innerHTML = `<b style="color:#f48fb1;">🍬 砂糖玉揃い！砂糖玉+3個 ＆ +${fmt(win)} クッキー！</b>`;
    } else {
      const win = bet * 15;
      state.cookies += win; state.totalCookies += win;
      msgEl.innerHTML = `<b style="color:#a5d6a7;">✨ 3つ揃い！15倍配当 +${fmt(win)} クッキー！</b>`;
    }
  } else if (a === b || b === c || a === c) {
    playSound('buy');
    const win = Math.floor(bet * 2.5);
    state.cookies += win; state.totalCookies += win;
    if (Math.random() < 0.35) grantRandomMaterial(1);
    msgEl.innerHTML = `<span style="color:#81c784;">👍 2つ一致！2.5倍配当 +${fmt(win)} クッキー！</span>`;
  } else {
    msgEl.innerHTML = `<span style="color:#bcaaa4;">ハズレ… 次こそ大当たりを狙おう！</span>`;
  }
  saveGame();
  renderArcadeTab();
  updateUI();
}

// =========================================================
// 既存のやりこみ＆画面更新・セーブ／ロード・メインループ
// =========================================================
function renderEndgameTab() {
  const spGrid = document.getElementById('spell-grid');
  if (spGrid) {
    spGrid.innerHTML = GRIMOIRE_SPELLS.map(sp => `
      <div class="spell-card ${state.mp < sp.mp ? 'locked' : ''}" data-id="${sp.id}">
        <b style="color:#e1bee7;">🔮 ${sp.name}</b> <span style="color:#ffd54f;">(MP ${sp.mp})</span>
        <p style="margin-top:3px;color:#cfd8dc;font-size:0.66rem;">${sp.desc}</p>
      </div>
    `).join('');
    spGrid.querySelectorAll('.spell-card').forEach(card => {
      card.onclick = () => {
        const sp = GRIMOIRE_SPELLS.find(x => x.id === card.dataset.id);
        if (!sp || state.mp < sp.mp) return toast('MPが足りません！');
        playSound('spell');
        state.mp -= sp.mp;
        state.spellsCast = (state.spellsCast || 0) + 1;
        if (sp.id === 'sp_conjure') {
          const gain = Math.max(500, getTotalCpS() * 30);
          state.cookies += gain; state.totalCookies += gain;
          toast(`呪文成功！+${fmt(gain)} クッキー錬成！`);
        } else if (sp.id === 'sp_hand') {
          spawnGoldenCookie();
          toast('運命の黄金手でゴールデンクッキーを召喚！');
        } else if (sp.id === 'sp_frenzy') {
          clickMult = 150; buffSec = 15;
          document.getElementById('buff-name').textContent = 'クリック狂乱術（150倍）';
          document.getElementById('buff-bar').classList.remove('hidden');
          toast('15秒間クリック150倍！');
        } else if (sp.id === 'sp_discount') {
          spellDiscountSec = 20;
          toast('20秒間すべての施設購入コスト30%OFF！');
        } else if (sp.id === 'sp_sugar') {
          state.sugarSec = Math.max(1, state.sugarSec - 25);
          toast('砂糖玉の成長時間を25秒短縮！');
        } else if (sp.id === 'sp_overdrive') {
          cpsMult = 12; buffSec = 25;
          document.getElementById('buff-name').textContent = '次元オーバードライブ（CpS 12倍）';
          document.getElementById('buff-bar').classList.remove('hidden');
          toast('25秒間すべての生産力が12倍！');
        }
        saveGame(); checkAchievements(); renderEndgameTab(); updateUI();
      };
    });
  }

  const pSlots = document.getElementById('pantheon-slots');
  const pGods = document.getElementById('pantheon-gods');
  if (pSlots && pGods) {
    const slotDefs = [
      { key: 'diamond', label: '💎 ダイヤモンド台座 (100%)' },
      { key: 'ruby', label: '❤️ ルビー台座 (65%)' },
      { key: 'jade', label: '💚 ジェイド台座 (35%)' }
    ];
    pSlots.innerHTML = slotDefs.map(sl => {
      const gid = state.pantheon[sl.key];
      const god = PANTHEON_GODS.find(g => g.id === gid);
      return `<div class="p-slot ${sl.key}" data-slot="${sl.key}"><b>${sl.label}</b><br><span style="color:#ffd54f;">${god ? god.name : '（空き：神を選んでクリック）'}</span></div>`;
    }).join('');

    pSlots.querySelectorAll('.p-slot').forEach(slotEl => {
      slotEl.onclick = () => {
        const key = slotEl.dataset.slot;
        if (state.selectedGod) {
          playSound('buy');
          Object.keys(state.pantheon).forEach(k => { if (state.pantheon[k] === state.selectedGod) state.pantheon[k] = null; });
          state.pantheon[key] = state.selectedGod;
          state.selectedGod = null;
          saveGame(); checkAchievements(); renderEndgameTab(); updateUI();
          toast('守護神を台座に配置しました！');
        } else if (state.pantheon[key]) {
          state.pantheon[key] = null;
          saveGame(); renderEndgameTab(); updateUI();
          toast('台座から神を外しました');
        }
      };
    });

    pGods.innerHTML = PANTHEON_GODS.map(g => {
      const equipped = Object.values(state.pantheon).includes(g.id);
      const selected = state.selectedGod === g.id;
      return `<div class="god-card ${equipped ? 'equipped' : ''} ${selected ? 'selected' : ''}" data-id="${g.id}"><b>⛩️ ${g.name}</b><br><span style="color:#cfd8dc;font-size:0.64rem;">${g.desc}</span></div>`;
    }).join('');

    pGods.querySelectorAll('.god-card').forEach(gc => {
      gc.onclick = () => {
        state.selectedGod = state.selectedGod === gc.dataset.id ? null : gc.dataset.id;
        renderEndgameTab();
      };
    });
  }

  const dBattle = document.getElementById('dungeon-battle');
  const rGrid = document.getElementById('relic-grid');
  if (dBattle && rGrid) {
    const fl = state.dungeonFloor || 1;
    const isBoss = fl % 5 === 0;
    const enemyName = isBoss ? `🔥 階層ボス：ダークチョコドラゴン Lv.${fl}` : `🍪 野生のビスケットモンスター Lv.${fl}`;
    const hpPct = Math.max(0, Math.min(100, (state.enemyHp / state.enemyMaxHp) * 100));
    const totalBlds = state.blds.reduce((s, b) => s + b.count, 0);
    const cyclBonus = 1 + getPantheonPower('g_cycl') * 0.5;
    const atk = Math.max(5, Math.floor((10 + totalBlds * 2 + state.dragonLv * 40) * cyclBonus));

    document.getElementById('dungeon-floor').textContent = `地下 ${fl}階（勇者攻撃力: ${fmt(atk)}/秒）`;
    dBattle.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <b style="color:${isBoss ? '#ff8a80' : '#ffe0b2'};">${enemyName}</b>
        <span>HP: ${fmt(state.enemyHp)} / ${fmt(state.enemyMaxHp)}</span>
      </div>
      <div class="hp-bar-bg"><div class="hp-bar-fill" style="width:${hpPct}%;"></div></div>
      <button id="dungeon-strike-btn" class="lv-up-btn" style="margin-top:4px;padding:4px 12px;" tabindex="-1">⚔️ 追撃アタック！（クリックで追加ダメージ）</button>
    `;
    dBattle.querySelector('#dungeon-strike-btn').onclick = () => {
      playSound('hit');
      damageDungeonEnemy(atk * 2);
      renderEndgameTab();
    };

    document.getElementById('relic-count').textContent = (state.relics || []).length;
    rGrid.innerHTML = RELICS.map(rel => {
      const owned = (state.relics || []).includes(rel.id);
      return `<div class="relic-card ${owned ? 'owned' : 'locked'}"><b>${owned ? '🏺' : '🔒'} ${rel.name}</b><br><span style="color:#cfd8dc;">${rel.desc}</span></div>`;
    }).join('');
  }

  const sBar = document.getElementById('season-bar');
  const sGrid = document.getElementById('season-cookies');
  if (sBar && sGrid) {
    sBar.innerHTML = SEASONS.map(se => `<button class="seed-btn ${state.season === se.id ? 'active' : ''}" data-s="${se.id}" tabindex="-1">${se.name}</button>`).join('');
    sBar.querySelectorAll('button').forEach(b => {
      b.onclick = () => { state.season = b.dataset.s; saveGame(); renderEndgameTab(); };
    });

    const curCookies = SEASON_COOKIES.filter(c => state.season === 'normal' || c.season === state.season);
    sGrid.innerHTML = curCookies.map(c => {
      const bought = (state.seasonBought || []).includes(c.id);
      return `<div class="relic-card ${bought ? 'owned' : ''}" data-id="${c.id}" style="cursor:pointer;">
        <b>${bought ? '✅' : '🍪'} ${c.name}</b><br>
        <span style="color:#ffd54f;">${bought ? '購入済み' : fmt(c.cost) + ' 枚'}</span><br>
        <span style="color:#a5d6a7;">全CpS ×${c.mult}</span>
      </div>`;
    }).join('');

    sGrid.querySelectorAll('.relic-card').forEach(card => {
      card.onclick = () => {
        const c = SEASON_COOKIES.find(x => x.id === card.dataset.id);
        if (!c || (state.seasonBought || []).includes(c.id)) return;
        if (state.cookies < c.cost) return toast('クッキーが足りません！');
        playSound('buy');
        state.cookies -= c.cost;
        state.seasonBought.push(c.id);
        saveGame(); checkAchievements(); renderEndgameTab(); updateUI();
        toast(`季節限定「${c.name}」を獲得！`);
      };
    });
  }
}

function damageDungeonEnemy(dmg) {
  state.enemyHp -= dmg;
  if (state.enemyHp <= 0) {
    const fl = state.dungeonFloor || 1;
    const reward = Math.max(200, getTotalCpS() * 15);
    state.cookies += reward; state.totalCookies += reward;
    if (fl % 3 === 0) grantRandomMaterial(1);

    const skru = getPantheonPower('g_skru');
    const dropChance = (fl % 5 === 0 ? 0.65 : 0.22) * (1 + skru * 0.8);
    const availableRelics = RELICS.filter(r => r.floorReq <= fl && !(state.relics || []).includes(r.id));
    if (availableRelics.length > 0 && Math.random() < dropChance) {
      const drop = availableRelics[0];
      state.relics.push(drop.id);
      toast(`🏺 古代レリック「${drop.name}」を発見！(${drop.desc})`);
    }

    state.dungeonFloor = fl + 1;
    const nextIsBoss = state.dungeonFloor % 5 === 0;
    state.enemyMaxHp = Math.floor(80 * Math.pow(1.28, state.dungeonFloor) * (nextIsBoss ? 2.5 : 1));
    state.enemyHp = state.enemyMaxHp;
    checkAchievements();
  }
}

function renderAllViews() {
  const ring = document.getElementById('cursor-ring');
  const cCount = Math.min(36, getBldCount(state, 'cursor'));
  ring.innerHTML = '';
  for (let i = 0; i < cCount; i++) {
    const deg = (360 / cCount) * i, rad = (deg * Math.PI) / 180;
    const s = document.createElement('div'); s.className = 'mini-pointer';
    s.style.width = '20px'; s.style.height = '20px'; s.innerHTML = getArtSVG('cursor');
    s.style.left = `${112 + Math.cos(rad) * 102 - 10}px`; s.style.top = `${112 + Math.sin(rad) * 102 - 10}px`;
    s.style.transform = `rotate(${deg - 90}deg)`; ring.appendChild(s);
  }

  const wRing = document.getElementById('wrinkler-ring'); wRing.innerHTML = '';
  state.wrinklers.forEach((w, idx) => {
    const rad = ((360 / 8) * idx * Math.PI) / 180;
    const bug = document.createElement('div'); bug.className = 'wrinkler-bug';
    bug.innerHTML = `<svg width="28" height="28" viewBox="0 0 32 32"><ellipse cx="16" cy="18" rx="10" ry="7" fill="#6a1b9a" stroke="#ff1744" stroke-width="2"/><circle cx="10" cy="15" r="2.5" fill="#ffea00"/><circle cx="22" cy="15" r="2.5" fill="#ffea00"/></svg>`;
    bug.style.left = `${115 + Math.cos(rad) * 86 - 14}px`; bug.style.top = `${115 + Math.sin(rad) * 86 - 14}px`;
    bug.onclick = (e) => {
      e.stopPropagation(); w.hp--;
      playSound('hit');
      if (w.hp <= 0) {
        const skruMult = 1.2 + getPantheonPower('g_skru') * 0.6;
        const reward = Math.floor(w.stored * skruMult);
        state.cookies += reward; state.totalCookies += reward;
        state.wrinklers.splice(idx, 1); saveGame();
        toast(`リンクラー撃退！貯めていたクッキー +${fmt(reward)} 獲得！`);
        renderAllViews();
      }
    };
    wRing.appendChild(bug);
  });

  const box = document.getElementById('building-showcase'); box.innerHTML = '';
  state.blds.forEach(b => {
    if (b.count === 0) return;
    const row = document.createElement('div'); row.className = 'show-row';
    const artUnit = `<span style="display:inline-block;width:28px;height:28px;">${getArtSVG(b.id)}</span>`;
    row.innerHTML = `<div class="show-head"><span>${b.name} Lv.${b.lv} (${b.count})</span><button class="lv-up-btn" ${state.sugarLumps < b.lv ? 'disabled' : ''}>砂糖玉${b.lv}個でLvUP</button></div><div class="show-icons">${artUnit.repeat(Math.min(22, b.count))}</div>`;
    row.querySelector('button').tabIndex = -1;
    row.querySelector('button').onclick = () => {
      if (state.sugarLumps >= b.lv) {
        playSound('buy');
        state.sugarLumps -= b.lv; b.lv++; saveGame(); toast(`${b.name} が Lv.${b.lv} に上昇！(効率+15%)`); renderAllViews();
      }
    };
    box.appendChild(row);
  });

  const sBar = document.getElementById('seed-bar');
  sBar.innerHTML = SEEDS.map(s => `<button class="seed-btn ${state.selectedSeed === s.id ? 'active' : ''}" data-id="${s.id}" tabindex="-1">${s.name} (${fmt(s.cost)})</button>`).join('');
  sBar.querySelectorAll('button').forEach(btn => btn.onclick = () => { state.selectedSeed = btn.dataset.id; saveGame(); renderAllViews(); });

  const gGrid = document.getElementById('garden-grid'); gGrid.innerHTML = '';
  const hasFarm = getBldCount(state, 'farm') > 0;
  const hb = getHeavenlyBonuses();
  state.garden.forEach((plot, i) => {
    const cell = document.createElement('div'); cell.className = 'plot-cell';
    if (!hasFarm) { cell.innerHTML = '<span style="font-size:0.7rem;">農場が必要</span>'; }
    else if (!plot) {
      cell.innerHTML = '<span>植える</span>';
      cell.onclick = () => {
        const seed = SEEDS.find(x => x.id === state.selectedSeed);
        if (state.cookies < seed.cost) return toast('クッキーが足りません！');
        playSound('buy');
        state.cookies -= seed.cost; state.garden[i] = { id: seed.id, sec: seed.growSec }; saveGame(); renderAllViews();
      };
    } else {
      const seed = SEEDS.find(x => x.id === plot.id);
      const ready = plot.sec <= 0;
      cell.innerHTML = `<div style="width:26px;height:26px;">${getArtSVG(seed.art || 'farm')}</div><span>${ready ? '収穫！' : plot.sec + '秒'}</span>`;
      if (ready) cell.onclick = () => {
        playSound('coin');
        const rew = Math.max(seed.cost * 2, getTotalCpS() * seed.rewardMult * (1 + hb.bld_farm * 0.5));
        state.cookies += rew; state.totalCookies += rew; state.garden[i] = null;
        if (seed.id === 'clover') {
          cpsMult = 7; buffSec = 40;
          document.getElementById('buff-name').textContent = 'クローバーフィーバー（CpS 7倍）';
          document.getElementById('buff-bar').classList.remove('hidden');
        }
        saveGame(); toast(`${seed.name}を収穫！ +${fmt(rew)} クッキー！`); renderAllViews();
      };
    }
    gGrid.appendChild(cell);
  });

  if (!document.getElementById('view-endgame').classList.contains('hidden')) renderEndgameTab();
  if (!document.getElementById('view-arcade').classList.contains('hidden')) renderArcadeTab();
  if (!document.getElementById('view-legacy').classList.contains('hidden')) mountCosmicTree(document.getElementById('heavenly-tree'), () => updateUI());
}

function renderStore() {
  const upGrid = document.getElementById('upgrade-grid'); upGrid.innerHTML = '';
  const totalBlds = state.blds.reduce((acc, b) => acc + b.count, 0);

  UPGRADES.forEach(u => {
    if (state.boughtUps.includes(u.id)) return;
    if (u.id === 'u_apoc2' && !state.boughtUps.includes('u_apoc1')) return;
    if (u.id === 'u_pledge' && !isApocalypse()) return;
    if (u.target === 'global' && u.id !== 'u_pledge' && totalBlds < u.req) return;
    if (u.target !== 'global' && getBldCount(state, u.target) < u.req) return;
    const tile = document.createElement('div');
    tile.className = 'up-tile'; tile.id = `up-${u.id}`;
    tile.title = `${u.name} (${fmt(u.cost)})\n${u.desc}`;
    tile.innerHTML = `<div style="width:30px;height:30px;">${getArtSVG(u.art)}</div>`;
    tile.onclick = () => {
      if (state.cookies < u.cost) return toast('クッキーが足りません！');
      playSound('buy');
      state.cookies -= u.cost; state.boughtUps.push(u.id);
      if (u.id === 'u_pledge') { state.wrinklers = []; }
      saveGame(); toast(`「${u.name}」を購入！`);
      renderStore(); renderAllViews(); updateUI();
    };
    upGrid.appendChild(tile);
  });

  const bList = document.getElementById('building-list'); bList.innerHTML = '';
  state.blds.forEach(b => {
    const row = document.createElement('div');
    row.className = 'bld-row'; row.id = `bld-${b.id}`;
    row.title = `${b.name}: ${b.desc}`;
    row.innerHTML = `<div class="bld-left"><div class="bld-icon">${getArtSVG(b.id)}</div><div><div class="bld-name">${b.name}</div><div class="bld-cost">0</div></div></div><div class="bld-count">${b.count}</div>`;
    row.onclick = () => {
      const cost = getBldCost(b, multMode);
      if (state.cookies < cost) return;
      playSound('buy');
      state.cookies -= cost; b.count += multMode;
      saveGame(); renderStore(); renderAllViews(); updateUI();
    };
    bList.appendChild(row);
  });
}

function checkAchievements() {
  let added = false;
  ACHIEVEMENTS.forEach(a => {
    if (!state.unlockedAchs.includes(a.id) && a.check(state)) {
      state.unlockedAchs.push(a.id); toast(`実績解除: ${a.name}`); added = true;
    }
  });
  if (added || !document.getElementById('ach-grid').innerHTML) {
    const pct = Math.round((state.unlockedAchs.length / ACHIEVEMENTS.length) * 100);
    document.getElementById('ach-count').textContent = `${state.unlockedAchs.length}/${ACHIEVEMENTS.length}`;
    document.getElementById('milk-pct').textContent = pct;
    document.getElementById('milk-wave').style.height = `${15 + pct * 0.75}%`;
    const mType = pct >= 85 ? 'コスミックミルク' : pct >= 65 ? 'ストロベリーミルク' : pct >= 40 ? 'チョコミルク' : pct >= 20 ? 'バニラミルク' : 'プレーンミルク';
    document.getElementById('milk-type').textContent = mType;
    document.getElementById('milk-wave').style.background = pct >= 85 ? '#ce93d8' : pct >= 65 ? '#f8bbd0' : pct >= 40 ? '#8d6e63' : '#ffffff';
    document.getElementById('ach-grid').innerHTML = ACHIEVEMENTS.map(a => {
      const ok = state.unlockedAchs.includes(a.id);
      return `<div class="ach-card ${ok ? 'unlocked' : 'locked'}"><b>${a.name}</b><br>${a.desc}</div>`;
    }).join('');
  }
}

function updateUI() {
  const cps = getTotalCpS();
  const apoc = isApocalypse();
  const hb = getHeavenlyBonuses();
  document.getElementById('left-panel').classList.toggle('apocalypse', apoc);
  document.getElementById('grandma-alert').classList.toggle('hidden', !apoc);
  document.getElementById('wrinkler-note').textContent = state.wrinklers.length > 0 ? `(リンクラー ${state.wrinklers.length}匹が吸収中)` : '';

  document.getElementById('cookies').textContent = fmt(state.cookies);
  document.getElementById('cps').textContent = cps < 10 ? cps.toFixed(1) : fmt(cps);
  document.getElementById('sugar-lumps').textContent = state.sugarLumps;
  document.getElementById('sugar-timer').textContent = state.sugarSec;
  document.getElementById('dragon-lv').textContent = state.dragonLv;

  const mpEl = document.getElementById('mp-label');
  const mpFill = document.getElementById('mp-bar-fill');
  if (mpEl && mpFill) {
    mpEl.textContent = `MP: ${Math.floor(state.mp)} / 100`;
    mpFill.style.width = `${Math.min(100, state.mp)}%`;
  }

  const dInfo = DRAGON_LEVELS[state.dragonLv] || DRAGON_LEVELS[DRAGON_LEVELS.length - 1];
  const nextD = DRAGON_LEVELS[state.dragonLv + 1];
  document.getElementById('dragon-status').innerHTML = `形態: <b>${dInfo.name}</b><br>現在のオーラ: <b>${dInfo.aura}</b>`;
  const feedBtn = document.getElementById('feed-dragon-btn');
  feedBtn.textContent = nextD ? `${fmt(nextD.cost)} クッキーを捧げて進化` : 'ドラゴン最大進化完了！';
  feedBtn.disabled = !nextD || state.cookies < nextD.cost;

  const gain = state.totalCookies < 1000000 ? 0 : Math.max(0, Math.floor(Math.cbrt(state.totalCookies / 1000000)) - state.prestige);
  document.getElementById('heavenly-chips').textContent = fmt(state.chips);
  document.getElementById('avail-chips').textContent = fmt(state.chips);
  document.getElementById('cur-prestige').textContent = fmt(state.prestige);
  document.getElementById('cur-pbonus').textContent = fmt(Math.round(state.prestige * 10 + hb.cps * 100));
  document.getElementById('gain-prestige').textContent = `+${fmt(gain)}`;

  document.getElementById('stats-box').innerHTML =
    `所持クッキー: <b>${fmt(state.cookies)}</b> ｜ 累計クッキー: <b>${fmt(state.totalCookies)}</b><br>` +
    `クリック生産力: <b>${fmt(getClickPower())}</b> ｜ 習得天界スキル: <b>${state.heavenlyBought.length}/${HEAVENLY_SKILLS.length}</b><br>` +
    `2Dランナー最高記録: <b>${state.runnerBest || 0}m</b> ｜ 地下<b>${state.dungeonFloor || 1}階</b> ｜ レリック: <b>${(state.relics || []).length}/24種</b>`;

  UPGRADES.forEach(u => {
    const el = document.getElementById(`up-${u.id}`);
    if (el) { el.classList.toggle('affordable', state.cookies >= u.cost); el.classList.toggle('locked', state.cookies < u.cost); }
  });
  state.blds.forEach(b => {
    const el = document.getElementById(`bld-${b.id}`);
    const cost = getBldCost(b, multMode);
    if (el) { el.querySelector('.bld-cost').textContent = `${fmt(cost)} クッキー`; el.querySelector('.bld-count').textContent = b.count; el.classList.toggle('locked', state.cookies < cost); }
  });
}

function spawnMiniCookie(x, y) {
  const mc = document.createElement('div');
  mc.style.cssText = `position:fixed;width:24px;height:24px;left:${x - 12}px;top:${y - 12}px;pointer-events:none;z-index:160;transition:transform 0.7s cubic-bezier(.17,.67,.83,.67),opacity 0.7s;`;
  mc.innerHTML = getCookieSVG(false);
  document.body.appendChild(mc);
  const dx = (Math.random() - 0.5) * 140;
  requestAnimationFrame(() => {
    mc.style.transform = `translate(${dx}px, 120px) rotate(${dx * 3}deg) scale(0.4)`;
    mc.style.opacity = '0';
  });
  setTimeout(() => mc.remove(), 700);
}

const bigCookieBtn = document.getElementById('big-cookie');
bigCookieBtn.innerHTML = getCookieSVG(false);
bigCookieBtn.tabIndex = -1;
bigCookieBtn.onclick = (e) => {
  bigCookieBtn.blur();
  playSound('click');
  const rect = bigCookieBtn.getBoundingClientRect();
  const cx = (e && e.clientX) ? e.clientX : (rect.left + rect.width / 2);
  const cy = (e && e.clientY) ? e.clientY : (rect.top + rect.height / 2);
  const p = getClickPower();
  state.cookies += p; state.totalCookies += p; state.clicks++;
  if (Math.random() < 0.015) grantRandomMaterial(1);
  spawnMiniCookie(cx, cy);
  const pop = document.createElement('div'); pop.className = 'pop-text'; pop.textContent = `+${fmt(p)}`;
  pop.style.left = `${cx - 20}px`; pop.style.top = `${cy - 25}px`;
  document.body.appendChild(pop); setTimeout(() => pop.remove(), 900);
  checkAchievements(); updateUI();
};

document.querySelectorAll('.nav-tab[data-tab]').forEach(btn => btn.onclick = () => {
  document.querySelectorAll('.nav-tab[data-tab]').forEach(x => x.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.center-body').forEach(v => v.classList.add('hidden'));
  document.getElementById(btn.dataset.tab).classList.remove('hidden');
  renderAllViews();
});

document.querySelectorAll('.mult-btn').forEach(btn => btn.onclick = () => {
  document.querySelectorAll('.mult-btn').forEach(x => x.classList.remove('active'));
  btn.classList.add('active'); multMode = parseInt(btn.dataset.m, 10); updateUI();
});

document.getElementById('feed-dragon-btn').onclick = () => {
  const nextD = DRAGON_LEVELS[state.dragonLv + 1];
  if (nextD && state.cookies >= nextD.cost) {
    playSound('jackpot');
    state.cookies -= nextD.cost; state.dragonLv++;
    saveGame(); toast(`ドラゴンが「${nextD.name}」に進化！`); checkAchievements(); updateUI();
  }
};

function openCosmicAscension() {
  const overlay = document.createElement('div');
  overlay.className = 'ascend-overlay';
  const hb = getHeavenlyBonuses();
  overlay.innerHTML = `
    <div class="ascend-header">
      <h2>🌌 天界のベーカリーへ昇天（全${HEAVENLY_SKILLS.length}星座スキル）</h2>
      <div class="ascend-chips" id="asc-chips-bar">所持ヘブンリーチップス: ${fmt(state.chips)} 枚 ｜ 名声レベル: ${fmt(state.prestige)} (+${fmt(Math.round(state.prestige * 10 + hb.cps * 100))}%)</div>
    </div>
    <div id="cosmic-radial-map" style="flex:1;width:96%;max-width:1100px;"></div>
    <button class="reincarnate-btn" id="reincarnate-go" tabindex="-1">✨ 生まれ変わる（Reincarnate）</button>
  `;
  document.body.appendChild(overlay);
  mountCosmicTree(overlay.querySelector('#cosmic-radial-map'), () => {
    const nb = getHeavenlyBonuses();
    overlay.querySelector('#asc-chips-bar').textContent = `所持ヘブンリーチップス: ${fmt(state.chips)} 枚 ｜ 名声レベル: ${fmt(state.prestige)} (+${fmt(Math.round(state.prestige * 10 + nb.cps * 100))}%)`;
  });
  overlay.querySelector('#reincarnate-go').onclick = () => {
    overlay.remove();
    saveGame(); renderStore(); renderAllViews(); updateUI();
    toast('天界の力を宿して新たに転生しました！');
  };
}

document.getElementById('ascend-btn').onclick = () => {
  const gain = state.totalCookies < 1000000 ? 0 : Math.max(0, Math.floor(Math.cbrt(state.totalCookies / 1000000)) - state.prestige);
  if (gain <= 0) return toast('昇天には累計100万クッキー以上が必要です！');
  if (!confirm(`昇天してヘブンリーチップス +${gain}枚 を獲得し、全${HEAVENLY_SKILLS.length}星座の宇宙ツリーへ進みますか？`)) return;
  playSound('jackpot');
  state.prestige += gain; state.chips += gain;
  const hb = getHeavenlyBonuses();
  state.cookies = hasH('h_legacy') ? Math.floor(1000 * (1 + hb.cps * 10)) : 0;
  state.boughtUps = []; state.wrinklers = [];
  state.blds.forEach(b => b.count = 0);
  saveGame(); openCosmicAscension();
};

function saveGame() {
  try {
    if (isNaN(state.cookies)) state.cookies = 0;
    if (isNaN(state.totalCookies)) state.totalCookies = 0;
    localStorage.setItem('cookieDeluxeSave_v3', JSON.stringify(state));
  } catch (e) {}
}

function loadGame() {
  try {
    const raw = localStorage.getItem('cookieDeluxeSave_v3');
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.cookies === 'number' && !isNaN(data.cookies)) state.cookies = data.cookies;
    if (typeof data.totalCookies === 'number' && !isNaN(data.totalCookies)) state.totalCookies = data.totalCookies;
    if (typeof data.clicks === 'number') state.clicks = data.clicks;
    if (typeof data.goldenClicks === 'number') state.goldenClicks = data.goldenClicks;
    if (typeof data.prestige === 'number') state.prestige = data.prestige;
    if (typeof data.chips === 'number') state.chips = data.chips;
    if (Array.isArray(data.heavenlyBought)) state.heavenlyBought = data.heavenlyBought;
    if (Array.isArray(data.boughtUps)) state.boughtUps = data.boughtUps;
    if (Array.isArray(data.unlockedAchs)) state.unlockedAchs = data.unlockedAchs;
    if (typeof data.sugarLumps === 'number') state.sugarLumps = data.sugarLumps;
    if (typeof data.dragonLv === 'number') state.dragonLv = data.dragonLv;
    if (Array.isArray(data.garden)) state.garden = data.garden;
    if (typeof data.mp === 'number') state.mp = data.mp;
    if (typeof data.spellsCast === 'number') state.spellsCast = data.spellsCast;
    if (data.pantheon && typeof data.pantheon === 'object') state.pantheon = data.pantheon;
    if (typeof data.dungeonFloor === 'number') state.dungeonFloor = data.dungeonFloor;
    if (typeof data.enemyHp === 'number') state.enemyHp = data.enemyHp;
    if (typeof data.enemyMaxHp === 'number') state.enemyMaxHp = data.enemyMaxHp;
    if (Array.isArray(data.relics)) state.relics = data.relics;
    if (typeof data.season === 'string') state.season = data.season;
    if (Array.isArray(data.seasonBought)) state.seasonBought = data.seasonBought;
    if (typeof data.runnerBest === 'number') state.runnerBest = data.runnerBest;
    if (data.mats && typeof data.mats === 'object') state.mats = data.mats;
    if (data.crafts && typeof data.crafts === 'object') state.crafts = data.crafts;
    if (Array.isArray(data.blds)) {
      data.blds.forEach(sb => {
        const target = state.blds.find(b => b.id === sb.id);
        if (target) { target.count = Number(sb.count) || 0; target.lv = Number(sb.lv) || 1; }
      });
    }
  } catch (e) {}
}

document.getElementById('save-btn').onclick = () => { saveGame(); playSound('buy'); toast('💾 セーブしました！'); };
document.getElementById('reset-btn').onclick = () => {
  if (confirm('全データを初期化しますか？')) { localStorage.removeItem('cookieDeluxeSave_v3'); location.reload(); }
};
window.addEventListener('beforeunload', saveGame);
document.addEventListener('visibilitychange', () => { if (document.hidden) saveGame(); });

loadGame();
initRunnerGame();
setupSlotAndSound();
renderStore(); renderAllViews(); checkAchievements(); updateUI();

setInterval(() => {
  const cps = getTotalCpS();
  const drain = state.wrinklers.length * 0.05;
  const net = cps * Math.max(0.5, 1 - drain) / 10;
  if (net > 0) { state.cookies += net; state.totalCookies += net; }
  state.wrinklers.forEach(w => w.stored += (cps * 0.05) / 10);
  checkAchievements(); updateUI();
}, 100);

setInterval(() => {
  const hb = getHeavenlyBonuses();
  const cycl = 1 + getPantheonPower('g_cycl') * 0.5;
  const wizCnt = getBldCount(state, 'wizard');
  state.mp = Math.min(100, (state.mp || 0) + 1.2 + wizCnt * 0.05);

  state.sugarSec -= Math.max(1, Math.floor((1 + hb.sugar) * cycl));
  if (state.sugarSec <= 0) { state.sugarLumps++; state.sugarSec = 60; toast('砂糖玉が熟して収穫しました！'); renderAllViews(); }

  let gChanged = false;
  state.garden.forEach(p => { if (p && p.sec > 0) { p.sec--; if (p.sec === 0) gChanged = true; } });
  if (gChanged) renderAllViews();

  const totalBlds = state.blds.reduce((s, b) => s + b.count, 0);
  const atk = Math.max(5, Math.floor((10 + totalBlds * 2 + state.dragonLv * 40) * cycl));
  damageDungeonEnemy(atk);
  if (!document.getElementById('view-endgame').classList.contains('hidden')) renderEndgameTab();
  if (!document.getElementById('view-arcade').classList.contains('hidden')) renderArcadeTab();

  if (isApocalypse() && state.wrinklers.length < 8 && Math.random() < 0.15) {
    state.wrinklers.push({ hp: 3, stored: 0 }); renderAllViews();
  }

  if (spellDiscountSec > 0) spellDiscountSec--;
  if (buffSec > 0) {
    buffSec--; document.getElementById('buff-sec').textContent = buffSec;
    if (buffSec <= 0) { cpsMult = 1; clickMult = 1; document.getElementById('buff-bar').classList.add('hidden'); }
  }

  const vomi = 1 + getPantheonPower('g_vomi') * 0.6;
  const gRate = 0.04 * (1 + hb.golden) * vomi;
  if (Math.random() < gRate) spawnGoldenCookie();
}, 1000);

setInterval(() => {
  const pool = isApocalypse() ? APOC_NEWS : NEWS_LIST;
  document.getElementById('news-ticker').textContent = pool[Math.floor(Math.random() * pool.length)];
  saveGame();
}, 4000);

document.querySelectorAll('button').forEach(b => b.tabIndex = -1);
window.addEventListener('keydown', e => {
  if (['Tab', 'Enter', ' '].includes(e.key) && document.activeElement?.tagName !== 'INPUT') {
    e.preventDefault();
    e.stopImmediatePropagation();
  }
}, true);
