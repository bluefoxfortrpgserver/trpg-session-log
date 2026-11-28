// ==========================================
// 初期公開データ（Gitで管理・更新する配列）
// ==========================================
const INITIAL_SESSIONS = [
  {
    id: "sheet-1",
    date: "2026-09-25",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "不完全なる図書館",
    gm: "すみ",
    pl: "しと",
    memo: "所要時間：1.0h",
    createdAt: 1790290800000
  },
  {
    id: "sheet-2",
    date: "2026-10-07",
    system: "エモクロアTRPG",
    scenario: "超推理！トッテツケ探偵社 トテタン",
    gm: "ふら",
    pl: "すみ、よっしー、テッド",
    memo: "所要時間：2.5h",
    createdAt: 1791327600000
  },
  {
    id: "sheet-3",
    date: "2026-10-07",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "近くて遠きは終着点",
    gm: "すみ",
    pl: "よっしー、紫、しと",
    memo: "所要時間：2.5h",
    createdAt: 1791331200000
  },
  {
    id: "sheet-4",
    date: "2026-10-12",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "近くて遠きは終着点",
    gm: "すみ",
    pl: "ふら、にゃん、Japanese",
    memo: "所要時間：2.5h",
    createdAt: 1791759600000
  },
  {
    id: "sheet-5",
    date: "2026-10-16",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "帰るの子は変える",
    gm: "にゃん",
    pl: "すみ、よっしー、ふら、しと",
    memo: "所要時間：5.0h",
    createdAt: 1792105200000
  },
  {
    id: "sheet-6",
    date: "2026-11-04",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "留守番番るすばんつがい",
    gm: "すみ",
    pl: "ふら、テッド",
    memo: "所要時間：2.5h",
    createdAt: 1793746800000
  },
  {
    id: "sheet-7",
    date: "2026-11-09",
    system: "クトゥルフ神話TRPG (6版)",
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
    pl: "よっしー、テッド、ジャパ、おもち、しと",
    memo: "所要時間：4.5h",
    createdAt: 1794524400000
  },
  {
    id: "sheet-9",
    date: "2026-11-14",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "不完全なる図書館",
    gm: "しと",
    pl: "マム",
    memo: "所要時間：1.5h",
    createdAt: 1794610800000
  },
  {
    id: "sheet-10",
    date: "2026-11-14",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "かおなしさまじゃっきかく",
    gm: "にゃん",
    pl: "紫、Japanese、マム",
    memo: "所要時間：1.5h",
    createdAt: 1794614400000
  },
  {
    id: "sheet-11",
    date: "2026-11-14",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "Flower of OORT",
    gm: "マム",
    pl: "しと、Japanese",
    memo: "所要時間：4.0h",
    createdAt: 1794614500000
  },
  {
    id: "sheet-12",
    date: "2026-11-26",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "ソトナルビガク",
    gm: "マム",
    pl: "しと、もる",
    memo: "所要時間：2.0h",
    createdAt: 1794614600000
  },
  {
    id: "sheet-13",
    date: "2026-11-28",
    system: "クトゥルフ神話TRPG (6版)",
    scenario: "救済、海底より",
    gm: "マム",
    pl: "しと、るてん、もる",
    memo: "所要時間：2.0h",
    createdAt: 1794614700000
  },
  {
  "id": "sess-1795884736046-nfan",
  "date": "2026-11-28",
  "system": "クトゥルフ神話TRPG (6版)",
  "scenario": "GOOD MORNING ALL",
  "gm": "しと",
  "pl": "しと、しと",
  "memo": "banana",
  "createdAt": 1795884736046
}
];

// ==========================================
// 定数・認証ハッシュ設定（平文パスワードは記載しません）
// ==========================================
const STORAGE_KEY = "trpg_sessions_local_v1";
const DELETED_IDS_KEY = "trpg_sessions_deleted_v1";
const AUTH_SESSION_KEY = "trpg_admin_authed_v1";
const GATE_SESSION_KEY = "trpg_gate_unlocked_v1";
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const GATE_PASSWORD_HASH = "54280b5c2a48d0220632ad68fc7a35a55e378ad8083fe200123a693826462e4b";

const ADMIN_PASSWORD_HASH = "02aa5ace514a274e8da64c0c109415293d708e3d469720aad07a1a10e737954c";

