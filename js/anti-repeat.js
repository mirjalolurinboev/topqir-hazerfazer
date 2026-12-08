/* Strong Anti-Repeat Engine (15,000-entry frequency + LRU tracker, Crypto RNG, Multi-Tab & Same-IP Live Sync) */

const HISTORY_KEY_V3 = "topqir-history-v3";
const MAX_HISTORY_ENTRIES = 15000;
const CLIENT_SYNC_ID = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

let historyCache = null;
let ipMirrorKey = null;
let bcSync = null;
let ipChannel = null;
let ipSyncStarted = false;

function secureRandom() {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      return buf[0] / 4294967296;
    }
  } catch {}
  return Math.random();
}

function normQKey(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[ʻʼ'’`«»"“”?!.,:;()\-—\s]+/g, "")
    .trim();
}

function loadHistoryV3() {
  if (historyCache) return historyCache;
  let data = {};
  try {
    const raw = localStorage.getItem(HISTORY_KEY_V3);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) data = parsed;
    }
  } catch {}
  // Migrate legacy played list if v3 is empty
  if (Object.keys(data).length === 0) {
    try {
      const oldRaw = localStorage.getItem("topqir-oynalgan-savollar");
      if (oldRaw) {
        const oldArr = JSON.parse(oldRaw);
        if (Array.isArray(oldArr)) {
          const base = Date.now() - oldArr.length * 1000;
          oldArr.forEach((txt, i) => {
            const k = normQKey(txt);
            if (k) data[k] = { c: 1, t: base + i * 1000 };
          });
        }
      }
    } catch {}
  }
  historyCache = data;
  return historyCache;
}

function saveHistoryV3() {
  if (!historyCache) return;
  const entries = Object.entries(historyCache);
  if (entries.length > MAX_HISTORY_ENTRIES) {
    entries.sort((a, b) => (a[1]?.t || 0) - (b[1]?.t || 0));
    historyCache = Object.fromEntries(entries.slice(entries.length - MAX_HISTORY_ENTRIES));
  }
  const serialized = JSON.stringify(historyCache);
  try {
    localStorage.setItem(HISTORY_KEY_V3, serialized);
    if (ipMirrorKey) localStorage.setItem(ipMirrorKey, serialized);
  } catch {}
}

function getPlayStat(key) {
  const k = normQKey(key);
  if (!k) return { c: 0, t: 0 };
  const hMap = loadHistoryV3();
  return hMap[k] || { c: 0, t: 0 };
}

function broadcastPlayedKeys(keys) {
  if (!keys || !keys.length) return;
  const msg = { tur: "hist_add", from: CLIENT_SYNC_ID, keys };
  try { bcSync?.postMessage(msg); } catch {}
  try { ipChannel?.send({ type: "broadcast", event: "hist", payload: msg }); } catch {}
}

function markManyPlayed(keys, broadcast = true) {
  if (!Array.isArray(keys) || !keys.length) return;
  const hMap = loadHistoryV3();
  const now = Date.now();
  const added = [];
  keys.forEach((rawKey, idx) => {
    const k = normQKey(rawKey);
    if (!k) return;
    const prev = hMap[k];
    hMap[k] = { c: (prev?.c || 0) + 1, t: now + idx };
    added.push(k);
  });
  if (!added.length) return;
  saveHistoryV3();
  if (broadcast) broadcastPlayedKeys(added);
}

function markPlayed(key) {
  markManyPlayed([key], true);
}

function mergeRemotePlayed(keys) {
  if (!Array.isArray(keys) || !keys.length) return 0;
  const hMap = loadHistoryV3();
  const now = Date.now();
  let changed = 0;
  keys.forEach((rawKey) => {
    const k = normQKey(rawKey);
    if (!k) return;
    const prev = hMap[k];
    if (!prev || !prev.c) {
      hMap[k] = { c: 1, t: prev?.t || now };
      changed++;
    }
  });
  if (changed > 0) saveHistoryV3();
  return changed;
}

function getRecentPlayedKeys(limit = 1000) {
  const hMap = loadHistoryV3();
  return Object.entries(hMap)
    .filter(([, v]) => v && v.c > 0)
    .sort((a, b) => (b[1].t || 0) - (a[1].t || 0))
    .slice(0, limit)
    .map(([k]) => k);
}

function countUnplayed(pool, keyFn) {
  const hMap = loadHistoryV3();
  let fresh = 0;
  for (const item of pool) {
    const k = normQKey(keyFn(item));
    if (!k || !hMap[k] || hMap[k].c === 0) fresh++;
  }
  return fresh;
}

/**
 * smartPick(pool, count, keyFn, excludeSet, rng)
 * 1) Strictly selects from never-seen (c === 0) items first (crypto-shuffled).
 * 2) Only when unseen items are exhausted, selects from lowest play count c,
 *    picking randomly from the oldest 35% (by timestamp t) so recently played
 *    questions almost never reappear soon.
 */
