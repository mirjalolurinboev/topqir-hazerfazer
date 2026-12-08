/* Crisp inline SVG generators for world flags & stylized brand logos */

function flagSvg(code) {
  const defs = {
    uz: () => `
      <rect width="90" height="20" fill="#1eb53a"/>
      <rect width="90" height="20" y="0" fill="#0099b5"/>
      <rect width="90" height="1.5" y="19" fill="#ce1126"/>
      <rect width="90" height="19" y="20.5" fill="#ffffff"/>
      <rect width="90" height="1.5" y="39.5" fill="#ce1126"/>
      <rect width="90" height="19" y="41" fill="#1eb53a"/>
      <circle cx="15" cy="10" r="5.5" fill="#fff"/>
      <circle cx="17" cy="10" r="4.5" fill="#0099b5"/>
      <circle cx="26" cy="7" r="1.1" fill="#fff"/><circle cx="30" cy="7" r="1.1" fill="#fff"/><circle cx="34" cy="7" r="1.1" fill="#fff"/>
      <circle cx="24" cy="11" r="1.1" fill="#fff"/><circle cx="28" cy="11" r="1.1" fill="#fff"/><circle cx="32" cy="11" r="1.1" fill="#fff"/>`,
    tr: () => `
      <rect width="90" height="60" fill="#e30a17"/>
      <circle cx="35" cy="30" r="15" fill="#fff"/>
      <circle cx="39" cy="30" r="12" fill="#e30a17"/>
      <polygon points="53,30 57,26 55.5,31 59,34 54,33.5" fill="#fff"/>`,
    jp: () => `<rect width="90" height="60" fill="#fff"/><circle cx="45" cy="30" r="17" fill="#bc002d"/>`,
    kr: () => `
      <rect width="90" height="60" fill="#fff"/>
      <circle cx="45" cy="30" r="14" fill="#cd2e3a"/>
      <path d="M31 30a14 14 0 0 0 28 0a7 7 0 0 1-14 0a7 7 0 0 0-14 0z" fill="#0047a0"/>
      <g stroke="#111" stroke-width="2.5">
        <line x1="16" y1="15" x2="25" y2="9"/><line x1="18" y1="18" x2="27" y2="12"/><line x1="20" y1="21" x2="29" y2="15"/>
        <line x1="65" y1="9" x2="74" y2="15"/><line x1="63" y1="12" x2="72" y2="18"/>
      </g>`,
    fr: () => `<rect width="30" height="60" fill="#002395"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#ed2939"/>`,
    it: () => `<rect width="30" height="60" fill="#009246"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#ce2b37"/>`,
    de: () => `<rect width="90" height="20" fill="#111"/><rect y="20" width="90" height="20" fill="#dd0000"/><rect y="40" width="90" height="20" fill="#ffce00"/>`,
    es: () => `<rect width="90" height="15" fill="#aa151b"/><rect y="15" width="90" height="30" fill="#f1bf00"/><rect y="45" width="90" height="15" fill="#aa151b"/><rect x="20" y="23" width="10" height="14" rx="2" fill="#aa151b"/>`,
    br: () => `<rect width="90" height="60" fill="#009c3b"/><polygon points="45,8 82,30 45,52 8,30" fill="#ffdf00"/><circle cx="45" cy="30" r="12" fill="#002776"/><path d="M33 29q12-4 24 3" stroke="#fff" stroke-width="2.2" fill="none"/>`,
    ar: () => `<rect width="90" height="20" fill="#74acdf"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#74acdf"/><circle cx="45" cy="30" r="6" fill="#f6b40e"/>`,
    ca: () => `<rect width="22" height="60" fill="#ff0000"/><rect x="22" width="46" height="60" fill="#fff"/><rect x="68" width="22" height="60" fill="#ff0000"/><polygon points="45,14 49,25 58,24 52,32 56,39 46,37 46,47 44,47 44,37 34,39 38,32 32,24 41,25" fill="#ff0000"/>`,
    ch: () => `<rect width="90" height="60" fill="#d52b1e"/><rect x="40" y="14" width="10" height="32" fill="#fff"/><rect x="29" y="25" width="32" height="10" fill="#fff"/>`,
    gb: () => `<rect width="90" height="60" fill="#012169"/><path d="M0 0l90 60M90 0L0 60" stroke="#fff" stroke-width="10"/><path d="M0 0l90 60M90 0L0 60" stroke="#c8102e" stroke-width="5"/><path d="M45 0v60M0 30h90" stroke="#fff" stroke-width="14"/><path d="M45 0v60M0 30h90" stroke="#c8102e" stroke-width="8"/>`,
    us: () => `<rect width="90" height="60" fill="#b22234"/>${[1, 3, 5, 7, 9, 11].map((i) => `<rect y="${i * 4.6}" width="90" height="4.6" fill="#fff"/>`).join("")}<rect width="38" height="32" fill="#3c3b6e"/>`,
    kz: () => `<rect width="90" height="60" fill="#00afca"/><circle cx="45" cy="27" r="10" fill="#fec50c"/><path d="M30 42q15 8 30 0" stroke="#fec50c" stroke-width="3" fill="none"/><rect x="4" y="6" width="5" height="48" fill="#fec50c"/>`,
    sa: () => `<rect width="90" height="60" fill="#006c35"/><rect x="24" y="38" width="42" height="4" rx="2" fill="#fff"/><path d="M24 22h42" stroke="#fff" stroke-width="4" stroke-dasharray="6 4"/>`,
    ae: () => `<rect width="24" height="60" fill="#ff0000"/><rect x="24" width="66" height="20" fill="#00732f"/><rect x="24" y="20" width="66" height="20" fill="#fff"/><rect x="24" y="40" width="66" height="20" fill="#111"/>`,
    cn: () => `<rect width="90" height="60" fill="#de2910"/><polygon points="16,10 19,19 11,14 21,14 13,19" fill="#ffde00"/><circle cx="28" cy="10" r="2" fill="#ffde00"/><circle cx="31" cy="15" r="2" fill="#ffde00"/><circle cx="31" cy="21" r="2" fill="#ffde00"/><circle cx="27" cy="25" r="2" fill="#ffde00"/>`,
    in: () => `<rect width="90" height="20" fill="#ff9933"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#138808"/><circle cx="45" cy="30" r="8" fill="none" stroke="#000080" stroke-width="2"/><circle cx="45" cy="30" r="2" fill="#000080"/>`,
    eg: () => `<rect width="90" height="20" fill="#ce1126"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#111"/><polygon points="45,23 50,36 40,36" fill="#c09300"/>`,
    se: () => `<rect width="90" height="60" fill="#006aa7"/><rect x="26" width="12" height="60" fill="#fecc00"/><rect y="24" width="90" height="12" fill="#fecc00"/>`,
    no: () => `<rect width="90" height="60" fill="#ba0c2f"/><rect x="24" width="14" height="60" fill="#fff"/><rect y="23" width="90" height="14" fill="#fff"/><rect x="27" width="8" height="60" fill="#00205b"/><rect y="26" width="90" height="8" fill="#00205b"/>`,
    gr: () => `<rect width="90" height="60" fill="#0d5eaf"/>${[1, 3, 5, 7].map((i) => `<rect y="${i * 6.66}" width="90" height="6.66" fill="#fff"/>`).join("")}<rect width="34" height="34" fill="#0d5eaf"/><rect x="14" width="6" height="34" fill="#fff"/><rect y="14" width="34" height="6" fill="#fff"/>`,
    pt: () => `<rect width="36" height="60" fill="#006600"/><rect x="36" width="54" height="60" fill="#ff0000"/><circle cx="36" cy="30" r="10" fill="#ffcc00"/>`,
    mx: () => `<rect width="30" height="60" fill="#006847"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#ce1126"/><circle cx="45" cy="30" r="7" fill="#7a5329"/>`,
    za: () => `<rect width="90" height="20" fill="#e03c31"/><rect y="40" width="90" height="20" fill="#001489"/><rect y="20" width="90" height="20" fill="#fff"/><path d="M0 0L40 30L0 60z" fill="#111"/><path d="M0 7L32 30L0 53" stroke="#ffb81c" stroke-width="5" fill="none"/><path d="M0 0L44 30H90M0 60L44 30" stroke="#007749" stroke-width="11" fill="none"/>`,
    ua: () => `<rect width="90" height="30" fill="#0057b7"/><rect y="30" width="90" height="30" fill="#ffd700"/>`,
    pl: () => `<rect width="90" height="30" fill="#fff"/><rect y="30" width="90" height="30" fill="#dc143c"/>`,
    az: () => `<rect width="90" height="20" fill="#00b5e2"/><rect y="20" width="90" height="20" fill="#ef3340"/><rect y="40" width="90" height="20" fill="#509e2f"/><circle cx="43" cy="30" r="7" fill="#fff"/><circle cx="45" cy="30" r="5.5" fill="#ef3340"/><polygon points="52,30 55,27 54,31 56,33 52,32" fill="#fff"/>`,
    kg: () => `<rect width="90" height="60" fill="#e8112d"/><circle cx="45" cy="30" r="13" fill="#ffef00"/><path d="M36 26q9 8 18 0M36 34q9-8 18 0" stroke="#e8112d" stroke-width="2" fill="none"/>`,
    tj: () => `<rect width="90" height="18" fill="#cc0000"/><rect y="18" width="90" height="24" fill="#fff"/><rect y="42" width="90" height="18" fill="#006600"/><path d="M37 33h16l-3-7l-5 4l-5-4z" fill="#f8c300"/>`,
    tm: () => `<rect width="90" height="60" fill="#00843d"/><rect x="10" width="14" height="60" fill="#d22630"/><circle cx="35" cy="18" r="6" fill="#fff"/><circle cx="37" cy="18" r="5" fill="#00843d"/>`,
    au: () => `<rect width="90" height="60" fill="#012169"/><rect width="38" height="28" fill="#012169"/><path d="M0 0l38 28M38 0L0 28" stroke="#fff" stroke-width="5"/><path d="M19 0v28M0 14h38" stroke="#c8102e" stroke-width="5"/><circle cx="20" cy="44" r="4" fill="#fff"/><circle cx="65" cy="20" r="2.5" fill="#fff"/><circle cx="72" cy="32" r="2.5" fill="#fff"/><circle cx="60" cy="40" r="2.5" fill="#fff"/>`,
    np: () => `<rect width="90" height="60" fill="#181818"/><polygon points="22,6 68,28 36,28 70,54 22,54" fill="#dc143c" stroke="#003893" stroke-width="4"/><circle cx="34" cy="22" r="4" fill="#fff"/><circle cx="34" cy="43" r="5" fill="#fff"/>`,
  };
  const body = (defs[code] || defs.uz)();
  return `<svg viewBox="0 0 90 60" width="220" height="146" style="border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.25);margin:0 auto" role="img" aria-label="Davlat bayrogʻi">${body}</svg>`;
}

