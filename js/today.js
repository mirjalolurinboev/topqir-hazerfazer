/* 1:1 HazerFazer Today's Challenges (#/bugun, #/bugun/:id) — Halftone Globe Hub + 12 Playable Daily Challenges */

const BUGUN_KALIT = "topqir-bugun-v2";
const TODAY_GAMES = [
  { id: "davlat", nom: "Davlatni top", bg: "#2f7bff", sym: "🌍" },
  { id: "katta", nom: "Qaysi biri katta?", bg: "#00e676", sym: "⚖️" },
  { id: "bayroq", nom: "Bayroqlar", bg: "#ffc400", sym: "🏳️" },
  { id: "poytaxt", nom: "Poytaxtlar", bg: "#00c2ff", sym: "🏛️" },
  { id: "hisob", nom: "Tez hisob", bg: "#ff3d00", sym: "42" },
  { id: "begona-rang", nom: "Begona rang", bg: "#ff0aa0", sym: "🎨" },
  { id: "eslab-qol", nom: "Eslab qol", bg: "#00c2ff", sym: "🧠" },
  { id: "issiq-sovuq", nom: "Issiq yoki Sovuq", bg: "#ff3d00", sym: "🌡️" },
  { id: "tartib", nom: "Tartibda", bg: "#00e676", sym: "📊" },
  { id: "strelka", nom: "Strelkalar", bg: "#ff2d55", sym: "↗️" },
  { id: "otkir-koz", nom: "Oʻtkir koʻz", bg: "#6a2bd9", sym: "👁️" },
  { id: "gradient", nom: "Gradient", bg: "#ffc400", sym: "🌈" },
];

let selectedOffsetDays = 0;

