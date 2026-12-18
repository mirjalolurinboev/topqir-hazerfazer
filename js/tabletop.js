/* X-O & Tabletop Games UI, Team/1v1 Modes, Bot & Online Realtime (#/stol, #/stol/:id, #/st/:kod) */

const STOL_CFG_KEY = "topqir-stol-cfg-v1";
const STOL_MIN_BOT_MS = 430;
const STOL_CHAIN_WAVE_MS = 165;
const STOL_MEM_FLIP_MS = 880;

let stolCtx = null;
let stolRunToken = 0;

function stolGameMeta(id) {
  return STOL_GAMES.find((g) => g.id === id) || STOL_GAMES[0];
}

function stolDefaultCfg() {
  const savedName = (typeof ol === "function" ? ol("topqir-onlayn-ism", "") : "") || "";
  const defTeams = typeof DEFAULT_TEAM_NAMES !== "undefined"
    ? DEFAULT_TEAM_NAMES.slice(0, 3)
    : ["Toshkent Arslonlari", "Samarqand Lochinlari", "Buxoro Burgutlari"];
  return {
    playStyle: "yakka", // "yakka" | "jamoa"
    playerCount: 2,     // 2 | 3
    playMode: "local",  // "local" | "online"
    timerSec: 0,        // 0 | 15 | 30
    namesYakka: [savedName || "1-oʻyinchi", "2-oʻyinchi", "3-oʻyinchi"],
    namesJamoa: defTeams,
    bots: [false, false, false],
    variants: {
      xo: "classic",
      tortqator: "standard",
      kataklar: "medium",
      sos: "5x5",
      zanjir: "6x6",
      xotira: "4x4",
    },
  };
}

let stolCfg = (() => {
  const def = stolDefaultCfg();
  const saved = typeof ol === "function" ? ol(STOL_CFG_KEY, null) : null;
  if (!saved) return def;
  return {
    ...def,
    ...saved,
    playerCount: saved.playerCount === 3 ? 3 : 2,
    playStyle: saved.playStyle === "jamoa" ? "jamoa" : "yakka",
    playMode: saved.playMode === "online" ? "online" : "local",
    namesYakka: Array.from({ length: 3 }, (_, i) => saved.namesYakka?.[i] || def.namesYakka[i]),
    namesJamoa: Array.from({ length: 3 }, (_, i) => saved.namesJamoa?.[i] || def.namesJamoa[i]),
    bots: [false, Boolean(saved.bots?.[1]), Boolean(saved.bots?.[2])],
    variants: { ...def.variants, ...(saved.variants || {}) },
  };
})();

function saveStolCfg() {
  if (typeof saqla === "function") saqla(STOL_CFG_KEY, stolCfg);
}

function stolTimersTozala(ctx) {
  if (!ctx) return;
  if (ctx.turnIv) { clearInterval(ctx.turnIv); ctx.turnIv = null; }
  if (ctx.botTimer) { clearTimeout(ctx.botTimer); ctx.botTimer = null; }
  if (ctx.resolveTimer) { clearTimeout(ctx.resolveTimer); ctx.resolveTimer = null; }
  if (Array.isArray(ctx.waveTimers)) {
    ctx.waveTimers.forEach((t) => clearTimeout(t));
    ctx.waveTimers = [];
  }
}

function stolChiq() {
  stolRunToken++;
  if (!stolCtx) return;
  const old = stolCtx;
  stolCtx = null;
  stolTimersTozala(old);
  try { old.kanal?.yop(); } catch {}
}

function stolVariantLabel(v, playerCount) {
  if (playerCount === 3 && v.nom3) return v.nom3;
  if (playerCount === 2 && v.nom2) return v.nom2;
  return v.nom;
}

function stolCleanName(raw) {
  return Array.from(String(raw || "").replace(/\s+/g, " ").trim()).slice(0, 20).join("").trim();
}

function stolSeatNames() {
  const src = stolCfg.playStyle === "jamoa" ? stolCfg.namesJamoa : stolCfg.namesYakka;
  return Array.from({ length: stolCfg.playerCount }, (_, i) => {
    const clean = stolCleanName(src[i]);
    if (clean) return clean;
    return stolCfg.playStyle === "jamoa" ? `${i + 1}-jamoa` : `${i + 1}-oʻyinchi`;
  });
}

function stolPickRandomTeamName(idx) {
  const poolSource = typeof JAMOA_NOMLARI !== "undefined"
    ? JAMOA_NOMLARI
    : ["Toshkent Arslonlari", "Samarqand Lochinlari", "Buxoro Burgutlari", "Xorazm Sherlari", "Fargʻona Yulduzlari", "Andijon Qoplonlari"];
  const curList = stolCfg.playStyle === "jamoa" ? stolCfg.namesJamoa : stolCfg.namesYakka;
  const taken = new Set(curList.filter((_, i) => i !== idx));
  const pool = poolSource.filter((n) => !taken.has(n));
  return tanla(pool.length ? pool : poolSource);
}

/* =========================================================
   HUB: #/stol
   ========================================================= */
function stolRoyxat() {
  stolChiq();
  boshQism({ aside: "X-O va Stol oʻyinlari", backHref: "#/" });

  sahifa(`
    <div class="st-hub">
      <div class="st-hub-hero">
        <div>
          <h1>X-O va Stol oʻyinlari</h1>
          <p>2 yoki 3 kishi · Birga-bir yoki Jamoaviy · Bitta ekranda, Bot bilan yoki Onlayn xonada</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="st-join-code">🔑 Xona kodi bilan kirish</button>
          <a class="hf-btn hf-btn-primary hf-btn-sm" href="#/stol/xo">✕○ X-Nolikni boshlash →</a>
        </div>
      </div>

      <div class="st-grid">
        ${STOL_GAMES.map((g) => `
          <button type="button" class="st-card" style="--card-accent:${g.color}" data-st-game="${g.id}">
            <div class="st-card-art">${stolGameArtSvg(g.id)}</div>
            <div class="st-card-body">
              <div class="st-card-top">
                <h2>${h(g.nom)}</h2>
                <span class="st-badge">2–3 kishi</span>
              </div>
              <p class="st-card-desc">${h(g.desc)}</p>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:4px;font-size:12px;font-weight:800;color:var(--text-muted)">
                <span>${h(g.qisqa)}</span>
                <span style="color:${g.color}">Oʻynash →</span>
              </div>
            </div>
          </button>`).join("")}
      </div>
    </div>
  `);

  ilova.querySelectorAll("[data-st-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ovoz(640, 0.06);
      location.hash = `#/stol/${btn.dataset.stGame}`;
    });
  });

  document.getElementById("st-join-code")?.addEventListener("click", () => {
    if (typeof roomCodeDialog === "function") {
      roomCodeDialog("stol");
    }
  });
}

/* =========================================================
   GAME SETUP SCREEN: #/stol/:id
   ========================================================= */