function logoSvg(id) {
  const logos = {
    apple: `<rect width="120" height="120" rx="28" fill="#151515"/><path d="M68 42c6 0 11 4 14 9-12 6-10 22 2 26-3 7-7 14-13 14-5 0-7-3-12-3s-7 3-12 3c-7 0-14-12-14-24 0-13 8-21 16-21 5 0 9 3 12 3 3 0 8-3 13-3z" fill="#fff"/><path d="M61 38c0-6 5-11 11-12 1 6-4 12-11 12z" fill="#fff"/>`,
    nike: `<rect width="120" height="120" rx="28" fill="#151515"/><path d="M26 66c0 10 9 16 21 12l52-24-44 13c-10 3-17-1-15-9 1-4 4-8 7-11-12 6-21 13-21 19z" fill="#fff"/>`,
    adidas: `<rect width="120" height="120" rx="28" fill="#151515"/><polygon points="24,84 38,84 31,66 19,70" fill="#fff"/><polygon points="44,84 59,84 48,50 36,54" fill="#fff"/><polygon points="65,84 82,84 65,32 52,36" fill="#fff"/>`,
    mcdonalds: `<rect width="120" height="120" rx="28" fill="#da291c"/><path d="M28 88c0-36 10-56 17-56 7 0 13 20 15 44 2-24 8-44 15-44 7 0 17 20 17 56" fill="none" stroke="#ffc72c" stroke-width="11" stroke-linecap="round"/>`,
    tesla: `<rect width="120" height="120" rx="28" fill="#cc0000"/><path d="M26 36q34-10 68 0l-4 7q-30-8-60 0zM54 45h12l-6 48z" fill="#fff"/>`,
    spotify: `<rect width="120" height="120" rx="28" fill="#1db954"/><circle cx="60" cy="60" r="40" fill="#151515"/><path d="M36 48q24-8 48 2M40 61q20-6 40 2M44 73q16-5 32 2" stroke="#1db954" stroke-width="6.5" stroke-linecap="round" fill="none"/>`,
    youtube: `<rect width="120" height="120" rx="28" fill="#ff0000"/><polygon points="48,38 48,82 84,60" fill="#fff"/>`,
    telegram: `<rect width="120" height="120" rx="28" fill="#26a5e4"/><polygon points="24,59 92,32 78,89 56,73 46,82 48,66 80,42 40,63" fill="#fff"/>`,
    instagram: `<defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#feda75"/><stop offset="45%" stop-color="#d62976"/><stop offset="100%" stop-color="#4f5bd5"/></linearGradient></defs><rect width="120" height="120" rx="28" fill="url(#ig)"/><rect x="26" y="26" width="68" height="68" rx="18" fill="none" stroke="#fff" stroke-width="7"/><circle cx="60" cy="60" r="15" fill="none" stroke="#fff" stroke-width="7"/><circle cx="78" cy="42" r="4.5" fill="#fff"/>`,
    mercedes: `<rect width="120" height="120" rx="28" fill="#111"/><circle cx="60" cy="60" r="36" fill="none" stroke="#e5e7eb" stroke-width="5"/><path d="M60 24v36l30 18M60 60L30 78" stroke="#e5e7eb" stroke-width="6" stroke-linecap="round"/>`,
    audi: `<rect width="120" height="120" rx="28" fill="#151515"/><circle cx="30" cy="60" r="14" fill="none" stroke="#fff" stroke-width="4.5"/><circle cx="50" cy="60" r="14" fill="none" stroke="#fff" stroke-width="4.5"/><circle cx="70" cy="60" r="14" fill="none" stroke="#fff" stroke-width="4.5"/><circle cx="90" cy="60" r="14" fill="none" stroke="#fff" stroke-width="4.5"/>`,
    pepsi: `<rect width="120" height="120" rx="28" fill="#004b93"/><circle cx="60" cy="60" r="36" fill="#fff"/><path d="M25 56a36 36 0 0 1 70 0q-20-12-70 0z" fill="#e32934"/><path d="M26 70a36 36 0 0 0 68 0q-26 12-68 0z" fill="#004b93"/>`,
    starbucks: `<rect width="120" height="120" rx="28" fill="#00704a"/><circle cx="60" cy="60" r="34" fill="#fff"/><circle cx="60" cy="60" r="24" fill="#00704a"/><polygon points="60,40 64,52 76,52 66,59 70,71 60,64 50,71 54,59 44,52 56,52" fill="#fff"/>`,
    airbnb: `<rect width="120" height="120" rx="28" fill="#ff5a5f"/><path d="M60 28c14 26 26 42 26 52a16 16 0 0 1-26 12 16 16 0 0 1-26-12c0-10 12-26 26-52z" fill="none" stroke="#fff" stroke-width="7"/><circle cx="60" cy="70" r="7" fill="#fff"/>`,
    toyota: `<rect width="120" height="120" rx="28" fill="#151515"/><ellipse cx="60" cy="60" rx="38" ry="25" fill="none" stroke="#eb0a1e" stroke-width="5"/><ellipse cx="60" cy="49" rx="24" ry="11" fill="none" stroke="#eb0a1e" stroke-width="5"/><ellipse cx="60" cy="60" rx="11" ry="24" fill="none" stroke="#eb0a1e" stroke-width="5"/>`,
    target: `<rect width="120" height="120" rx="28" fill="#cc0000"/><circle cx="60" cy="60" r="36" fill="#fff"/><circle cx="60" cy="60" r="22" fill="#cc0000"/><circle cx="60" cy="60" r="10" fill="#fff"/>`,
    playstation: `<rect width="120" height="120" rx="28" fill="#003087"/><path d="M52 28v64M52 30c18 0 24 8 24 18s-8 16-24 16" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M24 80l24-8M72 72l24 8" stroke="#00c2ff" stroke-width="7" stroke-linecap="round"/>`,
    olympics: `<rect width="120" height="120" rx="28" fill="#fff"/><circle cx="32" cy="52" r="12" fill="none" stroke="#0081c8" stroke-width="4.5"/><circle cx="60" cy="52" r="12" fill="none" stroke="#111" stroke-width="4.5"/><circle cx="88" cy="52" r="12" fill="none" stroke="#ee334e" stroke-width="4.5"/><circle cx="46" cy="66" r="12" fill="none" stroke="#fcb131" stroke-width="4.5"/><circle cx="74" cy="66" r="12" fill="none" stroke="#00a651" stroke-width="4.5"/>`,
  };
  const body = logos[id] || logos.apple;
  return `<svg viewBox="0 0 120 120" width="140" height="140" style="margin:0 auto" role="img" aria-label="Brend logotipi">${body}</svg>`;
}
