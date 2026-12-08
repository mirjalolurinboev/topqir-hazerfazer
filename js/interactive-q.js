/* 6 HazerFazer Interactive Question Engines for Team vs Team */

function traceLaser(size, entry, mirrors) {
  let [side, idx] = entry;
  let r = side === "top" ? 0 : side === "bottom" ? size - 1 : idx;
  let c = side === "left" ? 0 : side === "right" ? size - 1 : idx;
  let dr = side === "top" ? 1 : side === "bottom" ? -1 : 0;
  let dc = side === "left" ? 1 : side === "right" ? -1 : 0;
  const path = [];
  for (let steps = 0; steps < 40; steps++) {
    if (r < 0) return { port: `top-${c}`, path };
    if (r >= size) return { port: `bottom-${c}`, path };
    if (c < 0) return { port: `left-${r}`, path };
    if (c >= size) return { port: `right-${r}`, path };
    path.push(`${r},${c}`);
    const m = mirrors[`${r},${c}`];
    if (m === "/") { [dr, dc] = [-dc, -dr]; }
    else if (m === "\\") { [dr, dc] = [dc, dr]; }
    r += dr;
    c += dc;
  }
  return { port: `right-${idx}`, path };
}

function traceDuck(size, start, dirs) {
  let [r, c] = start;
  const deltas = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
  for (const d of dirs) {
    const [dr, dc] = deltas[d];
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < size && nc >= 0 && nc < size) { r = nr; c = nc; }
  }
  return `${r},${c}`;
}

