/* Team vs Team 6x6 Board, Question Modal (All 7 Power-ups + Scratchpad/Calc + Drawing Pad), Results Poster */

const JAMOA_KALIT = "topqir-jamoa-oyin-v2";
const NARXLAR = [200, 200, 400, 400, 600, 600];

let joriySavol = null;

function qText(q) {
  if (Array.isArray(q)) return q[0];
  if (q && typeof q === "object") return q.q || q.word || q.type || "";
  return "";
}
function qAnswer(q) {
  if (Array.isArray(q)) return q[1];
  if (q && typeof q === "object") return q.a || q.word || "";
  return "";
}
function qHistKey(q) {
  if (Array.isArray(q)) return q[0] || "";
  if (q && typeof q === "object") {
    if (q.flag) return `flag:${q.flag}`;
    if (q.logo) return `logo:${q.logo}`;
    if (q.type === "stopwatch") return `sw:${q.d}:${q.target}`;
    if (q.type === "laser") return `lz:${q.d}:${q.entry?.join(",")}:${Object.entries(q.mirrors || {}).sort().map(([k, v]) => k + v).join(";")}`;
    if (q.type === "duck") return `dk:${q.d}:${q.start?.join(",")}:${(q.dirs || []).join("")}`;
    return q.q || q.word || "";
  }
  return String(q || "");
}

function ikkitaTanla(royxat) {
  return smartPick(royxat, 2, qHistKey);
}

function oynalganDebBelgila(q) {
  markPlayed(typeof q === "string" ? q : qHistKey(q));
}

function yangiOyin(nomlar, vaqt = 60, surprises = true, pusA = null, pusB = null) {
  const ustunlar = pickerState.jamoaPicks.map((id) => {
    const k = ALL_KATEGORIYALAR.find((x) => x.id === id);
    const savollar = [k.s200, k.s400, k.s600].flatMap((d) => ikkitaTanla(d));
    return { id, nom: k.nom, belgi: k.belgi, savollar };
  });
  const dealtKeys = ustunlar.flatMap((u) => u.savollar.map(qHistKey));
  if (typeof markManyPlayed === "function") markManyPlayed(dealtKeys);
  else dealtKeys.forEach(oynalganDebBelgila);

  let yashirin = {};
  if (surprises) {
    const kataklar = aralash([...Array(36).keys()]).slice(0, 3);
    yashirin = { [kataklar[0]]: "xazina", [kataklar[1]]: "xazina", [kataklar[2]]: "bomba" };
  }

  const defPus = { ikki: true, tortib: true, tuzoq: true, hujum: true, uxlat: true, almashtir: true, ikki_urinish: true };
  const pusArr = Array.isArray(pusA) ? pusA : [pusA, pusB];
  const jamoalar = nomlar.map((nom, i) => ({
    nom,
    ochko: 0,
    kartalar: { ...(pusArr[i] || defPus) },
  }));

  saqla(JAMOA_KALIT, {
    ustunlar,
    yashirin,
    vaqt,
    jamoalar,
    navbat: 0,
    ochilgan: {},
    tileLog: {},
    tugadi: false,
    boshlandi: false,
    tuzatishlar: nomlar.map(() => 0),
  });
}

function jamoaOyinOl() {
  const o = ol(JAMOA_KALIT, null);
  if (!o || !Array.isArray(o.ustunlar) || o.ustunlar.length !== 6 || !Array.isArray(o.jamoalar) || o.jamoalar.length < 2) return null;
  return o;
}

