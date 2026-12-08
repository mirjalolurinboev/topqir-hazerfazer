/* Kino jangi (#/kino, #/kk/XXXX) restyled in HazerFazer design */

function kinoKirish() {
  boshQism({ aside: "Kino jangi", backHref: "#/" });
  const ism = ol("topqir-onlayn-ism", "");
  sahifa(`
    <div class="hf-room-stage" style="--glow:var(--color-rose)">
      <div class="hf-room-card">
        <div style="font-size:44px">🎬</div>
        <h1 style="margin:6px 0 8px">Kino jangi</h1>
        <p style="color:#aca8a0;margin:0 0 18px">Ikki kinoshunos bellashadi: 1-bosqich «Men kimman?» (yashirin kino qahramoni), 2-bosqich 20 ta raqamli kino savol, durang boʻlsa Blits!</p>
        <div style="display:grid;gap:12px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <input class="hf-room-input" id="kn-p1" maxlength="16" value="${h(ism || "1-oʻyinchi")}" placeholder="1-oʻyinchi" />
            <input class="hf-room-input" id="kn-p2" maxlength="16" value="2-oʻyinchi" placeholder="2-oʻyinchi" />
          </div>
          <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="kn-local" style="background:#ece7dd;color:#151515">Bitta ekranda boshlash →</button>
        </div>
      </div>
    </div>
  `);

  document.getElementById("kn-local").onclick = () => {
    const n1 = ismTozala(document.getElementById("kn-p1").value) || "1-oʻyinchi";
    const n2 = ismTozala(document.getElementById("kn-p2").value) || "2-oʻyinchi";
    kinoStartLocal([n1, n2]);
  };
}

function kinoHavoladan(kod) {
  boshQism({ aside: `Kino jangi · ${kod}`, backHref: "#/kino" });
  kinoKirish();
}

