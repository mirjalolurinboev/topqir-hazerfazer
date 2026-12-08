/* 1:1 HazerFazer Category Picker shared by Team vs Team (#/jamoa) and Free for All (#/onlayn) */

let pickerState = {
  jamoaPicks: ol("topqir-picker-jamoa", []),
  onlaynPicks: ol("topqir-picker-onlayn", []),
  onlaynCount: 20,
  onlaynTime: 20,
  onlaynPublic: true,
  search: "",
  activeSec: "ommabop",
};

function normSearch(s) {
  return String(s || "").toLowerCase().replace(/[ʻʼ'’`]/g, "").trim();
}

function jamoaTanlashSahifa() {
  renderPicker("jamoa");
}

function renderPicker(mode) {
  const isTeam = mode === "jamoa";
  const allCats = isTeam
    ? ALL_KATEGORIYALAR
    : (typeof ONLAYN_KATEGORIYALAR !== "undefined" ? ONLAYN_KATEGORIYALAR.filter((k) => k.savollar && k.savollar.length) : []);

  const validIds = new Set(allCats.map((k) => k.id));
  const picks = (isTeam ? pickerState.jamoaPicks : pickerState.onlaynPicks).filter((id) => validIds.has(id));
  if (isTeam) pickerState.jamoaPicks = picks;
  else pickerState.onlaynPicks = picks;

  const maxPicks = 6;

  boshQism({
    aside: isTeam ? "Jamoa vs jamoa" : "Onlayn bellashuv",
    backHref: "#/",
    searchHtml: `
      <div class="hf-picker-header-search">
        <span class="hf-search-icon">🔍</span>
        <input type="search" class="hf-search-input" id="hf-cat-search" placeholder="Kategoriyalarni qidirish..." value="${h(pickerState.search)}" aria-label="Kategoriyalarni qidirish" />
        ${pickerState.search ? `<button type="button" class="hf-search-clear" id="hf-search-clear" aria-label="Tozalash">✕</button>` : ""}
      </div>
    `,
  });

  const sections = isTeam
    ? PICKER_SECTIONS.map((s) => ({
        ...s,
        cats: s.ids.map((id) => allCats.find((c) => c.id === id)).filter(Boolean),
      })).filter((s) => s.cats.length)
    : [{ id: "hammasi", nom: "Onlayn kategoriyalar", color: "#2f7bff", cats: allCats }];

  const q = normSearch(pickerState.search);
  const filteredSections = q
    ? [{
        id: "qidiruv",
        nom: `Qidiruv natijalari: “${pickerState.search}”`,
        color: "#ffc400",
        cats: allCats.filter((c) => normSearch(c.nom).includes(q)),
      }]
    : sections;

  const sidebarSettings = isTeam
    ? `
      <div class="hf-side-box">
        <b style="font-size:15px">Jamoa vs jamoa</b>
        <div class="muted" style="font-size:13px">6 ta kategoriya tanlang. Har birida 200, 400 va 600 ochkolik 6 tadan savol boʻladi.</div>
        <div style="font-size:13px;font-weight:800;color:var(--color-green-deep)">✓ ${allCats.length} ta kategoriya · 100% bepul</div>
      </div>`
    : `
      <div class="hf-side-box">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <b>Savollar soni</b>
          <span class="muted" style="font-size:12px">~${Math.round((pickerState.onlaynCount * pickerState.onlaynTime) / 60)} daqiqa</span>
        </div>
        <div class="hf-seg-row">
          ${[10, 20, 30].map((n) => `<button type="button" class="hf-seg-btn ${pickerState.onlaynCount === n ? "active" : ""}" data-ocount="${n}">${n}</button>`).join("")}
        </div>
        <b>Har savolga vaqt</b>
        <div class="hf-stepper">
          <button type="button" id="hf-otime-minus" aria-label="Kamaytirish">−</button>
          <span>${pickerState.onlaynTime}s</span>
          <button type="button" id="hf-otime-plus" aria-label="Koʻpaytirish">+</button>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;cursor:pointer">
          <input type="checkbox" id="hf-opublic" ${pickerState.onlaynPublic ? "checked" : ""} />
          Ochiq xonalar roʻyxatida koʻrinsin
        </label>
        <button type="button" class="hf-sub-link" id="hf-open-join-link" style="text-align:left;padding-left:0">Kod yoki ochiq xonaga kirish →</button>
      </div>`;

  const navHtml = isTeam
    ? `<nav class="hf-section-nav" aria-label="Boʻlimlar">
        ${sections.map((s) => `
          <button type="button" class="hf-sec-btn ${pickerState.activeSec === s.id ? "active" : ""}" data-sec-jump="${s.id}">
            <span>${h(s.nom)}</span>
            <small>${s.cats.length}</small>
          </button>`).join("")}
       </nav>`
    : "";

  const gridHtml = filteredSections.map((sec) => `
    <section id="sec-${sec.id}">
      <div class="hf-sec-heading" style="--sec-color:${sec.color}">
        <h2>${h(sec.nom)}</h2>
        <span>${sec.cats.length} ta kategoriya</span>
      </div>
      ${sec.cats.length ? `
        <div class="hf-cat-grid">
          ${sec.cats.map((c) => {
            const sel = picks.includes(c.id);
            const badge = c.isInteractive
              ? `<span class="hf-cat-badge interactive">Interaktiv</span>`
              : c.isNew
                ? `<span class="hf-cat-badge">Yangi</span>`
                : "";
            return `
              <div class="hf-cat-cell ${sel ? "selected" : ""}">
                <button type="button" class="hf-cat-tile" data-pick="${h(c.id)}" style="--cat-glow:${catColor(c.id)}38">
                  <div class="hf-cat-art">
                    <div class="hf-cat-glow"></div>
                    ${badge}
                    ${sel ? `<span class="hf-cat-check">✓</span>` : ""}
                    ${catArtSvg(c.id, c.belgi)}
                  </div>
                  <span class="hf-cat-name">${h(c.nom)}</span>
                </button>
                <button type="button" class="hf-cat-info" data-cat-info="${h(c.id)}" title="${h(c.nom)} haqida" aria-label="${h(c.nom)} haqida">?</button>
              </div>`;
          }).join("")}
        </div>` : `<p class="muted">“${h(pickerState.search)}” boʻyicha kategoriya topilmadi.</p>`}
    </section>
  `).join("");

  const tilts = [-7, -4, -1.5, 1.5, 4, 7];
  const slotsHtml = Array.from({ length: maxPicks }, (_, i) => {
    const id = picks[i];
    const cat = id ? allCats.find((c) => c.id === id) : null;
    if (cat) {
      return `
        <div class="hf-deck-slot filled" style="--tilt:${tilts[i]}deg" data-unpick="${h(cat.id)}" title="${h(cat.nom)} — olib tashlash">
          ${catArtSvg(cat.id, cat.belgi)}
          <span class="hf-deck-slot-x">✕</span>
        </div>`;
    }
    return `<div class="hf-deck-slot" style="--tilt:${tilts[i]}deg"><span class="muted" style="font-family:var(--font-mono);font-size:12px">${i + 1}</span></div>`;
  }).join("");

  const readyCount = isTeam ? picks.length === 6 : true;
  const ctaLabel = isTeam
    ? (picks.length === 6 ? "Jamoalarni sozlash →" : `6 ta tanlang (${picks.length}/6)`)
    : (picks.length ? `Xona ochish (${picks.length} ta tanlandi) →` : "Xona ochish (barcha kategoriyalar) →");

  sahifa(`
    <div class="hf-picker-layout">
      <aside class="hf-picker-sidebar">
        ${sidebarSettings}
        ${navHtml}
      </aside>
      <main>${gridHtml}</main>
    </div>

    <div class="hf-deck-bar" role="region" aria-label="Tanlangan kategoriyalar">
      <div class="hf-deck-slots">${slotsHtml}</div>
      <div class="hf-deck-actions">
        <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="hf-surprise-btn">🎲 Tasodifiy</button>
        <button type="button" class="hf-btn hf-btn-primary" id="hf-picker-go" ${readyCount ? "" : "disabled"}>${ctaLabel}</button>
      </div>
    </div>
  `);

  // Bind search
  const sInp = document.getElementById("hf-cat-search");
  sInp?.addEventListener("input", () => {
    pickerState.search = sInp.value;
    const pos = sInp.selectionStart;
    renderPicker(mode);
    const nextInp = document.getElementById("hf-cat-search");
    if (nextInp) {
      nextInp.focus();
      nextInp.setSelectionRange(pos, pos);
    }
  });
  document.getElementById("hf-search-clear")?.addEventListener("click", () => {
    pickerState.search = "";
    renderPicker(mode);
  });

  // Bind section jump
  ilova.querySelectorAll("[data-sec-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      pickerState.activeSec = btn.dataset.secJump;
      document.getElementById(`sec-${btn.dataset.secJump}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      ilova.querySelectorAll("[data-sec-jump]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  // Bind category pick/unpick
  const togglePick = (id) => {
    const arr = isTeam ? [...pickerState.jamoaPicks] : [...pickerState.onlaynPicks];
    const idx = arr.indexOf(id);
    if (idx >= 0) {
      arr.splice(idx, 1);
      ovoz(420, 0.06);
    } else {
      if (arr.length >= maxPicks) {
        alertYoz(`Eng koʻpi ${maxPicks} ta kategoriya tanlash mumkin`);
        return;
      }
      arr.push(id);
      ovoz(680, 0.08);
    }
    if (isTeam) { pickerState.jamoaPicks = arr; saqla("topqir-picker-jamoa", arr); }
    else { pickerState.onlaynPicks = arr; saqla("topqir-picker-onlayn", arr); }
    renderPicker(mode);
  };

  ilova.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => togglePick(b.dataset.pick)));
  ilova.querySelectorAll("[data-unpick]").forEach((b) => b.addEventListener("click", () => togglePick(b.dataset.unpick)));

  // Category info popover
  ilova.querySelectorAll("[data-cat-info]").forEach((b) => {
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const cat = allCats.find((c) => c.id === b.dataset.catInfo);
      if (!cat) return;
      const allItems = isTeam
        ? [...(cat.s200 || []), ...(cat.s400 || []), ...(cat.s600 || [])]
        : (cat.savollar || []);
      const count = allItems.length;
      const fresh = typeof countUnplayed === "function"
        ? countUnplayed(allItems, (it) => {
            if (Array.isArray(it)) return it[4]?.flag ? `flag:${it[4].flag}` : it[4]?.logo ? `logo:${it[4].logo}` : it[0];
            if (it && typeof it === "object") {
              if (it.flag) return `flag:${it.flag}`;
              if (it.logo) return `logo:${it.logo}`;
              if (it.type === "stopwatch") return `sw:${it.d}:${it.target}`;
              if (it.type === "laser") return `lz:${it.d}:${it.entry?.join(",")}:${Object.entries(it.mirrors || {}).sort().map(([k, v]) => k + v).join(";")}`;
              if (it.type === "duck") return `dk:${it.d}:${it.start?.join(",")}:${(it.dirs || []).join("")}`;
              return it.q || it.word || "";
            }
            return "";
          })
        : count;
      const randFn = typeof secureRandom === "function" ? secureRandom : Math.random;
      const samplePool = isTeam ? (cat.s200 || []) : (cat.savollar || []);
      const sampleItem = samplePool.length ? samplePool[Math.floor(randFn() * samplePool.length)] : null;
      const sample = isTeam
        ? (sampleItem?.q || sampleItem?.[0] || "Interaktiv topshiriq")
        : (sampleItem?.[0] || "");
      const sc = modalOch(`
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px">
          <div style="width:52px;height:52px">${catArtSvg(cat.id, cat.belgi)}</div>
          <div>
            <h3 style="margin:0;font-size:20px;font-weight:900">${h(cat.nom)}</h3>
            <span class="muted" style="font-size:13px">${count} ta savol · Yangi savollar: <b style="color:var(--color-green-deep)">${fresh}/${count}</b></span>
          </div>
        </div>
        <div class="hf-resume-bar"><div><small class="muted">Namuna savol:</small><div style="font-weight:800;margin-top:4px">${h(sample)}</div></div></div>
        <div style="margin-top:16px;display:flex;justify-content:flex-end;gap:8px">
          <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="ci-close">Yopish</button>
          <button type="button" class="hf-btn hf-btn-primary hf-btn-sm" id="ci-pick">${picks.includes(cat.id) ? "Olib tashlash" : "Tanlash"}</button>
        </div>
      `);
      sc.querySelector("#ci-close").addEventListener("click", modalYop);
      sc.querySelector("#ci-pick").addEventListener("click", () => { modalYop(); togglePick(cat.id); });
    });
  });

  // Surprise button
  document.getElementById("hf-surprise-btn")?.addEventListener("click", () => {
    const current = isTeam ? [...pickerState.jamoaPicks] : [...pickerState.onlaynPicks];
    const pool = aralash(allCats.map((c) => c.id).filter((id) => !current.includes(id)));
    const filled = [...current, ...pool].slice(0, maxPicks);
    if (isTeam) { pickerState.jamoaPicks = filled; saqla("topqir-picker-jamoa", filled); }
    else { pickerState.onlaynPicks = filled; saqla("topqir-picker-onlayn", filled); }
    ovoz(820, 0.12);
    renderPicker(mode);
  });

  // Online controls
  if (!isTeam) {
    ilova.querySelectorAll("[data-ocount]").forEach((b) => {
      b.addEventListener("click", () => { pickerState.onlaynCount = Number(b.dataset.ocount); renderPicker(mode); });
    });
    document.getElementById("hf-otime-minus")?.addEventListener("click", () => {
      pickerState.onlaynTime = Math.max(10, pickerState.onlaynTime - 5);
      renderPicker(mode);
    });
    document.getElementById("hf-otime-plus")?.addEventListener("click", () => {
      pickerState.onlaynTime = Math.min(45, pickerState.onlaynTime + 5);
      renderPicker(mode);
    });
    document.getElementById("hf-opublic")?.addEventListener("change", (e) => {
      pickerState.onlaynPublic = e.target.checked;
    });
    document.getElementById("hf-open-join-link")?.addEventListener("click", () => {
      if (typeof onlaynBosh === "function") onlaynBosh();
    });
  }

  // CTA go
  document.getElementById("hf-picker-go")?.addEventListener("click", () => {
    if (isTeam) {
      if (pickerState.jamoaPicks.length !== 6) return;
      location.hash = "#/jamoa/sozlash";
    } else {
      if (typeof onlaynBosh === "function") onlaynBosh("ochish");
    }
  });
}