function jamoaDoska() {
  const oyin = jamoaOyinOl();
  if (!oyin) { location.hash = "#/jamoa"; return; }
  const ochilganSoni = Object.keys(oyin.ochilgan).length;
  if (ochilganSoni >= 36 || oyin.tugadi) { location.hash = "#/jamoa/natija"; return; }

  boshQism({
    aside: "Jamoa vs jamoa",
    backHref: "#/",
    rightHtml: `<button type="button" class="hf-pill-btn" id="hf-end-early">Yakunlash</button>`,
  });

  const metaAt = (idx) => (typeof teamMeta === "function" ? teamMeta(idx) : { cls: idx === 0 ? "t0" : "t1", color: idx === 0 ? "#2f7bff" : "#ff2d55" });

  const teamBar = (j, idx) => {
    const cls = metaAt(idx).cls;
    const active = oyin.navbat === idx ? "active" : "";
    const pus = POWERUP_DEFS.map((p) => {
      if (j.kartalar[p.key] === undefined) return "";
      return `<span class="hf-pu-mini ${j.kartalar[p.key] ? "" : "spent"}" title="${h(p.nom)}">${p.emoji}</span>`;
    }).join("");
    return `
      <div class="hf-team-bar ${cls} ${active}">
        <div class="hf-team-bar-info">
          <div class="hf-team-bar-name">${h(j.nom)}</div>
          <div class="hf-team-bar-pus">${pus}</div>
        </div>
        <div class="hf-team-score-col">
          <div class="hf-team-score" role="button" tabindex="0" data-score-log="${idx}" title="Ochko tafsilotini koʻrish" style="cursor:pointer">${j.ochko.toLocaleString("ru-RU")}</div>
          <div class="hf-adj-col">
            <button type="button" class="hf-adj-btn" data-adj="${idx}:50">+50</button>
            <button type="button" class="hf-adj-btn" data-adj="${idx}:-50">−50</button>
          </div>
        </div>
      </div>`;
  };

  const colsHtml = oyin.ustunlar.map((u, ui) => {
    const tiles = NARXLAR.map((narx, qi) => {
      const kalit = ui * 6 + qi;
      const kim = oyin.ochilgan[kalit];
      if (kim !== undefined) {
        const cls = kim >= 0 ? metaAt(kim).cls : "";
        const log = oyin.tileLog?.[kalit];
        const surp = oyin.yashirin?.[kalit];
        let label = String(narx);
        let tileTitle = `${narx} ochko`;
        if (log) {
          const dVal = kim >= 0 ? (log.delta?.[kim] ?? narx) : Math.min(log.delta?.[0] ?? 0, log.delta?.[1] ?? 0);
          if (kim >= 0 && dVal !== narx) {
            label = `${dVal > 0 ? "+" : ""}${dVal}${log.tag ? " " + log.tag : ""}`;
            tileTitle = `${narx} → ${dVal > 0 ? "+" : ""}${dVal} ${log.tag || ""}`.trim();
          } else if (kim === -1 && dVal < 0) {
            label = `${dVal}${log.tag ? " " + log.tag : ""}`;
            tileTitle = `${dVal} ${log.tag || ""}`.trim();
          } else if (log.tag) {
            label = `${narx} ${log.tag}`;
            tileTitle = `${narx} ${log.tag}`;
          }
        } else if (surp === "xazina" && kim >= 0) {
          label = `+${narx * 2} 💰`;
          tileTitle = `Xazina (×2): +${narx * 2}`;
        } else if (surp === "bomba" && kim === -1) {
          label = `−${narx} 💣`;
          tileTitle = `Bomba: −${narx}`;
        }
        return `<button type="button" class="hf-tile spent ${cls}" disabled title="${h(tileTitle)}">${h(label)}</button>`;
      }
      return `<button type="button" class="hf-tile" data-tile="${kalit}">${narx}</button>`;
    }).join("");

    return `
      <div class="hf-board-col">
        <div class="hf-col-head">
          <div class="hf-col-head-art">${catArtSvg(u.id, u.belgi)}</div>
          <span>${h(u.nom)}</span>
        </div>
        ${tiles}
      </div>`;
  }).join("");

  const turnColor = metaAt(oyin.navbat).color;
  const scoreboardHtml = oyin.jamoalar.length === 2
    ? `
      <div class="hf-scoreboard">
        ${teamBar(oyin.jamoalar[0], 0)}
        <div class="hf-turn-pill">
          <small>Navbat</small>
          <b style="color:${turnColor}">${h(oyin.jamoalar[oyin.navbat].nom)}</b>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="muted" style="font-size:12px">${36 - ochilganSoni} ta katak qoldi</span>
            <button type="button" class="hf-adj-btn" id="hf-swap-turn" title="Navbatni almashtirish">⇄</button>
          </div>
        </div>
        ${teamBar(oyin.jamoalar[1], 1)}
      </div>`
    : `
      <div class="hf-scoreboard multi">
        <div class="hf-turn-strip">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="muted" style="font-size:12px;font-weight:800;letter-spacing:.06em">NAVBAT:</span>
            <b style="color:${turnColor};font-size:16px">${h(oyin.jamoalar[oyin.navbat].nom)}</b>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <span class="muted" style="font-size:12px">${36 - ochilganSoni} ta katak qoldi</span>
            <button type="button" class="hf-adj-btn" id="hf-swap-turn" title="Navbatni keyingisiga oʻtkazish">⇄ Keyingi</button>
          </div>
        </div>
        <div class="hf-teams-strip">
          ${oyin.jamoalar.map((j, idx) => teamBar(j, idx)).join("")}
        </div>
      </div>`;

  sahifa(`
    <div class="hf-board-stage">
      ${scoreboardHtml}
      <div class="hf-board-grid">${colsHtml}</div>
    </div>
  `);

  ilova.querySelectorAll("[data-tile]").forEach((b) => {
    b.addEventListener("click", () => savolOch(Number(b.dataset.tile)));
  });
  ilova.querySelectorAll("[data-adj]").forEach((b) => {
    b.addEventListener("click", () => {
      const [idx, delta] = b.dataset.adj.split(":").map(Number);
      const o = jamoaOyinOl();
      const jamoalar = o.jamoalar.map((j, ji) => (ji === idx ? { ...j, ochko: j.ochko + delta } : j));
      const tuzatishlar = o.tuzatishlar.map((v, ji) => (ji === idx ? v + delta : v));
      saqla(JAMOA_KALIT, { ...o, jamoalar, tuzatishlar });
      ovoz(delta > 0 ? 700 : 340, 0.06);
      jamoaDoska();
    });
  });

  ilova.querySelectorAll("[data-score-log]").forEach((el) => {
    el.addEventListener("click", () => {
      const idx = Number(el.dataset.scoreLog);
      const o = jamoaOyinOl();
      if (!o) return;
      const team = o.jamoalar[idx];
      const rows = [];
      Object.entries(o.ochilgan || {}).forEach(([kStr, kim]) => {
        const kalit = Number(kStr);
        const ui = Math.floor(kalit / 6);
        const qi = kalit % 6;
        const u = o.ustunlar?.[ui];
        const narx = NARXLAR[qi] || 200;
        const log = o.tileLog?.[kalit];
        let dv = 0;
        let tag = "";
        if (log) {
          dv = log.delta?.[idx] || 0;
          tag = log.tag || "";
        } else {
          const surp = o.yashirin?.[kalit];
          if (kim === idx) {
            dv = surp === "xazina" ? narx * 2 : narx;
            if (surp === "xazina") tag = "💰";
          }
        }
        if (dv !== 0) {
          rows.push(`<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid var(--border-subtle)"><span>${h(u?.nom || "Savol")} (${narx}) ${tag}</span><b class="mono" style="color:${dv > 0 ? "var(--color-green)" : "var(--color-rose)"}">${dv > 0 ? "+" : ""}${dv}</b></div>`);
        }
      });
      const tuz = o.tuzatishlar?.[idx] || 0;
      if (tuz !== 0) {
        rows.push(`<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid var(--border-subtle)"><span>Qoʻlda ±50 tuzatishlar</span><b class="mono">${tuz > 0 ? "+" : ""}${tuz}</b></div>`);
      }
      const sc = modalOch(`
        <h3 style="margin:0 0 10px;font-size:20px;font-weight:900">${h(team.nom)} — Ochko tafsiloti</h3>
        <div style="max-height:52vh;overflow:auto;font-size:14px">
          ${rows.length ? rows.join("") : `<p class="muted">Hali ochko yozilmagan.</p>`}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding-top:10px;border-top:2px solid var(--border-default)">
          <b>Jami</b>
          <b class="mono" style="font-size:22px">${team.ochko.toLocaleString("ru-RU")}</b>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:12px">
          <button type="button" class="hf-btn hf-btn-primary hf-btn-sm" id="sl-close">Yopish</button>
        </div>
      `);
      sc.querySelector("#sl-close").addEventListener("click", modalYop);
    });
  });
  document.getElementById("hf-swap-turn")?.addEventListener("click", () => {
    const o = jamoaOyinOl();
    saqla(JAMOA_KALIT, { ...o, navbat: (o.navbat + 1) % o.jamoalar.length });
    jamoaDoska();
  });
  document.getElementById("hf-end-early")?.addEventListener("click", () => {
    const sc = modalOch(`
      <h2 style="margin:0 0 8px;font-size:22px;font-weight:900">Oʻyinni yakunlaysizmi?</h2>
      <p class="muted">Natija doskasi chiqariladi. Xohlasangiz hozircha saqlab Bosh sahifaga qaytishingiz ham mumkin.</p>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px;flex-wrap:wrap">
        <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="end-keep">Davom etish</button>
        <a class="hf-btn hf-btn-muted hf-btn-sm" id="end-home" href="#/">Saqlab chiqish</a>
        <button type="button" class="hf-btn hf-btn-danger hf-btn-sm" id="end-now">Yakunlash →</button>
      </div>
    `);
    sc.querySelector("#end-keep").addEventListener("click", modalYop);
    sc.querySelector("#end-home").addEventListener("click", modalYop);
    sc.querySelector("#end-now").addEventListener("click", () => {
      modalYop();
      location.hash = "#/jamoa/natija";
    });
  });
}

