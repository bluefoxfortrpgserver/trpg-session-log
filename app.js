// ==========================================
// 初期公開データ（Gitで管理・更新する配列）
// ==========================================
const INITIAL_SESSIONS = [
  {
    id: "sheet-1",
    date: "2026-09-25",
    system: "CoC(6版)",
    scenario: "不完全なる図書館",
    gm: "すみ",
    pl: "しと",
    memo: "所要時間：1.0h",
    createdAt: 1790290800000
  },
  {
    id: "sheet-2",
    date: "2026-10-07",
    system: "エモクロア",
    scenario: "超推理！トッテツケ探偵社 トテタン",
    gm: "ふら",
    pl: "すみ、よっしー、テッド",
    memo: "所要時間：2.5h",
    createdAt: 1791327600000
  },
  {
    id: "sheet-3",
    date: "2026-10-07",
    system: "CoC(6版)",
    scenario: "近くて遠きは終着点",
    gm: "すみ",
    pl: "よっしー、紫、しと",
    memo: "所要時間：2.5h",
    createdAt: 1791331200000
  },
  {
    id: "sheet-4",
    date: "2026-10-12",
    system: "CoC(6版)",
    scenario: "近くて遠きは終着点",
    gm: "すみ",
    pl: "ふら、にゃん、Japanese",
    memo: "所要時間：2.5h",
    createdAt: 1791759600000
  },
  {
    id: "sheet-5",
    date: "2026-10-16",
    system: "CoC(6版)",
    scenario: "帰るの子は変える",
    gm: "にゃん",
    pl: "すみ、よっしー、ふら、しと",
    memo: "所要時間：5.0h",
    createdAt: 1792105200000
  },
  {
    id: "sheet-6",
    date: "2026-11-04",
    system: "CoC(6版)",
    scenario: "留守番番るすばんつがい",
    gm: "すみ",
    pl: "ふら、テッド",
    memo: "所要時間：2.5h",
    createdAt: 1793746800000
  },
  {
    id: "sheet-7",
    date: "2026-11-09",
    system: "CoC(6版)",
    scenario: "不完全なる図書館",
    gm: "しと",
    pl: "もる",
    memo: "所要時間：1.5h",
    createdAt: 1794178800000
  },
  {
    id: "sheet-8",
    date: "2026-11-13",
    system: "マーダーミステリー",
    scenario: "狂気山脈 陰謀の分水嶺",
    gm: "すみ",
    pl: "よっしー、テッド、Japanese、おもち、しと",
    memo: "所要時間：4.5h",
    createdAt: 1794524400000
  },
  {
    id: "sheet-9",
    date: "2026-11-14",
    system: "CoC(6版)",
    scenario: "不完全なる図書館",
    gm: "しと",
    pl: "マム",
    memo: "所要時間：1.5h",
    createdAt: 1794610800000
  },
  {
    id: "sheet-10",
    date: "2026-11-14",
    system: "CoC(6版)",
    scenario: "かおなしさまじゃっきかく",
    gm: "にゃん",
    pl: "紫、Japanese、マム",
    memo: "所要時間：1.5h",
    createdAt: 1794614400000
  },
  {
    id: "sheet-11",
    date: "2026-11-16",
    system: "CoC(6版)",
    scenario: "Flower of OORT",
    gm: "マム",
    pl: "しと、Japanese",
    memo: "所要時間：4.0h",
    createdAt: 1794614500000
  },
  {
    id: "sheet-12",
    date: "2026-11-26",
    system: "CoC(6版)",
    scenario: "ソトナルビガク",
    gm: "マム",
    pl: "しと、もる",
    memo: "所要時間：2.0h",
    createdAt: 1794614600000
  },
  {
    id: "sheet-13",
    date: "2026-11-28",
    system: "CoC(6版)",
    scenario: "救済、海底より",
    gm: "マム",
    pl: "しと、るてん、もる",
    memo: "所要時間：4.0h",
    createdAt: 1794614700000
  },
  {
  "id": "sess-1795968242384-1dhj",
  "date": "2026-11-28",
  "system": "CoC(6版)",
  "scenario": "クリスマス・アローン(しとオリシ)",
  "gm": "しと",
  "pl": "よっしー、もる、マム",
  "memo": "3.5h",
  "createdAt": 1795968242384
},
{
  "id": "sess-1797081652386-6no1",
  "date": "2026-12-11",
  "system": "CoC(6版)",
  "scenario": "愛呼び、愛返り。",
  "gm": "マム",
  "pl": "よっしー、ジャパ、コメコパ",
  "memo": "",
  "createdAt": 1797081652386
},
{
  "id": "sess-1798348211629-fas9",
  "date": "2026-12-10",
  "system": "インセイン",
  "scenario": "公衆電話",
  "gm": "テッド",
  "pl": "ビッグマム",
  "memo": "",
  "createdAt": 1798348211629
},
{
  "id": "sess-1798348297935-vb97",
  "date": "2026-12-13",
  "system": "インセイン",
  "scenario": "公衆電話",
  "gm": "テッド",
  "pl": "よっしー",
  "memo": "",
  "createdAt": 1798348297935
},
  {
  "id": "sess-1798348297935-vb98",
  "date": "2026-12-18",
  "system": "CoC(6版)",
  "scenario": "畜生餐禍",
  "gm": "マム",
  "pl": "Japanese、よっしー",
  "memo": "",
  "createdAt": 1798348297940
},
  {
  "id": "sess-1798896594829-8g4q",
  "date": "2027-01-02",
  "system": "CoC(6版)",
  "scenario": "異界の笛",
  "gm": "マム",
  "pl": "よっしー、しと",
  "memo": "7.0h",
  "createdAt": 1798896594829
}
  
];

