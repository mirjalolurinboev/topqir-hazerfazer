/* Merges legacy categories, ONLAYN_KATEGORIYALAR, EXTRA_KATEGORIYALAR, and TOPQIR_PACKS
   with strict deduplication and balanced 100+ questions per category */

(() => {
  const packs = window.TOPQIR_PACKS || {};
  const keyOf = (item) => {
    if (Array.isArray(item)) return item[0] || "";
    if (item && typeof item === "object") {
      if (item.flag) return `flag:${item.flag}`;
      if (item.logo) return `logo:${item.logo}`;
      if (item.type === "stopwatch") return `sw:${item.d}:${item.target}`;
      if (item.type === "laser") return `lz:${item.d}:${item.entry?.join(",")}:${Object.entries(item.mirrors || {}).sort().map(([k, v]) => k + v).join(";")}`;
      if (item.type === "duck") return `dk:${item.d}:${item.start?.join(",")}:${(item.dirs || []).join("")}`;
      return item.q || item.word || JSON.stringify(item);
    }
    return String(item || "");
  };

  const norm = (s) => (typeof normQKey === "function" ? normQKey(s) : String(s || "").toLowerCase().replace(/[^a-z0-9\u0400-\u04ff]/g, ""));

  const toTeamItem = (item, fallbackTier = 1) => {
    if (Array.isArray(item)) {
      return { q: item[0], a: item[1], bad: item[2] || null, d: item[3] || fallbackTier };
    }
    if (item && typeof item === "object") {
      return { ...item, d: item.d || fallbackTier };
    }
    return null;
  };

  const toOnlineTuple = (item, fallbackTier = 1) => {
    if (Array.isArray(item) && Array.isArray(item[2]) && item[2].length === 3) {
      return [item[0], item[1], item[2], item[3] || fallbackTier];
    }
    if (item && typeof item === "object" && item.q && item.a && Array.isArray(item.bad) && item.bad.length === 3) {
      const extra = item.flag ? { flag: item.flag } : item.logo ? { logo: item.logo } : null;
      return extra ? [item.q, item.a, item.bad, item.d || fallbackTier, extra] : [item.q, item.a, item.bad, item.d || fallbackTier];
    }
    return null;
  };

  /* Cross-ID mapping between Team categories and legacy ONLAYN_KATEGORIYALAR */
  const TEAM_TO_ONLINE = {
    uzb: ["uzb"],
    tarix: ["tarix"],
    geo: ["geo"],
    fan: ["fan"],
    futbol: ["futbol"],
    kino: ["kino"],
    adabiyot: ["adabiyot"],
    oshxona: ["oshxona"],
    hayvon: ["hayvon"],
    topishmoq: ["umumiy"],
    mantiq: ["raqam"],
    kimmen: ["kimbu"],
    brend: ["brend"],
    din: ["din"],
    anime: ["multfilm"],
    musiqa: ["musiqa"],
    oyinlar: ["oyinlar"],
    qaysi_yil: ["yil"],
    texno: ["texno"],
    sogliq: ["sogliq"],
    mashhurlar: ["mashhurlar"],
    biznes: ["pul"],
    jahon_kubogi: ["jahon_kubogi"],
    yevropa_liga: ["yevropa_liga"],
    bayroq: ["bayroq"],
    poytaxt: ["poytaxt"],
    superqahramon: ["superqahramon"],
    potter: ["potter"],
    koinot: ["koinot"],
    rekordlar: ["rekordlar"],
    brend_logo: ["brend_logo"],
  };

  const onlineMap = new Map();
  if (typeof ONLAYN_KATEGORIYALAR !== "undefined") {
    ONLAYN_KATEGORIYALAR.forEach((k) => onlineMap.set(k.id, k));
  }

  /* 1. Upgrade Team vs Team categories (ALL_KATEGORIYALAR) */
  if (typeof ALL_KATEGORIYALAR !== "undefined") {
    ALL_KATEGORIYALAR.forEach((kat) => {
      const seen = new Set();
      const t1 = [], t2 = [], t3 = [];

      const pushUnique = (raw, tierHint) => {
        const item = toTeamItem(raw, tierHint);
        if (!item) return;
        const k = norm(keyOf(item));
        if (!k || seen.has(k)) return;
        seen.add(k);
        const d = item.d === 3 ? 3 : item.d === 2 ? 2 : 1;
        if (d === 1) t1.push(item);
        else if (d === 2) t2.push(item);
        else t3.push(item);
      };

      // Put pack items FIRST for bayroq & futbol so hard questions lead
      const packItems = packs[kat.id] || [];
      const hardLead = kat.id === "futbol" || kat.id === "bayroq";

      if (hardLead) {
        packItems.forEach((it) => pushUnique(it, it.d || it[3] || 2));
      }

      // Skip baby-easy legacy futbol items if pack already has >= 90 hard ones
      if (!(kat.id === "futbol" && packItems.length >= 90)) {
        (kat.s200 || []).forEach((it) => pushUnique(it, 1));
        (kat.s400 || []).forEach((it) => pushUnique(it, 2));
        (kat.s600 || []).forEach((it) => pushUnique(it, 3));
      }

      if (!hardLead) {
        packItems.forEach((it) => pushUnique(it, it.d || it[3] || 2));
      }

      // Pull matching MC questions from ONLAYN_KATEGORIYALAR (except interactive-only categories)
      if (!kat.isInteractive) {
        const oIds = TEAM_TO_ONLINE[kat.id] || [kat.id];
        oIds.forEach((oid) => {
          const oKat = onlineMap.get(oid);
          if (oKat && Array.isArray(oKat.savollar)) {
            oKat.savollar.forEach((s) => pushUnique(s, s[3] || 2));
          }
        });
      }

      // Ensure each tier (s200, s400, s600) has balanced depth if possible
      const allBuckets = [t1, t2, t3];
      for (let pass = 0; pass < 40; pass++) {
        const minIdx = allBuckets.reduce((best, b, i) => (b.length < allBuckets[best].length ? i : best), 0);
        const maxIdx = allBuckets.reduce((best, b, i) => (b.length > allBuckets[best].length ? i : best), 0);
        if (allBuckets[minIdx].length >= 34 || allBuckets[maxIdx].length <= allBuckets[minIdx].length + 1) break;
        allBuckets[minIdx].push(allBuckets[maxIdx].pop());
      }

      kat.s200 = t1;
      kat.s400 = t2;
      kat.s600 = t3;
    });
  }

  /* 2. Upgrade Online Categories (ONLAYN_KATEGORIYALAR) */
  if (typeof ONLAYN_KATEGORIYALAR !== "undefined") {
    const newOnlineDefs = [
      { id: "bayroq", nom: "Bayroqlar", belgi: "🏳️", pack: "bayroq" },
      { id: "poytaxt", nom: "Poytaxtlar", belgi: "🏛️", pack: "poytaxt" },
      { id: "jahon_kubogi", nom: "Jahon kubogi", belgi: "🏆", pack: "jahon_kubogi" },
      { id: "yevropa_liga", nom: "Chempionlar ligasi", belgi: "⭐", pack: "yevropa_liga" },
      { id: "superqahramon", nom: "Superqahramonlar", belgi: "⚡", pack: "superqahramon" },
      { id: "potter", nom: "Garri Potter", belgi: "🪄", pack: "potter" },
      { id: "koinot", nom: "Koinot", belgi: "🪐", pack: "koinot" },
      { id: "rekordlar", nom: "Jahon rekordlari", belgi: "🌟", pack: "rekordlar" },
      { id: "brend_logo", nom: "Logotiplar", belgi: "🏷️", pack: "brend_logo" },
      { id: "topishmoq", nom: "Topishmoqlar", belgi: "❓", pack: "topishmoq" },
      { id: "mantiq", nom: "Mantiq", belgi: "🧩", pack: "mantiq" },
    ];

    newOnlineDefs.forEach((def) => {
      if (!onlineMap.has(def.id) && Array.isArray(packs[def.pack])) {
        const entry = { id: def.id, nom: def.nom, belgi: def.belgi, savollar: [] };
        ONLAYN_KATEGORIYALAR.push(entry);
        onlineMap.set(def.id, entry);
      }
    });

    const ONLINE_EXTRA_PACKS = {
      umumiy: ["umumiy", "topishmoq"],
      uzb: ["uzb"],
      tarix: ["tarix"],
      geo: ["geo", "poytaxt"],
      fan: ["fan", "koinot"],
      texno: ["texno"],
      sogliq: ["sogliq"],
      oshxona: ["oshxona"],
      futbol: ["futbol", "jahon_kubogi"],
      sport: ["sport", "futbol"],
      kino: ["kino", "superqahramon"],
      multfilm: ["anime", "superqahramon"],
      musiqa: ["musiqa"],
      oyinlar: ["oyinlar"],
      brend: ["brend", "brend_logo"],
      din: ["din"],
      adabiyot: ["adabiyot"],
      mashhurlar: ["mashhurlar"],
      pul: ["biznes"],
      hayvon: ["hayvon"],
      kimbu: ["kimmen"],
      yil: ["qaysi_yil"],
      raqam: ["raqam", "mantiq"],
    };

    ONLAYN_KATEGORIYALAR.forEach((oKat) => {
      const seen = new Set();
      const merged = [];
      const addTuple = (raw) => {
        const tup = toOnlineTuple(raw);
        if (!tup) return;
        const k = norm(tup[4]?.flag ? `flag:${tup[4].flag}` : tup[4]?.logo ? `logo:${tup[4].logo}` : tup[0]);
        if (!k || seen.has(k)) return;
        seen.add(k);
        merged.push(tup);
      };

      const isHardPriority = oKat.id === "futbol" || oKat.id === "bayroq";
      const packKeys = ONLINE_EXTRA_PACKS[oKat.id] || [oKat.id];

      if (isHardPriority) {
        packKeys.forEach((pk) => (packs[pk] || []).forEach(addTuple));
      }
      if (!(oKat.id === "futbol" && (packs.futbol || []).length >= 90)) {
        (oKat.savollar || []).forEach(addTuple);
      }
      if (!isHardPriority) {
        packKeys.forEach((pk) => (packs[pk] || []).forEach(addTuple));
      }

      oKat.savollar = merged;
    });
  }
})();