function stolOyinSahifa(rawId) {
  stolChiq();
  const meta = STOL_GAMES.find((g) => g.id === rawId) || STOL_GAMES[0];
  const gameId = meta.id;
  const variant = stolCfg.variants[gameId] || meta.variants[0].id;
  boshQism({ aside: meta.nom, backHref: "#/stol" });

  const renderSetup = () => {
    const curVar = stolCfg.variants[gameId] || meta.variants[0].id;
    const isTeam = stolCfg.playStyle === "jamoa";
    const isOnline = stolCfg.playMode === "online";
    const names = isTeam ? stolCfg.namesJamoa : stolCfg.namesYakka;

    sahifa(`
      <div class="st-stage">
        <div class="st-game-pills" role="navigation" aria-label="Oʻyinlar">
          ${STOL_GAMES.map((g) => `
            <a class="st-pill-tab ${g.id === gameId ? "active" : ""}" href="#/stol/${g.id}">
              <span>${h(g.nom)}</span>
            </a>`).join("")}
        </div>

        <div class="st-setup-card">
          <div style="display:flex;flex-direction:column;gap:16px">
            <div>
              <span class="st-label">1. FORMAT</span>
              <div class="st-seg st-seg-2">
                <button type="button" class="${!isTeam ? "active" : ""}" data-style="yakka">⚔️ Birga-bir (Yakka)</button>
                <button type="button" class="${isTeam ? "active" : ""}" data-style="jamoa">🛡️ Jamoaviy</button>
              </div>
            </div>

            <div class="st-setup-pair">
              <div>
                <span class="st-label">2. ISHTIROKCHILAR</span>
                <div class="st-seg st-seg-2">
                  <button type="button" class="${stolCfg.playerCount === 2 ? "active" : ""}" data-pcount="2">2 ${isTeam ? "jamoa" : "kishi"}</button>
                  <button type="button" class="${stolCfg.playerCount === 3 ? "active" : ""}" data-pcount="3">3 ${isTeam ? "jamoa" : "kishi"}</button>
                </div>
              </div>
              <div>
                <span class="st-label">3. QAYERDA OʻYNALADI</span>
                <div class="st-seg st-seg-2">
                  <button type="button" class="${!isOnline ? "active" : ""}" data-pmode="local">📱 Bitta ekran</button>
                  <button type="button" class="${isOnline ? "active" : ""}" data-pmode="online">🌐 Onlayn</button>
                </div>
              </div>
            </div>

            <div>
              <span class="st-label">4. REJIM VA TAXTA</span>
              <div class="st-seg" style="grid-template-columns:repeat(${meta.variants.length}, minmax(0, 1fr))">
                ${meta.variants.map((v) => `
                  <button type="button" class="${curVar === v.id ? "active" : ""}" data-var="${v.id}">
                    ${h(stolVariantLabel(v, stolCfg.playerCount))}
                  </button>`).join("")}
              </div>
            </div>

            <div>
              <span class="st-label">5. HAR YURISH VAQTI</span>
              <div class="st-seg st-seg-4">
                ${[0, 15, 30, 45].map((sec) => `
                  <button type="button" class="${stolCfg.timerSec === sec ? "active" : ""}" data-tsec="${sec}">
                    ${sec === 0 ? "Vaqtsiz" : `${sec} sek`}
                  </button>`).join("")}
              </div>
            </div>

            <div>
              <span class="st-label">6. ${isTeam ? "JAMOA NOMLARI" : "OʻYINCHI NOMLARI"}</span>
              <div class="st-seats-list">
                ${Array.from({ length: stolCfg.playerCount }, (_, i) => {
                  const seat = STOL_SEATS[i];
                  const isBot = !isOnline && i > 0 && stolCfg.bots[i];
                  if (isOnline && i > 0) {
                    return `
                      <div class="st-seat-row" style="--seat-rgb:${seat.rgb};opacity:0.78">
                        <div class="st-seat-icon">${stolMarkSvg(i)}</div>
                        <div style="flex:1;font-weight:800;font-size:14px;color:var(--text-secondary)">${i + 1}-${isTeam ? "jamoa" : "oʻyinchi"} · Xona kodi bilan ulanadi</div>
                        <span class="st-badge">${h(seat.nom)}</span>
                      </div>`;
                  }
                  return `
                    <div class="st-seat-row" style="--seat-rgb:${seat.rgb}">
                      <div class="st-seat-icon">${stolMarkSvg(i)}</div>
                      <input class="st-seat-input" id="st-name-${i}" maxlength="20" value="${h(names[i])}" placeholder="${i + 1}-${isTeam ? "jamoa" : "oʻyinchi"}" />
                      ${isTeam ? `<button type="button" class="st-seat-mini-btn" data-rand="${i}" title="Tasodifiy nom">🎲</button>` : ""}
                      ${!isOnline && i > 0 ? `<button type="button" class="st-seat-mini-btn ${isBot ? "bot" : ""}" data-bot="${i}">${isBot ? "🤖 Bot" : "👤 Odam"}</button>` : ""}
                    </div>`;
                }).join("")}
              </div>
            </div>
          </div>

          <div class="st-preview-box">
            <div class="st-preview-art">${stolGameArtSvg(gameId)}</div>
            <h2 style="margin:0;font-size:22px;font-weight:900">${h(meta.nom)}</h2>
            <p style="margin:0;color:#aca8a0;font-size:14px;line-height:1.5">${h(meta.qoida)}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${Array.from({ length: stolCfg.playerCount }, (_, i) => `
                <span class="st-badge" style="background:rgb(${STOL_SEATS[i].rgb} / 0.18);color:${STOL_SEATS[i].color};border:1px solid rgb(${STOL_SEATS[i].rgb} / 0.35)">
                  ${STOL_SEATS[i].sym} · ${STOL_SEATS[i].nom}
                </span>`).join("")}
            </div>
            <button type="button" class="hf-btn hf-btn-lg hf-btn-block" id="st-start-btn" style="background:#ece7dd;color:#151515;margin-top:4px">
              ${isOnline ? "🌐 Onlayn xona ochish →" : "Oʻyinni boshlash ▶"}
            </button>
          </div>
        </div>
      </div>
    `);

    ilova.querySelectorAll("[data-style]").forEach((b) => {
      b.addEventListener("click", () => {
        stolCfg.playStyle = b.dataset.style;
        saveStolCfg();
        ovoz(620, 0.05);
        renderSetup();
      });
    });

    ilova.querySelectorAll("[data-pcount]").forEach((b) => {
      b.addEventListener("click", () => {
        stolCfg.playerCount = Number(b.dataset.pcount) === 3 ? 3 : 2;
        saveStolCfg();
        ovoz(640, 0.05);
        renderSetup();
      });
    });

    ilova.querySelectorAll("[data-pmode]").forEach((b) => {
      b.addEventListener("click", () => {
        stolCfg.playMode = b.dataset.pmode;
        saveStolCfg();
        ovoz(660, 0.05);
        renderSetup();
      });
    });

    ilova.querySelectorAll("[data-var]").forEach((b) => {
      b.addEventListener("click", () => {
        stolCfg.variants[gameId] = b.dataset.var;
        saveStolCfg();
        ovoz(680, 0.05);
        renderSetup();
      });
    });

    ilova.querySelectorAll("[data-tsec]").forEach((b) => {
      b.addEventListener("click", () => {
        stolCfg.timerSec = Number(b.dataset.tsec) || 0;
        saveStolCfg();
        ovoz(600, 0.05);
        renderSetup();
      });
    });

    for (let i = 0; i < stolCfg.playerCount; i++) {
      const inp = document.getElementById(`st-name-${i}`);
      inp?.addEventListener("input", () => {
        if (stolCfg.playStyle === "jamoa") stolCfg.namesJamoa[i] = inp.value;
        else stolCfg.namesYakka[i] = inp.value;
        saveStolCfg();
      });
    }

    ilova.querySelectorAll("[data-rand]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.rand);
        const pick = stolPickRandomTeamName(idx);
        stolCfg.namesJamoa[idx] = pick;
        const inp = document.getElementById(`st-name-${idx}`);
        if (inp) inp.value = pick;
        saveStolCfg();
        ovoz(580, 0.06);
      });
    });

    ilova.querySelectorAll("[data-bot]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.bot);
        stolCfg.bots[idx] = !stolCfg.bots[idx];
        if (stolCfg.bots[idx]) {
          const targetArr = stolCfg.playStyle === "jamoa" ? stolCfg.namesJamoa : stolCfg.namesYakka;
          if (/oʻyinchi$/.test(targetArr[idx])) targetArr[idx] = `Bot-${idx}`;
        }
        saveStolCfg();
        ovoz(700, 0.06);
        renderSetup();
      });
    });

    document.getElementById("st-start-btn")?.addEventListener("click", () => {
      const seatNames = stolSeatNames();
      if (stolCfg.playStyle === "yakka" && seatNames[0] && seatNames[0] !== "1-oʻyinchi") {
        saqla("topqir-onlayn-ism", stolCleanName(seatNames[0]) || seatNames[0]);
      }
      const chosenVariant = stolCfg.variants[gameId] || meta.variants[0].id;
      if (stolCfg.playMode === "online") {
        stolOnlineHostStart({
          gameId,
          variant: chosenVariant,
          playStyle: stolCfg.playStyle,
          playerCount: stolCfg.playerCount,
          timerSec: stolCfg.timerSec,
          hostName: stolCleanName(seatNames[0]) || seatNames[0],
        });
      } else {
        stolLocalStart({
          gameId,
          variant: chosenVariant,
          playStyle: stolCfg.playStyle,
          playerCount: stolCfg.playerCount,
          timerSec: stolCfg.timerSec,
          names: seatNames,
          bots: stolCfg.bots.slice(0, stolCfg.playerCount),
        });
      }
    });
  };

  renderSetup(variant);
}

