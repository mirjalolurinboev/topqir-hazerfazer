/* Custom HazerFazer-style vector illustrations for Home, Category Picker, Party Arcade, and Today's Globe */

function homeTeamArt() {
  const icons = ["💰", "⚽", "🍿", "🚀", "🍝", "🎮"];
  const pattern = [
    0, 1, 0, 2, 0, 1,
    0, 0, 1, 0, 2, 0,
    2, 1, 0, 1, 2, 0,
    0, 0, 2, 1, 2, 0,
    2, 2, 1, 1, 0, 0,
    2, 0, 0, 0, 0, 1,
  ];
  const cats = icons.map((e) => `<div class="hf-pic-cat">${e}</div>`).join("");
  const tiles = pattern
    .map((p, i) => `<div class="hf-pic-tile ${p === 1 ? "a" : p === 2 ? "b" : ""}" data-idx="${i}"></div>`)
    .join("");
  return `
    <div class="hf-pic-team">
      <div class="hf-pic-team-blue"></div>
      <div class="hf-pic-board">${cats}${tiles}</div>
    </div>`;
}

function homeFfaArt() {
  const cells = [
    { cls: "blue", txt: "✓" },
    { cls: "", txt: "?" },
    { cls: "dim", txt: "×" },
    { cls: "amber", txt: "2" },
    { cls: "", txt: "?" },
    { cls: "dim", txt: "×" },
    { cls: "", txt: "?" },
    { cls: "win", txt: "1" },
    { cls: "", txt: "?" },
    { cls: "purple", txt: "✓" },
    { cls: "", txt: "?" },
    { cls: "cyan", txt: "3" },
    { cls: "orange", txt: "✓" },
    { cls: "", txt: "?" },
    { cls: "blue", txt: "✓" },
  ];
  return `<div class="hf-pic-ffa">${cells
    .map((c) => `<div class="hf-pic-phone ${c.cls}"><div class="hf-pic-phone-screen">${c.txt}</div></div>`)
    .join("")}</div>`;
}

