/* Core utilities, state storage, audio, theme, modals, self-contained QR SVG */

const ilova = document.getElementById("ilova");
const memStore = new Map();
let cleanups = [];

/* CSP-safe delegated image fallback for flagcdn / simpleicons */
document.addEventListener("error", (e) => {
  const img = e.target;
  if (!img || img.tagName !== "IMG") return;
  if (img.dataset.fallbackFlag && typeof inlineFlagFallbackSvg === "function") {
    const wrap = img.parentElement;
    if (wrap) wrap.innerHTML = inlineFlagFallbackSvg(img.dataset.fallbackFlag);
  } else if (img.dataset.fallbackLogo && typeof inlineLogoFallbackSvg === "function") {
    const wrap = img.parentElement;
    if (wrap) wrap.outerHTML = inlineLogoFallbackSvg(img.dataset.fallbackLogo);
  }
}, true);

function h(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function saqla(key, val) {
  const s = JSON.stringify(val);
  memStore.set(key, s);
  try { localStorage.setItem(key, s); } catch {}
}

function ol(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch {}
  if (memStore.has(key)) {
    try { return JSON.parse(memStore.get(key)); } catch {}
  }
  return fallback;
}

function ochir(key) {
  memStore.delete(key);
  try { localStorage.removeItem(key); } catch {}
}

function tozalashniBelgila(fn) { cleanups.push(fn); }
function tozala() {
  while (cleanups.length) {
    try { cleanups.pop()(); } catch {}
  }
}

function sahifa(html) {
  ilova.innerHTML = html;
  window.scrollTo(0, 0);
}

function aralash(arr, rng) {
  const rand = rng || (typeof secureRandom === "function" ? secureRandom : Math.random);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function tanla(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(str) {
  let h1 = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h1 = Math.imul(h1 ^ str.charCodeAt(i), 16777619);
  }
  return h1 >>> 0;
}

/* ---------- Sound (Web Audio) ---------- */
let audioCtx = null;
function ovozYoqilganmi() { return ol("topqir-ovoz", true) !== false; }
function ovoz(freq = 660, dur = 0.12, type = "sine", vol = 0.08) {
  if (!ovozYoqilganmi()) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch {}
}

/* ---------- Toast ---------- */
let toastTimer = null;
function alertYoz(msg) {
  document.querySelector(".hf-toast")?.remove();
  clearTimeout(toastTimer);
  const el = document.createElement("div");
  el.className = "hf-toast";
  el.textContent = msg;
  document.body.appendChild(el);
  toastTimer = setTimeout(() => el.remove(), 2800);
}

/* ---------- Modal Helper ---------- */
function modalYop() {
  document.querySelector(".hf-scrim[data-modal]")?.remove();
}

function modalOch(html, { wide = false, lockClose = false } = {}) {
  modalYop();
  const scrim = document.createElement("div");
  scrim.className = "hf-scrim";
  scrim.dataset.modal = "1";
  scrim.innerHTML = `<div class="hf-dialog ${wide ? "hf-q-modal" : ""}" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(scrim);
  if (!lockClose) {
    scrim.addEventListener("click", (e) => {
      if (e.target === scrim) modalYop();
    });
  }
  return scrim;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const m = document.querySelector(".hf-scrim[data-modal]");
    if (m && !m.querySelector("[data-lock-esc]")) modalYop();
  }
});

/* ---------- Theme ---------- */
function temaOl() {
  return ol("topqir-tema", "dark");
}
function temaQoy(t) {
  const next = t === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  saqla("topqir-tema", next);
}
temaQoy(temaOl());

/* ---------- Header Renderer ---------- */
function boshQism({ aside = "", rightHtml = "", backHref = null, searchHtml = "" } = {}) {
  const header = document.getElementById("hf-header");
  if (!header) return;
  const dark = temaOl() === "dark";
  header.innerHTML = `
    <div class="hf-header-group">
      <a class="hf-brand" href="#/">
        <svg class="hf-brand-mark" viewBox="0 0 36 36" aria-hidden="true">
          <rect x="2" y="2" width="32" height="32" rx="10" fill="var(--color-ink)"/>
          <path d="M10 12h16v4.2h-5.8V26h-4.4V16.2H10V12z" fill="var(--ink-on-ink)"/>
          <circle cx="27" cy="24" r="2.6" fill="var(--color-yellow)"/>
        </svg>
        <span>Topqir</span>
      </a>
      ${aside ? `<span class="hf-page-title-aside">· ${h(aside)}</span>` : `<span class="hf-beta-tag">1:1</span>`}
    </div>
    ${searchHtml}
    <div class="hf-header-group">
      ${rightHtml}
      <button type="button" class="hf-icon-btn" id="hf-sound-btn" title="${ovozYoqilganmi() ? "Ovozni oʻchirish" : "Ovozni yoqish"}" aria-label="Ovoz">
        ${ovozYoqilganmi() ? "🔊" : "🔇"}
      </button>
      <button type="button" class="hf-icon-btn" id="hf-theme-btn" title="${dark ? "Yorugʻ rejim" : "Qorongʻi rejim"}" aria-label="Tema">
        ${dark ? "☀️" : "🌙"}
      </button>
      ${backHref !== null ? `<a class="hf-pill-btn" style="white-space:nowrap" href="${backHref}">‹ ${typeof T === "function" && /^#\/(onlayn|k\/)/.test(location.hash) ? T("Orqaga") : "Orqaga"}</a>` : ""}
    </div>
  `;
  document.getElementById("hf-theme-btn")?.addEventListener("click", () => {
    temaQoy(temaOl() === "dark" ? "light" : "dark");
    boshQism({ aside, rightHtml, backHref, searchHtml });
  });
  document.getElementById("hf-sound-btn")?.addEventListener("click", () => {
    saqla("topqir-ovoz", !ovozYoqilganmi());
    if (ovozYoqilganmi()) ovoz(720, 0.08);
    boshQism({ aside, rightHtml, backHref, searchHtml });
  });
}

/* ---------- Self-Contained QR Code SVG (Byte Mode, Version 2-4, ECC-L) ---------- */
const QR_GF_EXP = new Uint8Array(512);
const QR_GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    QR_GF_EXP[i] = x;
    QR_GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) QR_GF_EXP[i] = QR_GF_EXP[i - 255];
})();

function qrGfMul(a, b) {
  return a === 0 || b === 0 ? 0 : QR_GF_EXP[QR_GF_LOG[a] + QR_GF_LOG[b]];
}

function qrRsGenPoly(deg) {
  let poly = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= qrGfMul(poly[j], QR_GF_EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function qrRsEncode(data, ecLen) {
  const gen = qrRsGenPoly(ecLen);
  const res = new Uint8Array(data.length + ecLen);
  res.set(data);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) res[i + j] ^= qrGfMul(gen[j], coef);
    }
  }
  return res.slice(data.length);
}

// Versions 1..6 (ECC-L single block): [size, dataBytes, ecBytes, alignPos]
const QR_VERSIONS = [
  null,
  [21, 19, 7, []],
  [25, 34, 10, [6, 18]],
  [29, 55, 15, [6, 22]],
  [33, 80, 20, [6, 26]],
  [37, 108, 26, [6, 30]],
  [41, 136, 36, [6, 34]],
];

function qrMatrix(text) {
  const bytes = new TextEncoder().encode(text);
  let ver = 1;
  while (ver < QR_VERSIONS.length && bytes.length + 2 > QR_VERSIONS[ver][1]) ver++;
  if (ver >= QR_VERSIONS.length) ver = QR_VERSIONS.length - 1;
  const [size, dataCap, ecLen, align] = QR_VERSIONS[ver];

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4); // Byte mode
  pushBits(Math.min(bytes.length, dataCap - 2), 8);
  for (let i = 0; i < Math.min(bytes.length, dataCap - 2); i++) pushBits(bytes[i], 8);
  for (let i = 0; i < 4 && bits.length < dataCap * 8; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const data = new Uint8Array(dataCap);
  for (let i = 0; i < bits.length / 8; i++) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
    data[i] = b;
  }
  let padIdx = bits.length / 8;
  const pads = [0xec, 0x11];
  for (let k = 0; padIdx < dataCap; k++, padIdx++) data[padIdx] = pads[k & 1];

  const ec = qrRsEncode(data, ecLen);
  const all = new Uint8Array(data.length + ec.length);
  all.set(data);
  all.set(ec, data.length);

  const m = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const res = Array.from({ length: size }, () => new Uint8Array(size));

  const placeFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r, cc = c0 + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const on = (r >= 0 && r <= 6 && c >= 0 && c <= 6) &&
          (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        m[rr][cc] = on ? 1 : 0;
        res[rr][cc] = 1;
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  if (align.length) {
    for (const r0 of align) {
      for (const c0 of align) {
        if (res[r0][c0]) continue;
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            const on = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
            m[r0 + r][c0 + c] = on ? 1 : 0;
            res[r0 + r][c0 + c] = 1;
          }
        }
      }
    }
  }

  for (let i = 8; i < size - 8; i++) {
    const bit = i % 2 === 0 ? 1 : 0;
    if (!res[6][i]) { m[6][i] = bit; res[6][i] = 1; }
    if (!res[i][6]) { m[i][6] = bit; res[i][6] = 1; }
  }
  m[size - 8][8] = 1;
  res[size - 8][8] = 1;

  // Format reserved areas
  for (let i = 0; i < 9; i++) {
    if (i !== 6) { res[8][i] = 1; res[i][8] = 1; }
  }
  for (let i = 0; i < 8; i++) {
    res[8][size - 1 - i] = 1;
    res[size - 1 - i][8] = 1;
  }

  // Place data bits (mask 0: (r + c) % 2 === 0)
  let bitIdx = 0;
  const totalBits = all.length * 8;
  let dir = -1;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const r = dir === -1 ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (res[r][c]) continue;
        let v = 0;
        if (bitIdx < totalBits) {
          v = (all[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
          bitIdx++;
        }
        if ((r + c) % 2 === 0) v ^= 1;
        m[r][c] = v;
      }
    }
    dir = -dir;
  }

  // Format string for ECC-L (01) + Mask 0 (000) -> 01000 -> BCH+mask 0x5412 -> 0b111011111000100
  const fmt = 0b111011111000100;
  const coords1 = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]];
  const coords2 = [[size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8], [size - 5, 8], [size - 6, 8], [size - 7, 8], [8, size - 8], [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4], [8, size - 3], [8, size - 2], [8, size - 1]];
  for (let i = 0; i < 15; i++) {
    const bit = (fmt >> (14 - i)) & 1;
    m[coords1[i][0]][coords1[i][1]] = bit;
    m[coords2[i][0]][coords2[i][1]] = bit;
  }
  return m;
}

function qrChiz(elOrId, url, sizePx = 156) {
  const el = typeof elOrId === "string" ? document.getElementById(elOrId) : elOrId;
  if (!el) return;
  const m = qrMatrix(url);
  const n = m.length;
  let rects = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (m[r][c] === 1) rects += `<rect x="${c + 2}" y="${r + 2}" width="1" height="1" fill="#151515"/>`;
    }
  }
  el.innerHTML = `<svg width="${sizePx}" height="${sizePx}" viewBox="0 0 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="QR kod"><rect width="${n + 4}" height="${n + 4}" fill="#ffffff"/>${rects}</svg>`;
}