/* =========================================================
   LOCAL PLAY ENGINE (#/stol/:id active)
   ========================================================= */
function stolLocalStart({ gameId, variant, playStyle, playerCount, timerSec, names, bots }) {
  stolChiq();
  tozalashniBelgila(stolChiq);

  const meta = stolGameMeta(gameId);
  const engine = STOL_ENGINES[gameId];
  const players = Array.from({ length: playerCount }, (_, i) => ({
    idx: i,
    id: `local-${i}`,
    nom: names[i],
    isBot: Boolean(bots[i]),
  }));

  const myRun = ++stolRunToken;
  const ctx = {
    mode: "local",
    gameId,
    variant,
    playStyle,
    playerCount,
    timerSec,
    players,
    roundNum: 1,
    seriesScores: Array(playerCount).fill(0),
    sosLetter: "S",
    state: engine.createState({ playerCount, variant, startTurn: 0 }),
    chainFrame: null,
    isAnimating: false,
    turnIv: null,
    botTimer: null,
    resolveTimer: null,
    waveTimers: [],
    deadlineAt: 0,
  };
  stolCtx = ctx;
  boshQism({ aside: meta.nom, backHref: `#/stol/${gameId}` });

  const scheduleTurnTimer = () => {
    if (ctx.turnIv) { clearInterval(ctx.turnIv); ctx.turnIv = null; }
    if (!ctx.timerSec || ctx.state.status !== "playing" || ctx.isAnimating || ctx.state.resolving) return;
    ctx.deadlineAt = Date.now() + ctx.timerSec * 1000;
    const tick = () => {
      if (stolCtx !== ctx || stolRunToken !== myRun || ctx.state.status !== "playing") {
        clearInterval(ctx.turnIv);
        ctx.turnIv = null;
        return;
      }
      const leftMs = Math.max(0, ctx.deadlineAt - Date.now());
      const pct = (leftMs / (ctx.timerSec * 1000)) * 100;
      const fillEl = document.getElementById("st-timer-fill");
      const txtEl = document.getElementById("st-timer-txt");
      if (fillEl) {
        fillEl.style.width = `${pct.toFixed(1)}%`;
        fillEl.style.background = leftMs <= 4000 ? "var(--color-rose)" : "var(--color-yellow)";
      }
      if (txtEl) txtEl.textContent = `${Math.ceil(leftMs / 1000)}s`;
      if (leftMs <= 0) {
        clearInterval(ctx.turnIv);
        ctx.turnIv = null;
        ovoz(240, 0.14);
        alertYoz(`⏱ Vaqt tugadi! Navbat ${ctx.players[(ctx.state.turn + 1) % ctx.playerCount].nom}ga oʻtdi`);
        ctx.state = {
          ...ctx.state,
          open: ctx.gameId === "xotira" ? [] : ctx.state.open,
          resolving: false,
          turn: (ctx.state.turn + 1) % ctx.playerCount,
        };
        renderLocalBoard();
      }
    };
    ctx.turnIv = setInterval(tick, 120);
  };

  const applyLocalMove = (move) => {
    if (stolCtx !== ctx || stolRunToken !== myRun || ctx.isAnimating) return;
    const res = engine.applyMove(ctx.state, move);
    if (!res.ok) {
      if (res.error) alertYoz(res.error);
      return;
    }

    if (ctx.turnIv) { clearInterval(ctx.turnIv); ctx.turnIv = null; }
    if (ctx.botTimer) { clearTimeout(ctx.botTimer); ctx.botTimer = null; }

    // Play feedback tone
    if (res.state.status === "win") ovoz(880, 0.25);
    else if (res.state.status === "draw") ovoz(440, 0.2);
    else if (res.matchedPair || res.state.extraTurn) ovoz(780, 0.12);
    else ovoz(520 + ctx.state.turn * 90, 0.06);

    // Chain Reaction wave animation
    if (ctx.gameId === "zanjir" && Array.isArray(res.waves) && res.waves.length > 1) {
      ctx.isAnimating = true;
      ctx.state = res.state;
      res.waves.forEach((w, idx) => {
        const t = setTimeout(() => {
          if (stolCtx !== ctx || stolRunToken !== myRun) return;
          if (idx < res.waves.length - 1) {
            ctx.chainFrame = w;
            if (w.exploded.length) ovoz(320 + idx * 45, 0.07, "triangle", 0.07);
            renderLocalBoard();
          } else {
            ctx.chainFrame = null;
            ctx.isAnimating = false;
            finishTurnCycle();
          }
        }, idx * STOL_CHAIN_WAVE_MS);
        ctx.waveTimers.push(t);
      });
      return;
    }

    ctx.state = res.state;

    // Memory card mismatch reveal pause
    if (ctx.gameId === "xotira" && res.mismatch) {
      renderLocalBoard();
      ctx.resolveTimer = setTimeout(() => {
        if (stolCtx !== ctx || stolRunToken !== myRun) return;
        ctx.state = engine.resolveMismatch(ctx.state);
        renderLocalBoard();
      }, STOL_MEM_FLIP_MS);
      return;
    }

    finishTurnCycle();
  };

  const finishTurnCycle = () => {
    if (ctx.state.status === "win" && ctx.state.winner >= 0) {
      ctx.seriesScores[ctx.state.winner] += 1;
    }
    renderLocalBoard();
  };

  const renderLocalBoard = () => {
    if (stolCtx !== ctx || stolRunToken !== myRun) return;
    if (ctx.botTimer) { clearTimeout(ctx.botTimer); ctx.botTimer = null; }

    const activePlayer = ctx.players[ctx.state.turn];
    const canInteract =
      ctx.state.status === "playing" &&
      !ctx.isAnimating &&
      !ctx.state.resolving &&
      !activePlayer?.isBot;

    renderStolPlayScreen(ctx, {
      mySeat: -1,
      canInteract,
      onMove: applyLocalMove,
      onSelectSosLetter: (ltr) => { ctx.sosLetter = ltr; renderLocalBoard(); },
      onNewRound: () => {
        stolTimersTozala(ctx);
        ctx.roundNum += 1;
        ctx.chainFrame = null;
        ctx.isAnimating = false;
        ctx.state = engine.createState({
          playerCount: ctx.playerCount,
          variant: ctx.variant,
          startTurn: (ctx.roundNum - 1) % ctx.playerCount,
        });
        renderLocalBoard();
      },
      onBackSetup: () => {
        const target = `#/stol/${ctx.gameId}`;
        if (location.hash === target) yonaltir();
        else location.hash = target;
      },
    });

    scheduleTurnTimer();

    if (ctx.state.status === "playing" && !ctx.isAnimating && !ctx.state.resolving && activePlayer?.isBot) {
      ctx.botTimer = setTimeout(() => {
        if (stolCtx !== ctx || stolRunToken !== myRun) return;
        const mv = engine.aiMove(ctx.state);
        if (mv !== null && mv !== undefined) applyLocalMove(mv);
      }, STOL_MIN_BOT_MS);
    }
  };

  renderLocalBoard();
}

/* =========================================================
   ONLINE REALTIME MULTIPLAYER (#/st/XXXX & Host Lobby)
   ========================================================= */