// ==========================================
// 定数・認証ハッシュ設定
// ==========================================
const STORAGE_KEY = "trpg_sessions_local_v1";
const GATE_SESSION_KEY = "trpg_gate_unlocked_v1";

// コンソールで計算した64桁のSHA-256ハッシュに置き換えてください
const GATE_PASSWORD_HASH = "bfbae3c583a0d4a77c527d95a380a8904c7d5cfd8562fe2e75c06732bedaf526";

// ソースに正式反映済みのID一覧（削除不可）
const INITIAL_SESSION_IDS = new Set(INITIAL_SESSIONS.map(item => item.id));

// ==========================================
// SHA-256 計算（HTTPS環境 & ローカルfile://両対応）
// ==========================================
async function sha256Hex(message) {
  if (window.crypto && window.crypto.subtle) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
  }
  return simpleSha256(message);
}

function simpleSha256(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = "";
  const words = [];
  const asciiBitLength = ascii.length * 8;
  const hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};

  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  ascii += "\x80";
  while ((ascii.length % 64) - 56) ascii += "\x00";
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (let i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? 0 : "") + b.toString(16);
    }
  }
  return result;
}

// ==========================================
// データ管理（INITIAL_SESSIONS + 未反映localStorage）
// ==========================================
function getLocalSessions() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    if (!Array.isArray(raw)) return [];
    return raw.filter(item => item && item.id && !INITIAL_SESSION_IDS.has(item.id));
  } catch {
    return [];
  }
}