/* ---------- Question Modal ---------- */
function savolOch(kalit) {
  const oyin = jamoaOyinOl();
  if (!oyin) return;
  const ui = Math.floor(kalit / 6);
  const qi = kalit % 6;
  const ustun = oyin.ustunlar[ui];
  const savol = ustun.savollar[qi];
  const jamiVaqt = oyin.vaqt;

  joriySavol = {
    kalit,
    ui,
    qi,
    teamCount: oyin.jamoalar.length,
    navbat: oyin.navbat,
    raqib: (oyin.navbat + 1) % oyin.jamoalar.length,
    tortibEga: null,
    narx: NARXLAR[qi],
    ustun,
    savol,
    yashirin: oyin.yashirin[kalit] || null,
    yoqilgan: {},
    javobKorindi: false,
    drawer: null, // null | 'calc' | 'draw'
    noteText: "",
    tugash: jamiVaqt ? Date.now() + jamiVaqt * 1000 : null,
    pauza: false,
    qolganMs: jamiVaqt ? jamiVaqt * 1000 : null,
    tugadiOvoz: false,
  };
  if (typeof getPlayStat !== "function" || getPlayStat(qHistKey(savol)).c === 0) {
    oynalganDebBelgila(savol);
  }
  if (joriySavol.yashirin) ovoz(joriySavol.yashirin === "xazina" ? 980 : 180, 0.35, "triangle");
  savolModalChiz();
}

