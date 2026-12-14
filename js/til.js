/* Onlayn xona tili: oʻzbek lotin / oʻzbek kirill / rus. Har oʻyinchi oʻz telefonida koʻradi. */

const TILLAR = [["uz", "Oʻzbekcha"], ["kr", "Ўзбекча"], ["ru", "Русский"]];
const TIL_KALIT = "topqir-onlayn-til";

function joriyTil() {
  const t = ol(TIL_KALIT, "uz");
  return TILLAR.some(([k]) => k === t) ? t : "uz";
}

/* ---------- Lotin → kirill ---------- */
/* Oxirida yoki oʻrtasida ь keladigan oʻzlashma soʻzlar (oʻzak boʻyicha) */
const KR_YUMSHOQ = [
  ["multfilm", "мультфильм"], ["film", "фильм"], ["albom", "альбом"], ["kompyuter", "компьютер"],
  ["intervyu", "интервью"], ["premyer", "премьер"], ["rolik", "ролик"], ["vals", "вальс"],
  ["medal", "медаль"], ["rol", "роль"], ["model", "модель"], ["avtomobil", "автомобиль"],
  ["festival", "фестиваль"], ["spektakl", "спектакль"], ["portfel", "портфель"], ["parol", "пароль"],
  ["nol", "ноль"], ["inyeksiya", "инъекция"], ["noyer", "нойер"], ["sevilya", "севилья"], ["tortilya", "тортилья"], ["paelya", "паэлья"], ["vilya", "вилья"], ["ilya", "илья"], ["aprel", "апрель"], ["iyun", "июнь"], ["iyul", "июль"], ["yanvar", "январь"],
  ["fevral", "февраль"], ["sentabr", "сентябрь"], ["oktabr", "октябрь"], ["noyabr", "ноябрь"], ["dekabr", "декабрь"],
];
/* "ts" → "ц" boʻladigan oʻzlashmalar (qolgan hollarda ts — тс: ketsa, butsa emas, Potter soʻzlari kabi) */
const KR_TS = /ts(?=iy|io|ia|ikl|ilind)|lyutsin|protsess|retsept|[a-z]+otsit|sitsil|^tsirk|^tsex|tsement|tsentner|^tsunami|^tsugsvang|^tsska|abzats|kvarts|dotsent|militsi|politsi|ritsar|penitsil|avitsen|soljenitsin|shvartsen|satsivi|potsdam|atsetat|atsetil|matritsa|ofitser|spetsi|vitse|detsi|tunets|butsa|koshitse|feyxtvanger/gi;
const KR_JUFT = { "oʻ": "ў", "gʻ": "ғ", sh: "ш", ch: "ч", yo: "ё", yu: "ю", ya: "я", ye: "е" };
const KR_HARF = {
  a: "а", b: "б", d: "д", e: "е", f: "ф", g: "г", h: "ҳ", i: "и", j: "ж", k: "к", l: "л", m: "м", n: "н",
  o: "о", p: "п", q: "қ", r: "р", s: "с", t: "т", u: "у", v: "в", x: "х", y: "й", z: "з", "ʼ": "ъ",
};
const KR_UNLI = "aeiouʻ";
/* Lotinda qoladiganlar: rim raqami, ingliz soʻzi, iPhone kabi brend, formulalar */
const KR_QOLSIN = [
  /^[IVXL]+$/, /w|c(?!h)|ph|th|ck|[bcdfgklmnpqrstvxz]y$|[ʼ']s$/i, /[a-z][A-Z]|\d/,
  /google|facebook|youtube|netflix|football|coffee|green|greek|boogie|queen|tool|liquid|quincy|believer|^auto$/i,
];

function katta(harf, asl) {
  return asl !== asl.toLowerCase() ? harf.toUpperCase() : harf;
}

function kirillBolak(soz) {
  let out = "";
  const past = soz.toLowerCase();
  for (let i = 0; i < soz.length;) {
    const uch = past.slice(i, i + 3);
    const ikki = past.slice(i, i + 2);
    let harf, qadam;
    if (uch === "yoʻ") { harf = "й"; qadam = 1; }
    else if (ikki === "ye" && /[bcdfgklmnpqrstvxz]/.test(past[i - 1] ?? "") && !past.startsWith("yangiyer")) { harf = "ье"; qadam = 2; }
    else if (ikki === "ts" && /^ts(iya|ion)/.test(past.slice(i))) { harf = "ц"; qadam = 2; }
    else if (KR_JUFT[ikki]) { harf = KR_JUFT[ikki]; qadam = 2; }
    else if (past[i] === "e" && (i === 0 || (past[i - 1] !== "i" && KR_UNLI.includes(past[i - 1])))) { harf = "э"; qadam = 1; }
    else { harf = KR_HARF[past[i]] ?? soz[i]; qadam = 1; }
    out += katta(harf, soz[i]);
    i += qadam;
  }
  if (soz.length > 1 && soz === soz.toUpperCase()) out = out.toUpperCase();
  return out;
}

/* Lotinda qoladigan naqshga tushib qolgan oʻzimizning soʻz va qisqartmalar */
const KR_OZIMIZ = /^([Ss]ath|[Ff]ath|YuN|ShHT|YaIM|YaST|DiKap|MakG|MakK|DeBey)/;
/* Chet nomiga ulangan oʻzbekcha qoʻshimcha: Facebookʼga, UFCda */
const KR_QOSHIMCHA = /^([A-Za-z0-9]+ʼ|[A-Z]{2,}|Minecraft|Netflix|Nether|Sonic)(ni|ga|da|dan|ning|dagi)$/;

function kirillSoz(soz) {
  if (/^TsSKA/.test(soz)) return "ЦСКА" + kirillBolak(soz.slice(5));
  if (!/[a-z]/i.test(soz)) return soz;
  if (!KR_OZIMIZ.test(soz) && KR_QOLSIN.some((re) => re.test(soz))) {
    const q = KR_QOSHIMCHA.exec(soz);
    return q ? q[1] + kirillBolak(q[2]) : soz;
  }
  soz = soz
    .replace(/^(ob|sub)(?=yekt)/i, "$1ʼ")
    .replace(/^(pi)ts(?=a)|^(ni)tss/i, (m, a, b) => (a || b) + "цц")
    .replace(KR_TS, (m) => m.replace(/ts/i, (ts) => katta("ц", ts[0])));
  const past = soz.toLowerCase();
  const maxsus = KR_YUMSHOQ.find(([lat]) => past.startsWith(lat)
    && (!/^(rol|nol)$/.test(lat) || /^(i|ni|ga|da|dan|ning|lar.*|ini.*|ida.*|ik.*)?$/.test(past.slice(lat.length))));
  if (maxsus) {
    const [lat, kr] = maxsus;
    const qoldiq = soz.slice(lat.length);
    let ozak = katta(kr[0], soz[0]) + kr.slice(1);
    if (soz === soz.toUpperCase() && soz.length > 1) ozak = ozak.toUpperCase();
    if (ozak.toLowerCase().endsWith("ь") && /^[aeiou]/i.test(qoldiq)) ozak = ozak.slice(0, -1);
    return ozak + (qoldiq ? kirillBolak(qoldiq) : "");
  }
  return kirillBolak(soz);
}

function kirill(matn) {
  return String(matn ?? "")
    .replace(/([ogOG])[ʻ'‘’`´]/g, "$1ʻ")
    .replace(/([a-z])[ʼ'‘’`´](?=[a-z])/gi, "$1ʼ")
    .replace(/\{\w+\}|[A-Za-z0-9À-ÖØ-öø-ÿʻʼ]+/g, (m) => (m[0] === "{" ? m : kirillSoz(m)));
}

/* ---------- Ruscha ---------- */
/* Interfeys matnlari: kalit — lotincha asl matn; {n} oʻrniga qiymat qoʻyiladi */
const UI_RU = {
  "Xona": "Комната", "Xona ochish": "Создать комнату", "Onlayn bellashuv": "Онлайн-игра",
  "Ismingizni kiriting. Xona kodi va QR havola tayyor boʻladi.": "Введите имя. Код комнаты и QR-ссылка появятся сразу.",
  "Ismingiz": "Ваше имя", "Savol tili": "Язык вопросов", "Masalan, Sardor": "Например, Сардор", "Masalan, Madina": "Например, Мадина",
  "Xona ochish →": "Создать комнату →", "Ismingizni kiriting": "Введите имя",
  "Xonaga kirish": "Войти в комнату", "4 harfli xona kodini va ismingizni kiriting.": "Введите код из 4 букв и своё имя.",
  "Xona kodi": "Код комнаты", "Kirish →": "Войти →", "Kirish": "Войти", "Ochiq xonalar": "Открытые комнаты",
  "Qidirilmoqda...": "Ищем...", "Kod 4 ta harfdan iborat": "Код состоит из 4 букв", "Ismingizni yozing": "Напишите имя",
  "{n} kishi": "{n} чел.", "Hozircha ochiq xona yoʻq.": "Открытых комнат пока нет.",
  "Havola notoʻgʻri": "Неверная ссылка", "Xona kodi 4 ta harfdan iborat boʻlishi kerak.": "Код комнаты должен состоять из 4 букв.",
  "Onlayn boʻlimga": "В онлайн-раздел", "Xona {kod}": "Комната {kod}",
  "Har kim oʻz telefonida javob beradi — eng tez va toʻgʻri topgan gʻolib.": "Каждый отвечает со своего телефона — побеждает самый быстрый и точный.",
  "Xonaga kirish →": "Войти в комнату →", "Yoki yangi xona ochish": "Или создать новую комнату",
  "Xona ochilmoqda...": "Комната создаётся...", "Ulanib boʻlmadi": "Не удалось подключиться", "Orqaga": "Назад",
  "Havolani nusxalash": "Скопировать ссылку", "Oʻyinchilar": "Игроки", "Boshlash": "Начать",
  "Havola nusxalandi": "Ссылка скопирована", "Kodni yuboring: {kod}": "Отправьте код: {kod}",
  "Oʻyinni boshlash (1 kishi bilan ham boʻladi)": "Начать игру (можно и одному)", "Oʻyinni boshlash →": "Начать игру →",
  "Javob berdi: {n} / {m}": "Ответили: {n} / {m}", "Tezroq toʻgʻri bosing!": "Жмите быстрее и правильно!",
  "{kod} xonasiga ulanilmoqda...": "Подключаемся к комнате {kod}...", "Boshlovchi bilan aloqa oʻrnatilmoqda.": "Устанавливаем связь с ведущим.",
  "{kod} xonasi kutilmoqda": "Ждём комнату {kod}",
  "Hali boshlovchi topilmadi. Agar xona ochilmagan boʻlsa, kodni tekshiring yoki yangi xona oching.": "Ведущий пока не найден. Если комната не создана, проверьте код или создайте новую.",
  "Qayta ulanish": "Подключиться снова", "Xonadasiz!": "Вы в комнате!", "Boshlovchi oʻyinni boshlashini kuting...": "Ждите, пока ведущий начнёт игру...",
  "+{n} ochko!": "+{n} очков!", "Bu safar boʻlmadi": "В этот раз мимо", "Toʻgʻri javob:": "Правильный ответ:",
  "Oʻyin tugadi! 🎉": "Игра окончена! 🎉", "Yana oʻynash →": "Сыграть ещё →", "Mehmon": "Гость",
};

function T(matn, qiymat = {}) {
  const til = joriyTil();
  let out = til === "ru" ? (UI_RU[matn] ?? matn) : matn;
  if (til === "kr") out = kirill(out);
  return out.replace(/\{(\w+)\}/g, (m, k) => (k in qiymat ? String(qiymat[k]) : m));
}

/* Savol matni, variant va bo'lim nomi. savolMatni — variant qaysi savolniki ekani. */
function savolTarjima(matn) {
  const til = joriyTil();
  if (til === "kr") return kirill(matn);
  if (til === "ru") return window.ONLAYN_RU?.s[matn]?.[0] ?? matn;
  return matn;
}

function variantTarjima(variant, savolMatni) {
  const til = joriyTil();
  if (til === "kr") return kirill(variant);
  if (til === "ru") return window.ONLAYN_RU?.s[savolMatni]?.[1]?.[variant] ?? variant;
  return variant;
}

function bolimTarjima(nom) {
  const til = joriyTil();
  if (til === "kr") return kirill(nom);
  if (til === "ru") return window.ONLAYN_RU?.b[nom] ?? nom;
  return nom;
}

/* Ruscha tayyor fayl faqat kerak boʻlganda yuklanadi */
let ruYuklash = null;
function tilYukla() {
  if (joriyTil() !== "ru" || window.ONLAYN_RU) return Promise.resolve();
  if (!ruYuklash) {
    ruYuklash = skriptYukla("data/ru/onlayn-ru.js?v=20261214e").catch(() => { ruYuklash = null; });
  }
  return ruYuklash;
}

function tilTanlagichHtml() {
  const t = joriyTil();
  return `<div data-til-qutisi style="margin-top:12px;text-align:left">
    <div style="font-size:12px;font-weight:800;color:#aca8a0;margin-bottom:6px">${T("Savol tili")}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      ${TILLAR.map(([k, nom]) => `<button type="button" class="hf-pill-btn" data-til="${k}" aria-pressed="${k === t}" style="flex:1;min-width:92px;${k === t ? "background:#ece7dd;color:#151515;border-color:#ece7dd" : "background:#262420;color:#ece7dd;border-color:#ffffff24"}">${nom}</button>`).join("")}
    </div>
  </div>`;
}

/* Til almashsa ekran qayta chiziladi, yozib qoʻyilgan ism va kod saqlanadi */
function tilTanlagichUla(qaytaChiz) {
  document.querySelectorAll("[data-til]").forEach((b) => b.addEventListener("click", () => {
    const yozilgan = [...document.querySelectorAll("input[id]")].map((i) => [i.id, i.value]);
    saqla(TIL_KALIT, b.dataset.til);
    qaytaChiz();
    yozilgan.forEach(([id, v]) => { const el = document.getElementById(id); if (el) el.value = v; });
  }));
}
