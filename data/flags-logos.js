/* Official crisp SVG flags (flagcdn.com + inline SVG fallback) & stylized brand logos */

function inlineFlagFallbackSvg(code) {
  const defs = {
    uz: () => `<rect width="90" height="20" fill="#0099b5"/><rect width="90" height="1.5" y="19" fill="#ce1126"/><rect width="90" height="19" y="20.5" fill="#fff"/><rect width="90" height="1.5" y="39.5" fill="#ce1126"/><rect width="90" height="19" y="41" fill="#1eb53a"/><circle cx="15" cy="10" r="5.5" fill="#fff"/><circle cx="17" cy="10" r="4.5" fill="#0099b5"/>`,
    tr: () => `<rect width="90" height="60" fill="#e30a17"/><circle cx="35" cy="30" r="15" fill="#fff"/><circle cx="39" cy="30" r="12" fill="#e30a17"/><polygon points="53,30 57,26 55.5,31 59,34 54,33.5" fill="#fff"/>`,
    jp: () => `<rect width="90" height="60" fill="#fff"/><circle cx="45" cy="30" r="17" fill="#bc002d"/>`,
    fr: () => `<rect width="30" height="60" fill="#002395"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#ed2939"/>`,
    it: () => `<rect width="30" height="60" fill="#009246"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#ce2b37"/>`,
    de: () => `<rect width="90" height="20" fill="#111"/><rect y="20" width="90" height="20" fill="#dd0000"/><rect y="40" width="90" height="20" fill="#ffce00"/>`,
    br: () => `<rect width="90" height="60" fill="#009c3b"/><polygon points="45,8 82,30 45,52 8,30" fill="#ffdf00"/><circle cx="45" cy="30" r="12" fill="#002776"/>`,
    ch: () => `<rect width="90" height="60" fill="#d52b1e"/><rect x="40" y="14" width="10" height="32" fill="#fff"/><rect x="29" y="25" width="32" height="10" fill="#fff"/>`,
  };
  if (defs[code]) {
    return `<svg viewBox="0 0 90 60" width="220" height="146" style="border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.25);margin:0 auto">${defs[code]()}</svg>`;
  }
  const c = String(code || "xx").toUpperCase();
  return `<svg viewBox="0 0 90 60" width="220" height="146" style="border-radius:10px;background:#262420;margin:0 auto"><rect width="90" height="60" rx="8" fill="#2b2824"/><text x="45" y="37" text-anchor="middle" font-size="22" font-weight="900" fill="#ece7dd">${c}</text></svg>`;
}

function flagSvg(code, alt = "Davlat bayrogʻi") {
  const c = String(code || "uz").toLowerCase().replace(/[^a-z-]/g, "");
  return `<div class="hf-flag-box" data-flag-wrap="${c}"><img src="https://flagcdn.com/${c}.svg" alt="${alt}" loading="eager" decoding="async" data-fallback-flag="${c}" style="width:220px;max-width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:10px;box-shadow:0 8px 22px rgba(0,0,0,.32);margin:0 auto;display:block;background:#22201c" /></div>`;
}

