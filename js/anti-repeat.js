/* Strong Anti-Repeat Engine (15,000-entry frequency + LRU tracker) */

const HISTORY_KEY_V3 = "topqir-history-v3";
const MAX_HISTORY_ENTRIES = 15000;

let historyCache = null;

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
  try {
    localStorage.setItem(HISTORY_KEY_V3, JSON.stringify(historyCache));
  } catch {}
}

function getPlayStat(key) {
  const k = normQKey(key);
  if (!k) return { c: 0, t: 0 };
  const hMap = loadHistoryV3();
  return hMap[k] || { c: 0, t: 0 };
}

function markPlayed(key) {
  const k = normQKey(key);
  if (!k) return;
  const hMap = loadHistoryV3();
  const prev = hMap[k];
  hMap[k] = { c: (prev?.c || 0) + 1, t: Date.now() };
  saveHistoryV3();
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
 * 1) Strictly selects from never-seen (c === 0) items first (shuffled).
 * 2) Only when unseen items are exhausted, selects from lowest play count c,
 *    picking randomly from the oldest 35% (by timestamp t) so recently played
 *    questions almost never reappear soon.
 */
function smartPick(pool, count, keyFn, excludeSet = null, rng = Math.random) {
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
