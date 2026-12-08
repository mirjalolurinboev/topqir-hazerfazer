/* HazerFazer Team Setup Arena (#/jamoa/sozlash) — 2 to 6 Teams/Players */

const TEAM_PALETTE = [
  { cls: "t0", color: "#2f7bff", rgb: "47 123 255", label: "Koʻk" },
  { cls: "t1", color: "#ff2d55", rgb: "255 45 85", label: "Qizil" },
  { cls: "t2", color: "#00c864", rgb: "0 200 100", label: "Yashil" },
  { cls: "t3", color: "#ff9f00", rgb: "255 159 0", label: "Sariq" },
  { cls: "t4", color: "#9b5de5", rgb: "155 93 229", label: "Binafsha" },
  { cls: "t5", color: "#00c2ff", rgb: "0 194 255", label: "Moviy" },
];

function teamMeta(idx) {
  return TEAM_PALETTE[(Number(idx) || 0) % TEAM_PALETTE.length];
}

const DEFAULT_TEAM_NAMES = [
  "Toshkent Arslonlari",
  "Samarqand Lochinlari",
  "Buxoro Burgutlari",
  "Xorazm Sherlari",
  "Fargʻona Yulduzlari",
  "Andijon Qoplonlari",
];

const JAMOA_NOMLARI = [
  "Choyxona Sherlari", "Divan Akademiklari", "Pult Merosxoʻrlari", "Samarqand Lochinlari",
  "Toshkent Arslonlari", "Palov Qirollari", "Mantiq Ustalar", "Tungi Boyqushlar",
  "Tezkor Javoblar", "Yashirin Qahramonlar", "Orqa Parta", "Koʻcha Arslonlari",
  "Choyxona Majlisi", "Omad Elchilari", "Somsa Batalyoni", "Boshlovchi Jamoa",
  "Buxoro Burgutlari", "Xorazm Sherlari", "Fargʻona Yulduzlari", "Andijon Qoplonlari",
];

const defTeamPus = () => ({ ikki: true, tortib: true, tuzoq: true, hujum: true, uxlat: true, almashtir: true, ikki_urinish: true });

function normSetupCfg(raw) {
  const names = Array.from({ length: 6 }, (_, i) => raw?.names?.[i] || DEFAULT_TEAM_NAMES[i]);
  let pus;
  if (Array.isArray(raw?.pus)) {
    pus = Array.from({ length: 6 }, (_, i) => ({ ...defTeamPus(), ...(raw.pus[i] || {}) }));
  } else {
    pus = [
      { ...defTeamPus(), ...(raw?.pusA || {}) },
      { ...defTeamPus(), ...(raw?.pusB || {}) },
      defTeamPus(), defTeamPus(), defTeamPus(), defTeamPus(),
    ];
  }
  const count = Math.min(6, Math.max(2, Number(raw?.count) || 2));
  return {
    count,
    names,
    pus,
    vaqt: raw && "vaqt" in raw ? raw.vaqt : 60,
    surprises: raw && "surprises" in raw ? Boolean(raw.surprises) : true,
  };
}

let setupCfg = normSetupCfg(ol("topqir-team-setup", null));

function saveSetupCfg() {
  saqla("topqir-team-setup", setupCfg);
}