function javobBeruvchi() {
  const s = joriySavol;
  if (s.yoqilgan.tortib && s.tortibEga !== null) return s.tortibEga;
  if (s.yoqilgan.tuzoq) return s.raqib;
  return s.navbat;
}

function savolAlmashtir(oyin) {
  const s = joriySavol;
  const kat = ALL_KATEGORIYALAR.find((k) => k.id === s.ustun.id);
  if (!kat) return false;
  const tierKey = s.narx === 200 ? "s200" : s.narx === 400 ? "s400" : "s600";
  const usedInCol = new Set(s.ustun.savollar.map((q) => normQKey(qHistKey(q))));
  const picks = smartPick(kat[tierKey] || [], 1, qHistKey, usedInCol);
  if (!picks.length) {
    alertYoz("Bu katak uchun zaxira savol tugadi");
    return false;
  }
  const replacement = picks[0];
  const ustunlar = oyin.ustunlar.map((u, idx) => {
    if (idx !== s.ui) return u;
    const savollar = u.savollar.map((q, qIdx) => (qIdx === s.qi ? replacement : q));
    return { ...u, savollar };
  });
  saqla(JAMOA_KALIT, { ...oyin, ustunlar });
  joriySavol.savol = replacement;
  joriySavol.ustun = ustunlar[s.ui];
  joriySavol.yoqilgan = { ...joriySavol.yoqilgan, almashtir: true };
  oynalganDebBelgila(replacement);
  ovoz(760, 0.14);
  return true;
}