function smartPick(pool, count, keyFn, excludeSet = null, rng = secureRandom) {
  const hMap = loadHistoryV3();
  const filtered = excludeSet
    ? pool.filter((item) => !excludeSet.has(normQKey(keyFn(item))))
    : [...pool];

  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const buckets = new Map();
  for (const item of filtered) {
    const k = normQKey(keyFn(item));
    const stat = k && hMap[k] ? hMap[k] : { c: 0, t: 0 };
    if (!buckets.has(stat.c)) buckets.set(stat.c, []);
    buckets.get(stat.c).push({ item, t: stat.t || 0 });
  }

  const sortedCounts = [...buckets.keys()].sort((a, b) => a - b);
  const out = [];

  for (const c of sortedCounts) {
    if (out.length >= count) break;
    const group = buckets.get(c);
    if (c === 0) {
      for (const g of shuffle(group)) {
        if (out.length >= count) break;
        out.push(g.item);
      }
    } else {
      group.sort((a, b) => a.t - b.t);
      const oldestCut = Math.max(count - out.length, Math.ceil(group.length * 0.35));
      const oldestSlice = shuffle(group.slice(0, oldestCut));
      const restSlice = shuffle(group.slice(oldestCut));
      for (const g of [...oldestSlice, ...restSlice]) {
        if (out.length >= count) break;
        out.push(g.item);
      }
    }
  }
  return out;
}

async function hashStr16(input) {
  try {
    if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(input)));
      return Array.from(new Uint8Array(digest))
        .slice(0, 8)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
  } catch {}
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function handleSyncPayload(payload, replyFn) {
  if (!payload || payload.from === CLIENT_SYNC_ID) return;
  if ((payload.tur === "hist_add" || payload.tur === "hist_sync") && Array.isArray(payload.keys)) {
    mergeRemotePlayed(payload.keys);
  } else if (payload.tur === "hist_req" && typeof replyFn === "function") {
    const keys = getRecentPlayedKeys(1200);
    if (keys.length) replyFn({ tur: "hist_sync", from: CLIENT_SYNC_ID, keys });
  }
}

async function initIpHistorySync() {
  if (ipSyncStarted) return;
  ipSyncStarted = true;

  // 1) Multi-tab sync within the same browser
  try {
    if (typeof BroadcastChannel !== "undefined") {
      bcSync = new BroadcastChannel("topqir:hist-sync");
      bcSync.onmessage = (e) => handleSyncPayload(e.data, (msg) => {
        try { bcSync.postMessage(msg); } catch {}
      });
      const initial = getRecentPlayedKeys(400);
      bcSync.postMessage({ tur: "hist_req", from: CLIENT_SYNC_ID });
      if (initial.length) bcSync.postMessage({ tur: "hist_add", from: CLIENT_SYNC_ID, keys: initial });
    }
  } catch {}

  // 2) Public IP resolution & hash
  let ipHash = null;
  try {
    ipHash = sessionStorage.getItem("topqir-ip-hash");
    if (!ipHash && typeof fetch === "function") {
      const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const tid = ctrl ? setTimeout(() => ctrl.abort(), 3500) : null;
      const res = await fetch("https://api.ipify.org?format=json", ctrl ? { signal: ctrl.signal } : undefined);
      if (tid) clearTimeout(tid);
      if (res && res.ok) {
        const json = await res.json();
        if (json && json.ip) {
          ipHash = await hashStr16(`topqir-ip-v1:${json.ip}`);
          try { sessionStorage.setItem("topqir-ip-hash", ipHash); } catch {}
        }
      }
    }
  } catch {}

  if (!ipHash) return;

  // Merge IP-keyed localStorage mirror
  try {
    ipMirrorKey = `topqir-history-ip-${ipHash}`;
    const mirrorRaw = localStorage.getItem(ipMirrorKey);
    if (mirrorRaw) {
      const parsed = JSON.parse(mirrorRaw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        mergeRemotePlayed(Object.keys(parsed).filter((k) => parsed[k]?.c > 0));
      }
    } else {
      saveHistoryV3();
    }
  } catch {}

  // 3) Same-IP live sync over Supabase Realtime (silent on offline/errors)
  try {
    if (typeof ONLAYN === "undefined" || !ONLAYN.url || !ONLAYN.kalit) return;
    if (!window.supabase && typeof skriptYukla === "function") {
      await skriptYukla("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js");
    }
    if (!window.supabase) return;
    const client = typeof mijoz === "function"
      ? mijoz()
      : window.supabase.createClient(ONLAYN.url, ONLAYN.kalit, { realtime: { params: { eventsPerSecond: 10 } } });
    const ch = client.channel(`topqir:ip-${ipHash}`, {
      config: { broadcast: { self: false } },
    });
    ch.on("broadcast", { event: "hist" }, ({ payload }) => {
      handleSyncPayload(payload, (msg) => {
        try { ch.send({ type: "broadcast", event: "hist", payload: msg }); } catch {}
      });
    });
    ch.subscribe((status) => {
      if (status === "SUBSCRIBED") {
        ipChannel = ch;
        try {
          ch.send({ type: "broadcast", event: "hist", payload: { tur: "hist_req", from: CLIENT_SYNC_ID } });
          const recent = getRecentPlayedKeys(400);
          if (recent.length) {
            ch.send({ type: "broadcast", event: "hist", payload: { tur: "hist_add", from: CLIENT_SYNC_ID, keys: recent } });
          }
        } catch {}
      }
    });
  } catch {}
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("load", () => {
    setTimeout(() => { initIpHistorySync(); }, 150);
  });
}
