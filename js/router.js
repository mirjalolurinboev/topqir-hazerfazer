/* Hash Router */

const YOLLAR = {
  "": boshSahifa,
  "jamoa": jamoaTanlashSahifa,
  "jamoa/sozlash": jamoaSozlashSahifa,
  "jamoa/doska": jamoaDoska,
  "jamoa/natija": jamoaNatija,
  "onlayn": onlaynBosh,
  "ziyofat": ziyofatRoyxat,
  "bugun": bugunRoyxat,
  "kino": kinoKirish,
  "duel": duelSozlash,
  "stol": stolRoyxat,
};

function yonaltir() {
  tozala();
  modalYop();
  if (typeof onlaynChiq === "function") onlaynChiq();
  if (typeof stolChiq === "function") stolChiq();

  const yol = location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  if (Object.prototype.hasOwnProperty.call(YOLLAR, yol)) {
    YOLLAR[yol]();
    return;
  }
  if (yol.startsWith("bugun/")) { bugunOyin(yol.slice(6)); return; }
  if (yol.startsWith("ziyofat/")) { ziyofatOyinOch(yol.slice(8)); return; }
  if (yol.startsWith("k/")) { havoladanKirish(yol.slice(2)); return; }
  if (yol.startsWith("kk/")) { kinoHavoladan(yol.slice(3)); return; }
  if (yol.startsWith("stol/")) { stolOyinSahifa(yol.slice(5)); return; }
  if (yol.startsWith("st/")) { stolXonagaKirish(yol.slice(3)); return; }
  boshSahifa();
}

window.addEventListener("hashchange", yonaltir);
document.addEventListener("click", (e) => {
  const a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
  if (a && a.getAttribute("href") === location.hash) {
    e.preventDefault();
    yonaltir();
  }
});

yonaltir();