function savolModalChiz() {
  tozala();
  const oyin = jamoaOyinOl();
  const s = joriySavol;
  if (!oyin || !s) return;

  const beruvchi = javobBeruvchi();
  const isInteractive = s.savol && typeof s.savol === "object" && s.savol.type;
  const jamiVaqt = oyin.vaqt;

  const banner = s.yashirin === "xazina"
    ? `<div class="hf-surprise-banner xazina">💰 Xazina! Kim toʻgʻri topsa, ochko ikki baravar (+${s.narx * 2})</div>`
    : s.yashirin === "bomba"
      ? `<div class="hf-surprise-banner bomba">💣 Bomba! Topolmasangiz, ${s.narx} ochko ayriladi</div>`
      : "";

  const metaAt = (idx) => (typeof teamMeta === "function" ? teamMeta(idx) : { cls: idx === 0 ? "t0" : "t1", color: idx === 0 ? "#2f7bff" : "#ff2d55" });
  const N = oyin.jamoalar.length;
  const stealHolders = oyin.jamoalar.map((j, i) => (i !== s.navbat && j.kartalar?.tortib ? i : -1)).filter((i) => i >= 0);
  const almashgan = s.yoqilgan.tuzoq || s.yoqilgan.tortib;
  const puBtns = POWERUP_DEFS.map((p) => {
    const bor = p.key === "tortib"
      ? stealHolders.length > 0
      : oyin.jamoalar[s.navbat]?.kartalar?.[p.key];
    if (!bor && !s.yoqilgan[p.key]) return "";
    const clash = ((p.key === "ikki" || p.key === "hujum") && almashgan) ||
      (p.key === "tuzoq" && s.yoqilgan.tortib) ||
      (p.key === "tortib" && s.yoqilgan.tuzoq);
    const disabled = s.javobKorindi || clash || (p.key === "almashtir" && s.yoqilgan.almashtir);
    return `
      <button type="button" class="hf-pu-btn ${s.yoqilgan[p.key] ? "on" : ""}" data-pu="${p.key}" ${disabled ? "disabled" : ""} title="${h(p.desc)}">
        <span>${p.emoji}</span>
        <span>${h(p.nom)}</span>
      </button>`;
  }).join("");

  let targetBarHtml = "";
  if (N >= 3 && !s.javobKorindi && (s.yoqilgan.hujum || s.yoqilgan.tuzoq)) {
    targetBarHtml = `
      <div class="hf-target-bar">
        <span class="muted" style="font-weight:800">Nishon jamoa:</span>
        ${oyin.jamoalar.map((j, i) => i === s.navbat ? "" : `<button type="button" class="hf-pill-btn" data-target-team="${i}" style="height:28px;font-size:12px;border-color:${s.raqib === i ? metaAt(i).color : "var(--border-default)"};color:${s.raqib === i ? metaAt(i).color : "var(--text-primary)"}">${h(j.nom)}</button>`).join("")}
      </div>`;
  } else if (N >= 3 && !s.javobKorindi && s.yoqilgan.tortib && stealHolders.length > 1) {
    targetBarHtml = `
      <div class="hf-target-bar">
        <span class="muted" style="font-weight:800">Kim tortib oladi:</span>
        ${stealHolders.map((i) => `<button type="button" class="hf-pill-btn" data-steal-team="${i}" style="height:28px;font-size:12px;border-color:${s.tortibEga === i ? metaAt(i).color : "var(--border-default)"};color:${s.tortibEga === i ? metaAt(i).color : "var(--text-primary)"}">${h(oyin.jamoalar[i].nom)}</button>`).join("")}
      </div>`;
  }

  let mediaHtml = "";
  if (s.savol && typeof s.savol === "object") {
    if (s.savol.flag) mediaHtml = `<div class="hf-q-media">${flagSvg(s.savol.flag)}</div>`;
    if (s.savol.logo) mediaHtml = `<div class="hf-q-media">${logoSvg(s.savol.logo)}</div>`;
  }

  const drawerHtml = s.drawer === "calc"
    ? `
      <div class="hf-drawer">
        <textarea class="hf-notepad" id="hf-notepad" placeholder="Bu yerga qayd yozishingiz mumkin...">${h(s.noteText)}</textarea>
        <div class="hf-calc">
          <div class="hf-calc-disp" id="hf-calc-disp">0</div>
          <div class="hf-calc-keys">
            ${["C", "⌫", "%", "/", "7", "8", "9", "*", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "=", "OK"].map((k) => {
              const cls = ["/", "*", "-", "+"].includes(k) ? "op" : k === "=" ? "eq" : "";
              return `<button type="button" class="${cls}" data-ckey="${k}">${k === "OK" ? "00" : k}</button>`;
            }).join("")}
          </div>
        </div>
      </div>`
    : s.drawer === "draw"
      ? `
      <div class="hf-draw-wrap">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div style="display:flex;gap:6px">
            ${["#151515", "#0036ff", "#ff2d55", "#00824a", "#ff9f00"].map((col) => `<button type="button" class="hf-icon-btn" data-dcol="${col}" style="width:28px;height:28px;background:${col};border:2px solid #fff"></button>`).join("")}
          </div>
          <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="hf-draw-clear">Tozalash</button>
        </div>
        <canvas class="hf-draw-canvas" id="hf-draw-canvas"></canvas>
      </div>`
      : "";

  const qolganMs = () => (s.pauza ? s.qolganMs : Math.max(0, (s.tugash || 0) - Date.now()));
  const timerBar = jamiVaqt && !s.javobKorindi
    ? `<div class="hf-timer-track"><div class="hf-timer-fill" id="hf-t-fill" style="width:${(qolganMs() / 1000 / jamiVaqt) * 100}%"></div></div>`
    : "";

  const fmtDelta = (d) => {
    const parts = [];
    d.forEach((v) => { if (v) parts.push(`${v > 0 ? "+" : ""}${v}`); });
    return parts.length ? parts.join(" / ") : "0";
  };
  const dN = ochkoHisobla(s, beruvchi, -1);

  const bottomHtml = s.javobKorindi
    ? `
      <div class="hf-award-row ${N > 2 ? "multi" : ""}">
        ${oyin.jamoalar.map((j, i) => {
          const dT = ochkoHisobla(s, beruvchi, i);
          const roleLbl = beruvchi === i ? "Javob beruvchi" : "Oʻgʻirlash";
          return `<button type="button" class="hf-award-btn ${metaAt(i).cls}" data-win="${i}"><small>${roleLbl} · ${h(fmtDelta(dT))}</small>${h(j.nom)} topdi</button>`;
        }).join("")}
        <button type="button" class="hf-award-btn" data-win="-1"><small>Hech kim · ${h(fmtDelta(dN))}</small>Topolmadi</button>
      </div>`
    : `
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        ${jamiVaqt ? `<button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="hf-t-pause">${s.pauza ? "▶ Davom" : "⏸ Pauza"}</button>
          <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="hf-t-plus">+10s</button>
          <span class="mono" id="hf-t-sec" style="font-size:24px;font-weight:700;min-width:46px;text-align:center">${Math.ceil(qolganMs() / 1000)}</span>` : `<span class="muted">Vaqtsiz</span>`}
      </div>
      ${isInteractive && s.savol.type !== "acting" ? "" : `<button type="button" class="hf-btn hf-btn-primary" id="hf-reveal">Javobni koʻrsatish</button>`}`;

  const scrim = modalOch(`
    <div class="hf-q-top">
      <div class="hf-q-cat">
        <div class="hf-q-cat-art">${catArtSvg(s.ustun.id, s.ustun.belgi)}</div>
        <div>
          <div class="muted" style="font-size:12px;font-weight:800">${h(s.ustun.nom)}</div>
          <div style="font-weight:900;font-size:14px;color:${metaAt(beruvchi).color}">Javob beradi: ${h(oyin.jamoalar[beruvchi].nom)}${s.yoqilgan.ikki_urinish ? " (2 urinish!)" : ""}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <span class="hf-q-pts">${s.narx}</span>
        ${s.javobKorindi ? "" : `<button type="button" class="hf-icon-btn" id="hf-q-close" aria-label="Yopish">✕</button>`}
      </div>
    </div>
    ${timerBar}
    <div class="hf-q-stage" id="hf-q-stage">
      ${banner}
      ${isInteractive
        ? `<div id="hf-iq-mount" style="width:100%;display:flex;flex-direction:column;align-items:center;gap:12px"></div>`
        : `${mediaHtml}<h3 class="hf-q-text">${h(qText(s.savol))}</h3>${s.javobKorindi ? `<div class="hf-q-answer"><small>Toʻgʻri javob</small>${h(qAnswer(s.savol))}</div>` : ""}`}
    </div>
    <div class="hf-q-tools-row">
      <div class="hf-pu-bar">${puBtns}</div>
      <div style="display:flex;gap:6px">
        <button type="button" class="hf-pill-btn" id="hf-btn-calc">🧮 Qayd / Kalk</button>
        <button type="button" class="hf-pill-btn" id="hf-btn-draw">🎨 Doska</button>
      </div>
    </div>
    ${targetBarHtml}
    ${drawerHtml}
    <div class="hf-q-bottom">${bottomHtml}</div>
  `, { wide: true, lockClose: true });

  if (isInteractive) {
    renderInteractiveQuestion(
      scrim.querySelector("#hf-iq-mount"),
      s.savol,
      oyin,
      beruvchi,
      (winIdx) => natijaniYoz(winIdx),
      (winIdx) => ochkoHisobla(s, beruvchi, winIdx)
    );
  }

  // Power-ups
  scrim.querySelectorAll("[data-pu]").forEach((b) => {
    b.addEventListener("click", () => {
      const k = b.dataset.pu;
      if (k === "almashtir") {
        if (savolAlmashtir(jamoaOyinOl())) savolModalChiz();
        return;
      }
      const next = !s.yoqilgan[k];
      s.yoqilgan[k] = next;
      if (k === "tortib") {
        s.tortibEga = next ? (stealHolders[0] ?? s.raqib) : null;
      }
      if (next && (k === "tuzoq" || k === "tortib")) {
        s.yoqilgan.ikki = false;
        s.yoqilgan.hujum = false;
      }
      ovoz(700, 0.08);
      savolModalChiz();
    });
  });

  scrim.querySelectorAll("[data-target-team]").forEach((b) => {
    b.addEventListener("click", () => {
      s.raqib = Number(b.dataset.targetTeam);
      ovoz(620, 0.05);
      savolModalChiz();
    });
  });
  scrim.querySelectorAll("[data-steal-team]").forEach((b) => {
    b.addEventListener("click", () => {
      s.tortibEga = Number(b.dataset.stealTeam);
      ovoz(620, 0.05);
      savolModalChiz();
    });
  });

  // Drawers
  scrim.querySelector("#hf-btn-calc")?.addEventListener("click", () => {
    s.drawer = s.drawer === "calc" ? null : "calc";
    savolModalChiz();
  });
  scrim.querySelector("#hf-btn-draw")?.addEventListener("click", () => {
    s.drawer = s.drawer === "draw" ? null : "draw";
    savolModalChiz();
  });

  if (s.drawer === "calc") {
    scrim.querySelector("#hf-notepad")?.addEventListener("input", (e) => { s.noteText = e.target.value; });
    let expr = "";
    const disp = scrim.querySelector("#hf-calc-disp");
    scrim.querySelectorAll("[data-ckey]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.ckey;
        if (k === "C") expr = "";
        else if (k === "⌫") expr = expr.slice(0, -1);
        else if (k === "%") { try { expr = String(Function(`"use strict";return (${expr || 0})/100`)()); } catch { expr = "Xato"; } }
        else if (k === "=") {
          try {
            if (!/^[0-9+\-*/().\s]+$/.test(expr)) throw new Error();
            const val = Function(`"use strict";return (${expr})`)();
            expr = Number.isFinite(val) ? String(Math.round(val * 10000) / 10000) : "Xato";
          } catch { expr = "Xato"; }
        } else if (k === "OK") expr += "00";
        else expr = expr === "Xato" ? k : expr + k;
        disp.textContent = expr || "0";
      });
    });
  }

  if (s.drawer === "draw") {
    const canvas = scrim.querySelector("#hf-draw-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);
    ctx.lineCap = "round";
    ctx.lineWidth = 4;
    let penColor = "#151515";
    let drawing = false;
    const pt = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    canvas.addEventListener("pointerdown", (e) => {
      drawing = true;
      ctx.strokeStyle = penColor;
      ctx.beginPath();
      const [x, y] = pt(e);
      ctx.moveTo(x, y);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const [x, y] = pt(e);
      ctx.lineTo(x, y);
      ctx.stroke();
    });
    window.addEventListener("pointerup", () => { drawing = false; }, { once: false });
    scrim.querySelectorAll("[data-dcol]").forEach((b) => b.addEventListener("click", () => { penColor = b.dataset.dcol; }));
    scrim.querySelector("#hf-draw-clear").addEventListener("click", () => ctx.clearRect(0, 0, canvas.width, canvas.height));
  }

  // Timer
  if (jamiVaqt && !s.javobKorindi) {
    const secEl = scrim.querySelector("#hf-t-sec");
    const fillEl = scrim.querySelector("#hf-t-fill");
    let lastSec = Math.ceil(qolganMs() / 1000);
    const iv = setInterval(() => {
      const ms = qolganMs();
      const sec = Math.ceil(ms / 1000);
      if (secEl) secEl.textContent = sec;
      if (fillEl) {
        fillEl.style.width = `${Math.min(100, (ms / 1000 / jamiVaqt) * 100)}%`;
        fillEl.classList.toggle("low", sec <= 10);
      }
      if (sec !== lastSec && sec <= 5 && sec > 0 && !s.pauza) ovoz(520, 0.07);
      lastSec = sec;
      if (sec <= 0 && !s.tugadiOvoz) { s.tugadiOvoz = true; ovoz(200, 0.5, "sawtooth"); }
    }, 200);
    tozalashniBelgila(() => clearInterval(iv));

    scrim.querySelector("#hf-t-pause")?.addEventListener("click", (e) => {
      if (s.pauza) { s.pauza = false; s.tugash = Date.now() + s.qolganMs; }
      else { s.pauza = true; s.qolganMs = Math.max(0, s.tugash - Date.now()); }
      e.currentTarget.textContent = s.pauza ? "▶ Davom" : "⏸ Pauza";
    });
    scrim.querySelector("#hf-t-plus")?.addEventListener("click", () => {
      if (s.pauza) s.qolganMs += 10000;
      else s.tugash += 10000;
      ovoz(640, 0.06);
    });
  }

  scrim.querySelector("#hf-q-close")?.addEventListener("click", () => {
    tozala();
    joriySavol = null;
    modalYop();
  });
  scrim.querySelector("#hf-reveal")?.addEventListener("click", () => {
    s.javobKorindi = true;
    ovoz(660, 0.1);
    savolModalChiz();
  });
  scrim.querySelectorAll("[data-win]").forEach((b) => {
    b.addEventListener("click", () => natijaniYoz(Number(b.dataset.win)));
  });
}

