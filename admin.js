// GAS不要・npoint.io ＋ SHA-256暗号化ステルスオーナー認証 ＋ ミニ管理者（MOD）権限システム・完全版
(function initEmailLockedAdmin() {
  const TARGET_HASH = 'c81a9e779a530f734a1a10412d84692b84a45c7d787915688081e2c525f6d731';
  const NPOINT_URL = 'https://api.npoint.io/314fb48f4f6d6d515d08';

  async function sha256(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str.trim().toLowerCase()));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  const MY_ID = localStorage.getItem('cc_uid') || ('u_' + Math.random().toString(36).slice(2, 7));
  localStorage.setItem('cc_uid', MY_ID);

  let myName = localStorage.getItem('cc_uname');
  if (!myName) {
    const inputName = prompt('🍪 ようこそ！あなたのベーカリー（プレイヤー）名を入力してください:', '伝説のクッキー屋');
    myName = (inputName && inputName.trim()) ? inputName.trim() : ('プレイヤー_' + MY_ID.slice(-3).toUpperCase());
    localStorage.setItem('cc_uname', myName);
  }
  const signEl = document.getElementById('bakery-name');
  if (signEl) signEl.textContent = `${myName}のベーカリー`;

  let db = { players: {}, globalEvent: null, broadcast: null };
  let isAdmin = localStorage.getItem('cc_admin_hash') === TARGET_HASH;
  let isMiniAdmin = false;
  let isSyncing = false;
  let lastHandledEventId = localStorage.getItem('cc_last_ev') || '';
  let lastHandledBroadcastId = localStorage.getItem('cc_last_bc') || '';
  let searchQuery = '';
  let selectedTargetId = null;
  let syncStatusText = 'サーバー接続中...';
  let secretTapCount = 0;
  let secretTapTimer = null;

  const hasStaffRole = () => isAdmin === true || isMiniAdmin === true;

  const banScreen = document.createElement('div');
  banScreen.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(20,0,0,0.97);color:#ff5252;z-index:99999;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:20px;';
  banScreen.innerHTML = '<h1>🚫 ACCESS BANNED</h1><p style="color:#fff;margin:12px 0;">管理者によりアクセス禁止（BAN）処分を受けました。</p>';
  document.body.appendChild(banScreen);

  const btn = document.createElement('button');
  btn.className = 'nav-tab';
  btn.textContent = isAdmin ? '👑 管理者' : '🌐 オンライン';
  btn.style.cssText = 'border-color:#4fc3f7;color:#4fc3f7;';
  btn.tabIndex = -1;
  const topNav = document.querySelector('.top-nav');
  if (topNav) topNav.insertBefore(btn, document.getElementById('save-btn'));
  else document.body.appendChild(btn);

  const modal = document.createElement('div');
  modal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.82);z-index:9999;justify-content:center;align-items:center;';
  modal.innerHTML = `
    <div style="width:95%;max-width:790px;max-height:90vh;background:#1c110a;border:2px solid #ffd54f;border-radius:14px;padding:16px;color:#fff;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 0 35px rgba(0,0,0,0.9);">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #5c3a1e;padding-bottom:8px;gap:8px;">
        <div>
          <h3 id="net-title" style="color:#ffd54f;font-size:1rem;cursor:default;">🌐 オンラインプレイヤー一覧</h3>
          <div id="net-summary" style="font-size:0.72rem;color:#bcaaa4;margin-top:2px;">同期中...</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button id="force-sync-btn" tabindex="-1" style="background:#1b3652;color:#81d4fa;border:1px solid #4fc3f7;padding:4px 9px;border-radius:6px;cursor:pointer;font-size:0.72rem;">🔄 今すぐ同期</button>
          <button id="admin-logout-btn" tabindex="-1" style="display:none;background:#4a1414;color:#ff8a80;border:1px solid #ff5252;padding:4px 9px;border-radius:6px;cursor:pointer;font-size:0.72rem;">認証解除</button>
          <button id="net-close" tabindex="-1" style="background:#3e2716;color:#fff;border:1px solid #8d6e63;padding:4px 12px;border-radius:6px;cursor:pointer;font-weight:bold;">閉じる</button>
        </div>
      </div>

      <div style="display:flex;gap:6px;margin:8px 0;flex-wrap:wrap;align-items:center;">
        <input id="my-name-in" type="text" value="${myName}" style="padding:5px 8px;background:#2c1a0e;color:#fff;border:1px solid #8d6e63;border-radius:5px;font-size:0.76rem;width:135px;">
        <button id="my-name-save" tabindex="-1" style="padding:5px 10px;background:#4fc3f7;color:#000;font-weight:bold;border:none;border-radius:5px;cursor:pointer;font-size:0.74rem;">名前変更</button>
        <div style="margin-left:auto;display:flex;gap:4px;align-items:center;">
          <input id="player-search" type="search" autocomplete="off" placeholder="🔍 プレイヤー名・ID検索..." style="padding:5px 8px;background:#120a05;color:#fff;border:1.5px solid #ffd54f;border-radius:5px;font-size:0.75rem;width:185px;">
          <button id="search-clear-btn" tabindex="-1" style="padding:5px 8px;background:#3e2716;color:#bcaaa4;border:1px solid #6d4c41;border-radius:5px;cursor:pointer;font-size:0.72rem;">クリア</button>
        </div>
      </div>

      <!-- スタッフ（フル管理者＆ミニ管理者）共通コントロールパネル -->
      <div id="admin-panel-box" style="display:none;flex-direction:column;gap:8px;background:#140b06;border:1.5px solid #ffd54f;border-radius:10px;padding:10px;margin-bottom:8px;">
        <div id="self-cheat-title" style="font-size:0.75rem;color:#ffd54f;font-weight:bold;">⚡ 自分用デバッグ支援</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button class="adm-self mod-ok" data-act="mp_full" tabindex="-1">MP全回復</button>
          <button class="adm-self mod-ok" data-act="sugar_20" tabindex="-1">砂糖玉 +20</button>
          <button class="adm-self mod-ok" data-act="fever_77" tabindex="-1">77倍フィーバー</button>
          <button class="adm-self owner-only" data-act="cookies_1e16" tabindex="-1">+1京クッキー</button>
          <button class="adm-self owner-only" data-act="chips_10k" tabindex="-1">チップ +1万</button>
          <button class="adm-self owner-only" data-act="sugar_100" tabindex="-1">砂糖玉 +100</button>
          <button class="adm-self owner-only" data-act="blds_50" tabindex="-1">全18施設 +50</button>
          <button class="adm-self owner-only" data-act="all_ups" tabindex="-1">全アプグレ解放</button>
          <button class="adm-self owner-only" data-act="all_skills" tabindex="-1">全301スキル習得</button>
          <button class="adm-self owner-only" data-act="all_relics" tabindex="-1">全レリック＆実績</button>
        </div>

        <div style="font-size:0.75rem;color:#81d4fa;font-weight:bold;margin-top:2px;">🌍 サーバー全体イベント（全オンラインプレイヤーにリアルタイム発動！）</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
          <button class="adm-global mod-ok" data-ev="golden_rain" tabindex="-1">✨ 全員に黄金クッキー降臨</button>
          <button class="adm-global mod-ok" data-ev="server_gift" tabindex="-1">🎁 全員にギフト(+1兆＆砂糖20)</button>
          <button class="adm-global owner-only" data-ev="mega_fever" tabindex="-1">🔥 全員77倍フィーバー(60秒)</button>
          <div style="display:flex;gap:4px;flex:1;min-width:210px;">
            <input id="bc-input" type="text" placeholder="全プレイヤーへ緊急アナウンス..." style="flex:1;padding:4px 8px;background:#2c1a0e;color:#fff;border:1px solid #4fc3f7;border-radius:5px;font-size:0.74rem;">
            <button id="bc-send-btn" tabindex="-1" style="padding:4px 10px;background:#4fc3f7;color:#000;font-weight:bold;border:none;border-radius:5px;cursor:pointer;font-size:0.74rem;">全体送信</button>
          </div>
        </div>
      </div>

      <div id="player-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding-right:2px;"></div>
      <div id="player-detail" style="margin-top:8px;padding:10px;background:#120a05;border:1.5px solid #4fc3f7;border-radius:8px;font-size:0.78rem;display:none;"></div>
    </div>
  `;
  document.body.appendChild(modal);

  modal.querySelectorAll('input').forEach(inp => {
    inp.addEventListener('pointerdown', e => e.stopPropagation());
    inp.addEventListener('click', e => { e.stopPropagation(); inp.focus(); });
    inp.addEventListener('keydown', e => e.stopPropagation());
  });

  modal.querySelectorAll('.adm-self').forEach(b => {
    b.style.cssText = 'padding:4px 8px;background:#3e2716;color:#ffd54f;border:1px solid #ffd54f;border-radius:5px;cursor:pointer;font-size:0.71rem;font-weight:bold;';
    b.onclick = () => runSelfCheat(b.dataset.act);
  });
  modal.querySelectorAll('.adm-global').forEach(b => {
    b.style.cssText = 'padding:4px 8px;background:#102a43;color:#81d4fa;border:1px solid #4fc3f7;border-radius:5px;cursor:pointer;font-size:0.71rem;font-weight:bold;';
    b.onclick = () => triggerGlobalEvent(b.dataset.ev);
  });

  // 隠しオーナー認証プロンプト関数
  async function promptOwnerAuth() {
    if (isAdmin) return;
    const mail = prompt('オーナー認証メールアドレスを入力してください:');
    if (!mail) return;
    const h = await sha256(mail);
    if (h === TARGET_HASH) {
      localStorage.setItem('cc_admin_hash', TARGET_HASH);
      isAdmin = true;
      renderPanel();
      syncNow();
      toast('👑 オーナー認証成功！フル管理者コンソールを解放しました');
    } else {
      toast('認証に失敗しました');
    }
  }

  // トリガー1：モーダルタイトルを素早く5回連続クリックでオーナー認証
  document.getElementById('net-title').onclick = () => {
    if (isAdmin) return;
    secretTapCount++;
    clearTimeout(secretTapTimer);
    secretTapTimer = setTimeout(() => { secretTapCount = 0; }, 1500);
    if (secretTapCount >= 5) {
      secretTapCount = 0;
      promptOwnerAuth();
    }
  };

  // トリガー2：URLパラメータ ?owner=1 でアクセスした時に自動起動
  if (!isAdmin && new URLSearchParams(window.location.search).get('owner') === '1') {
    setTimeout(promptOwnerAuth, 600);
  }

  async function mutateDB(mutatorFn) {
    try {
      const res = await fetch(NPOINT_URL + '?t=' + Date.now(), { cache: 'no-store' });
      const latest = await res.json();
      const freshDb = (latest && typeof latest.players === 'object') ? latest : { players: {} };
      mutatorFn(freshDb);
      db = freshDb;
      await fetch(NPOINT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(freshDb)
      });
      syncStatusText = `同期完了 (${new Date().toLocaleTimeString()})`;
    } catch (e) {
      syncStatusText = '⚠️ 通信リトライ中';
    }
  }

  function runSelfCheat(act) {
    if (!hasStaffRole()) return;
    const ownerOnlyActs = ['cookies_1e16', 'chips_10k', 'sugar_100', 'blds_50', 'all_ups', 'all_skills', 'all_relics'];
    if (ownerOnlyActs.includes(act) && isAdmin !== true) {
      return toast('この機能はフル管理者（オーナー）専用です');
    }

    if (act === 'mp_full') {
      state.mp = 100;
      toast('⚡ 魔導書MPを100に全回復しました！');
    } else if (act === 'sugar_20') {
      state.sugarLumps += 20;
      toast('⚡ 砂糖玉 +20個 付与！');
    } else if (act === 'fever_77') {
      cpsMult = 77; buffSec = 60;
      document.getElementById('buff-name').textContent = 'スタッフウルトラフィーバー（77倍）';
      document.getElementById('buff-bar').classList.remove('hidden');
      toast('⚡ 60秒間 生産力77倍を発動！');
    } else if (act === 'cookies_1e16') {
      state.cookies += 1e16; state.totalCookies += 1e16;
      toast('⚡ +1京クッキーを付与しました！');
    } else if (act === 'chips_10k') {
      state.chips += 10000; state.prestige += 10000;
      toast('⚡ ヘブンリーチップス +10,000枚 付与！');
    } else if (act === 'sugar_100') {
      state.sugarLumps += 100;
      toast('⚡ 砂糖玉 +100個 付与！');
    } else if (act === 'blds_50') {
      state.blds.forEach(b => b.count += 50);
      toast('⚡ 全18施設を +50個 ずつ追加しました！');
    } else if (act === 'all_ups') {
      UPGRADES.forEach(u => { if (!state.boughtUps.includes(u.id)) state.boughtUps.push(u.id); });
      if (typeof SEASON_COOKIES !== 'undefined') {
        SEASON_COOKIES.forEach(c => { if (!state.seasonBought.includes(c.id)) state.seasonBought.push(c.id); });
      }
      toast('⚡ 全アップグレード＆季節限定菓子を一括解放！');
    } else if (act === 'all_skills') {
      HEAVENLY_SKILLS.forEach(s => { if (!state.heavenlyBought.includes(s.id)) state.heavenlyBought.push(s.id); });
      toast(`⚡ 全${HEAVENLY_SKILLS.length}個の天界スキルを一括習得しました！`);
    } else if (act === 'all_relics') {
      if (typeof RELICS !== 'undefined') {
        RELICS.forEach(r => { if (!state.relics.includes(r.id)) state.relics.push(r.id); });
      }
      ACHIEVEMENTS.forEach(a => { if (!state.unlockedAchs.includes(a.id)) state.unlockedAchs.push(a.id); });
      toast('⚡ 全24レリック＆全54実績をアンロック！');
    }
    if (typeof saveGame === 'function') saveGame();
    if (typeof renderStore === 'function') renderStore();
    if (typeof renderAllViews === 'function') renderAllViews();
    if (typeof checkAchievements === 'function') checkAchievements();
    if (typeof updateUI === 'function') updateUI();
    syncNow();
  }

  async function triggerGlobalEvent(evType) {
    if (!hasStaffRole()) return;
    if (evType === 'mega_fever' && isAdmin !== true) {
      return toast('全員77倍フィーバーはフル管理者専用です');
    }
    const evId = 'ev_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    const evObj = { id: evId, type: evType, ts: Date.now(), by: myName };
    applyGlobalEvent(evObj);
    await mutateDB(fresh => { fresh.globalEvent = evObj; });
    toast('🌍 全オンラインプレイヤーへ全体イベントを発信しました！');
  }

  function applyGlobalEvent(ev) {
    if (!ev || !ev.id || ev.id === lastHandledEventId) return;
    if (Date.now() - (ev.ts || 0) > 30000) return;
    lastHandledEventId = ev.id;
    localStorage.setItem('cc_last_ev', ev.id);

    if (ev.type === 'golden_rain') {
      if (typeof spawnGoldenCookie === 'function') spawnGoldenCookie();
      toast(`✨ 【${ev.by || '管理者'}イベント】黄金のクッキーが降臨しました！`);
    } else if (ev.type === 'mega_fever') {
      cpsMult = 77; buffSec = 60;
      document.getElementById('buff-name').textContent = 'サーバー全体77倍フィーバー！';
      document.getElementById('buff-bar').classList.remove('hidden');
      toast('🔥 【管理者イベント】全員60秒間 生産力77倍フィーバー発動！');
    } else if (ev.type === 'server_gift') {
      state.cookies += 1e12; state.totalCookies += 1e12; state.sugarLumps += 20;
      if (typeof saveGame === 'function') saveGame();
      toast(`🎁 【${ev.by || '管理者'}ギフト】+1兆クッキー ＆ 砂糖玉+20個を受け取りました！`);
    }
    if (typeof updateUI === 'function') updateUI();
  }

  document.getElementById('bc-send-btn').onclick = async () => {
    if (!hasStaffRole()) return;
    const msg = document.getElementById('bc-input').value.trim();
    if (!msg) return;
    const roleTag = isAdmin ? '管理者' : 'ミニ管理者';
    const bcObj = { id: 'bc_' + Date.now(), msg, role: roleTag, ts: Date.now(), by: myName };
    document.getElementById('bc-input').value = '';
    applyBroadcast(bcObj);
    await mutateDB(fresh => { fresh.broadcast = bcObj; });
    toast('📢 全員にアナウンスを配信しました');
  };

  function applyBroadcast(bc) {
    if (!bc || !bc.id || bc.id === lastHandledBroadcastId) return;
    if (Date.now() - (bc.ts || 0) > 60000) return;
    lastHandledBroadcastId = bc.id;
    localStorage.setItem('cc_last_bc', bc.id);
    const ticker = document.getElementById('news-ticker');
    const tag = bc.role || '管理者';
    if (ticker) ticker.textContent = `【📢 ${tag}放送(${bc.by || ''})】${bc.msg}`;
    toast(`📢 ${tag}放送: ${bc.msg}`);
  }

  document.getElementById('admin-logout-btn').onclick = () => {
    localStorage.removeItem('cc_admin_hash');
    isAdmin = false;
    selectedTargetId = null;
    renderPanel();
    syncNow();
    toast('オーナー認証を解除しました');
  };

  document.getElementById('my-name-save').onclick = () => {
    const v = document.getElementById('my-name-in').value.trim();
    if (v) {
      myName = v; localStorage.setItem('cc_uname', myName);
      if (signEl) signEl.textContent = `${myName}のベーカリー`;
      toast('名前を変更しました');
      syncNow();
    }
  };

  document.getElementById('force-sync-btn').onclick = async () => {
    toast('🔄 サーバーと最新状態を同期中...');
    await syncNow();
    renderPanel();
  };

  const searchInput = document.getElementById('player-search');
  const updateSearch = () => {
    searchQuery = (searchInput.value || '').trim().toLowerCase();
    renderPanel();
  };
  searchInput.addEventListener('input', updateSearch);
  searchInput.addEventListener('compositionend', updateSearch);
  searchInput.addEventListener('keyup', updateSearch);
  searchInput.addEventListener('change', updateSearch);
  document.getElementById('search-clear-btn').onclick = () => {
    searchInput.value = '';
    searchQuery = '';
    renderPanel();
  };

  function renderPanel() {
    const owner = isAdmin === true;
    const mod = isMiniAdmin === true && !owner;
    const staff = owner || mod;

    btn.textContent = owner ? '👑 管理者' : mod ? '🛡️ ミニ管理者' : '🌐 オンライン';
    btn.style.color = owner ? '#ffd54f' : mod ? '#81d4fa' : '#4fc3f7';
    btn.style.borderColor = owner ? '#ffd54f' : mod ? '#81d4fa' : '#4fc3f7';

    document.getElementById('net-title').textContent =
      owner ? '👑 フル管理者マスターコンソール（オーナー）' :
      mod ? '🛡️ ミニ管理者モデレーターコンソール' :
      '🌐 オンラインプレイヤー一覧';

    document.getElementById('admin-panel-box').style.display = staff ? 'flex' : 'none';
    document.getElementById('self-cheat-title').textContent =
      owner ? '⚡ 自分用デバッグ強化（フル権限）' : '⚡ ミニ管理者用サポート支援（基本権限）';

    modal.querySelectorAll('.owner-only').forEach(el => {
      el.style.display = owner ? 'inline-block' : 'none';
    });

    // オーナー認証済みの時だけ「認証解除」ボタンを表示（未認証時は一切表示しない）
    document.getElementById('admin-logout-btn').style.display = owner ? 'inline-block' : 'none';
    if (!staff) {
      document.getElementById('player-detail').style.display = 'none';
      selectedTargetId = null;
    }

    const now = Date.now();
    const mergedPlayers = { ...(db.players || {}) };
    if (!mergedPlayers[MY_ID]) {
      mergedPlayers[MY_ID] = {
        id: MY_ID, name: myName, cookies: state.cookies, cps: getTotalCpS(),
        prestige: state.prestige, banned: false, admin: owner, miniAdmin: isMiniAdmin, ts: now
      };
    }

    const listEl = document.getElementById('player-list');
    listEl.innerHTML = '';
    const allPlayers = Object.values(mergedPlayers);
    const onlineCnt = allPlayers.filter(p => (now - (p.ts || 0)) < 20000 && !p.banned).length;
    const totalCookiesSum = allPlayers.reduce((sum, p) => sum + (Number(p.cookies) || 0), 0);

    document.getElementById('net-summary').textContent =
      `🟢 オンライン: ${onlineCnt}人 ／ 登録総数: ${allPlayers.length}人 ／ 総流通: ${fmt(totalCookiesSum)}枚 ｜ ${syncStatusText}`;

    const list = allPlayers
      .filter(p => staff || !p.banned)
      .filter(p => !searchQuery || String(p.name || '').toLowerCase().includes(searchQuery) || String(p.id || '').toLowerCase().includes(searchQuery))
      .sort((a, b) => (b.cookies || 0) - (a.cookies || 0));

    if (list.length === 0) {
      listEl.innerHTML = `<div style="text-align:center;color:#bcaaa4;padding:18px;font-size:0.82rem;">「${searchQuery}」に一致するプレイヤーが見つかりません</div>`;
    }

    list.forEach((p, idx) => {
      const isOnline = (now - (p.ts || 0)) < 20000;
      const isSelected = selectedTargetId === p.id;
      const targetIsProtected = p.admin === true || p.miniAdmin === true;
      const row = document.createElement('div');
      row.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:${p.banned ? '#3b0d0d' : isSelected ? '#362312' : '#2c1a0e'};border:1.5px solid ${p.banned ? '#ff5252' : isSelected ? '#4fc3f7' : '#5c3a1e'};border-radius:8px;font-size:0.8rem;gap:6px;`;

      let actionButtonsHtml = '';
      if (owner) {
        actionButtonsHtml = `
          <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;">
            <button class="v-btn" tabindex="-1" style="padding:4px 7px;background:#1b3652;color:#fff;border:1px solid #4fc3f7;border-radius:5px;cursor:pointer;font-size:0.71rem;">介入・権限</button>
            <button class="g-btn" tabindex="-1" style="padding:4px 7px;background:#2e4a22;color:#a5d6a7;border:1px solid #66bb6a;border-radius:5px;cursor:pointer;font-size:0.71rem;">🎁送付</button>
            <button class="d-btn" tabindex="-1" style="padding:4px 7px;background:#4e342e;color:#ffcc80;border:1px solid #ff9800;border-radius:5px;cursor:pointer;font-size:0.71rem;">削除</button>
            <button class="b-btn" tabindex="-1" style="padding:4px 7px;background:${p.banned ? '#2e7d32' : '#b71c1c'};color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:0.71rem;">${p.banned ? 'BAN解除' : 'BAN'}</button>
          </div>`;
      } else if (mod) {
        actionButtonsHtml = `
          <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;">
            <button class="v-btn" tabindex="-1" style="padding:4px 7px;background:#1b3652;color:#fff;border:1px solid #4fc3f7;border-radius:5px;cursor:pointer;font-size:0.71rem;">詳細閲覧</button>
            <button class="g-btn" tabindex="-1" style="padding:4px 7px;background:#2e4a22;color:#a5d6a7;border:1px solid #66bb6a;border-radius:5px;cursor:pointer;font-size:0.71rem;">🎁送付</button>
            ${!targetIsProtected ? `<button class="b-btn" tabindex="-1" style="padding:4px 7px;background:${p.banned ? '#2e7d32' : '#b71c1c'};color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:0.71rem;">${p.banned ? 'BAN解除' : 'BAN'}</button>` : ''}
          </div>`;
      }

      const roleBadges =
        (p.admin ? '<span style="background:#ffd54f;color:#000;font-size:0.65rem;padding:1px 5px;border-radius:4px;font-weight:bold;margin-left:3px;">ADMIN</span>' : '') +
        (p.miniAdmin && !p.admin ? '<span style="background:#4fc3f7;color:#000;font-size:0.65rem;padding:1px 5px;border-radius:4px;font-weight:bold;margin-left:3px;">ミニ管理者</span>' : '');

      row.innerHTML = `
        <div style="min-width:0;">
          <b>#${idx + 1} ${p.name}</b> <span style="color:#9e9e9e;font-size:0.68rem;">[${p.id}]</span>
          ${roleBadges}
          ${p.id === MY_ID ? '<span style="color:#4fc3f7;font-size:0.72rem;">(あなた)</span>' : ''}
          <span style="font-size:0.71rem;color:${p.banned ? '#ff5252' : isOnline ? '#a5d6a7' : '#9e9e9e'};">
            ${p.banned ? '🚫 BAN' : isOnline ? '🟢 オンライン' : '⚪ オフライン'}
          </span><br>
          <span style="color:#ffd54f;">🍪 ${fmt(p.cookies || 0)}</span> ｜ 毎秒: ${fmt(p.cps || 0)} ｜ 転生: ${fmt(p.prestige || 0)}
        </div>${actionButtonsHtml}
      `;

      if (staff) {
        const vBtn = row.querySelector('.v-btn');
        if (vBtn) vBtn.onclick = () => { selectedTargetId = p.id; renderPanel(); showDetail(p); };

        const gBtn = row.querySelector('.g-btn');
        if (gBtn) gBtn.onclick = async () => {
          await mutateDB(fresh => {
            if (!fresh.players[p.id]) fresh.players[p.id] = { ...p };
            fresh.players[p.id].giftPack = { cookies: 1e12, sugar: 25, fever: true, ts: Date.now() };
          });
          renderPanel();
          toast(`🎁 「${p.name}」にギフト（+1兆・砂糖25・77倍フィーバー）を送りました！`);
        };

        const dBtn = row.querySelector('.d-btn');
        if (dBtn && owner) dBtn.onclick = async () => {
          if (!confirm(`「${p.name}」のセーブデータを完全初期化（削除）しますか？`)) return;
          await mutateDB(fresh => {
            if (!fresh.players[p.id]) fresh.players[p.id] = { ...p };
            fresh.players[p.id].deleted = true;
            fresh.players[p.id].cookies = 0;
          });
          renderPanel();
          toast(`🗑️ ${p.name} のデータを削除しました`);
        };

        const bBtn = row.querySelector('.b-btn');
        if (bBtn) bBtn.onclick = async () => {
          if (!owner && targetIsProtected) return toast('管理者・ミニ管理者はBANできません');
          let nextBan = false;
          await mutateDB(fresh => {
            if (!fresh.players[p.id]) fresh.players[p.id] = { ...p };
            nextBan = !fresh.players[p.id].banned;
            fresh.players[p.id].banned = nextBan;
          });
          renderPanel();
          toast(nextBan ? `🚫 ${p.name} をBANしました` : `✅ ${p.name} のBANを解除しました`);
        };
      }
      listEl.appendChild(row);
    });

    if (staff && selectedTargetId && mergedPlayers[selectedTargetId]) {
      showDetail(mergedPlayers[selectedTargetId]);
    }
  }

  function showDetail(p) {
    if (!hasStaffRole()) return;
    const owner = isAdmin === true;
    const det = document.getElementById('player-detail');
    det.style.display = 'block';
    const bStr = p.blds ? Object.entries(p.blds).map(([k, v]) => `${k}:${v}`).join(' / ') : 'なし';

    const ownerControls = owner ? `
      <div style="margin-top:6px;display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
        <input id="set-v" type="number" placeholder="書き換えるクッキー数" style="flex:1;min-width:130px;padding:4px 6px;background:#2c1a0e;color:#fff;border:1px solid #8d6e63;border-radius:4px;font-size:0.75rem;">
        <button id="set-go" tabindex="-1" style="padding:4px 9px;background:#ffd54f;color:#000;font-weight:bold;border:none;border-radius:4px;cursor:pointer;font-size:0.73rem;">クッキー書き換え</button>
        <button id="toggle-mod-btn" tabindex="-1" style="padding:4px 9px;background:#0d47a1;color:#81d4fa;border:1px solid #4fc3f7;border-radius:4px;cursor:pointer;font-size:0.72rem;">${p.miniAdmin ? '🛡️ ミニ管理者剥奪' : '🛡️ ミニ管理者付与'}</button>
        <button id="toggle-adm-btn" tabindex="-1" style="padding:4px 9px;background:#311b92;color:#e1bee7;border:1px solid #ab47bc;border-radius:4px;cursor:pointer;font-size:0.72rem;">${p.admin ? '👑 Admin剥奪' : '👑 Admin付与'}</button>
        <button id="force-ascend-btn" tabindex="-1" style="padding:4px 9px;background:#4a1414;color:#ff8a80;border:1px solid #ff5252;border-radius:4px;cursor:pointer;font-size:0.72rem;">強制転生</button>
      </div>
    ` : `<div style="margin-top:5px;color:#81d4fa;font-size:0.71rem;">※ ミニ管理者モード（閲覧・ギフト・BAN権限のみ有効）</div>`;

    det.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <b>🔍 プレイヤー詳細：${p.name} <span style="color:#90caf9;">(ID: ${p.id})</span></b>
        <button id="det-close" tabindex="-1" style="background:none;border:1px solid #6d4c41;color:#bcaaa4;padding:1px 6px;border-radius:4px;cursor:pointer;font-size:0.7rem;">閉じる</button>
      </div>
      <div style="margin:4px 0;color:#ffe0b2;">所持クッキー: <b style="color:#ffd54f;">${fmt(p.cookies || 0)}</b> ｜ 名声: <b>${fmt(p.prestige || 0)}</b></div>
      <div style="font-size:0.71rem;color:#bcaaa4;max-height:38px;overflow-y:auto;">所有施設: ${bStr}</div>
      ${ownerControls}
    `;

    det.querySelector('#det-close').onclick = () => { selectedTargetId = null; det.style.display = 'none'; renderPanel(); };

    if (owner) {
      const setVInput = det.querySelector('#set-v');
      setVInput.addEventListener('pointerdown', e => e.stopPropagation());
      setVInput.addEventListener('click', e => { e.stopPropagation(); setVInput.focus(); });
      setVInput.addEventListener('keydown', e => e.stopPropagation());

      det.querySelector('#set-go').onclick = async () => {
        const val = Number(setVInput.value);
        if (isNaN(val) || val < 0) return;
        if (p.id === MY_ID) {
          state.cookies = val;
          if (val > state.totalCookies) state.totalCookies = val;
          if (typeof saveGame === 'function') saveGame();
          updateUI();
        }
        await mutateDB(fresh => {
          if (!fresh.players[p.id]) fresh.players[p.id] = { ...p };
          fresh.players[p.id].cookies = val;
          if (p.id !== MY_ID) fresh.players[p.id].forceCookies = val;
        });
        renderPanel();
        toast(`✏️ 「${p.name}」のクッキー数を ${fmt(val)} に書き換えました`);
      };

      det.querySelector('#toggle-mod-btn').onclick = async () => {
        let nextMod = false;
        await mutateDB(fresh => {
          if (!fresh.players[p.id]) fresh.players[p.id] = { ...p };
          nextMod = !fresh.players[p.id].miniAdmin;
          fresh.players[p.id].miniAdmin = nextMod;
        });
        if (p.id === MY_ID) isMiniAdmin = nextMod;
        renderPanel();
        toast(nextMod ? `🛡️ ${p.name} をミニ管理者に任命しました！` : `⬇️ ${p.name} のミニ管理者権限を解除しました`);
      };

      det.querySelector('#toggle-adm-btn').onclick = async () => {
        let nextAdm = false;
        await mutateDB(fresh => {
          if (!fresh.players[p.id]) fresh.players[p.id] = { ...p };
          nextAdm = !fresh.players[p.id].admin;
          fresh.players[p.id].admin = nextAdm;
        });
        renderPanel();
        toast(nextAdm ? `👑 ${p.name} にフル管理者権限を付与しました` : `⬇️ ${p.name} のフル管理者権限を剥奪しました`);
      };

      det.querySelector('#force-ascend-btn').onclick = async () => {
        if (!confirm(`「${p.name}」に強制転生（施設・所持クッキーリセット）を実行しますか？`)) return;
        await mutateDB(fresh => {
          if (!fresh.players[p.id]) fresh.players[p.id] = { ...p };
          fresh.players[p.id].forceAscend = true;
        });
        renderPanel();
        toast(`🌀 ${p.name} に強制転生コマンドを送信しました`);
      };
    }
  }

  async function syncNow() {
    if (isSyncing) return;
    isSyncing = true;
    try {
      const res = await fetch(NPOINT_URL + '?t=' + Date.now(), { cache: 'no-store' });
      const data = await res.json();
      const freshDb = (data && typeof data.players === 'object') ? data : { players: {} };

      if (freshDb.globalEvent) applyGlobalEvent(freshDb.globalEvent);
      if (freshDb.broadcast) applyBroadcast(freshDb.broadcast);

      const me = freshDb.players[MY_ID] || {};
      if (me.admin === true && !isAdmin) {
        isAdmin = true;
        localStorage.setItem('cc_admin_hash', TARGET_HASH);
      } else if (me.admin === false && isAdmin && localStorage.getItem('cc_admin_hash') !== TARGET_HASH) {
        isAdmin = false;
      }

      const prevMod = isMiniAdmin;
      isMiniAdmin = me.miniAdmin === true;
      if (isMiniAdmin && !prevMod && !isAdmin) {
        toast('🛡️ オーナーから「ミニ管理者」に任命されました！');
      } else if (!isMiniAdmin && prevMod && !isAdmin) {
        toast('⬇️ ミニ管理者権限が解除されました');
      }

      if (me.deleted) {
        state.cookies = 0; state.totalCookies = 0; state.blds.forEach(b => b.count = 0);
        localStorage.removeItem('cookieDeluxeSave_v3');
        if (typeof saveGame === 'function') saveGame();
        updateUI();
        delete freshDb.players[MY_ID];
      } else {
        if (typeof me.forceCookies === 'number') {
          state.cookies = me.forceCookies;
          if (me.forceCookies > state.totalCookies) state.totalCookies = me.forceCookies;
          if (typeof saveGame === 'function') saveGame();
          updateUI();
          delete me.forceCookies;
          toast('✏️ 管理者により所持クッキー数が変更されました');
        }
        if (me.forceAscend) {
          state.cookies = 0; state.boughtUps = []; state.wrinklers = [];
          state.blds.forEach(b => b.count = 0);
          if (typeof saveGame === 'function') saveGame();
          if (typeof renderStore === 'function') renderStore();
          if (typeof renderAllViews === 'function') renderAllViews();
          updateUI();
          delete me.forceAscend;
          toast('🌀 管理者により強制転生が実行されました');
        }
        if (me.giftPack) {
          state.cookies += (me.giftPack.cookies || 0);
          state.totalCookies += (me.giftPack.cookies || 0);
          state.sugarLumps += (me.giftPack.sugar || 0);
          if (me.giftPack.fever) {
            cpsMult = 77; buffSec = 60;
            document.getElementById('buff-name').textContent = '管理者プレゼント77倍フィーバー！';
            document.getElementById('buff-bar').classList.remove('hidden');
          }
          if (typeof saveGame === 'function') saveGame();
          updateUI();
          delete me.giftPack;
          toast('🎁 管理者から特別ギフトが届きました！');
        }

        const isBanned = me.banned === true;
        banScreen.style.display = isBanned ? 'flex' : 'none';
        const myBlds = {};
        state.blds.forEach(b => { if (b.count > 0) myBlds[b.id] = b.count; });

        freshDb.players[MY_ID] = {
          ...me,
          id: MY_ID,
          name: myName,
          cookies: state.cookies,
          cps: getTotalCpS(),
          prestige: state.prestige,
          banned: isBanned,
          admin: isAdmin,
          miniAdmin: isMiniAdmin,
          blds: myBlds,
          ts: Date.now()
        };
      }

      db = freshDb;
      await fetch(NPOINT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(freshDb)
      });

      syncStatusText = `同期完了 (${new Date().toLocaleTimeString()})`;
      btn.textContent = isAdmin ? '👑 管理者' : isMiniAdmin ? '🛡️ ミニ管理者' : '🌐 オンライン';
      btn.style.color = isAdmin ? '#ffd54f' : isMiniAdmin ? '#81d4fa' : '#4fc3f7';
      btn.style.borderColor = isAdmin ? '#ffd54f' : isMiniAdmin ? '#81d4fa' : '#4fc3f7';

      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      if (modal.style.display === 'flex' && activeTag !== 'INPUT') renderPanel();
    } catch (e) {
      syncStatusText = '⚠️ 同期エラー（再試行中）';
    }
    isSyncing = false;
  }

  btn.onclick = async () => { modal.style.display = 'flex'; renderPanel(); await syncNow(); };
  document.getElementById('net-close').onclick = () => { modal.style.display = 'none'; };

  setTimeout(() => { syncNow(); setInterval(syncNow, 3000); }, 500);
})();