async function stolOnlineHostStart({ gameId, variant, playStyle, playerCount, timerSec, hostName }) {
  stolChiq();
  tozalashniBelgila(stolChiq);

  const meta = stolGameMeta(gameId);
  const engine = STOL_ENGINES[gameId];
  const myId = menIdsi();
  const kod = yangiKod();
  const myRun = ++stolRunToken;

  const ctx = {
    mode: "online",
    role: "host",
    kod,
    myId,
    gameId,
    variant,
    playStyle,
    playerCount,
    timerSec,
    phase: "lobby", // "lobby" | "playing"
    seats: [{ id: myId, ism: hostName || "1-oʻyinchi", isBot: false }],
    roundNum: 1,
    seriesScores: Array(playerCount).fill(0),
    sosLetter: "S",
    state: null,
    chainFrame: null,
    isAnimating: false,
    deadlineAt: 0,
    turnIv: null,
    botTimer: null,
    resolveTimer: null,
    waveTimers: [],
    kanal: null,
  };
  stolCtx = ctx;
  boshQism({ aside: `${meta.nom} · Xona ${kod}`, backHref: `#/stol/${gameId}` });
  sahifa(`<div class="hf-room-stage"><div class="hf-room-card center"><h2>Onlayn xona ochilmoqda...</h2></div></div>`);

  const buildSnap = (waves = null) => ({
    gameId: ctx.gameId,
    variant: ctx.variant,
    playStyle: ctx.playStyle,
    playerCount: ctx.playerCount,
    timerSec: ctx.timerSec,
    phase: ctx.phase,
    roundNum: ctx.roundNum,
    seriesScores: ctx.seriesScores,
    seats: ctx.seats,
    state: ctx.state,
    deadlineAt: ctx.deadlineAt,
    waves,
  });

  const broadcastSnap = (waves = null) => {
    try { ctx.kanal?.yubor({ tur: "stol-holat", snap: buildSnap(waves) }); } catch {}
  };

  const scheduleHostTurnTimer = () => {
    if (ctx.turnIv) { clearInterval(ctx.turnIv); ctx.turnIv = null; }
    if (!ctx.timerSec || ctx.phase !== "playing" || !ctx.state || ctx.state.status !== "playing" || ctx.isAnimating || ctx.state.resolving) return;
    ctx.deadlineAt = Date.now() + ctx.timerSec * 1000;
    ctx.turnIv = setInterval(() => {
      if (stolCtx !== ctx || stolRunToken !== myRun || ctx.state?.status !== "playing") {
        clearInterval(ctx.turnIv);
        ctx.turnIv = null;
        return;
      }
      const leftMs = Math.max(0, ctx.deadlineAt - Date.now());
      const fillEl = document.getElementById("st-timer-fill");
      const txtEl = document.getElementById("st-timer-txt");
      if (fillEl) {
        fillEl.style.width = `${((leftMs / (ctx.timerSec * 1000)) * 100).toFixed(1)}%`;
        fillEl.style.background = leftMs <= 4000 ? "var(--color-rose)" : "var(--color-yellow)";
      }
      if (txtEl) txtEl.textContent = `${Math.ceil(leftMs / 1000)}s`;
      if (leftMs <= 0) {
        clearInterval(ctx.turnIv);
        ctx.turnIv = null;
        ctx.state = {
          ...ctx.state,
          open: ctx.gameId === "xotira" ? [] : ctx.state.open,
          resolving: false,
          turn: (ctx.state.turn + 1) % ctx.playerCount,
        };
        ctx.deadlineAt = ctx.timerSec ? Date.now() + ctx.timerSec * 1000 : 0;
        broadcastSnap();
        renderOnlineHostView();
      }
    }, 150);
  };

  const handleHostMove = (fromId, move) => {
    if (stolCtx !== ctx || stolRunToken !== myRun || ctx.phase !== "playing" || !ctx.state || ctx.isAnimating) return;
    const curSeat = ctx.seats[ctx.state.turn];
    if (!curSeat) return;
    if (!curSeat.isBot && curSeat.id !== fromId) return;
    if (curSeat.isBot && fromId !== "BOT") return;

    const res = engine.applyMove(ctx.state, move);
    if (!res.ok) return;

    if (ctx.turnIv) { clearInterval(ctx.turnIv); ctx.turnIv = null; }
    if (ctx.botTimer) { clearTimeout(ctx.botTimer); ctx.botTimer = null; }

    ctx.state = res.state;
    if (ctx.state.status === "win" && ctx.state.winner >= 0) {
      ctx.seriesScores[ctx.state.winner] += 1;
    }
    ctx.deadlineAt = ctx.timerSec && ctx.state.status === "playing" && !ctx.state.resolving
      ? Date.now() + ctx.timerSec * 1000
      : 0;

    broadcastSnap(res.waves || null);

    if (ctx.gameId === "zanjir" && Array.isArray(res.waves) && res.waves.length > 1) {
      ctx.isAnimating = true;
      res.waves.forEach((w, idx) => {
        const t = setTimeout(() => {
          if (stolCtx !== ctx || stolRunToken !== myRun) return;
          if (idx < res.waves.length - 1) {
            ctx.chainFrame = w;
            renderOnlineHostView();
          } else {
            ctx.chainFrame = null;
            ctx.isAnimating = false;
            renderOnlineHostView();
          }
        }, idx * STOL_CHAIN_WAVE_MS);
        ctx.waveTimers.push(t);
      });
      return;
    }

    if (ctx.gameId === "xotira" && res.mismatch) {
      renderOnlineHostView();
      ctx.resolveTimer = setTimeout(() => {
        if (stolCtx !== ctx || stolRunToken !== myRun) return;
        ctx.state = engine.resolveMismatch(ctx.state);
        ctx.deadlineAt = ctx.timerSec ? Date.now() + ctx.timerSec * 1000 : 0;
        broadcastSnap();
        renderOnlineHostView();
      }, STOL_MEM_FLIP_MS);
      return;
    }

    renderOnlineHostView();
  };

  const renderOnlineHostView = () => {
    if (stolCtx !== ctx || stolRunToken !== myRun) return;
    if (ctx.phase === "lobby") {
      renderStolLobbyHost(ctx, {
        onStart: (fillWithBot) => {
          while (ctx.seats.length < ctx.playerCount && fillWithBot) {
            const i = ctx.seats.length;
            ctx.seats.push({ id: `bot-${i}`, ism: `Bot-${i}`, isBot: true });
          }
          if (ctx.seats.length < ctx.playerCount) {
            alertYoz(`Hali ${ctx.playerCount - ctx.seats.length} ta ishtirokchi kutilmoqda`);
            return;
          }
          ctx.phase = "playing";
          ctx.roundNum = 1;
          ctx.state = engine.createState({ playerCount: ctx.playerCount, variant: ctx.variant, startTurn: 0 });
          ctx.deadlineAt = ctx.timerSec ? Date.now() + ctx.timerSec * 1000 : 0;
          broadcastSnap();
          renderOnlineHostView();
        },
      });
      return;
    }

    if (ctx.botTimer) { clearTimeout(ctx.botTimer); ctx.botTimer = null; }
    const activeSeat = ctx.seats[ctx.state.turn];
    const mySeat = ctx.seats.findIndex((s) => s.id === myId);
    const canInteract =
      ctx.state.status === "playing" &&
      !ctx.isAnimating &&
      !ctx.state.resolving &&
      ctx.state.turn === mySeat;

    ctx.players = ctx.seats.map((s, idx) => ({ ...s, idx, nom: s.ism }));
    renderStolPlayScreen(ctx, {
      mySeat,
      canInteract,
      onMove: (mv) => handleHostMove(myId, mv),
      onSelectSosLetter: (ltr) => { ctx.sosLetter = ltr; renderOnlineHostView(); },
      onNewRound: () => {
        stolTimersTozala(ctx);
        ctx.roundNum += 1;
        ctx.chainFrame = null;
        ctx.isAnimating = false;
        ctx.state = engine.createState({
          playerCount: ctx.playerCount,
          variant: ctx.variant,
          startTurn: (ctx.roundNum - 1) % ctx.playerCount,
        });
        ctx.deadlineAt = ctx.timerSec ? Date.now() + ctx.timerSec * 1000 : 0;
        broadcastSnap();
        renderOnlineHostView();
      },
      onBackSetup: () => {
        const target = `#/stol/${ctx.gameId}`;
        if (location.hash === target) yonaltir();
        else location.hash = target;
      },
    });

    scheduleHostTurnTimer();
    if (ctx.state.status === "playing" && !ctx.isAnimating && !ctx.state.resolving && activeSeat?.isBot) {
      ctx.botTimer = setTimeout(() => {
        if (stolCtx !== ctx || stolRunToken !== myRun) return;
        const mv = engine.aiMove(ctx.state);
        if (mv !== null && mv !== undefined) handleHostMove("BOT", mv);
      }, STOL_MIN_BOT_MS);
    }
  };

  try {
    ctx.kanal = await kanalgaUlan(`stol:${kod}`, { id: myId, ism: ctx.seats[0].ism, rol: "host" }, {
      xabar: (p) => {
        if (stolCtx !== ctx || stolRunToken !== myRun || !p) return;
        if (p.tur === "stol-salom" && p.id && p.id !== myId) {
          const cleanName = stolCleanName(p.ism) || "Mehmon";
          const existing = ctx.seats.find((s) => s.id === p.id);
          if (existing) {
            existing.ism = cleanName;
          } else if (ctx.phase === "lobby" && ctx.seats.length < ctx.playerCount) {
            ctx.seats.push({ id: p.id, ism: cleanName, isBot: false });
          }
          broadcastSnap();
          if (ctx.phase === "lobby") renderOnlineHostView();
        } else if (p.tur === "stol-sora") {
          broadcastSnap();
        } else if (p.tur === "stol-yurish") {
          handleHostMove(p.fromId, p.move);
        }
      },
      odamlar: (list) => {
        if (stolCtx !== ctx || stolRunToken !== myRun || ctx.phase !== "lobby") return;
        let changed = false;
        list.forEach((o) => {
          if (!o?.id || o.id === myId) return;
          if (!ctx.seats.some((s) => s.id === o.id) && ctx.seats.length < ctx.playerCount) {
            ctx.seats.push({ id: o.id, ism: stolCleanName(o.ism) || "Mehmon", isBot: false });
            changed = true;
          }
        });
        if (changed) {
          broadcastSnap();
          renderOnlineHostView();
        }
      },
    });
  } catch {
    if (stolCtx !== ctx || stolRunToken !== myRun) return;
    sahifa(`
      <div class="hf-room-stage" style="--glow:var(--color-rose)">
        <div class="hf-room-card center">
          <h2>Ulanib boʻlmadi</h2>
          <p style="color:#aca8a0">Internet aloqasini tekshiring yoki bitta ekranda oʻynang.</p>
          <a class="hf-btn hf-btn-primary" href="#/stol/${h(gameId)}" style="background:#ece7dd;color:#151515">Ortga qaytish</a>
        </div>
      </div>`);
    return;
  }

  if (stolCtx !== ctx || stolRunToken !== myRun) return;
  renderOnlineHostView();
}

