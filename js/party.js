/* 1:1 HazerFazer Retro Cartridge Arcade (#/ziyofat) + All 9 Playable Party Games */

const PARTY_GAMES = [
  { id: "begona", nom: "Begona", kishi: "4–12 oʻyinchi", color: "#ffc400", desc: "Hamma bitta maxfiy soʻzni biladi, faqat bitta Begonadan tashqari. Savol-javob qilib uni toping!" },
  { id: "mafiya", nom: "Mafiya", kishi: "4–15 oʻyinchi + boshlovchi", color: "#2f7bff", desc: "Telefon rollarni yashirin tarqatadi: Mafiya, Doktor, Komissar va Tinch aholi. Tun va kun bosqichlari!" },
  { id: "koz", nom: "Koʻz qisish", kishi: "4–16 oʻyinchi", color: "#b7e819", desc: "Bitta Qotil koʻz qisib boshqalarni oʻyindan chiqaradi. Detektiv uni fosh etishga urinadi!" },
  { id: "hukmdor", nom: "Hukmdor va Jallod", kishi: "4–10 oʻyinchi", color: "#9b5de5", desc: "Hukmdor va Oʻgʻri yashirin rollar. Oʻgʻrini toping yoki hukmdor jallodni ishga soladi!" },
  { id: "bomba", nom: "Bomba", kishi: "3–12 oʻyinchi", color: "#ff3d00", desc: "Taymerli bomba qoʻldan-qoʻlga oʻtadi! Mavzuga mos soʻz ayting va keyingisiga uzating!" },
  { id: "zarlar", nom: "Yolgʻonchi zarlar", kishi: "2–8 oʻyinchi", color: "#ff2d55", desc: "Har bir oʻyinchi oʻz zarlarini yashirin koʻradi va umumiy stol boʻyicha stavka qoʻyadi. Yolgʻonchini tuting!" },
  { id: "peshona", nom: "Peshonada", kishi: "2–16 oʻyinchi", color: "#00c2ff", desc: "Telefonni peshonangizga tuting. Doʻstlaringiz tushuntiradi — topdingizmi oʻngga, oʻtkazish uchun chapga bosing!" },
  { id: "rassom", nom: "Begona rassom", kishi: "4–10 oʻyinchi", color: "#e000d0", desc: "Hamma bir xil soʻzni biladi, bitta Begonadan tashqari. Bitta umumiy rasmga navbatma-navbat chiziq qoʻshing!" },
  { id: "birga", nom: "Birga oʻyna", kishi: "4–8 oʻyinchi", color: "#7c72e6", desc: "Ikkita jamoa navbat bilan umumiy mavzu boʻyicha 60 soniyada eng koʻp soʻz topishga bellashadi!" },
];

let selectedCart = "begona";

function ziyofatRoyxat(pickId = null) {
  if (pickId) selectedCart = pickId;
  boshQism({ aside: "Ziyofat oʻyinlari", backHref: "#/" });
  const game = PARTY_GAMES.find((g) => g.id === selectedCart) || PARTY_GAMES[0];
  const rows = [PARTY_GAMES.slice(0, 4), PARTY_GAMES.slice(4, 8), PARTY_GAMES.slice(8)];

  sahifa(`
    <div class="hf-arcade">
      <div class="hf-arcade-grid">
        <div class="hf-shelves">
          ${rows.map((row, ri) => `
            <div class="hf-shelf-row">
              ${row.map((g) => `
                <button type="button" class="hf-cart ${g.id === game.id ? "active" : ""}" style="--cart-color:${g.color}" data-cart="${g.id}">
                  <div class="hf-cart-screen">${cartridgeArtSvg(g.id)}</div>
                  <div class="hf-cart-label">${h(g.nom)}</div>
                </button>`).join("")}
              ${ri === 2 ? `<div class="hf-cart" style="--cart-color:#262420;color:#76746e;box-shadow:none;border:1.5px dashed #3d3a35;cursor:default"><div class="hf-cart-screen" style="background:transparent">✨</div><div class="hf-cart-label">Tez kunda</div></div>` : ""}
            </div>`).join("")}
        </div>

        <div class="hf-crt-cabinet" style="--cart-color:${game.color}">
          <div class="hf-crt-bezel">
            <div class="hf-crt-glass">${cartridgeArtSvg(game.id)}</div>
          </div>
          <h1 class="hf-crt-title">${h(game.nom)}</h1>
          <div class="hf-crt-meta">
            <span>${h(game.kishi)}</span>
            <span class="hf-crt-free">100% Bepul</span>
          </div>
          <p style="margin:0;color:#aca8a0;font-size:15px">${h(game.desc)}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px">
            <button type="button" class="hf-btn hf-btn-lg" id="hf-play-party" style="flex:1;background:#ece7dd;color:#151515">📱 Bitta telefonda oʻynash →</button>
          </div>
        </div>
      </div>
    </div>
  `);

  ilova.querySelectorAll("[data-cart]").forEach((b) => {
    b.addEventListener("click", () => {
      selectedCart = b.dataset.cart;
      ovoz(640, 0.06);
      ziyofatRoyxat(selectedCart);
    });
  });

  document.getElementById("hf-play-party")?.addEventListener("click", () => {
    ziyofatOyinOch(game.id);
  });
}