const SIMPLE_ICON_SLUGS = {
  apple: "apple/FFFFFF",
  nike: "nike/FFFFFF",
  adidas: "adidas/FFFFFF",
  mcdonalds: "mcdonalds/FFC72C",
  tesla: "tesla/FFFFFF",
  spotify: "spotify/1DB954",
  youtube: "youtube/FF0000",
  telegram: "telegram/26A5E4",
  instagram: "instagram/E4405F",
  mercedes: "mercedes/FFFFFF",
  audi: "audi/FFFFFF",
  pepsi: "pepsi/004B93",
  starbucks: "starbucks/00704A",
  airbnb: "airbnb/FF5A5F",
  toyota: "toyota/EB0A1E",
  target: "target/CC0000",
  playstation: "playstation/0070D1",
  olympics: "olympics/FFFFFF",
  netflix: "netflix/E50914",
  google: "google/4285F4",
  amazon: "amazon/FF9900",
  microsoft: "microsoft/5E5E5E",
  samsung: "samsung/1428A0",
  sony: "sony/FFFFFF",
  bmw: "bmw/0066B1",
  ferrari: "ferrari/D40000",
  porsche: "porsche/D5001C",
  lamborghini: "lamborghini/DDB321",
  volkswagen: "volkswagen/151F6D",
  ford: "ford/003478",
  honda: "honda/E40521",
  hyundai: "hyundai/002C5F",
  kia: "kia/FFFFFF",
  steam: "steam/FFFFFF",
  discord: "discord/5865F2",
  twitch: "twitch/9146FF",
  reddit: "reddit/FF4500",
  whatsapp: "whatsapp/25D366",
  tiktok: "tiktok/FFFFFF",
  snapchat: "snapchat/FFFC00",
  pinterest: "pinterest/BD081C",
  linkedin: "linkedin/0A66C2",
  github: "github/FFFFFF",
  openai: "openai/FFFFFF",
  nvidia: "nvidia/76B900",
  intel: "intel/0071C5",
  amd: "amd/FFFFFF",
  visa: "visa/1A1F71",
  mastercard: "mastercard/EB001B",
  paypal: "paypal/00457C",
  uber: "uber/FFFFFF",
  nike_alt: "jordan/FFFFFF",
  puma: "puma/FFFFFF",
  reebok: "reebok/CC0000",
  newbalance: "newbalance/CF0A2C",
  cocacola: "cocacola/F40009",
  kfc: "kfc/F40027",
  burgerking: "burgerking/D62300",
  redbull: "redbull/DB0A40",
  rolex: "rolex/006039",
  lego: "lego/FFCF00",
  nintendo: "nintendo/E60012",
  xbox: "xbox/107C10",
  spotify_alt: "soundcloud/FF3300",
  shazam: "shazam/0088FF",
  figma: "figma/F24E1E",
  adobe: "adobe/FF0000",
  python: "python/3776AB",
  docker: "docker/2496ED",
  linux: "linux/FCC624",
  android: "android/3DDC84",
  chrome: "googlechrome/4285F4",
  firefox: "firefox/FF7139",
  safari: "safari/006CFF",
  zoom: "zoom/0B5CFF",
  slack: "slack/4A154B",
  notion: "notion/FFFFFF",
  stripe: "stripe/635BFF",
  shopify: "shopify/7AB55C",
  airbnb_alt: "bookingdotcom/003580",
  emirates: "emirates/D71921",
  turkishairlines: "turkishairlines/C70A0C",
  lufthansa: "lufthansa/05164D",
  shell: "shell/FFD500",
  bp: "bp/009900",
  ikea: "ikea/0058A3",
  zara: "zara/FFFFFF",
  hm: "handm/E50010",
  gucci: "gucci/FFFFFF",
  louisvuitton: "louisvuitton/FFFFFF",
  chanel: "chanel/FFFFFF",
  fcbarcelona: "fcbarcelona/A50044",
  realmadrid: "realmadrid/FEBE10",
  manchesterunited: "manchesterunited/DA291C",
  juventus: "juventus/FFFFFF",
  arsenal: "arsenal/EF0107",
  chelsea: "chelsea/034694",
  liverpool: "liverpool/C8102E",
  bayern: "fcbayernmunchen/DC052D",
  psg: "parissaintgermain/004170",
  acmilan: "acmilan/FB090B",
  inter: "inter/010E80",
  nba: "nba/C9082A",
  ufc: "ufc/D20A0A",
  formula1: "f1/E10600",
};

function inlineLogoFallbackSvg(id) {
  const custom = {
    apple: `<rect width="120" height="120" rx="28" fill="#151515"/><path d="M68 42c6 0 11 4 14 9-12 6-10 22 2 26-3 7-7 14-13 14-5 0-7-3-12-3s-7 3-12 3c-7 0-14-12-14-24 0-13 8-21 16-21 5 0 9 3 12 3 3 0 8-3 13-3z" fill="#fff"/><path d="M61 38c0-6 5-11 11-12 1 6-4 12-11 12z" fill="#fff"/>`,
    nike: `<rect width="120" height="120" rx="28" fill="#151515"/><path d="M26 66c0 10 9 16 21 12l52-24-44 13c-10 3-17-1-15-9 1-4 4-8 7-11-12 6-21 13-21 19z" fill="#fff"/>`,
    adidas: `<rect width="120" height="120" rx="28" fill="#151515"/><polygon points="24,84 38,84 31,66 19,70" fill="#fff"/><polygon points="44,84 59,84 48,50 36,54" fill="#fff"/><polygon points="65,84 82,84 65,32 52,36" fill="#fff"/>`,
    mcdonalds: `<rect width="120" height="120" rx="28" fill="#da291c"/><path d="M28 88c0-36 10-56 17-56 7 0 13 20 15 44 2-24 8-44 15-44 7 0 17 20 17 56" fill="none" stroke="#ffc72c" stroke-width="11" stroke-linecap="round"/>`,
  };
  if (custom[id]) {
    return `<svg viewBox="0 0 120 120" width="128" height="128" style="margin:0 auto">${custom[id]}</svg>`;
  }
  const lbl = String(id || "?").slice(0, 3).toUpperCase();
  return `<svg viewBox="0 0 120 120" width="128" height="128" style="margin:0 auto"><rect width="120" height="120" rx="28" fill="#262420"/><text x="60" y="72" text-anchor="middle" font-size="36" font-weight="900" fill="#ffc400">${lbl}</text></svg>`;
}

function logoSvg(id) {
  const key = String(id || "apple").toLowerCase();
  const slug = SIMPLE_ICON_SLUGS[key];
  if (!slug) return inlineLogoFallbackSvg(key);
  return `<div style="width:128px;height:128px;border-radius:26px;background:#151515;display:grid;place-items:center;padding:24px;margin:0 auto;box-shadow:0 8px 24px rgba(0,0,0,.35)"><img src="https://cdn.simpleicons.org/${slug}" alt="Brend logotipi" loading="eager" decoding="async" data-fallback-logo="${key}" style="width:80px;height:80px;object-fit:contain" /></div>`;
}