function renderInteractiveQuestion(container, q, oyin, beruvchi, onDecide, previewDelta = null) {
  const N = oyin.jamoalar.length;
  const order = Array.from({ length: N }, (_, k) => (beruvchi + k) % N);
  const metaAt = (idx) => (typeof teamMeta === "function" ? teamMeta(idx) : { cls: idx === 0 ? "t0" : "t1", color: idx === 0 ? "#2f7bff" : "#ff2d55" });
  const applyBtnLabel = (winIdx) => {
    if (winIdx < 0) {
      if (typeof previewDelta === "function") {
        const d = previewDelta(-1);
        const loss = d.find((x) => x < 0);
        if (loss) return `Ochkoni yozish (${loss}) →`;
      }
      return "Ochkoni yozish (0) →";
    }
    if (typeof previewDelta === "function") {
      const d = previewDelta(winIdx);
      const pts = d[winIdx];
      return `Ochkoni yozish (${oyin.jamoalar[winIdx].nom} ${pts > 0 ? "+" : ""}${pts}) →`;
    }
    return "Ochkoni yozish →";
  };
  const lockCloseBtn = () => {
    const closeBtn = document.getElementById("hf-q-close");
    if (closeBtn) closeBtn.style.display = "none";
  };

  /* 1. CLOSEST WINS */
  if (q.type === "closest") {
    const guesses = Array(N).fill(null);
    let turnPos = 0;
    let buf = "";
    const handleKey = (k) => {
      if (k === "⌫") {
        buf = buf.slice(0, -1);
        draw();
      } else if (k === "−") {
        buf = buf.startsWith("-") ? buf.slice(1) : "-" + buf;
        draw();
      } else if (k === ".") {
        if (!buf.includes(".")) {
          buf = buf === "" || buf === "-" ? buf + "0." : buf + ".";
          draw();
        }
      } else if (k === "OK") {
        const num = Number(buf);
        if (!buf || buf === "-" || buf === "." || buf === "-0." || !Number.isFinite(num)) {
          alertYoz("Son kiriting");
          return;
        }
        guesses[order[turnPos]] = num;
        buf = "";
        turnPos++;
        ovoz(640, 0.08);
        draw();
      } else if (buf.length < 11 && /^\d$/.test(k)) {
        buf += k;
        draw();
      }
    };
    const onKb = (e) => {
      if (!document.body.contains(container) || turnPos >= N) return;
      if (e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT")) return;
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); handleKey(e.key); }
      else if (e.key === "-") { e.preventDefault(); handleKey("−"); }
      else if (e.key === "." || e.key === ",") { e.preventDefault(); handleKey("."); }
      else if (e.key === "Backspace") { e.preventDefault(); handleKey("⌫"); }
      else if (e.key === "Enter") { e.preventDefault(); handleKey("OK"); }
    };
    window.addEventListener("keydown", onKb);
    if (typeof tozalashniBelgila === "function") tozalashniBelgila(() => window.removeEventListener("keydown", onKb));

    const draw = () => {
      const allDone = turnPos >= N;
      if (allDone) {
        lockCloseBtn();
        let win = order[0];
        let bestDiff = Infinity;
        for (const idx of order) {
          const d = Math.abs(guesses[idx] - q.exact);
          if (d < bestDiff) { bestDiff = d; win = idx; }
        }
        container.innerHTML = `
          <h3 class="hf-q-text">${h(q.q)}</h3>
          <div class="hf-q-answer"><small>Aniq javob</small>${q.exact.toLocaleString("ru-RU")} ${h(q.unit || "")}</div>
          <div class="hf-iq-grid ${N > 2 ? "multi" : ""}">
            ${oyin.jamoalar.map((j, idx) => {
              const diff = Math.abs(guesses[idx] - q.exact);
              return `<div class="hf-iq-box ${metaAt(idx).cls}"><b>${h(j.nom)}</b><div class="mono" style="font-size:24px">${guesses[idx].toLocaleString("ru-RU")}</div><small class="muted">Farq: ${Number(diff.toFixed(4)).toLocaleString("ru-RU")}</small></div>`;
            }).join("")}
          </div>
          <p style="font-weight:900;margin:6px 0">🏆 Eng yaqin: ${h(oyin.jamoalar[win].nom)}</p>
          <button type="button" class="hf-btn hf-btn-primary" id="iq-apply">${h(applyBtnLabel(win))}</button>
        `;
        const applyBtn = container.querySelector("#iq-apply");
        applyBtn.addEventListener("click", () => { applyBtn.disabled = true; onDecide(win); });
        return;
      }

      const curTeamIdx = order[turnPos];
      container.innerHTML = `
        <h3 class="hf-q-text">${h(q.q)}</h3>
        <div class="hf-iq-box ${metaAt(curTeamIdx).cls}" style="width:100%;max-width:360px">
          <b>${h(oyin.jamoalar[curTeamIdx].nom)} navbati (${turnPos + 1}/${N})</b>
          <div class="hf-calc-disp">${h(buf || "0")}</div>
          <div class="hf-calc-keys" style="grid-template-columns:repeat(3,1fr)">
            ${["1", "2", "3", "4", "5", "6", "7", "8", "9", "−", "0", ".", "⌫", "OK"].map((k) => `<button type="button" data-num="${k}" class="${k === "OK" ? "eq" : ""}" style="${k === "OK" ? "grid-column:span 2" : ""}">${k}</button>`).join("")}
          </div>
        </div>
      `;
      container.querySelectorAll("[data-num]").forEach((b) => {
        b.addEventListener("click", () => handleKey(b.dataset.num));
      });
    };
    draw();
    return;
  }

  /* 2. BLIND STOPWATCH */
  if (q.type === "stopwatch") {
    const stops = Array(N).fill(null);
    let turnPos = 0;
    let running = false;
    let startAt = 0;
    let raf = 0;

    const draw = () => {
      cancelAnimationFrame(raf);
      if (turnPos >= N) {
        lockCloseBtn();
        let win = -1;
        let bestDiff = Infinity;
        for (const idx of order) {
          const d = Math.abs(stops[idx] - q.target);
          if (d <= q.band && d < bestDiff) { bestDiff = d; win = idx; }
        }
        container.innerHTML = `
          <div class="muted" style="font-weight:800">Nishon: <span class="mono">${q.target.toFixed(2)}s</span> (±${q.band}s)</div>
          <div class="hf-iq-grid ${N > 2 ? "multi" : ""}">
            ${oyin.jamoalar.map((j, idx) => {
              const d = Math.abs(stops[idx] - q.target);
              const inside = d <= q.band;
              return `<div class="hf-iq-box ${metaAt(idx).cls}"><b>${h(j.nom)}</b><div class="mono" style="font-size:26px">${stops[idx].toFixed(2)}s</div><small class="muted">Farq: ${d.toFixed(2)}s ${inside ? "✓" : "✗"}</small></div>`;
            }).join("")}
          </div>
          <p style="font-weight:900">${win >= 0 ? `🏆 Gʻolib: ${h(oyin.jamoalar[win].nom)}` : "Hech kim oraliqqa tushmadi"}</p>
          <button type="button" class="hf-btn hf-btn-primary" id="iq-apply">${h(applyBtnLabel(win))}</button>
        `;
        const applyBtn = container.querySelector("#iq-apply");
        applyBtn.addEventListener("click", () => { applyBtn.disabled = true; onDecide(win); });
        return;
      }

      const curTeamIdx = order[turnPos];
      container.innerHTML = `
        <h3 class="hf-q-text">Sekundomerni <span class="mono" style="color:var(--color-yellow)">${q.target.toFixed(2)}</span> soniyada toʻxtating!</h3>
        <div class="muted" style="font-size:13px">${q.hideAt === 0 ? "Raqamlar boshidan yashirin!" : `Raqamlar ${q.hideAt} soniyadan keyin yoʻqoladi`} · Yoʻl qoʻyiladigan farq ±${q.band}s</div>
        <div class="hf-iq-box ${metaAt(curTeamIdx).cls}" style="width:100%;max-width:340px">
          <b>${h(oyin.jamoalar[curTeamIdx].nom)} navbati (${turnPos + 1}/${N})</b>
          <div id="sw-disp" class="mono" style="font-size:48px;font-weight:700;margin:8px 0">0.00</div>
          <button type="button" class="hf-btn ${running ? "hf-btn-danger" : "hf-btn-primary"}" id="sw-btn">${running ? "TOʻXTAT! ⏹" : "Boshlash ▶"}</button>
        </div>
      `;
      const disp = container.querySelector("#sw-disp");
      const loop = () => {
        if (!running || !document.body.contains(disp)) return;
        const sec = (performance.now() - startAt) / 1000;
        if (sec >= q.hideAt) {
          disp.textContent = q.distractor ? `${(Math.sin(sec * 7) * 5 + 8).toFixed(2)}?` : "••.••";
          disp.style.opacity = q.distractor ? "0.4" : "0.7";
        } else {
          disp.textContent = sec.toFixed(2);
        }
        raf = requestAnimationFrame(loop);
      };
      container.querySelector("#sw-btn").addEventListener("click", () => {
        if (!running) {
          running = true;
          startAt = performance.now();
          ovoz(740, 0.08);
          draw();
          raf = requestAnimationFrame(loop);
        } else {
          running = false;
          cancelAnimationFrame(raf);
          stops[curTeamIdx] = (performance.now() - startAt) / 1000;
          ovoz(520, 0.12);
          turnPos++;
          draw();
        }
      });
      if (running) raf = requestAnimationFrame(loop);
    };
    draw();
    tozalashniBelgila(() => cancelAnimationFrame(raf));
    return;
  }

  /* 3. ORDERING */
  if (q.type === "ordering") {
    const maskOrderingLabel = (str) => String(str || "")
      .replace(/\s*\([^)]*(?:\d|[IVX]+\s*a\.?)[^)]*\)/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();

    let list = aralash(q.items);
    if (list.length > 1 && list.every((it, i) => it === q.items[i])) {
      [list[0], list[1]] = [list[1], list[0]];
    }
    let checked = false;
    const draw = () => {
      const ok = list.every((it, i) => it === q.items[i]);
      container.innerHTML = `
        <h3 class="hf-q-text">${h(q.q)}</h3>
        <div style="width:100%;max-width:440px;display:flex;flex-direction:column;gap:8px">
          ${list.map((it, i) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:12px;background:var(--color-surface);border:1.5px solid ${checked ? (it === q.items[i] ? "var(--color-green)" : "var(--color-rose)") : "var(--border-default)"}">
              <span style="font-weight:800">${i + 1}. ${h(checked ? it : maskOrderingLabel(it))}</span>
              ${checked ? "" : `
                <div style="display:flex;gap:4px">
                  <button type="button" class="hf-adj-btn" data-mv="${i}:-1" ${i === 0 ? "disabled" : ""}>↑</button>
                  <button type="button" class="hf-adj-btn" data-mv="${i}:1" ${i === list.length - 1 ? "disabled" : ""}>↓</button>
                </div>`}
            </div>`).join("")}
        </div>
        ${checked
          ? `<div class="hf-q-answer"><small>${ok ? "Toʻgʻri tartib!" : "Toʻgʻri javob:"}</small>${q.items.join(" → ")}</div>
             <div class="hf-award-row ${N > 2 ? "multi" : ""}">
               ${oyin.jamoalar.map((j, idx) => `<button type="button" class="hf-award-btn ${metaAt(idx).cls}" data-win="${idx}">${h(j.nom)} topdi</button>`).join("")}
               <button type="button" class="hf-award-btn" data-win="-1">Hech kim</button>
             </div>`
          : `<button type="button" class="hf-btn hf-btn-primary" id="ord-check">Tekshirish ✓</button>`}
      `;
      container.querySelectorAll("[data-mv]").forEach((b) => {
        b.addEventListener("click", () => {
          const [i, d] = b.dataset.mv.split(":").map(Number);
          const next = [...list];
          [next[i], next[i + d]] = [next[i + d], next[i]];
          list = next;
          draw();
        });
      });
      container.querySelector("#ord-check")?.addEventListener("click", () => {
        checked = true;
        ovoz(ok ? 880 : 280, 0.2);
        draw();
      });
      container.querySelectorAll("[data-win]").forEach((b) => {
        b.addEventListener("click", () => onDecide(Number(b.dataset.win)));
      });
    };
    draw();
    return;
  }

  /* 4. LASER MAZE */
  if (q.type === "laser") {
    const sol = traceLaser(q.size, q.entry, q.mirrors);
    let phase = "ready"; // ready | flash | guess | done
    const picks = Array(N).fill(null);
    let turnPos = 0;

    const draw = () => {
      const showMirrors = phase === "flash" || phase === "done";
      const ports = [];
      for (let c = 0; c < q.size; c++) ports.push({ id: `top-${c}`, lbl: `T${c + 1}` });
      for (let r = 0; r < q.size; r++) ports.push({ id: `right-${r}`, lbl: `Oʻ${r + 1}` });
      for (let c = 0; c < q.size; c++) ports.push({ id: `bottom-${c}`, lbl: `P${c + 1}` });
      for (let r = 0; r < q.size; r++) ports.push({ id: `left-${r}`, lbl: `Ch${r + 1}` });

      const entryPort = `${q.entry[0]}-${q.entry[1]}`;
      const cellsHtml = [];
      for (let r = 0; r < q.size; r++) {
        for (let c = 0; c < q.size; c++) {
          const m = q.mirrors[`${r},${c}`] || "";
          const onPath = phase === "done" && sol.path.includes(`${r},${c}`);
          cellsHtml.push(`<div class="hf-cell-sq" style="${onPath ? "background:rgb(255 45 85 / 0.2);border-color:var(--color-rose)" : ""}">${showMirrors ? m : ""}</div>`);
        }
      }

      let actionHtml = "";
      if (phase === "ready") {
        actionHtml = `<button type="button" class="hf-btn hf-btn-primary" id="lz-flash">Oynalarni koʻrsatish (${q.flashSec}s) ▶</button>`;
      } else if (phase === "flash") {
        actionHtml = `<div style="font-weight:900;color:var(--color-yellow)">DIQQAT! Oynalarni eslab qoling...</div>`;
      } else if (phase === "guess") {
        const curTeamIdx = order[turnPos];
        actionHtml = `
          <div style="font-weight:900;color:${metaAt(curTeamIdx).color}">${h(oyin.jamoalar[curTeamIdx].nom)} (${turnPos + 1}/${N}): lazer qaysi portdan chiqadi? (Kirish: ${entryPort})</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:440px">
            ${ports.filter((p) => p.id !== entryPort).map((p) => `<button type="button" class="hf-pill-btn" data-port="${p.id}">${p.lbl}</button>`).join("")}
          </div>`;
      } else {
        lockCloseBtn();
        let win = -1;
        for (const idx of order) {
          if (picks[idx] === sol.port) { win = idx; break; }
        }
        const summary = oyin.jamoalar.map((j, idx) => `${h(j.nom)}: ${picks[idx]} ${picks[idx] === sol.port ? "✓" : "✗"}`).join(" · ");
        actionHtml = `
          <div class="hf-q-answer"><small>Chiqish porti</small>${sol.port}</div>
          <div class="muted">${summary}</div>
          <button type="button" class="hf-btn hf-btn-primary" id="iq-apply">${h(applyBtnLabel(win))}</button>`;
        setTimeout(() => {
          const applyBtn = container.querySelector("#iq-apply");
          applyBtn?.addEventListener("click", () => { applyBtn.disabled = true; onDecide(win); });
        }, 0);
      }

      container.innerHTML = `
        <h3 class="hf-q-text">🔦 Lazer qaysi portdan chiqadi?</h3>
        <div class="muted" style="font-size:13px">Kirish porti: <b class="mono">${entryPort}</b></div>
        <div class="hf-laser-grid" style="grid-template-columns:repeat(${q.size},48px)">${cellsHtml.join("")}</div>
        ${actionHtml}
      `;

      container.querySelector("#lz-flash")?.addEventListener("click", () => {
        phase = "flash";
        draw();
        setTimeout(() => { phase = "guess"; draw(); }, q.flashSec * 1000);
      });
      container.querySelectorAll("[data-port]").forEach((b) => {
        b.addEventListener("click", () => {
          picks[order[turnPos]] = b.dataset.port;
          ovoz(640, 0.07);
          turnPos++;
          if (turnPos >= N) phase = "done";
          draw();
        });
      });
    };
    draw();
    return;
  }

  /* 5. DUCK PATH */
  if (q.type === "duck") {
    const targetCell = traceDuck(q.size, q.start, q.dirs);
    const arrows = { up: "⬆️", down: "⬇️", left: "⬅️", right: "➡️" };
    let phase = "ready";
    const picks = Array(N).fill(null);
    let turnPos = 0;

    const draw = () => {
      const cells = [];
      for (let r = 0; r < q.size; r++) {
        for (let c = 0; c < q.size; c++) {
          const key = `${r},${c}`;
          const isStart = q.start[0] === r && q.start[1] === c;
          const isWin = phase === "done" && key === targetCell;
          cells.push(`<button type="button" class="hf-cell-sq ${phase === "guess" ? "pick" : ""} ${isWin ? "win" : ""}" data-cell="${key}" ${phase !== "guess" ? "disabled" : ""}>${isStart ? "🦆" : isWin ? "🏁" : ""}</button>`);
        }
      }
      let ctrl = "";
      let win = -1;
      if (phase === "ready") {
        ctrl = `<button type="button" class="hf-btn hf-btn-primary" id="dk-go">Yoʻnalishlarni koʻrsatish (${q.flashSec}s) ▶</button>`;
      } else if (phase === "flash") {
        ctrl = `<div style="font-size:28px;letter-spacing:6px">${q.dirs.map((d) => arrows[d]).join(" ")}</div>`;
      } else if (phase === "guess") {
        const curTeamIdx = order[turnPos];
        ctrl = `<div style="font-weight:900;color:${metaAt(curTeamIdx).color}">${h(oyin.jamoalar[curTeamIdx].nom)} (${turnPos + 1}/${N}): oʻrdak qaysi katakda toʻxtadi?</div>`;
      } else {
        lockCloseBtn();
        for (const idx of order) {
          if (picks[idx] === targetCell) { win = idx; break; }
        }
        const summary = oyin.jamoalar.map((j, idx) => `${h(j.nom)}: ${picks[idx] === targetCell ? "Toʻgʻri ✓" : "Xato ✗"}`).join(" · ");
        ctrl = `<div class="muted">${summary}</div>
                <button type="button" class="hf-btn hf-btn-primary" id="iq-apply">${h(applyBtnLabel(win))}</button>`;
      }
      container.innerHTML = `
        <h3 class="hf-q-text">🦆 Oʻrdak qayerga boradi?</h3>
        <div class="hf-duck-grid" style="grid-template-columns:repeat(${q.size},48px)">${cells.join("")}</div>
        ${ctrl}
      `;
      container.querySelector("#dk-go")?.addEventListener("click", () => {
        phase = "flash";
        draw();
        setTimeout(() => { phase = "guess"; draw(); }, q.flashSec * 1000);
      });
      container.querySelectorAll("[data-cell]").forEach((b) => {
        b.addEventListener("click", () => {
          picks[order[turnPos]] = b.dataset.cell;
          ovoz(680, 0.08);
          turnPos++;
          if (turnPos >= N) phase = "done";
          draw();
        });
      });
      container.querySelector("#iq-apply")?.addEventListener("click", (e) => {
        e.currentTarget.disabled = true;
        onDecide(win);
      });
    };
    draw();
    return;
  }

  /* 6. ACTING & DRAWING */
  if (q.type === "acting") {
    let revealed = false;
    const draw = () => {
      container.innerHTML = `
        <h3 class="hf-q-text">${q.mode === "draw" ? "🎨 Chizib tushuntiring" : "🎭 Imo-ishora bilan koʻrsating"}</h3>
        <p class="muted" style="margin:0">${h(q.hint)}</p>
        <div class="hf-iq-box" style="width:100%;max-width:380px">
          ${revealed
            ? `<div style="font-size:28px;font-weight:900;color:var(--color-yellow)">${h(q.word)}</div>
               <button type="button" class="hf-btn hf-btn-ghost hf-btn-sm" id="act-hide">Soʻzni yashirish</button>`
            : `<p class="muted" style="margin:4px 0">Faqat tushuntiruvchi oʻyinchi koʻrsin!</p>
               <button type="button" class="hf-btn hf-btn-primary" id="act-show">👁 Maxfiy soʻzni koʻrish</button>`}
        </div>
        ${q.mode === "draw" ? `<p class="muted" style="font-size:12px;margin:0">Pastdagi "🎨 Doska" tugmasidan foydalanib chizishingiz mumkin.</p>` : ""}
      `;
      container.querySelector("#act-show")?.addEventListener("click", () => { revealed = true; draw(); });
      container.querySelector("#act-hide")?.addEventListener("click", () => { revealed = false; draw(); });
    };
    draw();
  }
}