function ziyofatOyinOch(id) {
  boshQism({ aside: PARTY_GAMES.find((g) => g.id === id)?.nom || "Ziyofat", backHref: "#/ziyofat" });
  if (id === "begona") return playBegona();
  if (id === "mafiya") return playMafiya();
  if (id === "bomba") return playBomba();
  if (id === "peshona") return playPeshona();
  if (id === "koz") return playPassRoles("Koʻz qisish", 4, 16, (n) => {
    const k = Math.floor(Math.random() * n);
    const d = (k + 1 + Math.floor(Math.random() * (n - 1))) % n;
    return Array.from({ length: n }, (_, i) => i === k
      ? { role: "😈 Qotil", desc: "Boshqalarga bildirmasdan koʻz qising!" }
      : i === d
        ? { role: "🕵️ Detektiv", desc: "Qotilni koʻz qisayotganda fosh qiling!" }
        : { role: "🙂 Ishtirokchi", desc: "Qotil sizga koʻz qissa, 2 soniyadan keyin 'Chiqdim' deng." });
  });
  if (id === "hukmdor") return playPassRoles("Hukmdor va Jallod", 4, 10, (n) => {
    const idx = aralash([...Array(n).keys()]);
    const out = Array(n).fill(null);
    out[idx[0]] = { role: "👑 Hukmdor", desc: "Siz hammadan ustunsiz. Jallod yordamida Oʻgʻrini toping!" };
    out[idx[1]] = { role: "⚔️ Jallod", desc: "Hukmdor koʻrsatgan gumondorni tekshirasiz." };
    out[idx[2]] = { role: "🥷 Oʻgʻri", desc: "Yashirinib qoling! Qolganlarni chalgʻiting." };
    for (let i = 3; i < n; i++) out[idx[i]] = { role: "🛡️ Qoʻriqchi", desc: "Oʻgʻrini topishga yordamlashing." };
    return out;
  });
  if (id === "zarlar") return playZarlar();
  if (id === "rassom") return playRassom();
  if (id === "birga") return playBirga();
  ziyofatRoyxat();
}

function partyStage(innerHtml, glow = "#ffc400") {
  sahifa(`<div class="hf-room-stage" style="--glow:${glow}"><div class="hf-room-card">${innerHtml}</div></div>`);
}

