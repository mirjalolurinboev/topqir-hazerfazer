/* Ikki kishilik duel (#/duel) restyled in HazerFazer design */

function duelSozlash() {
  boshQism({ aside: "Ikki kishilik duel", backHref: "#/" });
  sahifa(`
    <div class="hf-room-stage" style="--glow:var(--color-sky)">
      <div class="hf-room-card">
        <div style="font-size:44px">⚔️</div>
        <h1 style="margin:6px 0 8px">Ikki kishilik duel</h1>
        <p style="color:#aca8a0;margin:0 0 18px">Telefonni oʻrtaga qoʻying: biringiz pastdan, biringiz tepadan. Kim birinchi toʻgʻri bossa, ochko oʻshaniki.</p>
        <div style="display:grid;gap:12px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <input class="hf-room-input" id="dl-1" value="1-oʻyinchi" maxlength="16" />
            <input class="hf-room-input" id="dl-2" value="2-oʻyinchi" maxlength="16" />
          </div>
          <select class="hf-room-input" id="dl-n"><option value="10">10 ta savol</option><option value="15" selected>15 ta savol</option><option value="20">20 ta savol</option></select>
          <button type="button" class="hf-btn hf-btn-primary hf-btn-block" id="dl-go" style="background:#ece7dd;color:#151515">Boshlash →</button>
        </div>
      </div>
    </div>
  `);
  document.getElementById("dl-go").onclick = () => {
    const n1 = ismTozala(document.getElementById("dl-1").value) || "1-oʻyinchi";
    const n2 = ismTozala(document.getElementById("dl-2").value) || "2-oʻyinchi";
    const soni = Number(document.getElementById("dl-n").value);
    duelOyin([n1, n2], soni);
  };
}

function duelOyin(names, total) {
  const picked = smartPick(TESTLAR, total, (s) => s[0]);
  picked.forEach((s) => markPlayed(s[0]));
  const qs = picked.map(([q, ok, bad]) => ({ q, ok, opts: aralash([ok, ...bad]) }));
  let i = 0;
  const scores = [0, 0];

  const draw = () => {
    if (i >= qs.length) {
      const msg = scores[0] === scores[1] ? "Durrang! 🤝" : `${h(scores[0] > scores[1] ? names[0] : names[1])} yutdi! 🏆`;
      sahifa(`
        <div class="hf-room-stage" style="--glow:var(--color-yellow)">
          <div class="hf-room-card center">
            <h1>${msg}</h1>
            <p class="mono" style="font-size:34px">${scores[0]} : ${scores[1]}</p>
            <a class="hf-btn hf-btn-primary" href="#/duel" style="background:#ece7dd;color:#151515">Yana oʻynash</a>
          </div>
        </div>`);
      return;
    }

    const cur = qs[i];
    let locked = [false, false];
    let finished = false;

    const half = (p) => `
      <div class="hf-duel-half ${p === 1 ? "top" : "bot"}">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <b>${h(names[p])}</b>
          <span class="mono" style="font-size:20px;font-weight:700">${scores[p]}</span>
        </div>
        <div style="font-weight:900;font-size:17px;text-align:center;margin:6px 0">${h(cur.q)}</div>
        <div class="hf-duel-opts">
          ${cur.opts.map((o) => `<button type="button" class="hf-duel-opt" data-p="${p}" data-v="${h(o)}">${h(o)}</button>`).join("")}
        </div>
      </div>`;

    sahifa(`
      <div class="hf-duel-wrap">
        ${half(1)}
        <div class="center mono muted" style="font-size:13px">${i + 1} / ${qs.length}</div>
        ${half(0)}
      </div>
    `);

    ilova.querySelectorAll(".hf-duel-opt").forEach((b) => {
      b.onclick = () => {
        if (finished) return;
        const p = Number(b.dataset.p);
        if (locked[p]) return;
        const ok = b.dataset.v === cur.ok;
        if (ok) {
          finished = true;
          scores[p]++;
          b.classList.add("ok");
          ovoz(880, 0.16);
          setTimeout(() => { i++; draw(); }, 950);
        } else {
          locked[p] = true;
          b.classList.add("no");
          ovoz(220, 0.12);
          if (locked[0] && locked[1]) {
            finished = true;
            setTimeout(() => { i++; draw(); }, 1000);
          }
        }
      };
    });
  };
  draw();
}