function ochkoHisobla(s, beruvchi, kimTopdi) {
  const n = s.teamCount || 2;
  const delta = Array(n).fill(0);
  const base = s.narx;
  const xazinaMult = s.yashirin === "xazina" ? 2 : 1;
  const ownerAnswering = beruvchi === s.navbat;
  const ikki = s.yoqilgan.ikki && ownerAnswering;
  const hujum = s.yoqilgan.hujum && ownerAnswering;
  const full = base * (ikki ? 2 : 1) * xazinaMult;

  if (kimTopdi === beruvchi) {
    delta[beruvchi] += full;
    if (hujum && s.raqib >= 0 && s.raqib < n && s.raqib !== beruvchi) delta[s.raqib] -= full;
    return delta;
  }
  if (kimTopdi >= 0 && kimTopdi < n && kimTopdi !== beruvchi) delta[kimTopdi] += base * xazinaMult;
  if (s.yoqilgan.tuzoq || s.yashirin === "bomba") delta[beruvchi] -= base;
  return delta;
}

function natijaniYoz(kimTopdi) {
  tozala();
  const oyin = jamoaOyinOl();
  const s = joriySavol;
  if (!oyin || !s) return;
  const beruvchi = javobBeruvchi();
  const delta = ochkoHisobla(s, beruvchi, kimTopdi);
  const tortibOwner = s.tortibEga !== null && s.tortibEga !== undefined ? s.tortibEga : s.raqib;
  const egalar = { ikki: s.navbat, hujum: s.navbat, uxlat: s.navbat, tuzoq: s.navbat, almashtir: s.navbat, ikki_urinish: s.navbat, tortib: tortibOwner };

  const jamoalar = oyin.jamoalar.map((j, idx) => {
    const kartalar = { ...j.kartalar };
    Object.keys(s.yoqilgan).forEach((k) => {
      if (s.yoqilgan[k] && egalar[k] === idx) kartalar[k] = false;
    });
    return { ...j, ochko: j.ochko + (delta[idx] || 0), kartalar };
  });

  const tags = [];
  if (s.yashirin === "xazina") tags.push("💰");
  if (s.yashirin === "bomba") tags.push("💣");
  if (s.yoqilgan.ikki) tags.push("×2");
  if (s.yoqilgan.hujum) tags.push("⚔️");
  if (s.yoqilgan.tuzoq) tags.push("🪤");
  const tag = tags.join("");

  const toastParts = [];
  delta.forEach((dv, idx) => {
    if (dv !== 0 && oyin.jamoalar[idx]) toastParts.push(`${oyin.jamoalar[idx].nom} ${dv > 0 ? "+" : ""}${dv}`);
  });
  if (toastParts.length) {
    alertYoz(`${toastParts.join(" · ")}${tag ? " " + tag : ""}`);
  }

  ovoz(kimTopdi >= 0 ? 880 : 220, 0.22);
  saqla(JAMOA_KALIT, {
    ...oyin,
    jamoalar,
    navbat: (oyin.navbat + 1) % oyin.jamoalar.length,
    ochilgan: { ...oyin.ochilgan, [s.kalit]: kimTopdi },
    tileLog: { ...(oyin.tileLog || {}), [s.kalit]: { delta, tag } },
  });
  joriySavol = null;
  modalYop();
  jamoaDoska();
}

