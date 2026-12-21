// GAS不要・npoint.io ＋ SHA-256暗号化メールアドレス認証（平文メアド完全削除版）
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

  let db = { players: {} };
  let isAdmin = localStorage.getItem('cc_admin_hash') === TARGET_HASH;
  let isSyncing = false;

  const banScreen = document.createElement('div');
  banScreen.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(20,0,0,0.97);color:#ff5252;z-index:99999;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:20px;';
  banScreen.innerHTML = '<h1>🚫 ACCESS BANNED</h1><p style="color:#fff;margin:12px 0;">管理者によりアクセス禁止（BAN）処分を受けました。</p>';
  document.body.appendChild(banScreen);

  const btn = document.createElement('button');
  btn.className = 'nav-tab';
  btn.textContent = isAdmin ? '🛠️ 管理者' : '🌐 オンライン';
  btn.style.cssText = 'border-color:#4fc3f7;color:#4fc3f7;';
  btn.tabIndex = -1;
  const topNav = document.querySelector('.top-nav');
  if (topNav) topNav.insertBefore(btn, document.getElementById('save-btn'));
  else document.body.appendChild(btn);

  const modal = document.createElement('div');
  modal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.78);z-index:9999;justify-content:center;align-items:center;';
  modal.innerHTML = `
    <div style="width:94%;max-width:640px;max-height:85vh;background:#1c110a;border:2px solid #ffd54f;border-radius:14px;padding:16px;color:#fff;display:flex;flex-direction:column;overflow:hidden;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #5c3a1e;padding-bottom:8px;">
        <h3 id="net-title" style="color:#ffd54f;font-size:0.95rem;">🌐 オンラインプレイヤー一覧</h3>
        <div style="display:flex;gap:6px;">
          <button id="email-auth-btn" tabindex="-1" style="background:#3e2716;color:#bcaaa4;border:1px solid #6d4c41;padding:3px 8px;border-radius:6px;cursor:pointer;font-size:0.7rem;">オーナー認証</button>
          <button id="net-close" tabindex="-1" style="background:#3e2716;color:#fff;border:1px solid #8d6e63;padding:3px 10px;border-radius:6px;cursor:pointer;">閉じる</button>
        </div>
      </div>
      <div style="display:flex;gap:6px;margin:8px 0;flex-wrap:wrap;align-items:center;">
        <input id="my-name-in" value="${myName}" style="padding:4px 8px;background:#2c1a0e;color:#fff;border:1px solid #8d6e63;border-radius:5px;font-size:0.76rem;width:135px;">
        <button id="my-name-save" tabindex="-1" style="padding:4px 8px;background:#4fc3f7;color:#000;font-weight:bold;border:none;border-radius:5px;cursor:pointer;font-size:0.74rem;">名前変更</button>
        <div id="admin-tools" style="display:none;gap:5px;">
          <button class="q-c" data-c="100000000" tabindex="-1">+1億</button>
          <button class="q-c" data-c="sugar" tabindex="-1">砂糖玉+50</button>
          <button class="q-c" data-c="fever" tabindex="-1">7倍フィーバー</button>
        </div>
      </div>
      <div id="player-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;"></div>
      <div id="player-detail" style="margin-top:8px;padding:10px;background:#120a05;border:1px solid #5c3a1e;border-radius:8px;font-size:0.78rem;display:none;"></div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('email-auth-btn').onclick = async () => {
    const mail = prompt('管理者メールアドレスを入力してください:');
    if (!mail) return;
    const h = await sha256(mail);
    if (h === TARGET_HASH) {
      localStorage.setItem('cc_admin_hash', TARGET_HASH);
      isAdmin = true;
      renderPanel();
      toast('🛠️ オーナー認証成功！管理者メニューを解放しました');
    } else {
      toast('メールアドレスが一致しません');
    }
  };

  document.getElementById('my-name-save').onclick = () => {
    const v = document.getElementById('my-name-in').value.trim();
    if (v) {
      myName = v; localStorage.setItem('cc_uname', myName);
      if (signEl) signEl.textContent = `${myName}のベーカリー`;
      toast('名前を変更しました');
    }
  };

  modal.querySelectorAll('.q-c').forEach(b => {
    b.style.cssText = 'padding:4px 8px;background:#3e2716;color:#ffd54f;border:1px solid #ffd54f;border-radius:5px;cursor:pointer;font-size:0.74rem;font-weight:bold;';
    b.onclick = () => {
      if (isAdmin !== true) return;
      if (b.dataset.c === 'sugar') state.sugarLumps += 50;
      else if (b.dataset.c === 'fever') {
        cpsMult = 7; buffSec = 77;
        document.getElementById('buff-name').textContent = '管理者フィーバー（CpS 7倍）';
        document.getElementById('buff-bar').classList.remove('hidden');
      } else {
        state.cookies += 100000000; state.totalCookies += 100000000;
      }
      if (typeof saveGame === 'function') saveGame();
      updateUI(); toast('管理者バフを適用しました');
    };
  });

  function renderPanel() {
    const admin = isAdmin === true;
    btn.textContent = admin ? '🛠️ 管理者' : '🌐 オンライン';
    btn.style.color = admin ? '#ffd54f' : '#4fc3f7';
    btn.style.borderColor = admin ? '#ffd54f' : '#4fc3f7';
    document.getElementById('net-title').textContent = admin ? '🛠️ 管理者コンソール（認証済）' : '🌐 オンラインプレイヤー一覧';
    document.getElementById('admin-tools').style.display = admin ? 'flex' : 'none';
    document.getElementById('email-auth-btn').style.display = admin ? 'none' : 'inline-block';
    if (!admin) document.getElementById('player-detail').style.display = 'none';

    const listEl = document.getElementById('player-list');
    listEl.innerHTML = '';
    const now = Date.now();
    const list = Object.values(db.players || {}).filter(p => admin || !p.banned).sort((a, b) => (b.cookies || 0) - (a.cookies || 0));

    list.forEach((p, idx) => {
      const isOnline = (now - (p.ts || 0)) < 15000;
      const row = document.createElement('div');
      row.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:${p.banned ? '#3b0d0d' : '#2c1a0e'};border:1px solid ${p.banned ? '#ff5252' : '#5c3a1e'};border-radius:8px;font-size:0.8rem;`;
      const adminBtns = admin ? `
        <div style="display:flex;gap:4px;">
          <button class="v-btn" tabindex="-1" style="padding:4px 7px;background:#1b3652;color:#fff;border:1px solid #4fc3f7;border-radius:5px;cursor:pointer;font-size:0.72rem;">閲覧</button>
          <button class="d-btn" tabindex="-1" style="padding:4px 7px;background:#4e342e;color:#ffcc80;border:1px solid #ff9800;border-radius:5px;cursor:pointer;font-size:0.72rem;">削除</button>
          <button class="b-btn" tabindex="-1" style="padding:4px 7px;background:${p.banned ? '#2e7d32' : '#b71c1c'};color:#fff;border:none;border-radius:5px;cursor:pointer;font-size:0.72rem;">${p.banned ? '解除' : 'BAN'}</button>
        </div>` : '';

      row.innerHTML = `
        <div>
          <b>#${idx + 1} ${p.name}</b> ${p.id === MY_ID ? '<span style="color:#4fc3f7;">(あなた)</span>' : ''}
          <span style="font-size:0.72rem;color:${p.banned ? '#ff5252' : isOnline ? '#a5d6a7' : '#9e9e9e'};">${p.banned ? '🚫 BAN' : isOnline ? '🟢 オンライン' : '⚪ オフライン'}</span><br>
          <span style="color:#ffd54f;">🍪 ${fmt(p.cookies || 0)}</span> ｜ 毎秒: ${fmt(p.cps || 0)}
        </div>${adminBtns}
      `;
      if (admin) {
        row.querySelector('.v-btn').onclick = () => showDetail(p);
        row.querySelector('.d-btn').onclick = async () => {
          if (!confirm(`「${p.name}」のデータを削除しますか？`)) return;
          if (db.players[p.id]) db.players[p.id].deleted = true;
          await saveDB(); renderPanel(); toast(`🗑️ ${p.name} のデータを削除しました`);
        };
        row.querySelector('.b-btn').onclick = async () => {
          if (db.players[p.id]) db.players[p.id].banned = !db.players[p.id].banned;
          await saveDB(); renderPanel(); toast(db.players[p.id]?.banned ? `🚫 ${p.name} をBANしました` : `✅ BAN解除しました`);
        };
      }
      listEl.appendChild(row);
    });
  }

  function showDetail(p) {
    if (isAdmin !== true) return;
    const det = document.getElementById('player-detail');
    det.style.display = 'block';
    const bStr = p.blds ? Object.entries(p.blds).map(([k, v]) => `${k}: ${v}`).join(' / ') : 'なし';
    det.innerHTML = `<b>🔍 ${p.name}</b> (ID: ${p.id})<br>所持クッキー: <b style="color:#ffd54f;">${fmt(p.cookies || 0)}</b><br>施設: ${bStr}<br><div style="margin-top:6px;display:flex;gap:5px;"><input id="set-v" type="number" placeholder="変更後のクッキー数" style="flex:1;padding:4px;background:#2c1a0e;color:#fff;border:1px solid #8d6e63;border-radius:4px;"><button id="set-go" tabindex="-1" style="padding:4px 10px;background:#ffd54f;color:#000;font-weight:bold;border:none;border-radius:4px;cursor:pointer;">書き換え</button></div>`;
    document.getElementById('set-go').onclick = async () => {
      const val = Number(document.getElementById('set-v').value);
      if (isNaN(val) || val < 0) return;
      if (db.players[p.id]) db.players[p.id].forceCookies = val;
      await saveDB(); renderPanel(); toast(`✏️ クッキー数を ${fmt(val)} に書き換えました`);
    };
  }

  async function saveDB() {
    try { await fetch(NPOINT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(db) }); } catch (e) {}
  }

  async function syncNow() {
    if (isSyncing) return;
    isSyncing = true;
    try {
      const res = await fetch(NPOINT_URL + '?t=' + Date.now());
      const data = await res.json();
      db = (data && typeof data.players === 'object') ? data : { players: {} };

      const me = db.players[MY_ID] || {};
      if (me.admin === true) {
        isAdmin = true;
        localStorage.setItem('cc_admin_hash', TARGET_HASH);
      }

      if (me.deleted) {
        state.cookies = 0; state.totalCookies = 0; state.blds.forEach(b => b.count = 0);
        localStorage.removeItem('cookieDeluxeSave_v3');
        if (typeof saveGame === 'function') saveGame();
        updateUI();
        delete db.players[MY_ID];
      } else {
        if (typeof me.forceCookies === 'number') {
          state.cookies = me.forceCookies;
          if (me.forceCookies > state.totalCookies) state.totalCookies = me.forceCookies;
          if (typeof saveGame === 'function') saveGame();
          updateUI(); delete me.forceCookies;
        }
        const isBanned = me.banned === true;
        banScreen.style.display = isBanned ? 'flex' : 'none';
        const myBlds = {};
        state.blds.forEach(b => { if (b.count > 0) myBlds[b.id] = b.count; });
        db.players[MY_ID] = {
          id: MY_ID, name: myName, cookies: state.cookies, cps: getTotalCpS(),
          prestige: state.prestige, banned: isBanned, admin: isAdmin, blds: myBlds, ts: Date.now()
        };
      }

      await saveDB();
      btn.textContent = isAdmin ? '🛠️ 管理者' : '🌐 オンライン';
      if (modal.style.display === 'flex') renderPanel();
    } catch (e) {}
    isSyncing = false;
  }

  btn.onclick = async () => { modal.style.display = 'flex'; await syncNow(); renderPanel(); };
  document.getElementById('net-close').onclick = () => { modal.style.display = 'none'; };

  setTimeout(() => { syncNow(); setInterval(syncNow, 4000); }, 800);
})();
