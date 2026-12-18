/* 1:1 HazerFazer Home Screen + How-To-Play 2-Tab Guide + Room Code Join Modal */

function boshSahifa() {
  boshQism();
  const saved = typeof jamoaOyinOl === "function" ? jamoaOyinOl() : null;
  const resumeHtml = saved && !saved.tugadi
    ? `<div class="hf-resume-bar">
         <div>
           <b>Tugallanmagan oʻyin bor</b>
           <div class="hf-resume-score">${saved.jamoalar.map((j) => `${h(j.nom)} ${j.ochko}`).join(" · ")} · ${Object.keys(saved.ochilgan).length}/36 katak</div>
         </div>
         <a class="hf-btn hf-btn-primary hf-btn-sm" href="#/jamoa/doska">Davom ettirish →</a>
       </div>`
    : "";

  const dayNum = new Date().getDate();
  const minis = [
    { bg: "#2f7bff", sym: "🏳️" },
    { bg: "#00c2ff", sym: "📍" },
    { bg: "#6a2bd9", sym: "⚖️" },
    { bg: "#ff0aa0", sym: "🧭" },
    { bg: "#ff2d55", sym: "42" },
    { bg: "#ff3d00", sym: "♞" },
    { bg: "#ff9f00", sym: "↗" },
    { bg: "#ffc400", sym: "〰" },
    { bg: "#00e676", sym: "🎨" },
    { bg: "#4dfa9a", sym: "👁" },
  ];

  sahifa(`
    <div class="hf-home-wrap">
      ${resumeHtml}

      <div class="hf-home-cards">
        <!-- Card 1: Team vs Team -->
        <section class="hf-mode-card" aria-label="Jamoa vs jamoa">
          <div class="hf-mode-art">${homeTeamArt()}</div>
          <div class="hf-mode-body">
            <div class="hf-mode-head">
              <h2>Jamoa vs jamoa</h2>
              <button type="button" class="hf-q-circle" data-guide="jamoa" aria-label="Qanday oʻynaladi">?</button>
            </div>
            <div class="hf-mode-meta">2–6 jamoa · 6 kategoriya · 36 ta savol · bitta ekran</div>
            <div class="hf-mode-actions">
              <a class="hf-btn hf-btn-primary hf-btn-block" href="#/jamoa">Oʻyinni boshlash →</a>
            </div>
          </div>
        </section>

        <!-- Card 2: Free for All (Onlayn xona) -->
        <section class="hf-mode-card" aria-label="Onlayn xona">
          <div class="hf-mode-art">${homeFfaArt()}</div>
          <div class="hf-mode-body">
            <div class="hf-mode-head">
              <h2>Onlayn bellashuv</h2>
              <button type="button" class="hf-q-circle" data-guide="onlayn" aria-label="Qanday oʻynaladi">?</button>
            </div>
            <div class="hf-mode-meta"><span class="hf-mode-meta-link">16 kishigacha bepul</span> · har kim oʻz telefonida</div>
            <div class="hf-mode-actions">
              <a class="hf-btn hf-btn-primary hf-btn-block" href="#/onlayn">Xona ochish →</a>
              <button type="button" class="hf-sub-link" id="hf-join-room-btn">Xona kodi bilan kirish</button>
            </div>
          </div>
        </section>

        <!-- Card 3: Party Games -->
        <section class="hf-mode-card" aria-label="Ziyofat oʻyinlari">
          <div class="hf-mode-art">${homePartyArt()}</div>
          <div class="hf-mode-body">
            <div class="hf-mode-head">
              <h2>Ziyofat oʻyinlari</h2>
              <button type="button" class="hf-q-circle" data-guide="ziyofat" aria-label="Qanday oʻynaladi">?</button>
            </div>
            <div class="hf-mode-meta">9 ta oʻyin · 2–16 oʻyinchi</div>
            <div class="hf-mode-actions">
              <a class="hf-btn hf-btn-primary hf-btn-block" href="#/ziyofat">Oʻyin tanlash →</a>
              <button type="button" class="hf-sub-link" id="hf-join-party-btn">Xona kodi</button>
            </div>
          </div>
        </section>
      </div>

      <!-- Tabletop & X-O Strip -->
      <a class="hf-today-bar hf-stol-bar" href="#/stol">
        <div class="hf-today-left">
          <div class="hf-stol-leaf">
            <svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
              <path d="M7 7l10 10M17 7L7 17" stroke="#2f7bff" stroke-width="3.4" stroke-linecap="round"/>
              <circle cx="25" cy="24" r="5" fill="none" stroke="#ff2d55" stroke-width="3.2"/>
              <polygon points="26,6 31,14 21,14" fill="none" stroke="#00e676" stroke-width="2.4" stroke-linejoin="round"/>
            </svg>
          </div>
          <div>
            <h3>X-O va Stol oʻyinlari</h3>
            <p>6 ta oʻyin · 2–3 kishi · birga-bir, jamoaviy va onlayn</p>
          </div>
        </div>
        <div class="hf-today-right">
          <div class="hf-today-minis hf-stol-minis">
            ${(typeof STOL_GAMES !== "undefined" ? STOL_GAMES : []).map((g) => `<div class="hf-today-mini" style="background:${g.color}">${typeof stolHomeMiniSvg === "function" ? stolHomeMiniSvg(g.id) : ""}</div>`).join("")}
          </div>
          <span class="hf-icon-btn" style="background:var(--color-ink);color:var(--ink-on-ink);border:0">→</span>
        </div>
      </a>

      <!-- Today's Challenges Strip -->
      <a class="hf-today-bar" href="#/bugun">
        <div class="hf-today-left">
          <div class="hf-cal-leaf">${dayNum}</div>
          <div>
            <h3>Bugungi sinovlar</h3>
            <p>12 ta kunlik oʻyin · bir kishi, ikki daqiqa</p>
          </div>
        </div>
        <div class="hf-today-right">
          <div class="hf-today-minis">
            ${minis.map((m) => `<div class="hf-today-mini" style="background:${m.bg}">${m.sym}</div>`).join("")}
          </div>
          <span class="hf-icon-btn" style="background:var(--color-ink);color:var(--ink-on-ink);border:0">→</span>
        </div>
      </a>

      <!-- Bonus Uzbek Modes -->
      <div class="hf-bonus-strip">
        <span class="muted" style="font-size:13px;font-weight:800">Qoʻshimcha oʻzbekcha rejimlar:</span>
        <div class="hf-bonus-links">
          <a class="hf-pill-btn" href="#/stol/xo">✕○ X-Nolik (2–3 kishi)</a>
          <a class="hf-pill-btn" href="#/kino">🎬 Kino jangi</a>
          <a class="hf-pill-btn" href="#/duel">⚔️ Ikki kishilik duel</a>
        </div>
      </div>
    </div>
  `);

  // Animate home board preview tiles gently
  const tiles = [...ilova.querySelectorAll(".hf-pic-tile")];
  if (tiles.length) {
    const iv = setInterval(() => {
      const t = tanla(tiles);
      const cls = t.classList.contains("a") ? "b" : t.classList.contains("b") ? "" : "a";
      t.className = `hf-pic-tile ${cls}`;
    }, 1100);
    tozalashniBelgila(() => clearInterval(iv));
  }

  ilova.querySelectorAll("[data-guide]").forEach((b) => {
    b.addEventListener("click", () => guideModalOch(b.dataset.guide));
  });
  document.getElementById("hf-join-room-btn")?.addEventListener("click", () => roomCodeDialog("onlayn"));
  document.getElementById("hf-join-party-btn")?.addEventListener("click", () => roomCodeDialog("ziyofat"));
}