function jamoaSozlashSahifa() {
  if (!pickerState.jamoaPicks || pickerState.jamoaPicks.length !== 6) {
    location.hash = "#/jamoa";
    return;
  }
  boshQism({ aside: "Jamoalarni sozlash", backHref: "#/jamoa" });

  const renderPuRow = (teamIdx, accentColor) => POWERUP_DEFS.map((p) => {
    const on = Boolean(setupCfg.pus[teamIdx]?.[p.key]);
    return `
      <button type="button" class="hf-pu-toggle ${on ? "on" : ""}" data-pu-team="${teamIdx}" data-pu-key="${p.key}" style="--team-accent:${accentColor}">
        <span class="hf-pu-icon">${p.emoji}</span>
        <span class="hf-pu-name">${h(p.nom)}</span>
      </button>`;
  }).join("");

  const renderPlate = (i) => {
    const meta = teamMeta(i);
    return `
      <div class="hf-team-plate ${meta.cls}">
        <div class="hf-plate-head">
          <span class="hf-plate-dot">${i + 1}-jamoa / oʻyinchi</span>
          <button type="button" class="hf-pill-btn" data-rand-name="${i}" style="height:28px;font-size:12px;background:#24221e;color:#ece7dd;border-color:#ffffff20">🎲 Tasodifiy</button>
        </div>
        <input class="hf-plate-input" id="hf-name-${i}" maxlength="22" value="${h(setupCfg.names[i] || DEFAULT_TEAM_NAMES[i])}" aria-label="${i + 1}-jamoa nomi" />
        <div class="hf-powerups-grid">${renderPuRow(i, meta.color)}</div>
      </div>`;
  };

  const platesHtml = setupCfg.count === 2
    ? `${renderPlate(0)}<div class="hf-vs-badge">VS</div>${renderPlate(1)}`
    : Array.from({ length: setupCfg.count }, (_, i) => renderPlate(i)).join("");

  sahifa(`
    <div class="hf-shell">
      <div class="hf-arena">
        <div class="hf-arena-dots"></div>
        <div class="hf-arena-inner">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
            <div>
              <h1 style="margin:0;font-size:clamp(24px,3.2vw,34px);font-weight:900">Jamoalar va oʻyinchilarni sozlang</h1>
              <p style="margin:4px 0 0;color:#aca8a0;font-size:14px">2 tadan 6 tagacha jamoa yoki yakka oʻyinchi tanlab oʻynashingiz mumkin.</p>
            </div>
            <button type="button" class="hf-pill-btn" id="hf-pu-help" style="background:#262420;color:#ece7dd;border-color:#ffffff24">? Kartalar qanday ishlaydi</button>
          </div>

          <div class="hf-setup-bar" style="padding:12px 16px">
            <div>
              <div style="font-size:12px;font-weight:800;color:#aca8a0;margin-bottom:6px">JAMOA / OʻYINCHI SONI</div>
              <div class="hf-chip-row">
                ${[2, 3, 4, 5, 6].map((n) => `<button type="button" class="hf-chip ${setupCfg.count === n ? "active" : ""}" data-tcount="${n}">${n} ta</button>`).join("")}
              </div>
            </div>
            <button type="button" class="hf-pill-btn" id="hf-toggle-all-pu" style="background:#24221e;color:#ece7dd;border-color:#ffffff24">🃏 Barcha kartalar: yoqish / oʻchirish</button>
          </div>

          <div class="hf-vs-row ${setupCfg.count >= 3 ? "multi" : ""}">
            ${platesHtml}
          </div>

          <div class="hf-setup-bar">
            <div>
              <div style="font-size:12px;font-weight:800;color:#aca8a0;margin-bottom:6px">SAVOL VAQTI</div>
              <div class="hf-chip-row">
                ${[null, 30, 60, 90].map((v) => `<button type="button" class="hf-chip ${setupCfg.vaqt === v ? "active" : ""}" data-vaqt="${v ?? "none"}">${v === null ? "Vaqtsiz" : `${v} sek`}</button>`).join("")}
              </div>
            </div>
            <div>
              <div style="font-size:12px;font-weight:800;color:#aca8a0;margin-bottom:6px">YASHIRIN KATAKLAR (XAZINA / BOMBA)</div>
              <div class="hf-chip-row">
                <button type="button" class="hf-chip ${setupCfg.surprises ? "active" : ""}" data-surp="1">Yoqilgan</button>
                <button type="button" class="hf-chip ${!setupCfg.surprises ? "active" : ""}" data-surp="0">Oʻchiq</button>
              </div>
            </div>
            <button type="button" class="hf-btn hf-btn-lg" id="hf-start-match" style="background:#ece7dd;color:#151515">Oʻyinni boshlash →</button>
          </div>
        </div>
      </div>
    </div>
  `);

  ilova.querySelectorAll("[data-tcount]").forEach((b) => {
    b.addEventListener("click", () => {
      setupCfg.count = Number(b.dataset.tcount);
      saveSetupCfg();
      ovoz(640, 0.06);
      jamoaSozlashSahifa();
    });
  });

  document.getElementById("hf-toggle-all-pu")?.addEventListener("click", () => {
    const anyOff = setupCfg.pus.slice(0, setupCfg.count).some((p) => POWERUP_DEFS.some((d) => !p[d.key]));
    for (let i = 0; i < setupCfg.count; i++) {
      POWERUP_DEFS.forEach((d) => { setupCfg.pus[i][d.key] = anyOff; });
    }
    saveSetupCfg();
    ovoz(680, 0.07);
    jamoaSozlashSahifa();
  });

  for (let idx = 0; idx < setupCfg.count; idx++) {
    const inp = document.getElementById(`hf-name-${idx}`);
    inp?.addEventListener("input", () => {
      setupCfg.names[idx] = inp.value;
      saveSetupCfg();
    });
  }

  ilova.querySelectorAll("[data-rand-name]").forEach((b) => {
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.randName);
      const taken = new Set(setupCfg.names.slice(0, setupCfg.count).filter((_, i) => i !== idx));
      const pool = JAMOA_NOMLARI.filter((n) => !taken.has(n));
      const pick = tanla(pool.length ? pool : JAMOA_NOMLARI);
      setupCfg.names[idx] = pick;
      document.getElementById(`hf-name-${idx}`).value = pick;
      saveSetupCfg();
      ovoz(580, 0.06);
    });
  });

  ilova.querySelectorAll("[data-pu-team]").forEach((b) => {
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.puTeam);
      const pk = b.dataset.puKey;
      setupCfg.pus[idx][pk] = !setupCfg.pus[idx][pk];
      saveSetupCfg();
      b.classList.toggle("on", setupCfg.pus[idx][pk]);
      ovoz(680, 0.05);
    });
  });

  ilova.querySelectorAll("[data-vaqt]").forEach((b) => {
    b.addEventListener("click", () => {
      setupCfg.vaqt = b.dataset.vaqt === "none" ? null : Number(b.dataset.vaqt);
      saveSetupCfg();
      jamoaSozlashSahifa();
    });
  });

  ilova.querySelectorAll("[data-surp]").forEach((b) => {
    b.addEventListener("click", () => {
      setupCfg.surprises = b.dataset.surp === "1";
      saveSetupCfg();
      jamoaSozlashSahifa();
    });
  });

  document.getElementById("hf-pu-help")?.addEventListener("click", () => {
    const sc = modalOch(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <h2 style="margin:0;font-size:20px;font-weight:900">Jamoa kartalari qoidalari</h2>
        <button type="button" class="hf-icon-btn" id="puh-x">✕</button>
      </div>
      <div style="display:grid;gap:10px">
        ${POWERUP_DEFS.map((p) => `
          <div class="hf-resume-bar">
            <div>
              <b>${p.emoji} ${h(p.nom)}</b> <span class="muted" style="font-size:12px">· ${h(p.when)}</span>
              <div class="muted" style="font-size:13px">${h(p.desc)}</div>
            </div>
          </div>`).join("")}
      </div>
    `);
    sc.querySelector("#puh-x").addEventListener("click", modalYop);
  });

  document.getElementById("hf-start-match")?.addEventListener("click", () => {
    const names = Array.from({ length: setupCfg.count }, (_, i) => (setupCfg.names[i] || "").trim() || `${i + 1}-jamoa`);
    const pusList = Array.from({ length: setupCfg.count }, (_, i) => ({ ...setupCfg.pus[i] }));
    yangiOyin(names, setupCfg.vaqt, setupCfg.surprises, pusList);
    jamoaGildirakSpin();
  });
}

function jamoaGildirakSpin() {
  const oyin = jamoaOyinOl();
  if (!oyin) return;
  const names = oyin.jamoalar.map((j) => j.nom);
  const N = names.length;
  const rand = typeof secureRandom === "function" ? secureRandom() : Math.random();
  const winner = Math.floor(rand * N);
  const sc = modalOch(`
    <div class="center" style="padding:18px 8px" data-lock-esc="1">
      <div class="muted" style="font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase">Kim boshlaydi? (${N} ta jamoa)</div>
      <div id="hf-spin-name" style="font-size:clamp(26px,4vw,38px);font-weight:900;margin:22px 0;min-height:48px;color:var(--color-sky)">🎡</div>
      <div id="hf-spin-done"></div>
    </div>
  `, { lockClose: true });

  let step = 0;
  const baseRot = Math.max(14, N * 4);
  const rem = baseRot % N;
  const maxSteps = baseRot + ((winner - rem + N) % N);

  const tick = () => {
    const el = sc.querySelector("#hf-spin-name");
    if (!el || !document.body.contains(sc)) return;
    const idx = step % N;
    el.textContent = names[idx];
    el.style.color = teamMeta(idx).color;
    ovoz(380 + idx * 90, 0.04, "triangle", 0.05);
    if (step >= maxSteps) {
      ovoz(880, 0.25);
      const cur = jamoaOyinOl();
      if (cur) saqla(JAMOA_KALIT, { ...cur, navbat: winner, boshlandi: true });
      const done = sc.querySelector("#hf-spin-done");
      if (done) {
        done.innerHTML = `<p style="font-weight:800">${h(names[winner])} boshlaydi!</p><button type="button" class="hf-btn hf-btn-primary" id="hf-go-board">Doskaga oʻtish →</button>`;
        done.querySelector("#hf-go-board").addEventListener("click", () => {
          modalYop();
          location.hash = "#/jamoa/doska";
        });
      }
      return;
    }
    step++;
    setTimeout(tick, 55 + step * 9);
  };
  tick();
}