/* 1. BEGONA */
function playBegona() {
  const cats = Object.keys(SOZLAR);
  let count = 5;
  let cat = cats[0];
  const setup = () => {
    partyStage(`
      <h1 style="margin:0 0 8px">🕵️ Begona</h1>
      <p style="color:#aca8a0">Bitta soʻz hammaga koʻrinadi, Begonaga esa «Siz Begonasiz!» yoziladi.</p>
      <div style="display:grid;gap:12px;margin:16px 0">
        <div>
          <label style="font-size:12px;color:#aca8a0;font-weight:800">OʻYINCHILAR SONI: <b class="mono">${count}</b></label>
          <input type="range" min="4" max="12" value="${count}" id="bg-n" style="width:100%" />
        </div>
        <div>
          <label style="font-size:12px;color:#aca8a0;font-weight:800">MAVZU</label>
          <select class="hf-room-input" id="bg-c">${cats.map((c) => `<option ${c === cat ? "selected" : ""}>${h(c)}</option>`).join("")}</select>
        </div>
      </div>
      <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="bg-go" style="background:#ece7dd;color:#151515">Rol tarqatish →</button>
    `, "#ffc400");
    document.getElementById("bg-n").oninput = (e) => { count = Number(e.target.value); setup(); };
    document.getElementById("bg-c").onchange = (e) => { cat = e.target.value; };
    document.getElementById("bg-go").onclick = () => {
      const word = tanla(SOZLAR[cat]);
      const spy = Math.floor(Math.random() * count);
      let idx = 0;
      let shown = false;
      const step = () => {
        if (idx >= count) {
          partyStage(`
            <div class="center">
              <div style="font-size:48px">🗣️</div>
              <h2>Muhokama boshlandi!</h2>
              <p style="color:#aca8a0">Mavzu: <b>${h(cat)}</b>. Navbatma-navbat savol bering va Begonani toping!</p>
              <button type="button" class="hf-btn hf-btn-primary" id="bg-rev" style="background:#ece7dd;color:#151515">Begonani ochish 👁</button>
              <div id="bg-ans" style="margin-top:16px"></div>
            </div>`, "#ffc400");
          document.getElementById("bg-rev").onclick = () => {
            document.getElementById("bg-ans").innerHTML = `<p style="font-size:18px;font-weight:900">Begona: <span style="color:var(--color-rose)">${spy + 1}-oʻyinchi</span> · Soʻz: <span style="color:var(--color-green)">${h(word)}</span></p><button type="button" class="hf-btn hf-btn-ghost" id="bg-again" style="background:#262420;color:#ece7dd;border-color:#ffffff22">Yana oʻynash</button>`;
            document.getElementById("bg-again").onclick = setup;
          };
          return;
        }
        partyStage(`
          <div class="center">
            <div class="mono" style="color:#aca8a0">${idx + 1} / ${count}</div>
            <h2>${idx + 1}-oʻyinchiga bering</h2>
            ${shown
              ? `<div style="padding:22px;border-radius:18px;background:#22201c;margin:14px 0">
                   <div style="font-size:26px;font-weight:900;color:${idx === spy ? "var(--color-rose)" : "var(--color-yellow)"}">${idx === spy ? "🕵️ SIZ BEGONASIZ!" : h(word)}</div>
                   <p style="color:#aca8a0;margin:6px 0 0">${idx === spy ? "Mavzu: " + h(cat) + ". Bildirmasdan moslashib oling." : "Mavzu: " + h(cat)}</p>
                 </div>
                 <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="bg-next" style="background:#ece7dd;color:#151515">Yashirib keyingisiga →</button>`
              : `<button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="bg-show" style="background:#ece7dd;color:#151515;margin-top:16px">👁 Soʻzni koʻrish</button>`}
          </div>`, "#ffc400");
        document.getElementById("bg-show")?.addEventListener("click", () => { shown = true; step(); });
        document.getElementById("bg-next")?.addEventListener("click", () => { idx++; shown = false; step(); });
      };
      step();
    };
  };
  setup();
}