function roomCodeDialog(kind) {
  const title = kind === "ziyofat"
    ? "Ziyofat xonasiga kirish"
    : kind === "stol"
      ? "Stol oʻyini xonasiga kirish"
      : "Xona kodi bilan kirish";
  const scrim = modalOch(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
      <h2 style="margin:0;font-size:22px;font-weight:900">${title}</h2>
      <button type="button" class="hf-icon-btn" id="m-close">✕</button>
    </div>
    <p class="muted" style="margin-top:0">Doʻstingiz yuborgan 4 harfli xona kodini kiriting.</p>
    <div style="display:flex;flex-direction:column;gap:12px">
      <input class="hf-search-input" id="m-code" maxlength="4" placeholder="Masalan: XPFA" style="padding-left:16px;text-transform:uppercase;letter-spacing:.18em;font-family:var(--font-mono);font-size:20px;height:48px;text-align:center" />
      <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="m-go">Davom etish →</button>
    </div>
  `);
  const inp = scrim.querySelector("#m-code");
  inp.focus();
  inp.addEventListener("input", () => {
    inp.value = inp.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
  });
  const submit = () => {
    const kod = inp.value.trim();
    if (kod.length !== 4) { alertYoz("Kod 4 ta harfdan iborat boʻlishi kerak"); return; }
    modalYop();
    location.hash = kind === "stol" ? `#/st/${kod}` : `#/k/${kod}`;
  };
  scrim.querySelector("#m-go").addEventListener("click", submit);
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
  scrim.querySelector("#m-close").addEventListener("click", modalYop);
}