/* ---------- Results Poster (#/jamoa/natija) ---------- */
function jamoaNatija() {
  const oyin = jamoaOyinOl();
  if (!oyin) { location.hash = "#/jamoa"; return; }
  saqla(JAMOA_KALIT, { ...oyin, tugadi: true });
  boshQism({ aside: "Natijalar", backHref: "#/" });

  const metaAt = (idx) => (typeof teamMeta === "function" ? teamMeta(idx) : { cls: idx === 0 ? "t0" : "t1", color: idx === 0 ? "#2f7bff" : "#ff2d55" });
  const ranked = oyin.jamoalar.map((j, idx) => ({ ...j, idx })).sort((a, b) => b.ochko - a.ochko);
  const topScore = ranked[0].ochko;
  const coWinners = ranked.filter((r) => r.ochko === topScore);
  const tie = coWinners.length > 1;
  const diff = ranked.length > 1 ? ranked[0].ochko - ranked[1].ochko : 0;

  // Build 6x6 board map (rows 0..5 across 6 columns)
  const recapTiles = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const k = c * 6 + r;
      const who = oyin.ochilgan[k];
      recapTiles.push(`<div class="hf-recap-tile ${who >= 0 ? metaAt(who).cls : ""}"></div>`);
    }
  }

  const wonCount = Object.values(oyin.ochilgan).filter((v) => v >= 0).length;
  const missedCount = Object.values(oyin.ochilgan).filter((v) => v === -1).length;

  ovoz(660, 0.14);
  setTimeout(() => ovoz(880, 0.14), 140);
  setTimeout(() => ovoz(1180, 0.26), 280);

  sahifa(`
    <div class="hf-results">
      <div class="hf-results-hero">
        <div>
          <div class="hf-recap-board">${recapTiles.join("")}</div>
          <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:10px;font-size:12px;font-weight:800" class="muted">
            ${oyin.jamoalar.map((j, idx) => `<span style="color:${metaAt(idx).color}">■ ${h(j.nom)}</span>`).join("")}
          </div>
        </div>
        <div>
          <div class="muted" style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.08em">Yakuniy natija</div>
          <h1 class="hf-results-title">${tie ? "Durrang! 🤝" : `${h(ranked[0].nom)} gʻolib!`}</h1>
          <p class="muted" style="font-size:16px;margin:0">${tie ? `${coWinners.map((c) => h(c.nom)).join(" va ")} teng (${topScore.toLocaleString("ru-RU")}) ochko toʻpladi.` : `${diff.toLocaleString("ru-RU")} ochko farqi bilan gʻalaba.`}</p>
          <div class="hf-results-scores">
            ${ranked.map((r, pos) => `
              <div>
                <div style="font-size:13px;font-weight:800;color:${metaAt(r.idx).color}">${pos + 1}. ${h(r.nom)}</div>
                <div class="hf-results-num">${r.ochko.toLocaleString("ru-RU")}</div>
              </div>`).join("")}
          </div>
          <div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap">
            <button type="button" class="hf-btn hf-btn-primary" id="hf-new-game">Yangi oʻyin →</button>
            <a class="hf-btn hf-btn-ghost" href="#/">Bosh sahifa</a>
          </div>
        </div>
      </div>

      <div class="hf-bonus-strip">
        <span style="font-weight:800">Oʻyin statistikasi:</span>
        <span class="muted">Topilgan savollar: <b>${wonCount}</b> · Topilmagan: <b>${missedCount}</b> · Oʻynalmagan: <b>${36 - Object.keys(oyin.ochilgan).length}</b></span>
      </div>
    </div>
  `);

  document.getElementById("hf-new-game")?.addEventListener("click", () => {
    ochir(JAMOA_KALIT);
    location.hash = "#/jamoa";
  });
}