/* 2. MAFIYA */
function playMafiya() {
  let count = 7;
  const setup = () => {
    const maf = count >= 8 ? 2 : 1;
    partyStage(`
      <h1 style="margin:0 0 8px">🌙 Mafiya</h1>
      <p style="color:#aca8a0">Boshlovchi telefonni davradagilarga birma-bir koʻrsatib chiqadi.</p>
      <div style="margin:16px 0">
        <label style="font-size:12px;color:#aca8a0;font-weight:800">OʻYINCHILAR SONI: <b class="mono">${count}</b> (${maf} Mafiya, 1 Doktor, 1 Komissar)</label>
        <input type="range" min="4" max="15" value="${count}" id="mf-n" style="width:100%" />
      </div>
      <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="mf-go" style="background:#ece7dd;color:#151515">Rollarni tarqatish →</button>
    `, "#2f7bff");
    document.getElementById("mf-n").oninput = (e) => { count = Number(e.target.value); setup(); };
    document.getElementById("mf-go").onclick = () => {
      const roles = [
        ...Array(maf).fill({ r: "🕶️ Mafiya", c: "var(--color-rose)", d: "Kechasi kelishib bitta oʻyinchini chiqaring." }),
        { r: "🩺 Doktor", c: "var(--color-green)", d: "Kechasi bir kishini (yoki oʻzingizni) saqlab qolasiz." },
        { r: "🕵️ Komissar", c: "var(--color-sky)", d: "Kechasi bir kishining rolini tekshirasiz." },
      ];
      while (roles.length < count) roles.push({ r: "🏠 Tinch aholi", c: "var(--color-yellow)", d: "Kunduzi muhokamada Mafiyani toping!" });
      const deck = aralash(roles);
      let idx = 0, shown = false;
      const step = () => {
        if (idx >= count) {
          partyStage(`
            <div class="center">
              <div style="font-size:48px">🌙</div>
              <h2>Boshlovchi boshqaruv paneli</h2>
              <p style="color:#aca8a0">1) Shahar uxlaydi → Mafiya uygʻonadi → Doktor → Komissar → 2) Tong otadi va muhokama!</p>
              <details style="text-align:left;background:#22201c;padding:12px;border-radius:12px;margin:14px 0">
                <summary style="cursor:pointer;font-weight:800">👁 Boshlovchi uchun rollar roʻyxati</summary>
                <div style="margin-top:8px;display:grid;gap:4px">
                  ${deck.map((x, i) => `<div><b>${i + 1}-oʻyinchi:</b> ${h(x.r)}</div>`).join("")}
                </div>
              </details>
              <button type="button" class="hf-btn hf-btn-primary" id="mf-re" style="background:#ece7dd;color:#151515">Yangi oʻyin</button>
            </div>`, "#2f7bff");
          document.getElementById("mf-re").onclick = setup;
          return;
        }
        const cur = deck[idx];
        partyStage(`
          <div class="center">
            <div class="mono" style="color:#aca8a0">${idx + 1} / ${count}</div>
            <h2>${idx + 1}-oʻyinchi</h2>
            ${shown
              ? `<div style="padding:20px;border-radius:16px;background:#22201c;margin:14px 0">
                   <div style="font-size:26px;font-weight:900;color:${cur.c}">${cur.r}</div>
                   <p style="color:#aca8a0;margin:6px 0 0">${cur.d}</p>
                 </div>
                 <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="mf-next" style="background:#ece7dd;color:#151515">Keyingisiga →</button>`
              : `<button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="mf-show" style="background:#ece7dd;color:#151515;margin-top:16px">👁 Rolni koʻrish</button>`}
          </div>`, "#2f7bff");
        document.getElementById("mf-show")?.addEventListener("click", () => { shown = true; step(); });
        document.getElementById("mf-next")?.addEventListener("click", () => { idx++; shown = false; step(); });
      };
      step();
    };
  };
  setup();
}

/* 3. BOMBA */
function playBomba() {
  const newTask = () => {
    const tpl = tanla(BOMBA_VAZIFALARI);
    return tpl.replace("{h}", tanla(BOMBA_HARFLARI));
  };
  let task = newTask();
  let running = false;
  let timer = null;
  let tickIv = null;

  const draw = (boom = false) => {
    partyStage(`
      <div class="center">
        <div style="font-size:64px">${boom ? "💥" : "💣"}</div>
        <h2 style="margin:6px 0">${boom ? "PORTLADI!" : "Bomba qoʻlda!"}</h2>
        <div style="padding:18px;border-radius:16px;background:#22201c;margin:14px 0;font-size:20px;font-weight:900;color:var(--color-yellow)">${h(task)}</div>
        ${boom
          ? `<button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="bm-new" style="background:#ece7dd;color:#151515">Yangi raund ▶</button>`
          : running
            ? `<p style="color:#aca8a0">Toʻgʻri soʻz ayting va telefonni darhol keyingisiga uzating!</p>`
            : `<button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="bm-go" style="background:#ff3d00;color:#fff">Taymerni yoqish 🔥</button>`}
      </div>`, "#ff3d00");

    document.getElementById("bm-go")?.addEventListener("click", () => {
      running = true;
      const ms = (15 + Math.random() * 20) * 1000;
      tickIv = setInterval(() => ovoz(440, 0.04, "square", 0.04), 750);
      tozalashniBelgila(() => clearInterval(tickIv));
      timer = setTimeout(() => {
        clearInterval(tickIv);
        running = false;
        ovoz(140, 0.6, "sawtooth", 0.14);
        draw(true);
      }, ms);
      tozalashniBelgila(() => clearTimeout(timer));
      draw(false);
    });
    document.getElementById("bm-new")?.addEventListener("click", () => {
      task = newTask();
      draw(false);
    });
  };
  draw(false);
}

