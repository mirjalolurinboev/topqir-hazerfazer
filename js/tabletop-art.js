/* Custom Crisp Vector SVG Artwork for X-O & Tabletop Games (#/stol) */

function stolMarkSvg(seatIdx, size = "100%") {
  const s = Number(seatIdx);
  if (s === 0) {
    return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
      <path d="M18 18L46 46M46 18L18 46" stroke="#2f7bff" stroke-width="9" stroke-linecap="round"/>
    </svg>`;
  }
  if (s === 1) {
    return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="32" cy="32" r="16" fill="none" stroke="#ff2d55" stroke-width="8.5"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
    <polygon points="32,14 50,47 14,47" fill="none" stroke="#00e676" stroke-width="8" stroke-linejoin="round"/>
  </svg>`;
}

function stolHomeMiniSvg(gameId) {
  const icons = {
    xo: `<path d="M8 8L20 20M20 8L8 20" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><circle cx="23" cy="23" r="4.2" fill="none" stroke="#151515" stroke-width="2.6"/>`,
    tortqator: `<circle cx="10" cy="21" r="4.2" fill="#151515"/><circle cx="22" cy="21" r="4.2" fill="#fff"/><circle cx="16" cy="12" r="4.2" fill="#fff"/>`,
    kataklar: `<rect x="8" y="8" width="16" height="16" rx="2.5" fill="#151515" fill-opacity="0.22" stroke="#151515" stroke-width="2.6"/><circle cx="8" cy="8" r="2.2" fill="#fff"/><circle cx="24" cy="8" r="2.2" fill="#fff"/><circle cx="8" cy="24" r="2.2" fill="#fff"/><circle cx="24" cy="24" r="2.2" fill="#fff"/>`,
    sos: `<text x="16" y="21" text-anchor="middle" font-size="11.5" font-weight="900" font-family="Space Grotesk, sans-serif" fill="#151515">SOS</text>`,
    zanjir: `<circle cx="13" cy="13" r="4.2" fill="#fff"/><circle cx="21" cy="16" r="4.2" fill="#fff"/><circle cx="15" cy="22" r="4.2" fill="#151515"/>`,
    xotira: `<rect x="6" y="7" width="10" height="14" rx="2.5" fill="#151515"/><rect x="16" y="11" width="10" height="14" rx="2.5" fill="#fff"/>`,
  };
  return `<svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">${icons[gameId] || icons.xo}</svg>`;
}

function stolGameArtSvg(gameId) {
  const scenes = {
    xo: `
      <rect x="26" y="10" width="108" height="80" rx="14" fill="#191815" stroke="#ffffff18" stroke-width="2"/>
      <path d="M62 18v64M98 18v64M34 37h92M34 63h92" stroke="#ffffff26" stroke-width="3" stroke-linecap="round"/>
      <path d="M39 19l14 13M53 19l-14 13" stroke="#2f7bff" stroke-width="5" stroke-linecap="round"/>
      <path d="M73 43l14 13M87 43l-14 13" stroke="#2f7bff" stroke-width="5" stroke-linecap="round"/>
      <path d="M107 69l14 13M121 69l-14 13" stroke="#2f7bff" stroke-width="5" stroke-linecap="round"/>
      <circle cx="80" cy="25.5" r="7.5" fill="none" stroke="#ff2d55" stroke-width="4.5"/>
      <polygon points="46,68 54,82 38,82" fill="none" stroke="#00e676" stroke-width="4" stroke-linejoin="round"/>
      <line x1="40" y1="20" x2="120" y2="80" stroke="#2f7bff" stroke-width="3" stroke-dasharray="5 4" opacity="0.7"/>
    `,
    tortqator: `
      <rect x="26" y="12" width="108" height="76" rx="12" fill="#1c2747" stroke="#2f7bff44" stroke-width="2"/>
      <circle cx="48" cy="30" r="8" fill="#121110"/>
      <circle cx="69" cy="30" r="8" fill="#00e676"/>
      <circle cx="90" cy="30" r="8" fill="#121110"/>
      <circle cx="111" cy="30" r="8" fill="#ff2d55"/>
      <circle cx="48" cy="50" r="8" fill="#ff2d55"/>
      <circle cx="69" cy="50" r="8" fill="#2f7bff"/>
      <circle cx="90" cy="50" r="8" fill="#ff2d55"/>
      <circle cx="111" cy="50" r="8" fill="#00e676"/>
      <circle cx="48" cy="70" r="8" fill="#2f7bff"/>
      <circle cx="69" cy="70" r="8" fill="#ff2d55"/>
      <circle cx="90" cy="70" r="8" fill="#2f7bff"/>
      <circle cx="111" cy="70" r="8" fill="#ff2d55"/>
      <circle cx="111" cy="30" r="10.5" fill="none" stroke="#ffc400" stroke-width="2.5"/>
    `,
    kataklar: `
      <rect x="40" y="20" width="38" height="30" fill="#00c2ff33"/>
      <rect x="78" y="50" width="38" height="30" fill="#ff2d5533"/>
      <line x1="40" y1="20" x2="78" y2="20" stroke="#00c2ff" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="20" x2="40" y2="50" stroke="#00c2ff" stroke-width="5" stroke-linecap="round"/>
      <line x1="78" y1="20" x2="78" y2="50" stroke="#00c2ff" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="50" x2="78" y2="50" stroke="#00c2ff" stroke-width="5" stroke-linecap="round"/>
      <line x1="78" y1="50" x2="116" y2="50" stroke="#ff2d55" stroke-width="5" stroke-linecap="round"/>
      <line x1="116" y1="50" x2="116" y2="80" stroke="#ff2d55" stroke-width="5" stroke-linecap="round"/>
      <line x1="78" y1="80" x2="116" y2="80" stroke="#ff2d55" stroke-width="5" stroke-linecap="round"/>
      <line x1="78" y1="50" x2="78" y2="80" stroke="#00e676" stroke-width="5" stroke-linecap="round"/>
      <circle cx="40" cy="20" r="4.5" fill="#ece7dd"/><circle cx="78" cy="20" r="4.5" fill="#ece7dd"/><circle cx="116" cy="20" r="4.5" fill="#ece7dd"/>
      <circle cx="40" cy="50" r="4.5" fill="#ece7dd"/><circle cx="78" cy="50" r="4.5" fill="#ece7dd"/><circle cx="116" cy="50" r="4.5" fill="#ece7dd"/>
      <circle cx="40" cy="80" r="4.5" fill="#ece7dd"/><circle cx="78" cy="80" r="4.5" fill="#ece7dd"/><circle cx="116" cy="80" r="4.5" fill="#ece7dd"/>
    `,
    sos: `
      <rect x="28" y="14" width="104" height="72" rx="12" fill="#191815" stroke="#ffc40044" stroke-width="2"/>
      <rect x="36" y="22" width="26" height="26" rx="6" fill="#262420"/>
      <rect x="67" y="22" width="26" height="26" rx="6" fill="#262420"/>
      <rect x="98" y="22" width="26" height="26" rx="6" fill="#262420"/>
      <rect x="36" y="52" width="26" height="26" rx="6" fill="#262420"/>
      <rect x="67" y="52" width="26" height="26" rx="6" fill="#262420"/>
      <rect x="98" y="52" width="26" height="26" rx="6" fill="#262420"/>
      <line x1="42" y1="35" x2="118" y2="35" stroke="#ffc400" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
      <text x="49" y="41" text-anchor="middle" font-size="18" font-weight="900" fill="#2f7bff">S</text>
      <text x="80" y="41" text-anchor="middle" font-size="18" font-weight="900" fill="#ff2d55">O</text>
      <text x="111" y="41" text-anchor="middle" font-size="18" font-weight="900" fill="#00e676">S</text>
      <text x="49" y="71" text-anchor="middle" font-size="16" font-weight="900" fill="#8c8882">O</text>
      <text x="80" y="71" text-anchor="middle" font-size="16" font-weight="900" fill="#8c8882">S</text>
    `,
    zanjir: `
      <rect x="34" y="14" width="92" height="72" rx="14" fill="#191815" stroke="#9b5de555" stroke-width="2"/>
      <circle cx="62" cy="40" r="10" fill="#9b5de5"/>
      <circle cx="75" cy="48" r="10" fill="#c084fc"/>
      <circle cx="63" cy="57" r="9" fill="#9b5de5"/>
      <circle cx="105" cy="36" r="9" fill="#00e676"/>
      <circle cx="114" cy="45" r="8" fill="#4dfa9a"/>
      <path d="M84 44h12M88 39l6 5-6 5" stroke="#ffc400" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="48" cy="70" r="6" fill="#ff2d55"/>
    `,
    xotira: `
      <rect x="32" y="18" width="28" height="36" rx="7" fill="#262420" stroke="#ffffff24" stroke-width="2"/>
      <text x="46" y="43" text-anchor="middle" font-size="18" font-weight="900" fill="#76746e">?</text>
      <rect x="66" y="14" width="30" height="40" rx="8" fill="#00e676" transform="rotate(-6 81 34)"/>
      <polygon points="81,24 85,32 94,33 87,39 89,47 81,43 73,47 75,39 68,33 77,32" fill="#151515" transform="rotate(-6 81 34)"/>
      <rect x="102" y="20" width="30" height="40" rx="8" fill="#2f7bff" transform="rotate(7 117 40)"/>
      <polygon points="117,30 121,38 130,39 123,45 125,53 117,49 109,53 111,45 104,39 113,38" fill="#fff" transform="rotate(7 117 40)"/>
      <rect x="44" y="54" width="26" height="32" rx="6" fill="#ff2d55"/>
      <circle cx="57" cy="70" r="6" fill="#fff"/>
    `,
  };
  return `<svg viewBox="0 0 160 100" width="100%" height="100%" aria-hidden="true">${scenes[gameId] || scenes.xo}</svg>`;
}

function stolMemoryIconSvg(iconIdx) {
  const icons = [
    // 0: Rocket
    `<path d="M32 10c10 8 12 22 10 34l-10-4-10 4c-2-12 0-26 10-34z" fill="#ff2d55"/><circle cx="32" cy="28" r="4.5" fill="#fff"/><path d="M26 44l6 10 6-10" fill="#ffc400"/>`,
    // 1: Crown
    `<path d="M12 44l4-20 10 10 6-14 6 14 10-10 4 20z" fill="#ffc400"/><rect x="12" y="46" width="40" height="6" rx="3" fill="#ff9f00"/>`,
    // 2: Bolt
    `<polygon points="36,10 18,35 31,35 27,54 46,28 33,28" fill="#00c2ff"/>`,
    // 3: Diamond
    `<polygon points="32,10 52,26 32,54 12,26" fill="#9b5de5"/><polygon points="32,10 41,26 32,54 23,26" fill="#c084fc" opacity="0.7"/>`,
    // 4: Star
    `<polygon points="32,10 38,24 53,26 42,36 45,51 32,44 19,51 22,36 11,26 26,24" fill="#ffc400"/>`,
    // 5: Football
    `<circle cx="32" cy="32" r="20" fill="#ece7dd"/><polygon points="32,21 41,28 38,39 26,39 23,28" fill="#151515"/><path d="M32 12v9M51 25l-10 3M44 49l-6-10M20 49l6-10M13 25l10 3" stroke="#151515" stroke-width="2.6"/>`,
    // 6: Planet
    `<circle cx="32" cy="32" r="13" fill="#2f7bff"/><ellipse cx="32" cy="32" rx="24" ry="7" transform="rotate(-24 32 32)" fill="none" stroke="#00e676" stroke-width="4"/>`,
    // 7: Music
    `<circle cx="22" cy="45" r="7" fill="#ff0aa0"/><circle cx="43" cy="40" r="7" fill="#ff0aa0"/><path d="M27 45V18l21-5v27" stroke="#ff0aa0" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    // 8: Flame
    `<path d="M34 10c4 9-2 14 4 20 5-3 6-9 6-9 6 7 8 15 4 23-4 7-11 10-16 10-9 0-16-6-16-16 0-12 10-19 18-28z" fill="#ff3d00"/><path d="M32 34c4 4 5 11 0 15-4 3-9 0-9-5 0-5 5-7 9-10z" fill="#ffc400"/>`,
    // 9: Shield
    `<path d="M32 11l18 7v14c0 12-8 19-18 23-10-4-18-11-18-23V18z" fill="#00e676"/><path d="M25 32l5 5 10-11" stroke="#0b2416" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    // 10: Anchor
    `<circle cx="32" cy="17" r="5" fill="none" stroke="#00c2ff" stroke-width="3.5"/><path d="M32 22v28M22 29h20M16 37c2 10 9 14 16 14s14-4 16-14" stroke="#00c2ff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    // 11: Trophy
    `<path d="M20 14h24v12c0 8-5 14-12 16-7-2-12-8-12-16z" fill="#ffc400"/><path d="M20 18h-6v5c0 4 3 7 7 7M44 18h6v5c0 4-3 7-7 7" stroke="#ff9f00" stroke-width="3.5" fill="none"/><rect x="29" y="40" width="6" height="8" fill="#ffc400"/><rect x="22" y="48" width="20" height="5" rx="2" fill="#ff9f00"/>`,
  ];
  return `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">${icons[iconIdx % icons.length]}</svg>`;
}