let isAdmin = false;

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
// データ管理（INITIAL_SESSIONS + localStorage）
// ==========================================
function getLocalSessions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveLocalSessions(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function getDeletedIds() {
  try {
    return JSON.parse(localStorage.getItem(DELETED_IDS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveDeletedIds(ids) {
  localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(ids));
}

function getAllSessions() {
  const deletedIds = new Set(getDeletedIds());
  const localSessions = getLocalSessions();
  const map = new Map();

  INITIAL_SESSIONS.forEach(item => {
    if (!deletedIds.has(item.id)) {
      map.set(item.id, item);
    }
  });

  localSessions.forEach(item => {
    if (!deletedIds.has(item.id)) {
      map.set(item.id, item);
    }
  });

  return Array.from(map.values());
}

function canDeleteSession(session) {
  if (!session.createdAt) return false;
  const elapsed = Date.now() - Number(session.createdAt);
  return elapsed >= 0 && elapsed < ONE_DAY_MS;
}

function formatRemainingTime(createdAt) {
  const remainingMs = ONE_DAY_MS - (Date.now() - Number(createdAt));
  if (remainingMs <= 0) return "";
  const hours = Math.floor(remainingMs / (1000 * 60 * 60));
  const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
  return `残り ${hours}時間${minutes}分`;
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
      const deletable = canDeleteSession(item);
      const actionHtml = isAdmin
        ? `<td class="action-cell">
            ${
              deletable
                ? `<button type="button" class="btn btn-danger" data-delete-id="${escapeHtml(item.id)}">削除</button>
                   <span class="time-left">${formatRemainingTime(item.createdAt)}</span>`
                : `<span class="badge badge-locked">ロック済</span>`
            }
          </td>`
        : "";

      return `
        <tr>
          <td class="col-date">${escapeHtml(item.date)}</td>
          <td><span class="badge badge-system">${escapeHtml(item.system)}</span></td>
          <td class="col-scenario">${escapeHtml(item.scenario)}</td>
          <td>${escapeHtml(item.gm)}</td>
          <td>${escapeHtml(item.pl)}</td>
          <td class="col-memo">${escapeHtml(item.memo || "—")}</td>
          ${actionHtml}
        </tr>
      `;
    })
    .join("");

  cardsContainer.innerHTML = filtered
    .map(item => {
      const deletable = canDeleteSession(item);
      const adminFooter = isAdmin
        ? `<div class="card-footer">
            ${
              deletable
                ? `<span class="time-left">${formatRemainingTime(item.createdAt)}</span>
                   <button type="button" class="btn btn-danger" data-delete-id="${escapeHtml(item.id)}">削除</button>`
                : `<span class="badge badge-locked">24時間経過（削除不可）</span>`
            }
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
          ${adminFooter}
        </article>
      `;
    })
    .join("");
}

// ==========================================
// 管理者認証UI制御
// ==========================================
function setAdminMode(active) {
  isAdmin = active;
  const adminBadge = document.getElementById("admin-badge");
  const adminPanel = document.getElementById("admin-panel");
  const authPanel = document.getElementById("auth-panel");
  const btnToggle = document.getElementById("btn-auth-toggle");
  const adminCols = document.querySelectorAll(".admin-only");

  if (active) {
    sessionStorage.setItem(AUTH_SESSION_KEY, "1");
    adminBadge.classList.remove("hidden");
    adminPanel.classList.remove("hidden");
    authPanel.classList.add("hidden");
    btnToggle.textContent = "ログアウト";
    adminCols.forEach(el => el.classList.remove("hidden"));
  } else {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    adminBadge.classList.add("hidden");
    adminPanel.classList.add("hidden");
    btnToggle.textContent = "管理者ログイン";
    adminCols.forEach(el => el.classList.add("hidden"));
  }

  renderSessions();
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
    gateOverlay.classList.add("hidden");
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

  const todayStr = new Date().toISOString().split("T")[0];
  document.getElementById("input-date").value = todayStr;

  if (sessionStorage.getItem(AUTH_SESSION_KEY) === "1") {
    setAdminMode(true);
  } else {
    renderSessions();
  }

  document.getElementById("btn-auth-toggle").addEventListener("click", () => {
    if (isAdmin) {
      setAdminMode(false);
    } else {
      const authPanel = document.getElementById("auth-panel");
      authPanel.classList.toggle("hidden");
      document.getElementById("auth-error").classList.add("hidden");
      if (!authPanel.classList.contains("hidden")) {
        document.getElementById("admin-password").focus();
      }
    }
  });

  document.getElementById("btn-auth-cancel").addEventListener("click", () => {
    document.getElementById("auth-panel").classList.add("hidden");
    document.getElementById("admin-password").value = "";
  });

  document.getElementById("auth-form").addEventListener("submit", async e => {
    e.preventDefault();
    const inputPw = document.getElementById("admin-password").value;
    const inputHash = await sha256Hex(inputPw);

    if (inputHash === ADMIN_PASSWORD_HASH) {
      document.getElementById("admin-password").value = "";
      document.getElementById("auth-error").classList.add("hidden");
      setAdminMode(true);
    } else {
      document.getElementById("auth-error").classList.remove("hidden");
    }
  });

  document.getElementById("session-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!isAdmin) return;

    const newSession = {
      id: "sess-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      date: document.getElementById("input-date").value,
      system: document.getElementById("input-system").value,
      scenario: document.getElementById("input-scenario").value.trim(),
      gm: document.getElementById("input-gm").value.trim(),
      pl: document.getElementById("input-pl").value.trim(),
      memo: document.getElementById("input-memo").value.trim(),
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

  document.body.addEventListener("click", e => {
    const btn = e.target.closest("[data-delete-id]");
    if (!btn || !isAdmin) return;

    const id = btn.getAttribute("data-delete-id");
    const target = getAllSessions().find(s => s.id === id);
    if (!target) return;

    if (!canDeleteSession(target)) {
      alert("登録から24時間を過ぎているため、このデータは削除できません。");
      renderSessions();
      return;
    }

    if (!confirm(`「${target.scenario}」（${target.date}）を削除しますか？`)) {
      return;
    }

    const updatedLocal = getLocalSessions().filter(s => s.id !== id);
    saveLocalSessions(updatedLocal);

    const deletedIds = getDeletedIds();
    if (!deletedIds.includes(id)) {
      deletedIds.push(id);
      saveDeletedIds(deletedIds);
    }

    renderSessions();
  });

  // Git更新用 JS配列コードコピー（新規追加分のみ出力）
  document.getElementById("btn-copy-js").addEventListener("click", async () => {
    const deletedIds = new Set(getDeletedIds());
    const addedSessions = getLocalSessions()
      .filter(item => !deletedIds.has(item.id))
      .sort((a, b) => a.date.localeCompare(b.date));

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

  setInterval(renderSessions, 60 * 1000);
});