/* 4. PESHONADA */
function playPeshona() {
  const words = aralash(Object.values(SOZLAR).flat());
  let idx = 0, score = 0, running = false, left = 60, iv = null;
  const draw = () => {
    if (running && left <= 0) {
      clearInterval(iv);
      running = false;
      ovoz(880, 0.3);
      partyStage(`
        <div class="center">
          <div style="font-size:56px">🏆</div>
          <h2>Vaqt tugadi!</h2>
          <div class="mono" style="font-size:48px;font-weight:700;color:var(--color-cyan)">${score}</div>
          <p style="color:#aca8a0">ta soʻz topildi</p>
          <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="ps-re" style="background:#ece7dd;color:#151515">Yana oʻynash</button>
        </div>`, "#00c2ff");
      document.getElementById("ps-re").onclick = playPeshona;
      return;
    }
    if (!running) {
      partyStage(`
        <div class="center">
          <div style="font-size:52px">🤳</div>
          <h2>Peshonada</h2>
          <p style="color:#aca8a0">Telefonni peshonangizga qoʻying! 60 soniya ichida doʻstlaringiz tushuntirgan soʻzlarni toping.</p>
          <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="ps-go" style="background:#ece7dd;color:#151515">Boshlash (60s) ▶</button>
        </div>`, "#00c2ff");
      document.getElementById("ps-go").onclick = () => {
        running = true;
        left = 60;
        iv = setInterval(() => {
          left--;
          if (left <= 0) { draw(); return; }
          const el = document.getElementById("ps-left");
          if (el) el.textContent = `${left}s`;
        }, 1000);
        tozalashniBelgila(() => clearInterval(iv));
        draw();
      };
      return;
    }
    const w = words[idx % words.length];
    partyStage(`
      <div class="center">
        <div style="display:flex;justify-content:space-between;margin-bottom:12px" class="mono">
          <span>Topildi: ${score}</span>
          <span id="ps-left" style="color:var(--color-yellow)">${left}s</span>
        </div>
        <div style="padding:36px 16px;border-radius:20px;background:#22201c;font-size:clamp(28px,6vw,42px);font-weight:900;color:#fff;margin-bottom:18px">${h(w)}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <button type="button" class="hf-btn hf-btn-danger" id="ps-pass">Oʻtkazish ✕</button>
          <button type="button" class="hf-btn" id="ps-ok" style="background:var(--color-green);color:#0b2416">Topdi ✓</button>
        </div>
      </div>`, "#00c2ff");
    document.getElementById("ps-pass").onclick = () => { idx++; ovoz(280, 0.08); draw(); };
    document.getElementById("ps-ok").onclick = () => { score++; idx++; ovoz(780, 0.1); draw(); };
  };
  draw();
}

/* 5 & 6. PASS-ROLES HELPER (Ko'z qisish & Hukmdor) */
function playPassRoles(title, minN, maxN, makeRoles) {
  let count = Math.max(minN, 5);
  const setup = () => {
    partyStage(`
      <h1 style="margin:0 0 8px">${h(title)}</h1>
      <div style="margin:16px 0">
        <label style="font-size:12px;color:#aca8a0;font-weight:800">OʻYINCHILAR SONI: <b class="mono">${count}</b></label>
        <input type="range" min="${minN}" max="${maxN}" value="${count}" id="pr-n" style="width:100%" />
      </div>
      <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="pr-go" style="background:#ece7dd;color:#151515">Rollarni tarqatish →</button>
    `, "#9b5de5");
    document.getElementById("pr-n").oninput = (e) => { count = Number(e.target.value); setup(); };
    document.getElementById("pr-go").onclick = () => {
      const roles = makeRoles(count);
      let i = 0, shown = false;
      const step = () => {
        if (i >= count) {
          partyStage(`<div class="center"><div style="font-size:48px">🎭</div><h2>Hamma rolini oldi!</h2><p style="color:#aca8a0">Oʻyinni boshlashingiz mumkin.</p><button type="button" class="hf-btn hf-btn-primary" id="pr-re" style="background:#ece7dd;color:#151515">Qaytadan</button></div>`, "#9b5de5");
          document.getElementById("pr-re").onclick = setup;
          return;
        }
        partyStage(`
          <div class="center">
            <div class="mono" style="color:#aca8a0">${i + 1} / ${count}</div>
            <h2>${i + 1}-oʻyinchi</h2>
            ${shown
              ? `<div style="padding:20px;border-radius:16px;background:#22201c;margin:14px 0"><div style="font-size:24px;font-weight:900;color:var(--color-yellow)">${h(roles[i].role)}</div><p style="color:#aca8a0;margin:6px 0 0">${h(roles[i].desc)}</p></div><button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="pr-nx" style="background:#ece7dd;color:#151515">Keyingisiga →</button>`
              : `<button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="pr-sh" style="background:#ece7dd;color:#151515;margin-top:16px">👁 Rolni koʻrish</button>`}
          </div>`, "#9b5de5");
        document.getElementById("pr-sh")?.addEventListener("click", () => { shown = true; step(); });
        document.getElementById("pr-nx")?.addEventListener("click", () => { i++; shown = false; step(); });
      };
      step();
    };
  };
  setup();
}

