/* HazerFazer Team Setup Arena (#/jamoa/sozlash) */

const JAMOA_NOMLARI = [
  "Choyxona Sherlari", "Divan Akademiklari", "Pult Merosxoʻrlari", "Samarqand Lochinlari",
  "Toshkent Arslonlari", "Palov Qirollari", "Mantiq Ustalar", "Tungi Boyqushlar",
  "Tezkor Javoblar", "Yashirin Qahramonlar", "Orqa Parta", "Koʻcha Arslonlari",
  "Choyxona Majlisi", "Omad Elchilari", "Somsa Batalyoni", "Boshlovchi Jamoa",
];

let setupCfg = ol("topqir-team-setup", {
  names: ["Toshkent Arslonlari", "Samarqand Lochinlari"],
  pusA: { ikki: true, tortib: true, tuzoq: true, hujum: true, uxlat: true, almashtir: true, ikki_urinish: true },
  pusB: { ikki: true, tortib: true, tuzoq: true, hujum: true, uxlat: true, almashtir: true, ikki_urinish: true },
  vaqt: 60,
  surprises: true,
});

function jamoaSozlashSahifa() {
  if (!pickerState.jamoaPicks || pickerState.jamoaPicks.length !== 6) {
    location.hash = "#/jamoa";
    return;
  }
  boshQism({ aside: "Jamoalarni sozlash", backHref: "#/jamoa" });

  const renderPuRow = (teamKey, cls) => POWERUP_DEFS.map((p) => {
    const on = Boolean(setupCfg[teamKey][p.key]);
    return `
      <button type="button" class="hf-pu-toggle ${on ? "on" : ""}" data-pu-team="${teamKey}" data-pu-key="${p.key}" style="--team-accent:${cls === "a" ? "var(--color-sky)" : "var(--color-rose)"}">
        <span class="hf-pu-icon">${p.emoji}</span>
        <span class="hf-pu-name">${h(p.nom)}</span>
      </button>`;
  }).join("");

  sahifa(`
    <div class="hf-shell">
      <div class="hf-arena">
        <div class="hf-arena-dots"></div>
        <div class="hf-arena-inner">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
            <div>
              <h1 style="margin:0;font-size:clamp(24px,3.2vw,34px);font-weight:900">Jamoalarni sozlang</h1>
              <p style="margin:4px 0 0;color:#aca8a0;font-size:14px">Nomlarni yozing va har bir jamoa uchun kartalarni yoqing.</p>
            </div>
            <button type="button" class="hf-pill-btn" id="hf-pu-help" style="background:#262420;color:#ece7dd;border-color:#ffffff24">? Kartalar qanday ishlaydi</button>
          </div>

          <div class="hf-vs-row">
            <div class="hf-team-plate a">
              <div class="hf-plate-head">
                <span class="hf-plate-dot">1-jamoa</span>
                <button type="button" class="hf-pill-btn" data-rand-name="0" style="height:28px;font-size:12px;background:#24221e;color:#ece7dd;border-color:#ffffff20">🎲 Tasodifiy</button>
              </div>
              <input class="hf-plate-input" id="hf-name-0" maxlength="22" value="${h(setupCfg.names[0])}" aria-label="1-jamoa nomi" />
              <div class="hf-powerups-grid">${renderPuRow("pusA", "a")}</div>
            </div>

            <div class="hf-vs-badge">VS</div>

            <div class="hf-team-plate b">
              <div class="hf-plate-head">
                <span class="hf-plate-dot">2-jamoa</span>
                <button type="button" class="hf-pill-btn" data-rand-name="1" style="height:28px;font-size:12px;background:#24221e;color:#ece7dd;border-color:#ffffff20">🎲 Tasodifiy</button>
              </div>
              <input class="hf-plate-input" id="hf-name-1" maxlength="22" value="${h(setupCfg.names[1])}" aria-label="2-jamoa nomi" />
              <div class="hf-powerups-grid">${renderPuRow("pusB", "b")}</div>
            </div>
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

  [0, 1].forEach((idx) => {
    const inp = document.getElementById(`hf-name-${idx}`);
    inp?.addEventListener("input", () => {
      setupCfg.names[idx] = inp.value;
      saqla("topqir-team-setup", setupCfg);
    });
  });

  ilova.querySelectorAll("[data-rand-name]").forEach((b) => {
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.randName);
      const other = setupCfg.names[1 - idx];
      const pick = tanla(JAMOA_NOMLARI.filter((n) => n !== other));
      setupCfg.names[idx] = pick;
      document.getElementById(`hf-name-${idx}`).value = pick;
      saqla("topqir-team-setup", setupCfg);
      ovoz(580, 0.06);
    });
  });

  ilova.querySelectorAll("[data-pu-team]").forEach((b) => {
    b.addEventListener("click", () => {
      const tk = b.dataset.puTeam;
      const pk = b.dataset.puKey;
      setupCfg[tk][pk] = !setupCfg[tk][pk];
      saqla("topqir-team-setup", setupCfg);
      b.classList.toggle("on", setupCfg[tk][pk]);
      ovoz(680, 0.05);
    });
  });

  ilova.querySelectorAll("[data-vaqt]").forEach((b) => {
    b.addEventListener("click", () => {
      setupCfg.vaqt = b.dataset.vaqt === "none" ? null : Number(b.dataset.vaqt);
      saqla("topqir-team-setup", setupCfg);
      jamoaSozlashSahifa();
    });
  });

  ilova.querySelectorAll("[data-surp]").forEach((b) => {
    b.addEventListener("click", () => {
      setupCfg.surprises = b.dataset.surp === "1";
      saqla("topqir-team-setup", setupCfg);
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
    const n0 = (setupCfg.names[0] || "").trim() || "1-jamoa";
    const n1 = (setupCfg.names[1] || "").trim() || "2-jamoa";
    yangiOyin([n0, n1], setupCfg.vaqt, setupCfg.surprises, { ...setupCfg.pusA }, { ...setupCfg.pusB });
    jamoaGildirakSpin();
  });
}

function jamoaGildirakSpin() {
  const oyin = jamoaOyinOl();
  if (!oyin) return;
  const names = oyin.jamoalar.map((j) => j.nom);
  const winner = Math.random() < 0.5 ? 0 : 1;
  const sc = modalOch(`
    <div class="center" style="padding:18px 8px" data-lock-esc="1">
      <div class="muted" style="font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase">Kim boshlaydi?</div>
      <div id="hf-spin-name" style="font-size:clamp(26px,4vw,38px);font-weight:900;margin:22px 0;min-height:48px;color:var(--color-sky)">🎡</div>
      <div id="hf-spin-done"></div>
    </div>
  `, { lockClose: true });

  let step = 0;
  const maxSteps = 16 + winner;
  const tick = () => {
    const el = sc.querySelector("#hf-spin-name");
    if (!el || !document.body.contains(sc)) return;
    const idx = step % 2;
    el.textContent = names[idx];
    el.style.color = idx === 0 ? "var(--color-sky)" : "var(--color-rose)";
    ovoz(420 + idx * 180, 0.04, "triangle", 0.05);
    step++;
    if (step <= maxSteps) {
      setTimeout(tick, 55 + step * 10);
      return;
    }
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
  };
  tick();
}
