/* HazerFazer Free for All / Onlayn Xona (#/onlayn, #/k/XXXX) */

const KOD_HARFLARI = "ABDEFGHKMNPRSTUXYZ";
const KOD_UZUNLIGI = 4;
const MAKS_OYINCHI = 16;
const NATIJA_KUTISH_MS = 4500;
const SEAT_COLORS = ["#2f7bff", "#ff2d55", "#00e676", "#ffc400", "#00c2ff", "#e000d0", "#ff3d00", "#6a2bd9"];

let onlaynHolat = null;
let onlineSoatIv = null;

function onlineSoatTozala() {
  if (onlineSoatIv) {
    clearInterval(onlineSoatIv);
    onlineSoatIv = null;
  }
}

function yangiKod() {
  return [...Array(KOD_UZUNLIGI)].map(() => tanla([...KOD_HARFLARI])).join("");
}

function kodTozala(m) {
  return String(m || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, KOD_UZUNLIGI);
}

function ismTozala(m) {
  return Array.from(String(m || "").replace(/\s+/g, " ").trim()).slice(0, 16).join("").trim();
}

function xonaHavolasi(kod) {
  return `${location.origin}${location.pathname}#/k/${kod}`;
}

function seatColor(id) {
  return SEAT_COLORS[hashSeed(String(id || "x")) % SEAT_COLORS.length];
}

function onlaynChiq() {
  onlineSoatTozala();
  if (!onlaynHolat) return;
  const eski = onlaynHolat;
  onlaynHolat = null;
  if (eski.rol === "oyinchi" && eski.men) {
    try { eski.kanal?.yubor({ tur: "ketdi", id: eski.men.id }); } catch {}
  }
  (eski.taymerlar || []).forEach((t) => { clearTimeout(t); clearInterval(t); });
  try { eski.kanal?.yop(); } catch {}
  try { eski.lobbi?.yop(); } catch {}
}

function taymerQosh(t) {
  if (onlaynHolat) onlaynHolat.taymerlar = [...(onlaynHolat.taymerlar || []), t];
  return t;
}

function onlaynSavollarYig(soni, katlar = []) {
  const pool = typeof ONLAYN_KATEGORIYALAR !== "undefined" ? ONLAYN_KATEGORIYALAR : [];
  const chosen = katlar.length ? pool.filter((k) => katlar.includes(k.id)) : pool;
  const HARD_IDS = new Set(["bayroq", "futbol", "jahon_kubogi", "yevropa_liga"]);
  const toObj = (k, s) => ({
    matn: s[0],
    togri: s[1],
    variantlar: aralash([s[1], ...(s[2] || [])]),
    kat: k.nom,
    d: s[3] || 1,
    isHard: HARD_IDS.has(k.id),
    flag: s[4]?.flag || null,
    logo: s[4]?.logo || null,
    histKey: s[4]?.flag ? `flag:${s[4].flag}` : s[4]?.logo ? `logo:${s[4].logo}` : s[0],
  });

  const primary = [];
  const secondary = [];
  chosen.forEach((k) => {
    const hardCat = HARD_IDS.has(k.id);
    (k.savollar || []).forEach((s) => {
      const obj = toObj(k, s);
      const isPrimary = hardCat ? obj.d >= 2 : obj.d <= 2;
      if (isPrimary) primary.push(obj);
      else secondary.push(obj);
    });
  });

  const picked = smartPick(primary, soni, (item) => item.histKey);
  if (picked.length < soni) {
    const pickedSet = new Set(picked.map((p) => normQKey(p.histKey)));
    const extra = smartPick(secondary, soni - picked.length, (item) => item.histKey, pickedSet);
    return [...picked, ...extra];
  }
  return picked;
}

/* ---------- Entry / Lobby Hub (#/onlayn) ---------- */
function onlaynBosh(subMode = null) {
  onlaynChiq();
  if (subMode === "ochish") {
    hostNamePrompt();
    return;
  }
  // Show HazerFazer Picker by default on #/onlayn, with quick join/open-rooms drawer
  renderPicker("onlayn");
  // Also allow opening join & public rooms sheet from picker
  const joinBtn = document.getElementById("hf-open-join-link");
  if (joinBtn) {
    joinBtn.onclick = () => onlaynKirishHub();
  }
}