function saveLocalSessions(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function isUserAddedSession(session) {
  return Boolean(session && session.id && !INITIAL_SESSION_IDS.has(session.id));
}

function getAllSessions() {
  const localSessions = getLocalSessions();
  const map = new Map();

  INITIAL_SESSIONS.forEach(item => {
    map.set(item.id, item);
  });

  localSessions.forEach(item => {
    map.set(item.id, item);
  });

  return Array.from(map.values());
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ==========================================
// 描画処理
// ==========================================
function renderStats(sessions) {
  const statsBar = document.getElementById("stats-bar");
  const counts = {};
  sessions.forEach(s => {
    counts[s.system] = (counts[s.system] || 0) + 1;
  });

  const sortedSystems = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  let html = `<div class="stat-chip total"><span>総セッション数</span><strong>${sessions.length}</strong></div>`;
  sortedSystems.forEach(([sys, count]) => {
    html += `<div class="stat-chip"><span>${escapeHtml(sys)}</span><strong>${count}</strong></div>`;
  });

  statsBar.innerHTML = html;
}

function updateSystemFilterOptions(sessions) {
  const select = document.getElementById("filter-system");
  const currentVal = select.value;
  const systems = Array.from(new Set(sessions.map(s => s.system))).sort();

  select.innerHTML = `<option value="">すべてのシステム</option>`;
  systems.forEach(sys => {
    const opt = document.createElement("option");
    opt.value = sys;
    opt.textContent = sys;
    select.appendChild(opt);
  });

  if (systems.includes(currentVal)) {
    select.value = currentVal;
  }
}

function renderSessions() {
  const all = getAllSessions();
  renderStats(all);
  updateSystemFilterOptions(all);

  const keyword = document.getElementById("filter-keyword").value.trim().toLowerCase();
  const sysFilter = document.getElementById("filter-system").value;
  const sortOrder = document.getElementById("filter-sort").value;

  const filtered = all
    .filter(item => {
      if (sysFilter && item.system !== sysFilter) return false;
      if (keyword) {
        const target = `${item.scenario} ${item.gm} ${item.pl} ${item.memo} ${item.system}`.toLowerCase();
        if (!target.includes(keyword)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const cmp = a.date.localeCompare(b.date);
      if (cmp !== 0) return sortOrder === "desc" ? -cmp : cmp;
      return sortOrder === "desc"
        ? (b.createdAt || 0) - (a.createdAt || 0)
        : (a.createdAt || 0) - (b.createdAt || 0);
    });

  const tbody = document.getElementById("session-tbody");
  const cardsContainer = document.getElementById("session-cards");
  const emptyState = document.getElementById("empty-state");

  if (filtered.length === 0) {
    tbody.innerHTML = "";
    cardsContainer.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  tbody.innerHTML = filtered
    .map(item => {
      const canDelete = isUserAddedSession(item);
      const actionHtml = canDelete
        ? `<button type="button" class="btn btn-danger" data-delete-id="${escapeHtml(item.id)}">削除</button>`
        : `<span class="badge badge-locked">反映済</span>`;

      return `
        <tr>
          <td class="col-date">${escapeHtml(item.date)}</td>
          <td><span class="badge badge-system">${escapeHtml(item.system)}</span></td>
          <td class="col-scenario">${escapeHtml(item.scenario)}</td>
          <td>${escapeHtml(item.gm)}</td>
          <td>${escapeHtml(item.pl)}</td>
          <td class="col-memo">${escapeHtml(item.memo || "—")}</td>
          <td class="action-cell">${actionHtml}</td>
        </tr>
      `;
    })
    .join("");

  cardsContainer.innerHTML = filtered
    .map(item => {
      const canDelete = isUserAddedSession(item);
      const footerHtml = canDelete
        ? `<div class="card-footer">
            <button type="button" class="btn btn-danger" data-delete-id="${escapeHtml(item.id)}">削除</button>
          </div>`
        : "";

      return `
        <article class="session-card-item">
          <div class="card-top">
            <span class="card-date">${escapeHtml(item.date)}</span>
            <span class="badge badge-system">${escapeHtml(item.system)}</span>
          </div>
          <div class="card-title">${escapeHtml(item.scenario)}</div>
          <div class="card-meta">
            <div><span>GM：</span>${escapeHtml(item.gm)}</div>
            <div><span>PL：</span>${escapeHtml(item.pl)}</div>
          </div>
          ${item.memo ? `<div class="card-memo">${escapeHtml(item.memo)}</div>` : ""}
          ${footerHtml}
        </article>
      `;
    })
    .join("");
}

// ==========================================
// イベントリスナー初期化
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const gateOverlay = document.getElementById("gate-overlay");
  const gateForm = document.getElementById("gate-form");
  const gateInput = document.getElementById("gate-password");
  const gateError = document.getElementById("gate-error");

  function unlockGate() {
    sessionStorage.setItem(GATE_SESSION_KEY, "1");
    gateOverlay.classList.add("hidden");
    gateError.classList.add("hidden");
    gateInput.value = "";
  }

  if (sessionStorage.getItem(GATE_SESSION_KEY) === "1") {
    unlockGate();
  } else {
    gateOverlay.classList.remove("hidden");
    gateInput.focus();
  }

  gateForm.addEventListener("submit", async e => {
    e.preventDefault();
    const inputHash = await sha256Hex(gateInput.value);
    if (inputHash === GATE_PASSWORD_HASH) {
      unlockGate();
    } else {
      gateError.classList.remove("hidden");
    }
  });

  // 新規セッション登録パネルの開閉トグル
  const btnToggleRegister = document.getElementById("btn-toggle-register");
  const registerDrawer = document.getElementById("register-drawer");

  function setDrawerOpen(open) {
    registerDrawer.classList.toggle("hidden", !open);
    btnToggleRegister.setAttribute("aria-expanded", String(open));
    btnToggleRegister.textContent = open
      ? "✕ 登録フォームを閉じる"
      : "📝 新規セッション登録";
    if (open) {
      document.getElementById("input-scenario").focus();
    }
  }

  btnToggleRegister.addEventListener("click", () => {
    const isCurrentlyHidden = registerDrawer.classList.contains("hidden");
    setDrawerOpen(isCurrentlyHidden);
  });

  const todayStr = new Date().toISOString().split("T")[0];
  document.getElementById("input-date").value = todayStr;

  renderSessions();

  // 新規セッション登録（フォーム送信）
  const sessionForm = document.getElementById("session-form");
  sessionForm.addEventListener("submit", e => {
    e.preventDefault();

    const dateVal = document.getElementById("input-date").value;
    const systemVal = document.getElementById("input-system").value;
    const scenarioVal = document.getElementById("input-scenario").value.trim();
    const gmVal = document.getElementById("input-gm").value.trim();
    const plVal = document.getElementById("input-pl").value.trim();
    const memoVal = document.getElementById("input-memo").value.trim();

    if (!dateVal || !systemVal || !scenarioVal || !gmVal || !plVal) {
      return;
    }

    const newSession = {
      id: "sess-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      date: dateVal,
      system: systemVal,
      scenario: scenarioVal,
      gm: gmVal,
      pl: plVal,
      memo: memoVal,
      createdAt: Date.now()
    };

    const localList = getLocalSessions();
    localList.push(newSession);
    saveLocalSessions(localList);

    document.getElementById("input-scenario").value = "";
    document.getElementById("input-pl").value = "";
    document.getElementById("input-memo").value = "";

    renderSessions();
  });

  // 未反映の自前追加分のみ削除可能
  document.body.addEventListener("click", e => {
    const btn = e.target.closest("[data-delete-id]");
    if (!btn) return;

    const id = btn.getAttribute("data-delete-id");
    const target = getLocalSessions().find(s => s.id === id);
    if (!target || !isUserAddedSession(target)) {
      alert("初期データ（ソースに反映済み）は削除できません。");
      renderSessions();
      return;
    }

    if (!confirm(`未反映の追加データ「${target.scenario}」（${target.date}）を削除しますか？`)) {
      return;
    }

    const updatedLocal = getLocalSessions().filter(s => s.id !== id);
    saveLocalSessions(updatedLocal);

    renderSessions();
  });

  // Git更新用 JS配列コードコピー（新規追加分のみ出力）
  document.getElementById("btn-copy-js").addEventListener("click", async () => {
    const addedSessions = getLocalSessions().sort((a, b) => a.date.localeCompare(b.date));

    if (addedSessions.length === 0) {
      alert("コピーできる新規追加データはありません。");
      return;
    }

    const exportCode = addedSessions
      .map(item => JSON.stringify(item, null, 2))
      .join(",\n");

    try {
      await navigator.clipboard.writeText(exportCode);
      const feedback = document.getElementById("copy-feedback");
      feedback.textContent = `新規分 ${addedSessions.length}件 をコピーしました！`;
      feedback.classList.remove("hidden");
      setTimeout(() => feedback.classList.add("hidden"), 3000);
    } catch {
      prompt("以下の新規追加コードをコピーして INITIAL_SESSIONS に追記してください：", exportCode);
    }
  });

  document.getElementById("filter-keyword").addEventListener("input", renderSessions);
  document.getElementById("filter-system").addEventListener("change", renderSessions);
  document.getElementById("filter-sort").addEventListener("change", renderSessions);
});