function renderStolLobbyHost(ctx, { onStart }) {
  const meta = stolGameMeta(ctx.gameId);
  const url = `${location.origin}${location.pathname}#/st/${ctx.kod}`;
  const ready = ctx.seats.length >= ctx.playerCount;
  sahifa(`
    <div class="hf-room-stage" style="--glow:${meta.color}">
      <div class="hf-room-card center">
        <div style="font-size:12px;font-weight:800;letter-spacing:.1em;color:#aca8a0">${h(meta.nom).toUpperCase()} · ${ctx.playerCount} ${ctx.playStyle === "jamoa" ? "JAMOA" : "KISHI"}</div>
        <div class="hf-room-code-big">${h(ctx.kod)}</div>
        <div class="hf-qr-box" id="st-qr"></div>
        <div style="font-size:12px;color:#8c8882;word-break:break-all;margin-bottom:10px">${h(url)}</div>
        <button type="button" class="hf-pill-btn" id="st-copy" style="background:#262420;color:#ece7dd;border-color:#ffffff24">🔗 Havolani nusxalash</button>

        <div style="margin:18px 0 8px;font-size:13px;font-weight:800;color:#aca8a0">Ishtirokchilar (${ctx.seats.length} / ${ctx.playerCount})</div>
        <div style="display:grid;gap:8px;margin-bottom:16px">
          ${Array.from({ length: ctx.playerCount }, (_, i) => {
            const seat = STOL_SEATS[i];
            const person = ctx.seats[i];
            return `
              <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;background:#22201c;border:1px solid rgb(${seat.rgb} / ${person ? "0.55" : "0.18"})">
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="width:24px;height:24px">${stolMarkSvg(i)}</span>
                  <b>${person ? h(person.ism) : "Kutilmoqda..."}</b>
                </div>
                <span class="st-badge" style="background:rgb(${seat.rgb} / 0.16);color:${seat.color}">${h(seat.nom)}</span>
              </div>`;
          }).join("")}
        </div>

        <div style="display:grid;gap:8px">
          <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="st-go-live" ${ready ? "" : "disabled"} style="background:#ece7dd;color:#151515">
            ${ready ? "Oʻyinni boshlash ▶" : `Yana ${ctx.playerCount - ctx.seats.length} kishi kutilmoqda...`}
          </button>
          ${!ready ? `<button type="button" class="hf-pill-btn" id="st-go-bot" style="justify-content:center;background:#262420;color:#ece7dd;border-color:#ffffff24">🤖 Boʻsh oʻrinlarga Bot qoʻyib boshlash</button>` : ""}
        </div>
      </div>
    </div>
  `);
  qrChiz("st-qr", url, 148);
  document.getElementById("st-copy")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(url); alertYoz("Havola nusxalandi!"); }
    catch { alertYoz(`Xona kodi: ${ctx.kod}`); }
  });
  document.getElementById("st-go-live")?.addEventListener("click", () => onStart(false));
  document.getElementById("st-go-bot")?.addEventListener("click", () => onStart(true));
}

/* =========================================================
   GUEST JOIN SCREEN & CLIENT (#/st/XXXX)
   ========================================================= */
function stolXonagaKirish(rawKod) {
  stolChiq();
  const kod = kodTozala(rawKod);
  if (kod.length !== 4) {
    boshQism({ aside: "Stol xonasi", backHref: "#/stol" });
    sahifa(`
      <div class="hf-room-stage" style="--glow:var(--color-rose)">
        <div class="hf-room-card center">
          <h2>Kod notoʻgʻri</h2>
          <p style="color:#aca8a0">Xona kodi 4 ta harfdan iborat boʻlishi kerak.</p>
          <a class="hf-btn hf-btn-primary" href="#/stol" style="background:#ece7dd;color:#151515">Oʻyinlarga qaytish</a>
        </div>
      </div>`);
    return;
  }

  boshQism({ aside: `Xona ${kod}`, backHref: "#/stol" });
  const saved = ol("topqir-onlayn-ism", "");
  sahifa(`
    <div class="hf-room-stage" style="--glow:var(--color-sky)">
      <div class="hf-room-card center">
        <div style="font-size:12px;font-weight:800;letter-spacing:.1em;color:#aca8a0">STOL OʻYINI XONASI</div>
        <div class="hf-room-code-big">${h(kod)}</div>
        <p style="color:#aca8a0;margin:8px 0 18px;font-size:14px">Ismingiz yoki jamoa nomingizni yozing va xonaga kiring.</p>
        <input class="hf-room-input" id="stg-ism" maxlength="18" value="${h(saved)}" placeholder="Ismingiz" />
        <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="stg-go" style="background:#ece7dd;color:#151515;margin-top:14px">Xonaga kirish →</button>
      </div>
    </div>
  `);
  const inp = document.getElementById("stg-ism");
  inp?.focus();
  const submit = () => {
    const ism = stolCleanName(inp.value);
    if (!ism) { alertYoz("Ismingizni kiriting"); return; }
    saqla("topqir-onlayn-ism", ism);
    stolGuestConnect(kod, ism);
  };
  document.getElementById("stg-go")?.addEventListener("click", submit);
  inp?.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
}