function hostNamePrompt() {
  boshQism({ aside: T("Xona ochish"), backHref: "#/onlayn" });
  const savedIsm = ol("topqir-onlayn-ism", "");
  sahifa(`
    <div class="hf-room-stage" style="--glow:var(--color-sky)">
      <div class="hf-room-card">
        <div class="muted" style="font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase">${T("Onlayn bellashuv")}</div>
        <h1 style="margin:6px 0 8px;font-size:28px;font-weight:900">${T("Xona ochish")}</h1>
        <p style="color:#aca8a0;margin:0 0 18px">${T("Ismingizni kiriting. Xona kodi va QR havola tayyor boʻladi.")}</p>
        <label style="display:block;font-size:13px;font-weight:800;color:#aca8a0;margin-bottom:6px">${T("Ismingiz")}</label>
        <input class="hf-room-input" id="hf-host-name" maxlength="16" value="${h(savedIsm)}" placeholder="${T("Masalan, Sardor")}" />
        ${tilTanlagichHtml()}
        <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
          <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="hf-host-go" style="background:#ece7dd;color:#151515">${T("Xona ochish →")}</button>
        </div>
      </div>
    </div>
  `);
  const inp = document.getElementById("hf-host-name");
  inp.focus();
  tilTanlagichUla(hostNamePrompt);
  const go = () => {
    const ism = ismTozala(inp.value);
    if (!ism) { alertYoz(T("Ismingizni kiriting")); return; }
    saqla("topqir-onlayn-ism", ism);
    xonaOch({
      ism,
      soni: pickerState.onlaynCount,
      vaqt: pickerState.onlaynTime,
      ochiq: pickerState.onlaynPublic,
      katlar: pickerState.onlaynPicks,
    });
  };
  document.getElementById("hf-host-go").addEventListener("click", go);
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
}