function guideModalOch(tab = "jamoa") {
  let active = tab === "maxsus" ? "maxsus" : "jamoa";
  const render = () => {
    const body = active === "jamoa"
      ? `
        <div style="display:grid;gap:12px">
          <div class="hf-resume-bar"><div><b>1. Olti kategoriya, 36 ta katak</b><div class="muted">Har bir kategoriyada 200, 400 va 600 ochkolik 6 ta savol bor — qiyinlashgani sari ochko oshadi.</div></div></div>
          <div class="hf-resume-bar"><div><b>2. Gʻildirak va navbat</b><div class="muted">Kim boshlashini tasodifiy gʻildirak hal qiladi. Navbatdagi jamoa katak tanlaydi.</div></div></div>
          <div class="hf-resume-bar"><div><b>3. Ikkala jamoa ham javob beradi</b><div class="muted">Avval navbatdagi jamoa, adashsa raqib jamoa javob berishi mumkin.</div></div></div>
          <div class="hf-resume-bar"><div><b>4. Oʻyinni burib yuboradigan 7 ta karta</b><div class="muted">Ikki baravar (×2), Tortib olish, Tuzoq, Hujum, Uxlat, Almashtir va Ikki urinish kartalari.</div></div></div>
          <div class="hf-resume-bar"><div><b>5. Yashirin kataklar</b><div class="muted">Doskada 2 ta Xazina (×2 ochko) va 1 ta Bomba (topolmasa ochko ayiradi) yashiringan.</div></div></div>
        </div>`
      : `
        <div style="display:grid;gap:10px">
          <div class="hf-resume-bar"><div><b>🎯 Eng yaqin yutadi</b><div class="muted">Javob raqam. Ikkala jamoa ham taxmin kiritadi — haqiqiy qiymatga eng yaqini ochko oladi.</div></div></div>
          <div class="hf-resume-bar"><div><b>⏱️ Koʻr sekundomer</b><div class="muted">Raqamlar bir necha soniyadan keyin yoʻqoladi! Nishon vaqtga eng yaqin toʻxtatgan jamoa yutadi.</div></div></div>
          <div class="hf-resume-bar"><div><b>📊 Tartibga sol</b><div class="muted">4 ta elementni toʻgʻri tartibda joylashtiring.</div></div></div>
          <div class="hf-resume-bar"><div><b>🔦 Lazer labirinti</b><div class="muted">Oynalar qisqa vaqt koʻrinib yoʻqoladi. Lazer qaysi portdan chiqishini xotiradan toping.</div></div></div>
          <div class="hf-resume-bar"><div><b>🦆 Oʻrdak yoʻli</b><div class="muted">Yoʻnalish strelkalarini eslab qolib, oʻrdak qaysi katakda toʻxtashini belgilang.</div></div></div>
          <div class="hf-resume-bar"><div><b>🎭 Imo-ishora va Chizish</b><div class="muted">Soʻzni ekranda yashirin koʻrib, gapirmasdan harakat yoki chizish orqali tushuntiring.</div></div></div>
        </div>`;

    const scrim = modalOch(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <h2 style="margin:0;font-size:22px;font-weight:900">Qanday oʻynaladi?</h2>
        <button type="button" class="hf-icon-btn" id="g-close">✕</button>
      </div>
      <div class="hf-seg-row" style="grid-template-columns:1fr 1fr;margin-bottom:16px">
        <button type="button" class="hf-seg-btn ${active === "jamoa" ? "active" : ""}" data-gtab="jamoa">Oʻyin qoidalari</button>
        <button type="button" class="hf-seg-btn ${active === "maxsus" ? "active" : ""}" data-gtab="maxsus">Maxsus kategoriyalar</button>
      </div>
      ${body}
    `, { wide: false });
    scrim.querySelector("#g-close").addEventListener("click", modalYop);
    scrim.querySelectorAll("[data-gtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        active = btn.dataset.gtab;
        render();
      });
    });
  };
  render();
}