function kinoStartLocal(names) {
  const savollar = smartPick(KINO_SAVOLLAR, 25, (s) => s[0]).map(([matn, togri, xatolar, tur]) => {
    markPlayed(matn);
    return { matn, togri, tur, variantlar: aralash([togri, ...xatolar]) };
  });
  const [c0, c1] = smartPick(KINO_QAHRAMONLAR, 2, (c) => `kinochar:${c}`);
  c0 && markPlayed(`kinochar:${c0}`);
  c1 && markPlayed(`kinochar:${c1}`);
  const state = {
    names,
    ochko: [0, 0],
    bosqich: "kimman", // kimman | raqamlar | tugadi
    chars: [c0, c1],
    seen: [false, false],
    raqamlar: savollar.slice(0, 20),
    opened: {},
    navbat: 0,
    cur: null,
  };

  const draw = () => {
    const headerBar = `
      <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin-bottom:16px">
        <div class="hf-team-bar a ${state.navbat === 0 ? "active" : ""}"><b>${h(state.names[0])}</b><span class="hf-team-score">${state.ochko[0]}</span></div>
        <span class="hf-pill-btn">${state.bosqich === "kimman" ? "1-bosqich · Men kimman?" : state.bosqich === "raqamlar" ? "2-bosqich · 20 savol" : "Yakun"}</span>
        <div class="hf-team-bar b ${state.navbat === 1 ? "active" : ""}"><b>${h(state.names[1])}</b><span class="hf-team-score">${state.ochko[1]}</span></div>
      </div>`;

    if (state.bosqich === "kimman") {
      sahifa(`
        <div class="hf-shell">
          ${headerBar}
          <div class="hf-arena">
            <div class="hf-arena-dots"></div>
            <div class="hf-arena-inner center">
              <h2 style="margin:0">Yashirin qahramonni toping!</h2>
              <p style="color:#aca8a0;margin:0">Har bir oʻyinchi RAQIBINING qahramonini koʻrib oladi, keyin navbat bilan «Ha/Yoʻq» savollari beradi.</p>
              <div class="hf-iq-grid">
                ${[0, 1].map((i) => `
                  <div class="hf-iq-box ${i === 0 ? "a" : "b"}" style="background:#171614">
                    <b>${h(state.names[i])} uchun (raqib qahramoni):</b>
                    <div style="font-size:22px;font-weight:900;color:var(--color-yellow);min-height:32px">${state.seen[i] ? h(state.chars[1 - i]) : "••••••"}</div>
                    <div style="display:flex;gap:8px;justify-content:center">
                      <button type="button" class="hf-pill-btn" data-kpeek="${i}" style="background:#262420;color:#ece7dd;border-color:#ffffff22">${state.seen[i] ? "Yashirish" : "👁 Koʻrish"}</button>
                      <button type="button" class="hf-pill-btn" data-kwin="${i}" style="background:var(--color-green);color:#0b2416;border:0">Topdi (+1)</button>
                    </div>
                  </div>`).join("")}
              </div>
              <button type="button" class="hf-btn hf-btn-primary" id="kn-to-2" style="background:#ece7dd;color:#151515;margin:0 auto">2-bosqichga oʻtish →</button>
            </div>
          </div>
        </div>`);
      ilova.querySelectorAll("[data-kpeek]").forEach((b) => {
        b.onclick = () => { const i = Number(b.dataset.kpeek); state.seen[i] = !state.seen[i]; draw(); };
      });
      ilova.querySelectorAll("[data-kwin]").forEach((b) => {
        b.onclick = () => { state.ochko[Number(b.dataset.kwin)]++; state.bosqich = "raqamlar"; ovoz(880, 0.2); draw(); };
      });
      document.getElementById("kn-to-2").onclick = () => { state.bosqich = "raqamlar"; draw(); };
      return;
    }

    if (state.bosqich === "raqamlar") {
      if (state.cur !== null) {
        const q = state.raqamlar[state.cur];
        sahifa(`
          <div class="hf-shell">
            ${headerBar}
            <div class="hf-room-card" style="max-width:660px">
              <div class="mono" style="color:#aca8a0">${state.cur + 1}-savol · ${h(state.names[state.navbat])} navbati</div>
              <h2 style="font-size:${q.tur === "emoji" ? "44px" : "24px"};text-align:center;margin:18px 0">${h(q.matn)}</h2>
              <div class="hf-opt-grid">
                ${q.variantlar.map((v) => `<button type="button" class="hf-opt-btn" data-kq="${h(v)}">${h(v)}</button>`).join("")}
              </div>
            </div>
          </div>`);
        ilova.querySelectorAll("[data-kq]").forEach((b) => {
          b.onclick = () => {
            const ok = b.dataset.kq === q.togri;
            if (ok) state.ochko[state.navbat]++;
            state.opened[state.cur] = ok ? state.navbat : -1;
            ovoz(ok ? 840 : 240, 0.16);
            alertYoz(ok ? `Toʻgʻri! (${q.togri})` : `Xato! Toʻgʻri javob: ${q.togri}`);
            state.cur = null;
            state.navbat = 1 - state.navbat;
            if (Object.keys(state.opened).length >= 20) state.bosqich = "tugadi";
            draw();
          };
        });
        return;
      }

      sahifa(`
        <div class="hf-shell">
          ${headerBar}
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;max-width:680px;margin:0 auto">
            ${state.raqamlar.map((_, i) => {
              const st = state.opened[i];
              const cls = st === 0 ? "a" : st === 1 ? "b" : st === -1 ? "spent" : "";
              return `<button type="button" class="hf-tile ${st !== undefined ? "spent " + cls : ""}" data-knum="${i}" ${st !== undefined ? "disabled" : ""}>${i + 1}</button>`;
            }).join("")}
          </div>
          <div class="center" style="margin-top:18px">
            <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="kn-fin">Oʻyinni yakunlash</button>
          </div>
        </div>`);
      ilova.querySelectorAll("[data-knum]").forEach((b) => {
        b.onclick = () => { state.cur = Number(b.dataset.knum); draw(); };
      });
      document.getElementById("kn-fin").onclick = () => { state.bosqich = "tugadi"; draw(); };
      return;
    }

    const win = state.ochko[0] === state.ochko[1] ? "Durrang! 🤝" : `${h(state.ochko[0] > state.ochko[1] ? state.names[0] : state.names[1])} gʻolib! 🏆`;
    sahifa(`
      <div class="hf-room-stage" style="--glow:var(--color-yellow)">
        <div class="hf-room-card center">
          <div style="font-size:54px">🎬</div>
          <h1>${win}</h1>
          <p class="mono" style="font-size:28px">${state.ochko[0]} : ${state.ochko[1]}</p>
          <a class="hf-btn hf-btn-primary" href="#/kino" style="background:#ece7dd;color:#151515">Yana oʻynash</a>
        </div>
      </div>`);
  };
  draw();
}