async function stolGuestConnect(kod, ism) {
  stolChiq();
  tozalashniBelgila(stolChiq);
  const myId = menIdsi();
  const myRun = ++stolRunToken;

  const ctx = {
    mode: "online",
    role: "guest",
    kod,
    myId,
    ism,
    gameId: "xo",
    variant: "classic",
    playStyle: "yakka",
    playerCount: 2,
    timerSec: 0,
    phase: "connecting",
    seats: [],
    seriesScores: [0, 0],
    roundNum: 1,
    sosLetter: "S",
    state: null,
    chainFrame: null,
    isAnimating: false,
    deadlineAt: 0,
    turnIv: null,
    waveTimers: [],
    kanal: null,
  };
  stolCtx = ctx;
  sahifa(`<div class="hf-room-stage"><div class="hf-room-card center"><h2>${h(kod)} xonasiga ulanilmoqda...</h2></div></div>`);

  const renderGuestView = () => {
    if (stolCtx !== ctx || stolRunToken !== myRun) return;
    if (ctx.phase !== "playing" || !ctx.state) {
      const meta = stolGameMeta(ctx.gameId);
      sahifa(`
        <div class="hf-room-stage" style="--glow:${meta.color}">
          <div class="hf-room-card center">
            <div style="font-size:12px;font-weight:800;letter-spacing:.1em;color:#aca8a0">${h(meta.nom).toUpperCase()}</div>
            <div class="hf-room-code-big">${h(kod)}</div>
            <p style="color:#aca8a0">Xona boshligʻi oʻyinni boshlashini kuting...</p>
            <div style="display:grid;gap:8px;margin-top:14px">
              ${ctx.seats.map((s, i) => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:12px;background:#22201c">
                  <span><b>${h(s.ism)}</b>${s.id === myId ? " (siz)" : ""}</span>
                  <span class="st-badge" style="color:${STOL_SEATS[i]?.color}">${h(STOL_SEATS[i]?.nom || "")}</span>
                </div>`).join("")}
            </div>
          </div>
        </div>`);
      return;
    }

    if (ctx.turnIv) { clearInterval(ctx.turnIv); ctx.turnIv = null; }
    const mySeat = ctx.seats.findIndex((s) => s.id === myId);
    const canInteract =
      mySeat >= 0 &&
      ctx.state.status === "playing" &&
      !ctx.isAnimating &&
      !ctx.state.resolving &&
      ctx.state.turn === mySeat;

    ctx.players = ctx.seats.map((s, idx) => ({ ...s, idx, nom: s.ism }));
    renderStolPlayScreen(ctx, {
      mySeat,
      canInteract,
      onMove: (mv) => {
        if (!canInteract) return;
        ctx.kanal?.yubor({ tur: "stol-yurish", fromId: myId, move: mv });
      },
      onSelectSosLetter: (ltr) => { ctx.sosLetter = ltr; renderGuestView(); },
      onNewRound: null,
      onBackSetup: () => { location.hash = "#/stol"; },
    });

    if (ctx.timerSec && ctx.deadlineAt && ctx.state.status === "playing") {
      ctx.turnIv = setInterval(() => {
        if (stolCtx !== ctx || stolRunToken !== myRun) {
          clearInterval(ctx.turnIv);
          ctx.turnIv = null;
          return;
        }
        const leftMs = Math.max(0, ctx.deadlineAt - Date.now());
        const fillEl = document.getElementById("st-timer-fill");
        const txtEl = document.getElementById("st-timer-txt");
        if (fillEl) fillEl.style.width = `${((leftMs / (ctx.timerSec * 1000)) * 100).toFixed(1)}%`;
        if (txtEl) txtEl.textContent = `${Math.ceil(leftMs / 1000)}s`;
      }, 150);
    }
  };

  try {
    ctx.kanal = await kanalgaUlan(`stol:${kod}`, { id: myId, ism, rol: "guest" }, {
      xabar: (p) => {
        if (stolCtx !== ctx || stolRunToken !== myRun || !p) return;
        if (p.tur === "stol-holat" && p.snap) {
          if (Array.isArray(ctx.waveTimers)) {
            ctx.waveTimers.forEach((t) => clearTimeout(t));
            ctx.waveTimers = [];
          }
          ctx.chainFrame = null;
          ctx.isAnimating = false;
          const sn = p.snap;
          ctx.gameId = sn.gameId;
          ctx.variant = sn.variant;
          ctx.playStyle = sn.playStyle;
          ctx.playerCount = sn.playerCount;
          ctx.timerSec = sn.timerSec;
          ctx.phase = sn.phase;
          ctx.roundNum = sn.roundNum;
          ctx.seriesScores = sn.seriesScores;
          ctx.seats = sn.seats || [];
          ctx.deadlineAt = sn.deadlineAt || 0;
          ctx.state = sn.state;

          if (ctx.gameId === "zanjir" && Array.isArray(sn.waves) && sn.waves.length > 1) {
            ctx.isAnimating = true;
            sn.waves.forEach((w, idx) => {
              const t = setTimeout(() => {
                if (stolCtx !== ctx || stolRunToken !== myRun) return;
                if (idx < sn.waves.length - 1) {
                  ctx.chainFrame = w;
                  renderGuestView();
                } else {
                  ctx.chainFrame = null;
                  ctx.isAnimating = false;
                  renderGuestView();
                }
              }, idx * STOL_CHAIN_WAVE_MS);
              ctx.waveTimers.push(t);
            });
            return;
          }
          renderGuestView();
        }
      },
      qaytdi: () => {
        ctx.kanal?.yubor({ tur: "stol-sora", id: myId });
      },
    });
    ctx.kanal.yubor({ tur: "stol-salom", id: myId, ism });
    setTimeout(() => {
      if (stolCtx === ctx && ctx.phase === "connecting") ctx.kanal?.yubor({ tur: "stol-sora", id: myId });
    }, 650);
  } catch {
    sahifa(`<div class="hf-room-stage"><div class="hf-room-card center"><h2>Xonaga ulanib boʻlmadi</h2><a class="hf-btn hf-btn-primary" href="#/stol" style="background:#ece7dd;color:#151515">Ortga</a></div></div>`);
  }
}

/* =========================================================
   SHARED BOARD RENDERER (All 6 Games, Local & Online)
   ========================================================= */
function renderStolPlayScreen(ctx, { mySeat, canInteract, onMove, onSelectSosLetter, onNewRound, onBackSetup }) {
  const st = ctx.state;
  const meta = stolGameMeta(ctx.gameId);
  const vMeta = meta.variants.find((v) => v.id === ctx.variant) || meta.variants[0];
  const vLabel = stolVariantLabel(vMeta, ctx.playerCount);
  const curSeat = STOL_SEATS[st.turn] || STOL_SEATS[0];
  const curPlayer = ctx.players[st.turn];
  const isPointsGame = ctx.gameId === "kataklar" || ctx.gameId === "sos" || ctx.gameId === "xotira";

  const statusText = (() => {
    if (st.status === "win") {
      const winPlayer = ctx.players[st.winner];
      return `🏆 ${h(winPlayer?.nom || "")} gʻalaba qozondi!`;
    }
    if (st.status === "draw") return "🤝 Durrang!";
    if (ctx.isAnimating) return "💥 Zanjir reaksiya portlamoqda...";
    if (st.resolving) return "👀 Kartalar solishtirilmoqda...";
    const turnMark = curSeat.sym;
    if (mySeat >= 0) {
      return st.turn === mySeat
        ? `Sizning navbatingiz (${turnMark})`
        : `${h(curPlayer?.nom || "")} oʻylamoqda (${turnMark})...`;
    }
    return curPlayer?.isBot
      ? `🤖 ${h(curPlayer.nom)} oʻylamoqda...`
      : `Navbat: ${h(curPlayer?.nom || "")} (${turnMark})`;
  })();

  const resultBanner = st.status !== "playing" ? (() => {
    const winSeat = st.winner >= 0 ? STOL_SEATS[st.winner] : null;
    const winColor = winSeat ? winSeat.color : "var(--color-yellow)";
    const winRgb = winSeat ? winSeat.rgb : "255 196 0";
    const sub = isPointsGame
      ? ctx.players.map((pl, idx) => `${pl.nom}: ${st.points[idx]}`).join(" · ")
      : `Raund #${ctx.roundNum} yakunlandi · Boshlovchi navbati aylanadi`;
    return `
      <div class="st-result-banner" style="--win-color:${winColor};--win-rgb:${winRgb}">
        <div>
          <h2>${statusText}</h2>
          <p>${h(sub)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${onNewRound ? `<button type="button" class="hf-btn hf-btn-primary hf-btn-sm" id="st-next-round">Keyingi raund ▶</button>` : ""}
          <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="st-setup-back">Sozlash</button>
        </div>
      </div>`;
  })() : "";

  sahifa(`
    <div class="st-stage">
      <div class="st-hud">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="st-badge">${h(meta.nom)} · ${h(vLabel)}</span>
          <span class="st-badge">${ctx.playStyle === "jamoa" ? "🛡️ Jamoaviy" : "⚔️ Birga-bir"} · Raund ${ctx.roundNum}</span>
          ${ctx.kod ? `<span class="st-badge mono">Xona: ${h(ctx.kod)}</span>` : ""}
        </div>
        <div style="display:flex;gap:8px">
          ${onNewRound && st.status === "playing" ? `<button type="button" class="hf-pill-btn" id="st-restart-btn">↻ Qayta</button>` : ""}
          <button type="button" class="hf-pill-btn" id="st-setup-top">⚙ Sozlash</button>
        </div>
      </div>

      <div class="st-scoreboard cols-${ctx.playerCount}" style="--cols:${ctx.playerCount}">
        ${ctx.players.map((pl, i) => {
          const seat = STOL_SEATS[i];
          const active = st.status === "playing" && st.turn === i;
          const out = Boolean(st.eliminated?.[i]);
          const mainScore = isPointsGame ? st.points[i] : ctx.seriesScores[i];
          const subLabel = isPointsGame
            ? `Seriya: ${ctx.seriesScores[i]}${mySeat === i ? " · Siz" : ""}`
            : `${pl.isBot ? "🤖 Bot" : ctx.playStyle === "jamoa" ? "Jamoa" : "Yakka"}${mySeat === i ? " · Siz" : ""}`;
          return `
            <div class="st-score-card ${active ? "active" : ""} ${out ? "out" : ""}" style="--seat-color:${seat.color};--seat-rgb:${seat.rgb}">
              <div class="st-score-left">
                <div class="st-score-mark">${stolMarkSvg(i)}</div>
                <div style="min-width:0">
                  <div class="st-score-name">${h(pl.nom)}</div>
                  <div class="st-score-sub">${h(subLabel)}</div>
                </div>
              </div>
              <div class="st-score-pts">${mainScore}</div>
            </div>`;
        }).join("")}
      </div>

      <div class="st-status-bar">
        <div class="st-turn-pill">
          <span style="width:20px;height:20px;display:inline-block">${stolMarkSvg(st.winner >= 0 ? st.winner : st.turn)}</span>
          <span>${statusText}</span>
        </div>
        ${ctx.timerSec > 0 && st.status === "playing" ? `
          <div class="st-timer-wrap">
            <div class="st-timer-track"><div class="st-timer-fill" id="st-timer-fill" style="width:100%"></div></div>
            <span class="mono" id="st-timer-txt" style="font-size:13px;font-weight:800">${ctx.timerSec}s</span>
          </div>` : `<span class="muted" style="font-size:12px;font-weight:700">${isPointsGame ? "Katak/chiziq ochkosi" : "Seriya hisobi"}</span>`}
      </div>

      ${resultBanner}

      <div class="st-board-shell">
        ${renderStolBoardInner(ctx, canInteract)}
      </div>
    </div>
  `);

  document.getElementById("st-next-round")?.addEventListener("click", onNewRound);
  document.getElementById("st-restart-btn")?.addEventListener("click", onNewRound);
  document.getElementById("st-setup-back")?.addEventListener("click", onBackSetup);
  document.getElementById("st-setup-top")?.addEventListener("click", onBackSetup);

  bindStolBoardEvents(ctx, canInteract, { onMove, onSelectSosLetter });
}