function dateStrByOffset(offsetDays = 0) {
  const d = new Date(Date.now() - offsetDays * 86400000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tashkent" }).format(d);
}

function getTodayStore(dateStr) {
  const all = ol(BUGUN_KALIT, {});
  return all[dateStr] || {};
}

function saveTodayScore(dateStr, gameId, score, total) {
  const all = ol(BUGUN_KALIT, {});
  all[dateStr] = { ...(all[dateStr] || {}), [gameId]: { score, total } };
  saqla(BUGUN_KALIT, all);
}

function nextMidnightCountdown() {
  const now = new Date();
  const tash = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Tashkent" }));
  const tom = new Date(tash);
  tom.setHours(24, 0, 0, 0);
  const diff = Math.max(0, Math.floor((tom - tash) / 1000));
  const hh = String(Math.floor(diff / 3600)).padStart(2, "0");
  const mm = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
  const ss = String(diff % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function bugunRoyxat() {
  boshQism({ aside: "Bugungi sinovlar", backHref: "#/" });
  const dateStr = dateStrByOffset(selectedOffsetDays);
  const store = getTodayStore(dateStr);

  sahifa(`
    <div class="hf-today-hub">
      <div class="hf-today-globe-bg">${halftoneGlobeSvg()}</div>
      <div class="hf-today-hub-inner">
        <div class="hf-today-date-row">
          <span>${selectedOffsetDays === 0 ? "Bugun" : `${selectedOffsetDays} kun oldin`} · ${dateStr}</span>
          <span class="mono" id="hf-midnight">${nextMidnightCountdown()}</span>
        </div>
        <div class="hf-today-heading-row">
          <h1>Bugungi <span>sinovlar</span></h1>
          <div style="display:flex;gap:6px">
            <button type="button" class="hf-icon-btn" id="td-prev" title="Oldingi kun" style="background:#262420;color:#ece7dd;border-color:#ffffff22">‹</button>
            <button type="button" class="hf-icon-btn" id="td-next" title="Keyingi kun" ${selectedOffsetDays === 0 ? "disabled" : ""} style="background:#262420;color:#ece7dd;border-color:#ffffff22">›</button>
          </div>
        </div>

        <div class="hf-today-grid">
          ${TODAY_GAMES.map((g) => {
            const res = store[g.id];
            return `
              <a class="hf-today-tile" href="#/bugun/${g.id}">
                <div class="hf-today-tile-art" style="background:${g.bg};color:#151515;font-size:34px;font-weight:900">
                  ${g.sym}
                  ${res ? `<span class="hf-today-tile-done">${res.score}/${res.total}</span>` : ""}
                </div>
                <div class="hf-today-tile-foot">
                  <b>${h(g.nom)}</b>
                  <span>${res ? "Natijani koʻrish ›" : "Oʻynash ›"}</span>
                </div>
              </a>`;
          }).join("")}
        </div>

        <a class="hf-today-main-link" href="#/jamoa">
          <span>🏆 Asosiy oʻyin: Jamoa vs jamoa (6 kategoriya, 36 savol)</span>
          <span>→</span>
        </a>
      </div>
    </div>
  `);

  const iv = setInterval(() => {
    const el = document.getElementById("hf-midnight");
    if (el) el.textContent = nextMidnightCountdown();
  }, 1000);
  tozalashniBelgila(() => clearInterval(iv));

  document.getElementById("td-prev").onclick = () => { if (selectedOffsetDays < 7) { selectedOffsetDays++; bugunRoyxat(); } };
  document.getElementById("td-next").onclick = () => { if (selectedOffsetDays > 0) { selectedOffsetDays--; bugunRoyxat(); } };
}

function bugunOyin(id) {
  const g = TODAY_GAMES.find((x) => x.id === id);
  if (!g) { location.hash = "#/bugun"; return; }
  boshQism({ aside: g.nom, backHref: "#/bugun" });

  const dateStr = dateStrByOffset(selectedOffsetDays);
  const rng = mulberry32(hashSeed(`${dateStr}:${id}`));

  if (id === "begona-rang") return playOddColour(dateStr, g, rng);
  if (id === "eslab-qol") return playRemember(dateStr, g, rng);
  if (id === "issiq-sovuq") return playHotCold(dateStr, g, rng);
  if (id === "otkir-koz") return playSharpEye(dateStr, g, rng);
  if (id === "gradient") return playGradient(dateStr, g, rng);
  if (id === "tartib") return playTodayOrdering(dateStr, g, rng);
  if (id === "strelka") return playArrows(dateStr, g, rng);
  return playTodayQuiz(dateStr, g, rng);
}

function todayHeaderHtml(round, total, results, tierLabel = "") {
  const dots = Array.from({ length: total }, (_, i) => {
    const r = results[i];
    const cls = r === true ? "ok" : r === false ? "no" : i === round ? "now" : "";
    return `<div class="hf-seg-dot ${cls}"></div>`;
  }).join("");
  return `
    <div class="hf-challenge-top">
      <span class="mono" style="font-weight:700">${round + 1}/${total}</span>
      <div style="text-align:center">
        ${tierLabel ? `<div style="font-size:11px;color:#aca8a0;margin-bottom:4px;font-weight:800">${h(tierLabel)}</div>` : ""}
        <div class="hf-seg-progress">${dots}</div>
      </div>
      <a class="hf-pill-btn" href="#/bugun" style="background:#262420;color:#ece7dd;border-color:#ffffff22">‹ Orqaga</a>
    </div>`;
}

function todayDoneScreen(dateStr, g, results) {
  const score = results.filter(Boolean).length;
  saveTodayScore(dateStr, g.id, score, results.length);
  ovoz(880, 0.25);
  const grid = results.map((r) => (r ? "🟩" : "🟥")).join("");
  sahifa(`
    <div class="hf-challenge-stage">
      <div class="hf-challenge-body center">
        <div style="font-size:54px">${g.sym}</div>
        <h1 style="margin:0">${h(g.nom)}</h1>
        <div class="mono" style="font-size:48px;font-weight:700;color:var(--color-yellow)">${score} / ${results.length}</div>
        <div style="font-size:24px;letter-spacing:4px">${grid}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:10px">
          <button type="button" class="hf-btn hf-btn-primary" id="td-share" style="background:#ece7dd;color:#151515">Natijani ulashish 📋</button>
          <a class="hf-btn hf-btn-ghost" href="#/bugun" style="background:#262420;color:#ece7dd;border-color:#ffffff22">Barcha sinovlar</a>
        </div>
      </div>
    </div>
  `);
  document.getElementById("td-share").onclick = async () => {
    const txt = `Topqir · ${g.nom} (${dateStr})\n${score}/${results.length} ${grid}`;
    try { await navigator.clipboard.writeText(txt); alertYoz("Natija nusxalandi!"); } catch { alertYoz(txt); }
  };
}

/* 1. ODD COLOUR (1:1 HazerFazer) */
function playOddColour(dateStr, g, rng) {
  const total = 10;
  const results = [];
  let r = 0;
  const next = () => {
    if (r >= total) return todayDoneScreen(dateStr, g, results);
    const tier = r < 4 ? "Oson" : r < 7 ? "Oʻrta" : "Qiyin";
    const size = r < 4 ? 3 : r < 7 ? 4 : 5;
    const hue = Math.floor(rng() * 360);
    const sat = 42 + Math.floor(rng() * 25);
    const lit = 48;
    const delta = r < 4 ? 14 : r < 7 ? 8 : 4.5;
    const oddIdx = Math.floor(rng() * (size * size));
    const base = `hsl(${hue}, ${sat}%, ${lit}%)`;
    const odd = `hsl(${(hue + 8) % 360}, ${sat + 10}%, ${lit + delta}%)`;

    sahifa(`
      <div class="hf-challenge-stage">
        ${todayHeaderHtml(r, total, results, tier)}
        <div class="hf-challenge-body">
          <div class="hf-odd-grid" style="grid-template-columns:repeat(${size},1fr)">
            ${Array.from({ length: size * size }, (_, i) => `<button type="button" class="hf-odd-sq" data-odd="${i}" style="background:${i === oddIdx ? odd : base}"></button>`).join("")}
          </div>
          <p style="color:#aca8a0;font-weight:700">Farqli rangni bosing</p>
        </div>
      </div>
    `);
    ilova.querySelectorAll("[data-odd]").forEach((b) => {
      b.onclick = () => {
        const ok = Number(b.dataset.odd) === oddIdx;
        results.push(ok);
        ovoz(ok ? 780 : 240, 0.12);
        r++;
        next();
      };
    });
  };
  next();
}

/* 2. REMEMBER */
function playRemember(dateStr, g, rng) {
  const total = 6;
  const results = [];
  let r = 0;
  const next = () => {
    if (r >= total) return todayDoneScreen(dateStr, g, results);
    const count = 3 + r;
    const targets = new Set(aralash([...Array(16).keys()], rng).slice(0, count));
    let phase = "show";
    const picked = new Set();
    const draw = () => {
      sahifa(`
        <div class="hf-challenge-stage">
          ${todayHeaderHtml(r, total, results, `${count} ta katak`)}
          <div class="hf-challenge-body">
            <div class="hf-odd-grid" style="grid-template-columns:repeat(4,1fr)">
              ${Array.from({ length: 16 }, (_, i) => {
                const lit = phase === "show" ? targets.has(i) : picked.has(i);
                return `<button type="button" class="hf-odd-sq" data-mem="${i}" style="background:${lit ? "#00c2ff" : "#22201c"}"></button>`;
              }).join("")}
            </div>
            <p style="color:#aca8a0;font-weight:700">${phase === "show" ? "Yongan kataklarni eslab qoling..." : `Eslab qolgan ${count} ta katakni bosing (${picked.size}/${count})`}</p>
          </div>
        </div>`);
      if (phase === "guess") {
        ilova.querySelectorAll("[data-mem]").forEach((b) => {
          b.onclick = () => {
            const idx = Number(b.dataset.mem);
            if (!targets.has(idx)) {
              results.push(false);
              ovoz(220, 0.16);
              r++;
              next();
              return;
            }
            picked.add(idx);
            ovoz(680, 0.06);
            if (picked.size === targets.size) {
              results.push(true);
              r++;
              next();
            } else draw();
          };
        });
      }
    };
    draw();
    setTimeout(() => { phase = "guess"; draw(); }, 1800);
  };
  next();
}

/* 3. HOT OR COLD */
function playHotCold(dateStr, g, rng) {
  const target = 1 + Math.floor(rng() * 100);
  let tries = 0;
  let lastMsg = "1 dan 100 gacha yashirin sonni toping!";
  const draw = (won = false) => {
    sahifa(`
      <div class="hf-challenge-stage">
        <div class="hf-challenge-top"><span class="mono">Urinish: ${tries}/7</span><a class="hf-pill-btn" href="#/bugun" style="background:#262420;color:#ece7dd;border-color:#ffffff22">‹ Orqaga</a></div>
        <div class="hf-challenge-body center">
          <div style="font-size:52px">${won ? "🔥" : "🌡️"}</div>
          <h2>${h(lastMsg)}</h2>
          ${won || tries >= 7
            ? `<button type="button" class="hf-btn hf-btn-primary" id="hc-done" style="background:#ece7dd;color:#151515">Natijani saqlash</button>`
            : `<div style="display:flex;gap:8px;width:100%;max-width:300px">
                 <input type="number" min="1" max="100" class="hf-room-input mono center" id="hc-in" placeholder="1–100" />
                 <button type="button" class="hf-btn hf-btn-primary" id="hc-go" style="background:#ece7dd;color:#151515">→</button>
               </div>`}
        </div>
      </div>`);
    document.getElementById("hc-done")?.addEventListener("click", () => todayDoneScreen(dateStr, g, [won]));
    document.getElementById("hc-go")?.addEventListener("click", () => {
      const v = Number(document.getElementById("hc-in").value);
      if (!v || v < 1 || v > 100) return;
      tries++;
      if (v === target) { lastMsg = `Topdingiz! Son: ${target}`; draw(true); return; }
      const d = Math.abs(v - target);
      const dir = v < target ? "Kattaroq ↑" : "Kichikroq ↓";
      lastMsg = d <= 5 ? `Juda issiq! (${dir})` : d <= 15 ? `Issiq (${dir})` : d <= 30 ? `Iliq (${dir})` : `Sovuq (${dir})`;
      if (tries >= 7) lastMsg = `Urinish tugadi! Son: ${target}`;
      draw(false);
    });
  };
  draw(false);
}

/* 4. SHARP EYE */
function playSharpEye(dateStr, g, rng) {
  const total = 5;
  const results = [];
  let r = 0;
  const pairs = [["O", "Q"], ["B", "8"], ["M", "N"], ["E", "F"], ["C", "G"]];
  const next = () => {
    if (r >= total) return todayDoneScreen(dateStr, g, results);
    const [base, odd] = pairs[r % pairs.length];
    const size = 5;
    const oddIdx = Math.floor(rng() * (size * size));
    sahifa(`
      <div class="hf-challenge-stage">
        ${todayHeaderHtml(r, total, results, "Oʻtkir koʻz")}
        <div class="hf-challenge-body">
          <div class="hf-odd-grid" style="grid-template-columns:repeat(${size},1fr)">
            ${Array.from({ length: size * size }, (_, i) => `<button type="button" class="hf-odd-sq mono" data-se="${i}" style="background:#22201c;color:#ece7dd;font-size:24px;font-weight:700">${i === oddIdx ? odd : base}</button>`).join("")}
          </div>
          <p style="color:#aca8a0">Boshqacha belgini toping</p>
        </div>
      </div>`);
    ilova.querySelectorAll("[data-se]").forEach((b) => {
      b.onclick = () => { results.push(Number(b.dataset.se) === oddIdx); r++; next(); };
    });
  };
  next();
}

/* 5. GRADIENT */
function playGradient(dateStr, g, rng) {
  const hue = Math.floor(rng() * 360);
  const correct = [0, 1, 2, 3, 4];
  let tiles = aralash(correct, rng);
  let picked = null;
  const draw = () => {
    const ok = tiles.every((v, i) => v === correct[i]);
    sahifa(`
      <div class="hf-challenge-stage">
        <div class="hf-challenge-top"><span class="mono">Gradient</span><a class="hf-pill-btn" href="#/bugun" style="background:#262420;color:#ece7dd;border-color:#ffffff22">‹ Orqaga</a></div>
        <div class="hf-challenge-body center">
          <h2>Ochroqdan toʻqroqqa tartiblang</h2>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;width:100%;max-width:420px;height:140px">
            ${tiles.map((v, i) => `<button type="button" data-gr="${i}" style="border-radius:14px;border:${picked === i ? "3px solid #fff" : "0"};background:hsl(${hue},75%,${76 - v * 11}%)"></button>`).join("")}
          </div>
          <button type="button" class="hf-btn hf-btn-primary" id="gr-ok" style="background:#ece7dd;color:#151515">Tekshirish</button>
        </div>
      </div>`);
    ilova.querySelectorAll("[data-gr]").forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.gr);
        if (picked === null) { picked = i; draw(); }
        else { [tiles[picked], tiles[i]] = [tiles[i], tiles[picked]]; picked = null; draw(); }
      };
    });
    document.getElementById("gr-ok").onclick = () => todayDoneScreen(dateStr, g, [ok]);
  };
  draw();
}

/* 6. TODAY ORDERING */
function playTodayOrdering(dateStr, g, rng) {
  const sample = aralash(DAVLATLAR, rng).slice(0, 4);
  const sorted = [...sample].sort((a, b) => a[1] - b[1]).map((d) => d[0]);
  let list = aralash(sorted, rng);
  const draw = () => {
    sahifa(`
      <div class="hf-challenge-stage">
        <div class="hf-challenge-top"><span>Tartibda</span><a class="hf-pill-btn" href="#/bugun" style="background:#262420;color:#ece7dd;border-color:#ffffff22">‹ Orqaga</a></div>
        <div class="hf-challenge-body">
          <h2>Maydoni kichigidan kattasiga joylang</h2>
          <div style="width:100%;display:grid;gap:8px">
            ${list.map((name, i) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:12px;background:#22201c">
                <b>${i + 1}. ${h(name)}</b>
                <div style="display:flex;gap:6px">
                  <button type="button" class="hf-adj-btn" data-om="${i}:-1" ${i === 0 ? "disabled" : ""}>↑</button>
                  <button type="button" class="hf-adj-btn" data-om="${i}:1" ${i === list.length - 1 ? "disabled" : ""}>↓</button>
                </div>
              </div>`).join("")}
          </div>
          <button type="button" class="hf-btn hf-btn-primary" id="to-ok" style="background:#ece7dd;color:#151515">Tekshirish</button>
        </div>
      </div>`);
    ilova.querySelectorAll("[data-om]").forEach((b) => {
      b.onclick = () => {
        const [i, d] = b.dataset.om.split(":").map(Number);
        [list[i], list[i + d]] = [list[i + d], list[i]];
        draw();
      };
    });
    document.getElementById("to-ok").onclick = () => todayDoneScreen(dateStr, g, [list.every((v, i) => v === sorted[i])]);
  };
  draw();
}

/* 7. ARROWS */
function playArrows(dateStr, g, rng) {
  const total = 5;
  const results = [];
  let r = 0;
  const dirs = ["⬆️", "➡️", "⬇️", "⬅️"];
  const next = () => {
    if (r >= total) return todayDoneScreen(dateStr, g, results);
    const seq = Array.from({ length: 4 + r }, () => Math.floor(rng() * 4));
    const idx = Math.floor(rng() * seq.length);
    sahifa(`
      <div class="hf-challenge-stage">
        ${todayHeaderHtml(r, total, results, "Strelkalar")}
        <div class="hf-challenge-body center">
          <div style="font-size:32px;letter-spacing:6px">${seq.map((d) => dirs[d]).join(" ")}</div>
          <p style="color:#aca8a0">${idx + 1}-chi strelka qayerga qaragan?</p>
          <div style="display:flex;gap:10px">
            ${dirs.map((d, di) => `<button type="button" class="hf-btn hf-btn-ghost" data-ad="${di}" style="font-size:24px;background:#22201c;border-color:#ffffff22">${d}</button>`).join("")}
          </div>
        </div>
      </div>`);
    ilova.querySelectorAll("[data-ad]").forEach((b) => {
      b.onclick = () => { results.push(Number(b.dataset.ad) === seq[idx]); r++; next(); };
    });
  };
  next();
}

/* 8. QUIZ-BASED DAILY CHALLENGES (davlat, katta, bayroq, poytaxt, hisob) */
function playTodayQuiz(dateStr, g, rng) {
  const total = 5;
  const results = [];
  const fallbackFlags = [
    { code: "uz", name: "Oʻzbekiston", bad: ["Qozogʻiston", "Qirgʻiziston", "Ozarbayjon"] },
    { code: "tr", name: "Turkiya", bad: ["Tunis", "Ozarbayjon", "Pokiston"] },
    { code: "jp", name: "Yaponiya", bad: ["Janubiy Koreya", "Bangladesh", "Palau"] },
    { code: "fr", name: "Fransiya", bad: ["Niderlandiya", "Italiya", "Rossiya"] },
    { code: "br", name: "Braziliya", bad: ["Argentina", "Kolumbiya", "Portugaliya"] },
  ];
  const flagPool = aralash(Array.isArray(window.ALL_FLAGS) && window.ALL_FLAGS.length >= 20 ? window.ALL_FLAGS : fallbackFlags, rng);

  let flagIdx = 0;
  const questions = Array.from({ length: total }, () => {
    if (g.id === "katta") {
      const [a, b] = aralash(DAVLATLAR, rng).slice(0, 2);
      return { q: "Qaysi davlatning maydoni kattaroq?", opts: [a[0], b[0]], ans: a[1] > b[1] ? a[0] : b[0] };
    }
    if (g.id === "bayroq") {
      const f = flagPool[flagIdx % flagPool.length];
      flagIdx++;
      return { q: "Bu qaysi davlat bayrogʻi?", media: flagSvg(f.code), opts: aralash([f.name, ...f.bad], rng), ans: f.name };
    }
    if (g.id === "hisob") {
      const a = 12 + Math.floor(rng() * 40);
      const b = 5 + Math.floor(rng() * 25);
      const ans = a * b;
      return { q: `${a} × ${b} = ?`, opts: aralash([String(ans), String(ans + 10), String(ans - 10), String(ans + b)], rng), ans: String(ans) };
    }
    const pool = aralash(DAVLATLAR, rng).slice(0, 4);
    if (g.id === "davlat") {
      return { q: `${pool[0][2]} qaysi davlatning poytaxti?`, opts: aralash(pool.map((d) => d[0]), rng), ans: pool[0][0] };
    }
    return { q: `${pool[0][0]}ning poytaxti qaysi shahar?`, opts: aralash(pool.map((d) => d[2]), rng), ans: pool[0][2] };
  });

  let r = 0;
  const next = () => {
    if (r >= total) return todayDoneScreen(dateStr, g, results);
    const cur = questions[r];
    sahifa(`
      <div class="hf-challenge-stage">
        ${todayHeaderHtml(r, total, results, g.nom)}
        <div class="hf-challenge-body center">
          ${cur.media ? `<div>${cur.media}</div>` : ""}
          <h2 style="margin:0">${h(cur.q)}</h2>
          <div class="hf-opt-grid" style="width:100%">
            ${cur.opts.map((o) => `<button type="button" class="hf-opt-btn" data-tq="${h(o)}">${h(o)}</button>`).join("")}
          </div>
        </div>
      </div>`);
    ilova.querySelectorAll("[data-tq]").forEach((b) => {
      b.onclick = () => {
        const ok = b.dataset.tq === cur.ans;
        results.push(ok);
        ovoz(ok ? 780 : 240, 0.12);
        r++;
        next();
      };
    });
  };
  next();
}
