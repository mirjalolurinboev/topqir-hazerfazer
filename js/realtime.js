/* Supabase Realtime (broadcast + presence) with BroadcastChannel fallback */

const ALOQA_TIRIK_MS = 3500;
const ALOQA_ELON_MS = 1000;
let supabaseMijoz = null;

function supabaseBormi() {
  return Boolean(typeof ONLAYN !== "undefined" && ONLAYN.url && ONLAYN.kalit);
}

function mijoz() {
  supabaseMijoz = supabaseMijoz || window.supabase.createClient(ONLAYN.url, ONLAYN.kalit, {
    realtime: { params: { eventsPerSecond: 20 } },
  });
  return supabaseMijoz;
}

let zaxiraId = null;
function menIdsi() {
  try {
    let id = sessionStorage.getItem("topqir-id");
    if (!id) {
      id = Math.random().toString(36).slice(2, 10);
      sessionStorage.setItem("topqir-id", id);
    }
    return id;
  } catch {
    zaxiraId = zaxiraId || Math.random().toString(36).slice(2, 10);
    return zaxiraId;
  }
}

function skriptYukla(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

async function kanalgaUlan(nomi, men, tinglovchilar) {
  if (!supabaseBormi()) return lokalKanal(nomi, men, tinglovchilar);
  if (!window.supabase) {
    try {
      await skriptYukla("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js");
    } catch {
      return lokalKanal(nomi, men, tinglovchilar);
    }
  }
  const ch = mijoz().channel(`topqir:${nomi}`, {
    config: {
      broadcast: { self: false },
      presence: { key: men ? men.id : `watch-${menIdsi()}` },
    },
  });
  if (tinglovchilar.xabar) {
    ch.on("broadcast", { event: "xabar" }, ({ payload }) => tinglovchilar.xabar(payload));
  }
  if (tinglovchilar.odamlar) {
    const syncFn = () => {
      const st = ch.presenceState();
      const list = Object.values(st).flat().filter((o) => o && o.id);
      tinglovchilar.odamlar(list);
    };
    ch.on("presence", { event: "sync" }, syncFn);
    ch.on("presence", { event: "join" }, syncFn);
    ch.on("presence", { event: "leave" }, syncFn);
  }
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), 8000);
    ch.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        clearTimeout(timer);
        if (men) await ch.track(men);
        resolve();
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        clearTimeout(timer);
        reject(new Error(status));
      }
    });
  });

  const onVis = () => {
    if (document.visibilityState === "visible") tinglovchilar.qaytdi?.();
  };
  document.addEventListener("visibilitychange", onVis);

  return {
    yubor: (payload) => ch.send({ type: "broadcast", event: "xabar", payload }),
    yangila: (nextMen) => ch.track(nextMen),
    yop: () => {
      document.removeEventListener("visibilitychange", onVis);
      ch.unsubscribe();
    },
  };
}

function lokalKanal(nomi, men, tinglovchilar) {
  const bc = new BroadcastChannel(`topqir:${nomi}`);
  const peers = new Map();
  let curMen = men;
  const emitPeers = () => {
    const now = Date.now();
    for (const [k, v] of peers) if (now - v.ts > ALOQA_TIRIK_MS) peers.delete(k);
    const list = [...peers.values()].map((v) => v.data);
    if (curMen) list.push(curMen);
    tinglovchilar.odamlar?.(list);
  };
  bc.onmessage = (e) => {
    const d = e.data;
    if (!d) return;
    if (d._pres && d.data?.id) {
      peers.set(d.data.id, { data: d.data, ts: Date.now() });
      emitPeers();
      return;
    }
    if (d._bye) {
      peers.delete(d._bye);
      emitPeers();
      return;
    }
    tinglovchilar.xabar?.(d);
  };
  const hb = setInterval(() => {
    if (curMen) bc.postMessage({ _pres: true, data: curMen });
    emitPeers();
  }, ALOQA_ELON_MS);
  if (curMen) setTimeout(() => bc.postMessage({ _pres: true, data: curMen }), 40);
  setTimeout(emitPeers, 80);

  return {
    yubor: (payload) => bc.postMessage(payload),
    yangila: (nextMen) => { curMen = nextMen; bc.postMessage({ _pres: true, data: curMen }); },
    yop: () => {
      clearInterval(hb);
      if (curMen) bc.postMessage({ _bye: curMen.id });
      bc.close();
    },
  };
}