function renderStolBoardInner(ctx, canInteract) {
  const st = ctx.state;
  const id = ctx.gameId;

  if (id === "xo") {
    const expIdx = xoExpiringCell(st);
    const winSet = new Set(st.winLine || []);
    const bw = st.size === 3 ? "350px" : st.size === 4 ? "400px" : "430px";
    return `
      ${st.maxMarks > 0 ? `<div class="muted" style="font-size:13px;font-weight:700">Cheksiz ∞: Har kimda koʻpi bilan 3 ta belgi. Miltillayotgan belgi keyingi yurishda oʻchadi.</div>` : ""}
      <div class="st-xo-grid" style="--n:${st.size};--board-w:${bw}">
        ${st.board.map((val, i) => {
          const seat = val >= 0 ? STOL_SEATS[val] : null;
          const isWin = winSet.has(i);
          const isExp = i === expIdx;
          const isPop = i === st.lastMove;
          const dis = !canInteract || val !== -1;
          return `
            <button type="button" class="st-xo-cell ${isPop ? "pop" : ""} ${isExp ? "expiring" : ""} ${isWin ? "win" : ""}"
              style="${seat ? `--seat-color:${seat.color};--seat-rgb:${seat.rgb}` : ""}"
              data-xo="${i}" ${dis ? "disabled" : ""} aria-label="Katak ${i + 1}">
              ${val >= 0 ? stolMarkSvg(val) : ""}
              ${isExp ? `<span class="st-expire-tag">⏳</span>` : ""}
            </button>`;
        }).join("")}
      </div>`;
  }

  if (id === "tortqator") {
    const winSet = new Set(st.winCells || []);
    return `
      <div class="st-c4-wrap">
        <div class="st-c4-arrows" style="--cols:${st.cols}">
          ${Array.from({ length: st.cols }, (_, c) => {
            const full = st.grid[c] !== -1;
            return `<button type="button" class="st-c4-col-btn" data-c4col="${c}" ${!canInteract || full ? "disabled" : ""} aria-label="${c + 1}-ustun">↓</button>`;
          }).join("")}
        </div>
        <div class="st-c4-board" style="--cols:${st.cols}">
          ${st.grid.map((val, i) => {
            const c = i % st.cols;
            const seat = val >= 0 ? STOL_SEATS[val] : null;
            const isWin = winSet.has(i);
            const isDrop = st.lastMove?.idx === i;
            const fullCol = st.grid[c] !== -1;
            return `
              <button type="button" class="st-c4-slot ${isWin ? "win" : ""}" data-c4col="${c}" ${!canInteract || fullCol ? "disabled" : ""} aria-label="Ustun ${c + 1}">
                ${seat ? `<div class="st-c4-disc ${isDrop ? "drop" : ""}" style="--disc-color:${seat.color}"></div>` : ""}
              </button>`;
          }).join("")}
        </div>
      </div>`;
  }

  if (id === "kataklar") {
    const n = st.n;
    const sizePx = 360;
    const pad = 28;
    const step = (sizePx - pad * 2) / n;
    let boxesSvg = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const owner = st.boxes[r * n + c];
        if (owner >= 0) {
          const seat = STOL_SEATS[owner];
          const x = pad + c * step;
          const y = pad + r * step;
          boxesSvg += `<rect x="${x + 4}" y="${y + 4}" width="${step - 8}" height="${step - 8}" rx="8" fill="${seat.color}" fill-opacity="0.22"/>`;
          const mPad = step * 0.24;
          boxesSvg += `<svg x="${x + mPad}" y="${y + mPad}" width="${step - mPad * 2}" height="${step - mPad * 2}" viewBox="0 0 64 64">${owner === 0 ? `<path d="M18 18L46 46M46 18L18 46" stroke="${seat.color}" stroke-width="9" stroke-linecap="round"/>` : owner === 1 ? `<circle cx="32" cy="32" r="16" fill="none" stroke="${seat.color}" stroke-width="8.5"/>` : `<polygon points="32,14 50,47 14,47" fill="none" stroke="${seat.color}" stroke-width="8" stroke-linejoin="round"/>`}</svg>`;
        }
      }
    }
    let edgesSvg = "";
    for (let r = 0; r <= n; r++) {
      for (let c = 0; c < n; c++) {
        const idx = r * n + c;
        const owner = st.hEdges[idx];
        const x1 = pad + c * step;
        const x2 = pad + (c + 1) * step;
        const y = pad + r * step;
        if (owner >= 0) {
          const isLast = st.lastEdge?.dir === "h" && st.lastEdge.idx === idx;
          edgesSvg += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${STOL_SEATS[owner].color}" stroke-width="${isLast ? 8 : 6.5}" stroke-linecap="round"/>`;
        } else {
          edgesSvg += `<g class="${canInteract ? "st-edge-hit" : ""}" data-edir="h" data-eidx="${idx}">
            <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="transparent" stroke-width="28" stroke-linecap="round"/>
            <line class="st-edge-ghost" x1="${x1 + 8}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="currentColor" stroke-opacity="0.16" stroke-width="4" stroke-dasharray="4 6" stroke-linecap="round"/>
          </g>`;
        }
      }
    }
    for (let r = 0; r < n; r++) {
      for (let c = 0; c <= n; c++) {
        const idx = r * (n + 1) + c;
        const owner = st.vEdges[idx];
        const x = pad + c * step;
        const y1 = pad + r * step;
        const y2 = pad + (r + 1) * step;
        if (owner >= 0) {
          const isLast = st.lastEdge?.dir === "v" && st.lastEdge.idx === idx;
          edgesSvg += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${STOL_SEATS[owner].color}" stroke-width="${isLast ? 8 : 6.5}" stroke-linecap="round"/>`;
        } else {
          edgesSvg += `<g class="${canInteract ? "st-edge-hit" : ""}" data-edir="v" data-eidx="${idx}">
            <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="transparent" stroke-width="28" stroke-linecap="round"/>
            <line class="st-edge-ghost" x1="${x}" y1="${y1 + 8}" x2="${x}" y2="${y2 - 8}" stroke="currentColor" stroke-opacity="0.16" stroke-width="4" stroke-dasharray="4 6" stroke-linecap="round"/>
          </g>`;
        }
      }
    }
    let dotsSvg = "";
    for (let r = 0; r <= n; r++) {
      for (let c = 0; c <= n; c++) {
        dotsSvg += `<circle cx="${pad + c * step}" cy="${pad + r * step}" r="6.2" fill="var(--color-ink)"/>`;
      }
    }
    return `<svg class="st-dots-wrap" viewBox="0 0 ${sizePx} ${sizePx}" role="img" aria-label="Nuqta va katak doskasi">${boxesSvg}${edgesSvg}${dotsSvg}</svg>`;
  }

  if (id === "sos") {
    const n = st.size;
    const vb = n * 100;
    const linesSvg = st.lines.map((ln) => {
      const a = ln.cells[0];
      const b = ln.cells[2];
      const x1 = (a % n) * 100 + 50;
      const y1 = Math.floor(a / n) * 100 + 50;
      const x2 = (b % n) * 100 + 50;
      const y2 = Math.floor(b / n) * 100 + 50;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${STOL_SEATS[ln.player].color}" stroke-width="9" stroke-linecap="round" opacity="0.65"/>`;
    }).join("");
    return `
      <div class="st-sos-tools">
        <span class="muted" style="font-size:13px;font-weight:800">Harfni tanlang:</span>
        <button type="button" class="st-sos-pick ${ctx.sosLetter === "S" ? "active" : ""}" data-sos-l="S">S</button>
        <button type="button" class="st-sos-pick ${ctx.sosLetter === "O" ? "active" : ""}" data-sos-l="O">O</button>
      </div>
      <div class="st-sos-board">
        <div class="st-sos-grid" style="--n:${n}">
          ${st.board.map((ch, i) => {
            const owner = st.owner[i];
            const color = owner >= 0 ? STOL_SEATS[owner].color : "";
            return `
              <button type="button" class="st-sos-cell ${st.lastMove === i ? "last" : ""}"
                style="${color ? `color:${color}` : ""}"
                data-sos-cell="${i}" ${!canInteract || ch !== "" ? "disabled" : ""}>${h(ch)}</button>`;
          }).join("")}
        </div>
        <svg class="st-sos-overlay" viewBox="0 0 ${vb} ${vb}" aria-hidden="true">${linesSvg}</svg>
      </div>`;
  }

  if (id === "zanjir") {
    const frame = ctx.chainFrame || { counts: st.counts, owners: st.owners, exploded: [] };
    const boomSet = new Set(frame.exploded || []);
    const renderOrbs = (cnt, color) => {
      if (cnt <= 0) return "";
      const pos = cnt === 1
        ? [[32, 32]]
        : cnt === 2
          ? [[22, 32], [42, 32]]
          : cnt === 3
            ? [[32, 20], [20, 42], [44, 42]]
            : [[21, 21], [43, 21], [21, 43], [43, 43]];
      return `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
        ${pos.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="11" fill="${color}" stroke="#ffffff55" stroke-width="2"/>`).join("")}
      </svg>`;
    };
    return `
      <div class="st-chain-grid" style="--n:${st.size}">
        ${frame.counts.map((cnt, i) => {
          const own = frame.owners[i];
          const seat = own >= 0 ? STOL_SEATS[own] : null;
          const crit = chainCritical(st.size, i);
          const quiver = cnt > 0 && cnt === crit - 1;
          const boom = boomSet.has(i);
          const legal = own === -1 || own === st.turn;
          return `
            <button type="button" class="st-chain-cell ${quiver ? "quiver" : ""} ${boom ? "boom" : ""}"
              style="${seat ? `--seat-color:${seat.color}` : ""}"
              data-chain="${i}" ${!canInteract || !legal ? "disabled" : ""} aria-label="Katak ${i + 1}">
              ${seat ? renderOrbs(cnt, seat.color) : ""}
            </button>`;
        }).join("")}
      </div>`;
  }

  // 6. XOTIRA JANGI
  const openSet = new Set(st.open || []);
  return `
    <div class="st-mem-grid" style="--cols:${st.cols}">
      ${st.deck.map((iconIdx, i) => {
        const mOwner = st.matched[i];
        const isMatched = mOwner >= 0;
        const isOpen = openSet.has(i);
        const seat = isMatched ? STOL_SEATS[mOwner] : null;
        const revealed = isMatched || isOpen;
        return `
          <button type="button" class="st-mem-card ${isMatched ? "matched" : ""} ${isOpen ? "open" : ""}"
            style="${seat ? `--seat-color:${seat.color};--seat-rgb:${seat.rgb}` : ""}"
            data-mem="${i}" ${!canInteract || revealed ? "disabled" : ""} aria-label="Karta ${i + 1}">
            ${revealed ? stolMemoryIconSvg(iconIdx) : `<span class="st-mem-back">?</span>`}
          </button>`;
      }).join("")}
    </div>`;
}

function bindStolBoardEvents(ctx, canInteract, { onMove, onSelectSosLetter }) {
  if (!canInteract) return;
  const id = ctx.gameId;

  if (id === "xo") {
    ilova.querySelectorAll("[data-xo]").forEach((b) => {
      b.addEventListener("click", () => onMove(Number(b.dataset.xo)));
    });
  } else if (id === "tortqator") {
    ilova.querySelectorAll("[data-c4col]").forEach((b) => {
      b.addEventListener("click", () => onMove(Number(b.dataset.c4col)));
    });
  } else if (id === "kataklar") {
    ilova.querySelectorAll("[data-edir]").forEach((el) => {
      el.addEventListener("click", () => onMove({ dir: el.dataset.edir, idx: Number(el.dataset.eidx) }));
    });
  } else if (id === "sos") {
    ilova.querySelectorAll("[data-sos-l]").forEach((b) => {
      b.addEventListener("click", () => onSelectSosLetter(b.dataset.sosL));
    });
    ilova.querySelectorAll("[data-sos-cell]").forEach((b) => {
      b.addEventListener("click", () => onMove({ idx: Number(b.dataset.sosCell), letter: ctx.sosLetter || "S" }));
    });
  } else if (id === "zanjir") {
    ilova.querySelectorAll("[data-chain]").forEach((b) => {
      b.addEventListener("click", () => onMove(Number(b.dataset.chain)));
    });
  } else if (id === "xotira") {
    ilova.querySelectorAll("[data-mem]").forEach((b) => {
      b.addEventListener("click", () => onMove(Number(b.dataset.mem)));
    });
  }
}