function homePartyArt() {
  const cards = [
    { rot: -12, bg: "#ffc400", sym: "◆", cls: "f0" },
    { rot: -6, bg: "#0036ff", sym: "●", cls: "f1", fg: "#fff" },
    { rot: 0, bg: "#ff0aa0", sym: "▲", cls: "f2", fg: "#fff" },
    { rot: 6, bg: "#00c2ff", sym: "■", cls: "f3" },
    { rot: 12, bg: "#ff9f00", sym: "★", cls: "f4" },
  ];
  return `<div class="hf-pic-party">${cards
    .map(
      (c) => `<div class="hf-fan-card ${c.cls}" style="background:${c.bg};color:${c.fg || "#151515"};transform:rotate(${c.rot}deg);font-size:28px;font-weight:900">${c.sym}</div>`
    )
    .join("")}</div>`;
}

const CAT_COLORS = {
  uzb: "#00c2ff", tarix: "#ff9f00", geo: "#00e676", fan: "#6a2bd9",
  futbol: "#00e676", kino: "#ff2d55", adabiyot: "#ffc400", oshxona: "#ff3d00",
  hayvon: "#4dfa9a", topishmoq: "#e000d0", mantiq: "#2f7bff", kimmen: "#ff0aa0",
  brend: "#ffc400", din: "#00c2ff", bayroq: "#2f7bff", poytaxt: "#00e676",
  superqahramon: "#ff2d55", taxtlar: "#f59e0b", oyinlar: "#00c2ff", anime: "#ff0aa0",
  musiqa: "#e000d0", jahon_kubogi: "#00e676", yevropa_liga: "#2f7bff", koinot: "#6a2bd9",
  qaysi_yil: "#ff9f00", rekordlar: "#ffc400", texno: "#00c2ff", sogliq: "#4dfa9a",
  mashhurlar: "#ff0aa0", biznes: "#ffc400", yaqin: "#2f7bff", sekundomer: "#ff3d00",
  tartib: "#00e676", lazer: "#e000d0", ordak: "#ffc400", imo: "#ff0aa0",
  umumiy: "#2f7bff", brend_logo: "#ff9f00",
};

function catColor(id) {
  return CAT_COLORS[id] || "#2f7bff";
}

function catArtSvg(id, fallbackEmoji = "✨") {
  const color = catColor(id);
  const shapes = {
    uzb: `<circle cx="32" cy="32" r="22" fill="#0099b5"/><rect x="10" y="25" width="44" height="14" fill="#fff"/><rect x="10" y="39" width="44" height="11" rx="4" fill="#1eb53a"/><circle cx="24" cy="18" r="5" fill="#fff"/><circle cx="26" cy="18" r="4" fill="#0099b5"/>`,
    tarix: `<path d="M14 50h36v5H14zM18 24h6v26h-6zM29 24h6v26h-6zM40 24h6v26h-6zM12 22l20-12 20 12z" fill="#ff9f00"/>`,
    geo: `<circle cx="32" cy="32" r="22" fill="#2f7bff"/><path d="M22 18c6 0 12 6 10 12-2 6-10 8-8 16-4-4-8-10-8-16 0-6 2-10 6-12zM40 20c6 4 10 12 8 18-4 2-8-2-10-6-2-4 0-10 2-12z" fill="#00e676"/>`,
    fan: `<path d="M26 12h12v4l-2 2v12l12 20a4 4 0 0 1-3.4 6H19.4a4 4 0 0 1-3.4-6l12-20V18l-2-2z" fill="#6a2bd9"/><path d="M21 40h22l4 8H17z" fill="#00c2ff"/><circle cx="30" cy="32" r="2.5" fill="#fff"/><circle cx="37" cy="44" r="3" fill="#fff"/>`,
    futbol: `<circle cx="32" cy="32" r="22" fill="#f7f4ee"/><polygon points="32,20 42,27 38,39 26,39 22,27" fill="#151515"/><path d="M32 10v10M52 24l-10 3M44 50l-6-11M20 50l6-11M12 24l10 3" stroke="#151515" stroke-width="3"/>`,
    kino: `<rect x="12" y="22" width="40" height="28" rx="5" fill="#ff2d55"/><path d="M12 22l40-10 3 9-40 10z" fill="#ece7dd"/><path d="M20 19l6 4M32 16l6 4M44 13l6 4" stroke="#151515" stroke-width="3"/><polygon points="28,31 28,43 39,37" fill="#fff"/>`,
    adabiyot: `<path d="M12 16c8 0 16 4 20 8 4-4 12-8 20-8v32c-8 0-16 4-20 8-4-4-12-8-20-8z" fill="#ffc400"/><path d="M32 24v32" stroke="#151515" stroke-width="3"/>`,
    oshxona: `<circle cx="32" cy="34" r="20" fill="#ece7dd"/><circle cx="32" cy="34" r="13" fill="#ff3d00"/><circle cx="28" cy="30" r="3.5" fill="#ffc400"/><circle cx="37" cy="36" r="3" fill="#00e676"/>`,
    hayvon: `<circle cx="32" cy="38" r="13" fill="#4dfa9a"/><circle cx="17" cy="24" r="5.5" fill="#4dfa9a"/><circle cx="27" cy="17" r="5.5" fill="#4dfa9a"/><circle cx="38" cy="17" r="5.5" fill="#4dfa9a"/><circle cx="47" cy="24" r="5.5" fill="#4dfa9a"/>`,
    topishmoq: `<rect x="16" y="16" width="32" height="32" rx="8" fill="#e000d0"/><text x="32" y="42" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">?</text>`,
    mantiq: `<rect x="14" y="10" width="14" height="14" rx="4" fill="#ffc400"/><rect x="24" y="24" width="16" height="16" rx="4" fill="#2f7bff"/><rect x="34" y="40" width="16" height="14" rx="4" fill="#ff2d55"/><text x="21" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#151515">1</text><text x="32" y="36" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">2</text><text x="42" y="51" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">3</text>`,
    kimmen: `<circle cx="28" cy="24" r="10" fill="#ff0aa0"/><path d="M12 50c0-10 8-15 16-15s16 5 16 15" fill="#ff0aa0"/><circle cx="45" cy="40" r="10" fill="#00c2ff"/><text x="45" y="45" text-anchor="middle" font-size="14" font-weight="900" fill="#151515">?</text>`,
    brend: `<path d="M14 34L36 12h16v16L30 50z" fill="#ffc400"/><circle cx="44" cy="20" r="4" fill="#151515"/>`,
    brend_logo: `<rect x="12" y="12" width="18" height="18" rx="5" fill="#ff2d55"/><rect x="34" y="12" width="18" height="18" rx="9" fill="#00c2ff"/><rect x="12" y="34" width="18" height="18" rx="9" fill="#ffc400"/><polygon points="43,34 53,52 33,52" fill="#00e676"/>`,
    din: `<path d="M36 14a18 18 0 1 0 14 29 14 14 0 1 1-14-29z" fill="#00c2ff"/><polygon points="44,24 46,29 51,29 47,32 48,37 44,34 40,37 41,32 37,29 42,29" fill="#ffc400"/>`,
    bayroq: `<rect x="14" y="12" width="4" height="42" rx="2" fill="#ece7dd"/><path d="M18 14h32l-6 11 6 11H18z" fill="#2f7bff"/>`,
    poytaxt: `<path d="M18 50V26l14-12 14 12v24z" fill="#00e676"/><rect x="27" y="34" width="10" height="16" fill="#151515"/><circle cx="32" cy="24" r="4" fill="#ffc400"/>`,
    superqahramon: `<polygon points="36,10 18,36 31,36 27,54 46,28 33,28" fill="#ffc400" stroke="#ff2d55" stroke-width="3"/>`,
    taxtlar: `<path d="M16 46L48 14M48 46L16 14" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/><path d="M14 42l4-16 8 8 6-14 6 14 8-8 4 16z" fill="#ffc400" stroke="#151515" stroke-width="2" stroke-linejoin="round"/><rect x="14" y="44" width="36" height="6" rx="2" fill="#ff9f00"/>`,
    oyinlar: `<rect x="10" y="20" width="44" height="26" rx="13" fill="#00c2ff"/><path d="M21 28v10M16 33h10" stroke="#151515" stroke-width="3.5" stroke-linecap="round"/><circle cx="42" cy="30" r="2.8" fill="#ff2d55"/><circle cx="47" cy="35" r="2.8" fill="#ffc400"/>`,
    anime: `<polygon points="32,10 38,25 54,26 41,36 45,52 32,43 19,52 23,36 10,26 26,25" fill="#ff0aa0"/>`,
    musiqa: `<circle cx="22" cy="44" r="7" fill="#e000d0"/><circle cx="44" cy="40" r="7" fill="#e000d0"/><path d="M27 44V18l22-5v27" stroke="#e000d0" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    jahon_kubogi: `<path d="M20 14h24v12c0 8-5 14-12 16-7-2-12-8-12-16z" fill="#ffc400"/><rect x="29" y="40" width="6" height="9" fill="#ffc400"/><rect x="22" y="49" width="20" height="5" rx="2" fill="#ff9f00"/>`,
    yevropa_liga: `<circle cx="32" cy="32" r="20" fill="#2f7bff"/><polygon points="32,16 36,26 47,26 38,32 41,43 32,37 23,43 26,32 17,26 28,26" fill="#ece7dd"/>`,
    koinot: `<circle cx="32" cy="32" r="14" fill="#6a2bd9"/><ellipse cx="32" cy="32" rx="25" ry="7" transform="rotate(-22 32 32)" fill="none" stroke="#ffc400" stroke-width="4"/>`,
    qaysi_yil: `<circle cx="32" cy="32" r="20" fill="none" stroke="#ff9f00" stroke-width="5"/><path d="M32 20v13l9 6" stroke="#ece7dd" stroke-width="4" stroke-linecap="round" fill="none"/>`,
    rekordlar: `<polygon points="32,10 38,23 52,25 42,35 44,49 32,42 20,49 22,35 12,25 26,23" fill="#ffc400"/>`,
    texno: `<rect x="18" y="18" width="28" height="28" rx="6" fill="#00c2ff"/><rect x="25" y="25" width="14" height="14" rx="3" fill="#151515"/><path d="M24 12v6M32 12v6M40 12v6M24 46v6M32 46v6M40 46v6M12 24h6M12 32h6M12 40h6M46 24h6M46 32h6M46 40h6" stroke="#00c2ff" stroke-width="3"/>`,
    sogliq: `<path d="M32 52C16 42 12 30 12 23a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 7-4 19-20 29z" fill="#ff2d55"/><path d="M20 32h7l3-7 5 13 3-6h6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    mashhurlar: `<rect x="20" y="10" width="24" height="44" rx="6" fill="#2f7bff"/><circle cx="46" cy="24" r="9" fill="#ff2d55"/><text x="46" y="28" text-anchor="middle" font-size="11" fill="#fff">♥</text>`,
    biznes: `<rect x="14" y="34" width="9" height="16" rx="2" fill="#00c2ff"/><rect x="27" y="24" width="9" height="26" rx="2" fill="#ffc400"/><rect x="40" y="14" width="9" height="36" rx="2" fill="#00e676"/>`,
    yaqin: `<line x1="12" y1="36" x2="52" y2="36" stroke="#2f7bff" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="36" r="5" fill="#2f7bff"/><circle cx="42" cy="36" r="5" fill="#ff2d55"/><circle cx="34" cy="22" r="5" fill="#00e676"/>`,
    sekundomer: `<circle cx="32" cy="35" r="18" fill="#ff3d00"/><rect x="27" y="10" width="10" height="5" rx="2" fill="#ece7dd"/><path d="M32 25v11l8 4" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/>`,
    tartib: `<rect x="14" y="14" width="36" height="9" rx="4" fill="#00e676"/><rect x="14" y="27" width="26" height="9" rx="4" fill="#ffc400"/><rect x="14" y="40" width="18" height="9" rx="4" fill="#2f7bff"/>`,
    lazer: `<path d="M12 48L28 16L44 40L54 18" stroke="#e000d0" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="48" r="4" fill="#ff2d55"/><circle cx="54" cy="18" r="4" fill="#00e676"/>`,
    ordak: `<path d="M16 42h14V24h18" stroke="#ffc400" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polygon points="48,18 56,24 48,30" fill="#ffc400"/><circle cx="16" cy="42" r="5" fill="#00c2ff"/>`,
    imo: `<path d="M16 46L44 18l6 6-28 28-8 2z" fill="#ff0aa0"/><path d="M40 22l6 6" stroke="#fff" stroke-width="3"/>`,
    umumiy: `<circle cx="32" cy="26" r="13" fill="#ffc400"/><rect x="26" y="41" width="12" height="8" rx="3" fill="#aca8a0"/>`,
  };
  const body = shapes[id] || `<circle cx="32" cy="32" r="20" fill="${color}" opacity="0.22"/><text x="32" y="41" text-anchor="middle" font-size="28">${fallbackEmoji}</text>`;
  return `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">${body}</svg>`;
}