function onlaynKirishHub() {
  boshQism({ aside: T("Xonaga kirish"), backHref: "#/onlayn" });
  const savedIsm = ol("topqir-onlayn-ism", "");
  sahifa(`
    <div class="hf-room-stage" style="--glow:var(--color-sky)">
      <div class="hf-room-card">
        <h1 style="margin:0 0 8px;font-size:28px;font-weight:900">${T("Xonaga kirish")}</h1>
        <p style="color:#aca8a0;margin:0 0 18px">${T("4 harfli xona kodini va ismingizni kiriting.")}</p>
        <div style="display:grid;gap:12px">
          <div>
            <label style="display:block;font-size:12px;font-weight:800;color:#aca8a0;margin-bottom:6px">${T("Xona kodi").toUpperCase()}</label>
            <input class="hf-room-input mono" id="k-kod" maxlength="4" placeholder="XPFA" style="text-transform:uppercase;letter-spacing:.18em;font-size:22px;text-align:center" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;color:#aca8a0;margin-bottom:6px">${T("Ismingiz").toUpperCase()}</label>
            <input class="hf-room-input" id="k-ism" maxlength="16" value="${h(savedIsm)}" placeholder="${T("Masalan, Madina")}" />
          </div>
          ${tilTanlagichHtml()}
          <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="k-kir" style="background:#ece7dd;color:#151515">${T("Kirish →")}</button>
        </div>
        <div style="margin-top:24px;border-top:1px solid #ffffff14;padding-top:16px">
          <div style="font-size:13px;font-weight:800;color:#aca8a0;margin-bottom:10px">${T("Ochiq xonalar").toUpperCase()}</div>
          <div id="ochiq-xonalar" style="display:grid;gap:8px"><span style="color:#76746e;font-size:13px">${T("Qidirilmoqda...")}</span></div>
        </div>
      </div>
    </div>
  `);

  const kInp = document.getElementById("k-kod");
  const iInp = document.getElementById("k-ism");
  kInp.addEventListener("input", () => { kInp.value = kodTozala(kInp.value); });
  const join = (kod) => {
    const ism = ismTozala(iInp.value);
    if (kod.length !== KOD_UZUNLIGI) { alertYoz(T("Kod 4 ta harfdan iborat")); return; }
    if (!ism) { alertYoz(T("Ismingizni yozing")); iInp.focus(); return; }
    saqla("topqir-onlayn-ism", ism);
    xonagaKir(kod, ism);
  };
  document.getElementById("k-kir").addEventListener("click", () => join(kodTozala(kInp.value)));
  tilTanlagichUla(() => { const yopiladi = onlaynHolat?.lobbi; if (yopiladi) yopiladi.yop(); onlaynKirishHub(); });

  // Watch lobby
  onlaynHolat = { rol: "kuzatuvchi", taymerlar: [] };
  const holat = onlaynHolat;
  kanalgaUlan("lobbi", null, {
    odamlar: (r) => {
      const box = document.getElementById("ochiq-xonalar");
      if (!box || onlaynHolat !== holat) return;
      const rooms = r.filter((x) => x && typeof x.kod === "string" && x.kod.length === 4);
      box.innerHTML = rooms.length
        ? rooms.map((x) => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:12px;background:#22201c">
            <div><b class="mono" style="color:var(--color-yellow)">${h(x.kod)}</b> · ${h(x.ism)} <span style="color:#8c8882;font-size:12px">(${T("{n} kishi", { n: x.soni || 1 })})</span></div>
            <button type="button" class="hf-pill-btn" data-lkod="${h(x.kod)}" style="background:#ece7dd;color:#151515;border:0">${T("Kirish")}</button>
          </div>`).join("")
        : `<span style="color:#76746e;font-size:13px">${T("Hozircha ochiq xona yoʻq.")}</span>`;
      box.querySelectorAll("[data-lkod]").forEach((b) => b.addEventListener("click", () => join(b.dataset.lkod)));
    },
  }).then((ch) => {
    if (onlaynHolat !== holat) ch.yop();
    else holat.lobbi = ch;
  }).catch(() => {});
}

/* ---------- Direct Room Link (#/k/XPFA) — 1:1 HazerFazer RoomScreen ---------- */
function havoladanKirish(kod) {
  onlaynChiq();
  const toza = kodTozala(kod);
  if (toza.length !== KOD_UZUNLIGI) {
    boshQism({ aside: T("Xona"), backHref: "#/" });
    sahifa(`
      <div class="hf-room-stage" style="--glow:var(--color-rose)">
        <div class="hf-room-card center">
          <div style="font-size:48px">🔍</div>
          <h2>${T("Havola notoʻgʻri")}</h2>
          <p style="color:#aca8a0">${T("Xona kodi 4 ta harfdan iborat boʻlishi kerak.")}</p>
          <a class="hf-btn hf-btn-primary" href="#/onlayn" style="background:#ece7dd;color:#151515">${T("Onlayn boʻlimga")}</a>
        </div>
      </div>`);
    return;
  }

  boshQism({ aside: T("Xona {kod}", { kod: toza }), backHref: "#/" });
  const ism = ol("topqir-onlayn-ism", "");
  const myGlow = seatColor(menIdsi());

  sahifa(`
    <div class="hf-room-stage" style="--glow:${myGlow}">
      <div class="hf-room-card center">
        <div style="font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#aca8a0">${T("Xona kodi")}</div>
        <div class="hf-room-code-big">${toza}</div>
        <p style="color:#aca8a0;margin:8px 0 20px;font-size:14px">${T("Har kim oʻz telefonida javob beradi — eng tez va toʻgʻri topgan gʻolib.")}</p>
        <div style="text-align:left">
          <label style="display:block;font-size:12px;font-weight:800;color:#aca8a0;margin-bottom:6px">${T("Ismingiz").toUpperCase()}</label>
          <input class="hf-room-input" id="h-ism" maxlength="16" value="${h(ism)}" placeholder="${T("Masalan, Madina")}" />
        </div>
        ${tilTanlagichHtml()}
        <div style="margin-top:16px">
          <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="h-kir" style="background:#ece7dd;color:#151515">${T("Xonaga kirish →")}</button>
        </div>
        <div style="margin-top:14px">
          <button type="button" class="hf-sub-link" id="h-own" style="color:#aca8a0">${T("Yoki yangi xona ochish")}</button>
        </div>
      </div>
    </div>
  `);

  const inp = document.getElementById("h-ism");
  inp.focus();
  tilTanlagichUla(() => havoladanKirish(kod));
  const submit = () => {
    const kIsm = ismTozala(inp.value);
    if (!kIsm) { alertYoz(T("Ismingizni kiriting")); return; }
    saqla("topqir-onlayn-ism", kIsm);
    xonagaKir(toza, kIsm);
  };
  document.getElementById("h-kir").addEventListener("click", submit);
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
  document.getElementById("h-own").addEventListener("click", () => { location.hash = "#/onlayn"; });
}

/* ---------- Host Flow ---------- */
async function xonaOch({ ism, soni, vaqt, ochiq, katlar = [] }) {
  onlaynChiq();
  boshQism({ aside: T("Xona"), backHref: "#/onlayn" });
  const id = menIdsi();
  const kod = yangiKod();
  const men = { id, ism, rol: "boshlovchi" };

  onlaynHolat = {
    rol: "boshlovchi",
    kod,
    men,
    ochiq,
    soni,
    vaqt,
    katlar,
    taymerlar: [],
    odamlar: [men],
    koringanlar: [men],
    salomlashganlar: {},
    ismlar: { [id]: ism },
    ochko: { [id]: 0 },
    savollar: [],
    i: -1,
    bosqich: "kutish",
    javoblar: {},
  };
  const holat = onlaynHolat;

  sahifa(`<div class="hf-room-stage"><div class="hf-room-card center"><h2>${T("Xona ochilmoqda...")}</h2></div></div>`);
  try {
    await tilYukla();
    holat.kanal = await kanalgaUlan(`xona:${kod}`, men, {
      xabar: (p) => { if (onlaynHolat === holat) boshlovchiXabar(p); },
      odamlar: (r) => { if (onlaynHolat === holat) boshlovchiOdamlar(r); },
    });
  } catch {
    sahifa(`<div class="hf-room-stage"><div class="hf-room-card center"><h2>${T("Ulanib boʻlmadi")}</h2><a class="hf-btn hf-btn-primary" href="#/onlayn" style="background:#ece7dd;color:#151515">${T("Orqaga")}</a></div></div>`);
    return;
  }
  if (onlaynHolat !== holat) return;
  if (ochiq) {
    kanalgaUlan("lobbi", { id: kod, kod, ism, soni: 1 }, {}).then((ch) => { holat.lobbi = ch; }).catch(() => {});
  }
  kutishEkrani();
}

function boshlovchiOdamlar(list) {
  const x = onlaynHolat;
  if (!x) return;
  const map = new Map([[x.men.id, x.men]]);
  list.forEach((o) => {
    if (o && o.id && o.ism) map.set(o.id, { id: o.id, ism: ismTozala(o.ism) || "Mehmon", rol: o.rol === "boshlovchi" ? "boshlovchi" : "oyinchi" });
  });
  x.odamlar = [...map.values()].slice(0, MAKS_OYINCHI);
  x.odamlar.forEach((o) => { x.ismlar[o.id] = o.ism; if (x.ochko[o.id] === undefined) x.ochko[o.id] = 0; });
  if (x.bosqich === "kutish") kutishRoyxatiniYangila();
}

function boshlovchiXabar(p) {
  const x = onlaynHolat;
  if (!x || !p) return;
  if (p.tur === "salom" && p.id && p.id !== x.men.id) {
    if (Array.isArray(p.played) && typeof mergeRemotePlayed === "function") {
      mergeRemotePlayed(p.played);
    }
    const o = { id: p.id, ism: ismTozala(p.ism) || "Mehmon", rol: "oyinchi" };
    if (!x.odamlar.some((m) => m.id === o.id)) {
      x.odamlar.push(o);
      x.ismlar[o.id] = o.ism;
      x.ochko[o.id] = x.ochko[o.id] || 0;
    }
    x.kanal.yubor({ tur: "xona", bosqich: x.bosqich, kimdan: x.men.id });
    if (x.bosqich === "kutish") kutishRoyxatiniYangila();
    if (x.bosqich === "savol") savolniYubor();
  }
  if (p.tur === "javob" && x.bosqich === "savol" && p.i === x.i && p.id) {
    if (x.javoblar[p.id] !== undefined) return;
    const s = x.savollar[x.i];
    const qolgan = Math.max(0, x.vaqt - (Date.now() - x.boshlandi) / 1000);
    const ball = s.variantlar[p.v] === s.togri ? 100 + Math.round(900 * (qolgan / x.vaqt)) : 0;
    x.javoblar[p.id] = ball;
    const izoh = document.getElementById("o-izoh");
    if (izoh) izoh.textContent = T("Javob berdi: {n} / {m}", { n: Object.keys(x.javoblar).length, m: x.odamlar.length });
    if (x.odamlar.every((o) => x.javoblar[o.id] !== undefined)) hostRoundEnd();
  }
}

function kutishEkrani() {
  const x = onlaynHolat;
  const havola = xonaHavolasi(x.kod);
  boshQism({ aside: T("Xona {kod}", { kod: x.kod }), backHref: "#/onlayn" });
  sahifa(`
    <div class="hf-room-stage" style="--glow:var(--color-sky)">
      <div class="hf-room-card center">
        <div style="font-size:12px;font-weight:800;letter-spacing:.1em;color:#aca8a0">${T("Xona kodi").toUpperCase()}</div>
        <div class="hf-room-code-big">${x.kod}</div>
        <div class="hf-qr-box" id="qr"></div>
        <div style="font-size:12px;color:#8c8882;word-break:break-all;margin-bottom:10px">${h(havola)}</div>
        <button type="button" class="hf-pill-btn" id="nusxa" style="background:#262420;color:#ece7dd;border-color:#ffffff24">${T("Havolani nusxalash")}</button>
        <div style="margin:18px 0 8px;font-size:14px;font-weight:800;color:#aca8a0">${T("Oʻyinchilar")} (<span id="soni">1</span>/${MAKS_OYINCHI})</div>
        <div id="royxat" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:18px"></div>
        <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="boshla" style="background:#ece7dd;color:#151515">${T("Boshlash")}</button>
      </div>
    </div>
  `);
  qrChiz("qr", havola, 148);
  document.getElementById("nusxa").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(havola); alertYoz(T("Havola nusxalandi")); } catch { alertYoz(T("Kodni yuboring: {kod}", { kod: x.kod })); }
  });
  document.getElementById("boshla").addEventListener("click", () => {
    x.savollar = onlaynSavollarYig(x.soni, x.katlar);
    if (typeof markManyPlayed === "function") markManyPlayed(x.savollar.map((s) => s.histKey));
    x.i = -1;
    hostNextQ();
  });
  kutishRoyxatiniYangila();
}

function kutishRoyxatiniYangila() {
  const x = onlaynHolat;
  const r = document.getElementById("royxat");
  if (!r || !x) return;
  r.innerHTML = x.odamlar.map((o) => `<span class="hf-pill-btn" style="background:#262420;color:#ece7dd;border-color:${seatColor(o.id)}">${o.rol === "boshlovchi" ? "👑 " : ""}${h(o.ism)}</span>`).join("");
  document.getElementById("soni").textContent = x.odamlar.length;
  const b = document.getElementById("boshla");
  b.disabled = x.odamlar.length < 1;
  b.textContent = T(x.odamlar.length < 2 ? "Oʻyinni boshlash (1 kishi bilan ham boʻladi)" : "Oʻyinni boshlash →");
}

function savolniYubor() {
  const x = onlaynHolat;
  const s = x.savollar[x.i];
  const qolgan = Math.max(0, x.vaqt - (Date.now() - x.boshlandi) / 1000);
  x.kanal.yubor({
    tur: "savol",
    i: x.i,
    jami: x.savollar.length,
    matn: s.matn,
    variantlar: s.variantlar,
    kat: s.kat,
    flag: s.flag || null,
    logo: s.logo || null,
    qolgan,
    vaqt: x.vaqt,
  });
}

function hostNextQ() {
  const x = onlaynHolat;
  if (!x) return;
  x.i++;
  if (x.i >= x.savollar.length) {
    x.bosqich = "tugadi";
    const jadval = Object.entries(x.ochko).map(([id, ochko]) => ({ id, ism: x.ismlar[id] || "Mehmon", ochko })).sort((a, b) => b.ochko - a.ochko);
    x.kanal.yubor({ tur: "tugadi", jadval });
    showOnlinePodium(jadval, x.men.id);
    return;
  }
  x.bosqich = "savol";
  x.javoblar = {};
  x.boshlandi = Date.now();
  const s = x.savollar[x.i];
  if (s?.histKey && (typeof getPlayStat !== "function" || getPlayStat(s.histKey).c === 0)) markPlayed(s.histKey);
  savolniYubor();
  renderOnlineQuestion(x.i, x.savollar.length, s.matn, s.variantlar, s.kat, x.vaqt, (vi) => {
    boshlovchiXabar({ tur: "javob", id: x.men.id, i: x.i, v: vi });
  }, x.vaqt, s);
  x.tugash = taymerQosh(setTimeout(hostRoundEnd, x.vaqt * 1000 + 300));
}

function hostRoundEnd() {
  const x = onlaynHolat;
  if (!x || x.bosqich !== "savol") return;
  clearTimeout(x.tugash);
  onlineSoatTozala();
  x.bosqich = "natija";
  Object.entries(x.javoblar).forEach(([id, b]) => { x.ochko[id] = (x.ochko[id] || 0) + b; });
  const s = x.savollar[x.i];
  const jadval = Object.entries(x.ochko).map(([id, ochko]) => ({ id, ism: x.ismlar[id] || "Mehmon", ochko })).sort((a, b) => b.ochko - a.ochko);
  x.kanal.yubor({ tur: "natija", i: x.i, togriMatn: s.togri, ballar: x.javoblar, jadval });
  renderOnlineResult(s.togri, x.javoblar[x.men.id] || 0, jadval, x.men.id);
  taymerQosh(setTimeout(hostNextQ, NATIJA_KUTISH_MS));
}

/* ---------- Player Flow ---------- */
async function xonagaKir(kod, ism) {
  onlaynChiq();
  boshQism({ aside: T("Xona {kod}", { kod }), backHref: "#/" });
  const id = menIdsi();
  const men = { id, ism, rol: "oyinchi" };
  onlaynHolat = { rol: "oyinchi", kod, men, taymerlar: [], xonaTopildi: false, i: -1, bosqich: "ulanmoqda" };
  const holat = onlaynHolat;

  sahifa(`<div class="hf-room-stage" style="--glow:${seatColor(id)}"><div class="hf-room-card center"><h2>${T("{kod} xonasiga ulanilmoqda...", { kod })}</h2><p style="color:#aca8a0">${T("Boshlovchi bilan aloqa oʻrnatilmoqda.")}</p></div></div>`);

  try {
    await tilYukla();
    holat.kanal = await kanalgaUlan(`xona:${kod}`, men, {
      xabar: (p) => { if (onlaynHolat === holat) oyinchiXabar(p); },
    });
  } catch {
    sahifa(`<div class="hf-room-stage"><div class="hf-room-card center"><h2>${T("Ulanib boʻlmadi")}</h2><a class="hf-btn hf-btn-primary" href="#/onlayn" style="background:#ece7dd;color:#151515">${T("Orqaga")}</a></div></div>`);
    return;
  }
  if (onlaynHolat !== holat) return;
  const played = typeof getRecentPlayedKeys === "function" ? getRecentPlayedKeys(300) : [];
  holat.kanal.yubor({ tur: "salom", id, ism, played });
  taymerQosh(setTimeout(() => {
    if (onlaynHolat === holat && !holat.xonaTopildi) {
      sahifa(`
        <div class="hf-room-stage" style="--glow:var(--color-amber)">
          <div class="hf-room-card center">
            <div style="font-size:44px">⏳</div>
            <h2>${T("{kod} xonasi kutilmoqda", { kod })}</h2>
            <p style="color:#aca8a0">${T("Hali boshlovchi topilmadi. Agar xona ochilmagan boʻlsa, kodni tekshiring yoki yangi xona oching.")}</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">
              <button type="button" class="hf-btn hf-btn-primary" id="retry-salom" style="background:#ece7dd;color:#151515">${T("Qayta ulanish")}</button>
              <a class="hf-btn hf-btn-ghost" href="#/onlayn" style="background:#262420;color:#ece7dd;border-color:#ffffff22">${T("Xona ochish")}</a>
            </div>
          </div>
        </div>`);
      document.getElementById("retry-salom")?.addEventListener("click", () => xonagaKir(kod, ism));
    }
  }, 4500));
}

function oyinchiXabar(p) {
  const x = onlaynHolat;
  if (!x || !p) return;
  x.xonaTopildi = true;
  if (p.tur === "xona" && p.bosqich === "kutish") {
    sahifa(`<div class="hf-room-stage" style="--glow:${seatColor(x.men.id)}"><div class="hf-room-card center"><div style="font-size:48px">✅</div><h2>${T("Xonadasiz!")}</h2><p style="color:#aca8a0">${T("Boshlovchi oʻyinni boshlashini kuting...")}</p></div></div>`);
  }
  if (p.tur === "savol" && p.i !== x.i) {
    x.i = p.i;
    renderOnlineQuestion(p.i, p.jami, p.matn, p.variantlar, p.kat, p.qolgan || p.vaqt, (vi) => {
      x.kanal.yubor({ tur: "javob", id: x.men.id, i: p.i, v: vi });
    }, p.vaqt, p);
  }
  if (p.tur === "natija") {
    renderOnlineResult(p.togriMatn, (p.ballar && p.ballar[x.men.id]) || 0, p.jadval || [], x.men.id);
  }
  if (p.tur === "tugadi") {
    showOnlinePodium(p.jadval || [], x.men.id);
  }
}

/* ---------- Shared Online Views ---------- */
function renderOnlineQuestion(i, jami, matn, variantlar, kat, vaqt, onPick, jamiVaqt = vaqt, extra = null) {
  onlineSoatTozala();
  if (onlaynHolat) onlaynHolat.oxirgiSavol = matn;
  const totalSec = Math.max(1, Number(jamiVaqt) || Number(vaqt) || 20);
  const startRem = Math.max(0, Number(vaqt) || totalSec);
  const mediaHtml = extra?.flag
    ? `<div style="margin:14px auto 4px">${flagSvg(extra.flag)}</div>`
    : extra?.logo
      ? `<div style="margin:14px auto 4px">${logoSvg(extra.logo)}</div>`
      : "";
  sahifa(`
    <div class="hf-room-stage" style="--glow:var(--color-sky)">
      <div class="hf-room-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span class="mono" style="font-size:13px;color:#aca8a0">${i + 1} / ${jami}${kat ? ` · ${h(bolimTarjima(kat))}` : ""}</span>
          <span class="mono" id="o-soat" style="font-size:20px;font-weight:700;color:var(--color-yellow)">${Math.ceil(startRem)}</span>
        </div>
        <div class="hf-timer-track"><div class="hf-timer-fill" id="o-chiziq" style="width:${(startRem / totalSec) * 100}%"></div></div>
        ${mediaHtml}
        <h2 style="margin:18px 0 4px;font-size:clamp(20px,3vw,26px);line-height:1.25">${h(savolTarjima(matn))}</h2>
        <div class="hf-opt-grid">
          ${variantlar.map((v, vi) => `<button type="button" class="hf-opt-btn" data-ov="${vi}">${h(variantTarjima(v, matn))}</button>`).join("")}
        </div>
        <p class="center" id="o-izoh" style="color:#8c8882;font-size:13px;margin:14px 0 0">${T("Tezroq toʻgʻri bosing!")}</p>
      </div>
    </div>
  `);
  const end = Date.now() + startRem * 1000;
  let lastSec = Math.ceil(startRem);
  onlineSoatIv = taymerQosh(setInterval(() => {
    const sEl = document.getElementById("o-soat");
    const cEl = document.getElementById("o-chiziq");
    if (!sEl || !cEl) { onlineSoatTozala(); return; }
    const rem = Math.max(0, (end - Date.now()) / 1000);
    const sec = Math.ceil(rem);
    if (sec !== lastSec) {
      lastSec = sec;
      sEl.textContent = sec;
    }
    cEl.style.width = `${Math.min(100, (rem / totalSec) * 100)}%`;
    cEl.classList.toggle("low", rem <= 5);
    if (rem <= 0) onlineSoatTozala();
  }, 100));
  ilova.querySelectorAll("[data-ov]").forEach((b) => {
    b.addEventListener("click", () => {
      ilova.querySelectorAll("[data-ov]").forEach((t) => { t.disabled = true; });
      b.classList.add("picked");
      ovoz(680, 0.08);
      onPick(Number(b.dataset.ov));
    });
  });
}

function renderOnlineResult(togri, ball, jadval, menId) {
  onlineSoatTozala();
  const ok = ball > 0;
  sahifa(`
    <div class="hf-room-stage" style="--glow:${ok ? "var(--color-green)" : "var(--color-rose)"}">
      <div class="hf-room-card center">
        <div style="font-size:44px">${ok ? "✅" : "❌"}</div>
        <h2 style="margin:6px 0">${ok ? T("+{n} ochko!", { n: ball }) : T("Bu safar boʻlmadi")}</h2>
        <p style="color:#aca8a0">${T("Toʻgʻri javob:")} <b style="color:var(--color-green)">${h(variantTarjima(togri, onlaynHolat?.oxirgiSavol))}</b></p>
        <div style="display:grid;gap:6px;margin-top:14px;text-align:left">
          ${jadval.slice(0, 6).map((o, idx) => `
            <div style="display:flex;justify-content:space-between;padding:8px 12px;border-radius:10px;background:${o.id === menId ? "rgb(47 123 255 / .22)" : "#22201c"}">
              <span><b>${idx + 1}.</b> ${h(o.ism)}</span>
              <b class="mono">${o.ochko}</b>
            </div>`).join("")}
        </div>
      </div>
    </div>
  `);
}

function showOnlinePodium(jadval, menId) {
  onlineSoatTozala();
  const medals = ["🥇", "🥈", "🥉"];
  sahifa(`
    <div class="hf-room-stage" style="--glow:var(--color-yellow)">
      <div class="hf-room-card center">
        <h1 style="margin:0 0 12px">${T("Oʻyin tugadi! 🎉")}</h1>
        <div class="hf-podium">
          ${jadval.slice(0, 3).map((o, i) => `
            <div class="hf-pod p${i}">
              <div style="font-size:24px">${medals[i]}</div>
              <div style="font-weight:900;font-size:14px">${h(o.ism)}</div>
              <div class="mono" style="color:var(--color-yellow)">${o.ochko}</div>
            </div>`).join("")}
        </div>
        <a class="hf-btn hf-btn-primary hf-btn-block" href="#/onlayn" style="background:#ece7dd;color:#151515">${T("Yana oʻynash →")}</a>
      </div>
    </div>
  `);
}