/* 7. YOLG'ONCHI ZARLAR */
function playZarlar() {
  let players = 3;
  const faces = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  const start = () => {
    const hands = Array.from({ length: players }, () => Array.from({ length: 5 }, () => 1 + Math.floor(Math.random() * 6)));
    let cur = 0, peek = false;
    const draw = () => {
      partyStage(`
        <div class="center">
          <h2>🎲 Yolgʻonchi zarlar</h2>
          <p style="color:#aca8a0">Oʻyinchi ${cur + 1} / ${players} — zarlaringizni yashirin koʻring va umumiy stavka ayting.</p>
          ${peek
            ? `<div style="font-size:44px;letter-spacing:8px;margin:16px 0">${hands[cur].map((d) => faces[d]).join(" ")}</div>`
            : `<button type="button" class="hf-btn hf-btn-primary" id="zr-peek" style="background:#ece7dd;color:#151515;margin:16px 0">👁 Zarlarimni koʻrish</button>`}
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
            <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="zr-next" style="background:#262420;color:#ece7dd;border-color:#ffffff22">Keyingi oʻyinchi →</button>
            <button type="button" class="hf-btn hf-btn-danger hf-btn-sm" id="zr-open">Hamma zarlarni ochish!</button>
          </div>
        </div>`, "#ff2d55");
      document.getElementById("zr-peek")?.addEventListener("click", () => { peek = true; draw(); });
      document.getElementById("zr-next").onclick = () => { cur = (cur + 1) % players; peek = false; draw(); };
      document.getElementById("zr-open").onclick = () => {
        partyStage(`
          <div class="center">
            <h2>Barcha zarlar ochildi!</h2>
            <div style="display:grid;gap:8px;margin:14px 0">
              ${hands.map((h1, i) => `<div style="padding:10px;border-radius:12px;background:#22201c"><b>${i + 1}-oʻyinchi:</b> <span style="font-size:26px">${h1.map((d) => faces[d]).join(" ")}</span></div>`).join("")}
            </div>
            <button type="button" class="hf-btn hf-btn-primary" id="zr-re" style="background:#ece7dd;color:#151515">Yangi raund</button>
          </div>`, "#ff2d55");
        document.getElementById("zr-re").onclick = start;
      };
    };
    draw();
  };
  start();
}