function cartridgeArtSvg(id) {
  const m = {
    begona: `<g fill="#ffc400">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${14 + (i % 3) * 26}" y="${10 + Math.floor(i / 3) * 34}" width="20" height="26" rx="4" fill="${i === 3 ? "#ece7dd" : "#ffc400"}"/>`).join("")}</g>`,
    mafiya: `<circle cx="50" cy="36" r="14" fill="#ffc400"/><circle cx="55" cy="34" r="12" fill="#131211"/><ellipse cx="26" cy="44" rx="9" ry="5" fill="#ff2d55"/><circle cx="26" cy="44" r="2.5" fill="#131211"/><ellipse cx="74" cy="44" rx="9" ry="5" fill="#ff2d55"/><circle cx="74" cy="44" r="2.5" fill="#131211"/>`,
    koz: `<ellipse cx="32" cy="40" rx="14" ry="8" fill="#ece7dd"/><circle cx="32" cy="40" r="5" fill="#131211"/><path d="M56 40q12 6 24 0" stroke="#b7e819" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    hukmdor: `<rect x="20" y="24" width="22" height="32" rx="4" fill="#2f7bff"/><rect x="58" y="24" width="22" height="32" rx="4" fill="#ffc400"/><polygon points="62,44 65,34 69,40 73,34 76,44" fill="#151515"/>`,
    bomba: `<circle cx="50" cy="42" r="16" fill="#ff3d00"/><path d="M54 26q6-10 14-8" stroke="#ffc400" stroke-width="3" fill="none"/><circle cx="69" cy="18" r="3" fill="#fff"/><text x="50" y="48" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">M</text>`,
    zarlar: `<rect x="18" y="30" width="18" height="18" rx="4" fill="#ece7dd"/><circle cx="27" cy="39" r="2.5" fill="#151515"/><rect x="41" y="30" width="18" height="18" rx="4" fill="#ff2d55"/><circle cx="46" cy="35" r="2" fill="#fff"/><circle cx="54" cy="43" r="2" fill="#fff"/><rect x="64" y="30" width="18" height="18" rx="4" fill="#ece7dd"/><circle cx="69" cy="35" r="2" fill="#151515"/><circle cx="73" cy="39" r="2" fill="#151515"/><circle cx="77" cy="43" r="2" fill="#151515"/>`,
    peshona: `<rect x="24" y="24" width="52" height="32" rx="8" fill="none" stroke="#ece7dd" stroke-width="4"/><rect x="38" y="38" width="24" height="4" rx="2" fill="#2f7bff"/>`,
    rassom: `<path d="M24 54L52 26l6 6-28 28z" fill="#ff0aa0"/><circle cx="64" cy="30" r="10" fill="none" stroke="#ffc400" stroke-width="3"/><text x="64" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#ffc400">?</text>`,
    birga: `<rect x="26" y="22" width="26" height="36" rx="5" fill="#ece7dd" transform="rotate(-10 39 40)"/><rect x="46" y="22" width="26" height="36" rx="5" fill="#ffc400" transform="rotate(8 59 40)"/>`,
  };
  return `<svg viewBox="0 0 100 80" width="100%" height="100%" aria-hidden="true">${m[id] || m.begona}</svg>`;
}

function halftoneGlobeSvg() {
  // Subtle dotted globe with chromatic pixel '?' matching HazerFazer's /today background
  let dots = "";
  const cx = 240, cy = 240, r = 210;
  for (let y = 30; y <= 450; y += 12) {
    for (let x = 30; x <= 450; x += 12) {
      const dx = x - cx, dy = y - cy;
      if (dx * dx + dy * dy <= r * r) {
        const wave = Math.sin(x * 0.04) * Math.cos(y * 0.04);
        const op = wave > 0.1 ? 0.34 : 0.1;
        dots += `<circle cx="${x}" cy="${y}" r="2.2" fill="#ece7dd" opacity="${op}"/>`;
      }
    }
  }
  const qPixels = [
    [5, 1], [6, 1], [7, 1], [4, 2], [8, 2], [8, 3], [7, 4], [6, 5], [6, 6], [6, 8],
  ];
  const qArt = qPixels
    .map(([px, py], idx) => {
      const colors = ["#fff", "#2f7bff", "#ff2d55", "#ffc400", "#00e676"];
      const c = colors[idx % colors.length];
      return `<rect x="${150 + px * 15}" y="${130 + py * 18}" width="14" height="17" fill="#ffffff"/><rect x="${147 + px * 15}" y="${130 + py * 18}" width="4" height="17" fill="${c}" opacity="0.85"/>`;
    })
    .join("");
  return `<svg viewBox="0 0 480 480" width="100%" height="100%" aria-hidden="true"><circle cx="240" cy="240" r="218" fill="none" stroke="#ffffff14" stroke-width="2"/>${dots}${qArt}</svg>`;
}