/* 8. BEGONA RASSOM */
function playRassom() {
  const words = ["Uy", "Mashina", "Daraxt", "Mushuk", "Samolyot", "Quyosh", "Velosiped", "Choynak"];
  const word = tanla(words);
  const count = 4;
  const spy = Math.floor(Math.random() * count);
  let i = 0, shown = false;
  const step = () => {
    if (i >= count) {
      partyStage(`
        <div class="center">
          <h2>🎨 Endi navbat bilan 1 tadan chiziq chizing!</h2>
          <canvas class="hf-draw-canvas" id="rs-c" style="height:240px;margin:12px 0"></canvas>
          <button type="button" class="hf-btn hf-btn-primary" id="rs-rev" style="background:#ece7dd;color:#151515">Begonani ochish 👁</button>
        </div>`, "#e000d0");
      const cv = document.getElementById("rs-c");
      const ctx = cv.getContext("2d");
      cv.width = cv.offsetWidth * 2;
      cv.height = cv.offsetHeight * 2;
      ctx.scale(2, 2);
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      let dr = false;
      cv.onpointerdown = (e) => { dr = true; const r = cv.getBoundingClientRect(); ctx.beginPath(); ctx.moveTo(e.clientX - r.left, e.clientY - r.top); };
      cv.onpointermove = (e) => { if (!dr) return; const r = cv.getBoundingClientRect(); ctx.lineTo(e.clientX - r.left, e.clientY - r.top); ctx.stroke(); };
      window.onpointerup = () => { dr = false; };
      document.getElementById("rs-rev").onclick = () => alertYoz(`Begona: ${spy + 1}-oʻyinchi! Soʻz: ${word}`);
      return;
    }
    partyStage(`
      <div class="center">
        <h2>${i + 1}-rassom</h2>
        ${shown
          ? `<div style="padding:20px;border-radius:16px;background:#22201c;margin:14px 0"><div style="font-size:26px;font-weight:900;color:${i === spy ? "var(--color-rose)" : "var(--color-yellow)"}">${i === spy ? "🎨 SIZ BEGONASIZ!" : h(word)}</div></div><button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="rs-nx" style="background:#ece7dd;color:#151515">Keyingisi →</button>`
          : `<button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="rs-sh" style="background:#ece7dd;color:#151515;margin-top:16px">👁 Soʻzni koʻrish</button>`}
      </div>`, "#e000d0");
    document.getElementById("rs-sh")?.addEventListener("click", () => { shown = true; step(); });
    document.getElementById("rs-nx")?.addEventListener("click", () => { i++; shown = false; step(); });
  };
  step();
}

/* 9. BIRGA O'YNA */
function playBirga() {
  const cats = Object.keys(SOZLAR);
  let cat = tanla(cats);
  let list = aralash(SOZLAR[cat]);
  let idx = 0, score = 0, left = 60, running = false, iv = null;
  const draw = () => {
    if (running && left <= 0) {
      clearInterval(iv);
      running = false;
      partyStage(`<div class="center"><h2>Vaqt tugadi!</h2><div class="mono" style="font-size:48px;color:var(--color-yellow)">${score}</div><p style="color:#aca8a0">ta soʻz topildi</p><button type="button" class="hf-btn hf-btn-primary" id="br-re" style="background:#ece7dd;color:#151515">Yana</button></div>`, "#7c72e6");
      document.getElementById("br-re").onclick = playBirga;
      return;
    }
    if (!running) {
      partyStage(`
        <div class="center">
          <h2>🃏 Birga oʻyna</h2>
          <p style="color:#aca8a0">Mavzu: <b>${h(cat)}</b>. 60 soniyada jamoadoshlaringizga imkon qadar koʻp soʻz tushuntiring!</p>
          <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="br-go" style="background:#ece7dd;color:#151515">Boshlash (60s) ▶</button>
        </div>`, "#7c72e6");
      document.getElementById("br-go").onclick = () => {
        running = true;
        iv = setInterval(() => {
          left--;
          if (left <= 0) { draw(); return; }
          const el = document.getElementById("br-left");
          if (el) el.textContent = `${left}s`;
        }, 1000);
        tozalashniBelgila(() => clearInterval(iv));
        draw();
      };
      return;
    }
    partyStage(`
      <div class="center">
        <div class="mono" style="display:flex;justify-content:space-between;margin-bottom:12px"><span>Ball: ${score}</span><span id="br-left" style="color:var(--color-yellow)">${left}s</span></div>
        <div style="padding:32px 14px;border-radius:18px;background:#22201c;font-size:32px;font-weight:900;margin-bottom:16px">${h(list[idx % list.length])}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <button type="button" class="hf-btn hf-btn-danger" id="br-no">Oʻtkaz</button>
          <button type="button" class="hf-btn" id="br-yes" style="background:var(--color-green);color:#0b2416">Topdi +1</button>
        </div>
      </div>`, "#7c72e6");
    document.getElementById("br-no").onclick = () => { idx++; draw(); };
    document.getElementById("br-yes").onclick = () => { score++; idx++; ovoz(760, 0.08); draw(); };
  };
  draw();
}
