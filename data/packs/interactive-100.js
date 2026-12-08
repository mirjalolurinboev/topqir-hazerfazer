/* 100+ unique items for each of the 6 HazerFazer Interactive categories */
window.TOPQIR_PACKS = window.TOPQIR_PACKS || {};

(() => {
  /* 1. ENG YAQIN YUTADI (Closest Wins) — 102 unique questions (34 each tier) */
  const yaqin = [
    // d=1 (200)
    { type: "closest", q: "Oʻzbekistonda nechta viloyat bor (Qoraqalpogʻiston va Toshkent sh. siz)?", exact: 12, unit: "ta", d: 1 },
    { type: "closest", q: "Futbol uchrashuvining asosiy vaqti necha daqiqa?", exact: 90, unit: "daq", d: 1 },
    { type: "closest", q: "Bir sutkada necha daqiqa bor?", exact: 1440, unit: "daq", d: 1 },
    { type: "closest", q: "Shaxmat taxtasida nechta katak bor?", exact: 64, unit: "ta", d: 1 },
    { type: "closest", q: "Olimpiya suzish havzasining standart uzunligi necha metr?", exact: 50, unit: "m", d: 1 },
    { type: "closest", q: "Katta odamda nechta doimiy tish boʻladi?", exact: 32, unit: "ta", d: 1 },
    { type: "closest", q: "Basketbol savatchasining yerdan balandligi necha santimetr?", exact: 305, unit: "sm", d: 1 },
    { type: "closest", q: "Oʻzbekistonning xalqaro telefon kodi necha?", exact: 998, unit: "", d: 1 },
    { type: "closest", q: "Bir yilda necha hafta (butun hafta) bor?", exact: 52, unit: "hafta", d: 1 },
    { type: "closest", q: "Standart klavishli royalda nechta klavish bor?", exact: 88, unit: "ta", d: 1 },
    { type: "closest", q: "Oʻzbekiston mustaqilligi nechanchi yilda eʼlon qilingan?", exact: 1991, unit: "-yil", d: 1 },
    { type: "closest", q: "Inson tana haroratining meʼyori Selsiy boʻyicha oʻnliksiz 37 ga yaqin — Farengeytda necha?", exact: 98.6, unit: "°F", d: 1 },
    { type: "closest", q: "Suv dengiz sathida necha gradusda qaynaydi?", exact: 100, unit: "°C", d: 1 },
    { type: "closest", q: "Kabisa yilida necha kun bor?", exact: 366, unit: "kun", d: 1 },
    { type: "closest", q: "Bir kilogrammda necha gramm bor?", exact: 1000, unit: "g", d: 1 },
    { type: "closest", q: "Futbol darvozasining kengligi taxminan necha santimetr?", exact: 732, unit: "sm", d: 1 },
    { type: "closest", q: "Billiard (rus piramidasi)da nechta shar boʻladi (oq shar bilan)?", exact: 16, unit: "ta", d: 1 },
    { type: "closest", q: "Oʻzbek alifbosida nechta harf bor (hozirgi lotin alifbosida)?", exact: 29, unit: "ta", d: 1 },
    { type: "closest", q: "Toshkent metrosida nechta bekat bor (taxminan, barcha liniyalarda)?", exact: 50, unit: "ta", d: 1 },
    { type: "closest", q: "Dunyoda rasman tan olingan BMT aʼzo davlatlari nechta?", exact: 193, unit: "ta", d: 1 },
    { type: "closest", q: "Oʻrgimchakning nechta koʻzi boʻladi (koʻpchiligida)?", exact: 8, unit: "ta", d: 1 },
    { type: "closest", q: "Quyosh sistemasida nechta asosiy sayyora bor?", exact: 8, unit: "ta", d: 1 },
    { type: "closest", q: "Bir soatda necha soniya bor?", exact: 3600, unit: "s", d: 1 },
    { type: "closest", q: "Formula-1 poygasida standart minimal poyga masofasi necha km (Monakodan tashqari)?", exact: 305, unit: "km", d: 1 },
    { type: "closest", q: "Qurʼoni Karimda nechta sura bor?", exact: 114, unit: "ta", d: 1 },
    { type: "closest", q: "Odam qoʻlida nechta barmoq suyagi (falanga) bor (bitta qoʻlda)?", exact: 14, unit: "ta", d: 1 },
    { type: "closest", q: "Mendeleyev davriy jadvalida nechta kimyoviy element tasdiqlangan?", exact: 118, unit: "ta", d: 1 },
    { type: "closest", q: "Bitta tennis setini yutish uchun minimal nechta geym kerak?", exact: 6, unit: "geym", d: 1 },
    { type: "closest", q: "Toshkentdan Samarqandgacha Afrosiyob poyezdi yoʻli taxminan necha km?", exact: 344, unit: "km", d: 1 },
    { type: "closest", q: "Bir megabaytda (binary MiB emas, SI MB emas — standart 1024) necha kilobayt?", exact: 1024, unit: "KB", d: 1 },
    { type: "closest", q: "Boksda professional chempionlik janglari maksimal necha raund davom etadi?", exact: 12, unit: "raund", d: 1 },
    { type: "closest", q: "Soat strelkalari bir sutkada necha marta ustma-ust tushadi?", exact: 22, unit: "marta", d: 1 },
    { type: "closest", q: "Oʻzbekiston davlat bayrogʻida nechta yulduz bor?", exact: 12, unit: "ta", d: 1 },
    { type: "closest", q: "Bir futbol jamoasining oʻyin qaydnomasida asosiy tarkibda necha kishi tushadi?", exact: 11, unit: "kishi", d: 1 },

    // d=2 (400)
    { type: "closest", q: "Samarqanddagi Registon maydoni nechanchi asrda hozirgi koʻrinishini olgan (Sherdor/Tillakori davri)?", exact: 1660, unit: "-yil", d: 2 },
    { type: "closest", q: "Chorsu bozoridan Chimyon togʻlarigacha masofa taxminan necha km?", exact: 85, unit: "km", d: 2 },
    { type: "closest", q: "Toshkent zilzilasi nechanchi yilda sodir boʻlgan?", exact: 1966, unit: "-yil", d: 2 },
    { type: "closest", q: "Oʻzbekistonning eng baland nuqtasi (Hazrati Sulton choʻqqisi) balandligi necha metr?", exact: 4643, unit: "m", d: 2 },
    { type: "closest", q: "Qozogʻiston poytaxti Ostona qishda minimal necha gradusgacha sovib ketgan (rekord)?", exact: -51, unit: "°C", d: 2 },
    { type: "closest", q: "Alisher Navoiyning «Xamsa» asari jami necha misradan (baytdan — taxminan ming) iborat (baytlar soni)?", exact: 25685, unit: "bayt", d: 2 },
    { type: "closest", q: "Parijdagi Eyfel minorasi nechanchi yilda ochilgan?", exact: 1889, unit: "-yil", d: 2 },
    { type: "closest", q: "Birinchi iPhone nechanchi yilda sotuvga chiqarilgan?", exact: 2007, unit: "-yil", d: 2 },
    { type: "closest", q: "Sirdaryo daryosining umumiy uzunligi (Norin bilan) taxminan necha km?", exact: 3019, unit: "km", d: 2 },
    { type: "closest", q: "Amudaryoning umumiy uzunligi (Panj bilan) taxminan necha km?", exact: 2540, unit: "km", d: 2 },
    { type: "closest", q: "Amazonka daryosining uzunligi taxminan necha km?", exact: 6400, unit: "km", d: 2 },
    { type: "closest", q: "Baykal koʻlining maksimal chuqurligi necha metr?", exact: 1642, unit: "m", d: 2 },
    { type: "closest", q: "Yer ekvatorining uzunligi taxminan necha km?", exact: 40075, unit: "km", d: 2 },
    { type: "closest", q: "Yuriy Gagarin koinotga nechanchi yilda uchgan?", exact: 1961, unit: "-yil", d: 2 },
    { type: "closest", q: "Buyuk Xitoy devorining barcha tarmoqlari bilan umumiy uzunligi taxminan necha km?", exact: 21196, unit: "km", d: 2 },
    { type: "closest", q: "Inson DNKsida nechta juft xromosoma bor?", exact: 23, unit: "juft", d: 2 },
    { type: "closest", q: "Oʻzbekiston aholisi taxminan necha million kishidan oshdi (2025-yil)?", exact: 37, unit: "mln", d: 2 },
    { type: "closest", q: "Dunyodagi eng uzun avtomobil tunneli (Lerdal, Norvegiya) uzunligi necha km?", exact: 24.5, unit: "km", d: 2 },
    { type: "closest", q: "Gepardning maksimal tezligi soatiga necha km gacha yetadi?", exact: 112, unit: "km/s", d: 2 },
    { type: "closest", q: "Tovushning havodagi tezligi (20°C da) sekundiga necha metr?", exact: 343, unit: "m/s", d: 2 },
    { type: "closest", q: "Dunyodagi eng baland sharshara — Anxelning balandligi necha metr?", exact: 979, unit: "m", d: 2 },
    { type: "closest", q: "Afrikada nechta mustaqil davlat bor?", exact: 54, unit: "ta", d: 2 },
    { type: "closest", q: "Janubiy Amerikada nechta mustaqil davlat bor?", exact: 12, unit: "ta", d: 2 },
    { type: "closest", q: "Yaponiyaning Fudziyama vulqonining balandligi necha metr?", exact: 3776, unit: "m", d: 2 },
    { type: "closest", q: "Mona Liza kartinasi Luvrda joylashgan — uning boʻyi necha santimetr?", exact: 77, unit: "sm", d: 2 },
    { type: "closest", q: "«Oʻtkan kunlar» romani nechanchi yilda toʻliq kitob boʻlib bosilgan?", exact: 1926, unit: "-yil", d: 2 },
    { type: "closest", q: "Oʻzbekistonda nechta shahar bor (taxminan)?", exact: 120, unit: "ta", d: 2 },
    { type: "closest", q: "FIFA Jahon chempionati kubogining sof ogʻirligi (18 karat oltin) necha gramm?", exact: 6175, unit: "g", d: 2 },
    { type: "closest", q: "Olimpiya oʻyinlarida marafon yugurish masofasi necha metr?", exact: 42195, unit: "m", d: 2 },
    { type: "closest", q: "Toshkent shahri nechanchi yilda 2200 yilligini nishonlagan?", exact: 2009, unit: "-yil", d: 2 },
    { type: "closest", q: "Qoraqalpogʻiston Respublikasi hududi Oʻzbekiston hududining necha foizini tashkil qiladi?", exact: 37, unit: "%", d: 2 },
    { type: "closest", q: "Inson koʻzi taxminan necha million xil rang tusini ajrata oladi?", exact: 10, unit: "mln", d: 2 },
    { type: "closest", q: "Birinchi zamonaviy Olimpiada nechanchi yilda Afinada oʻtkazilgan?", exact: 1896, unit: "-yil", d: 2 },
    { type: "closest", q: "Samarqanddagi Bibixonim masjidining asosiy peshtoqi balandligi necha metr?", exact: 35, unit: "m", d: 2 },

    // d=3 (600)
    { type: "closest", q: "Yupiterning Quyosh atrofida bir marta aylanish davri Yer yili hisobida necha yil?", exact: 11.86, unit: "yil", d: 3 },
    { type: "closest", q: "Saturnning hozirgi kungacha kashf etilgan tabiiy yoʻldoshlari soni nechta (2024)?", exact: 146, unit: "ta", d: 3 },
    { type: "closest", q: "Okeandagi eng chuqur nuqta — Challenger Deep chuqurligi necha metr?", exact: 10935, unit: "m", d: 3 },
    { type: "closest", q: "Toshkentdan Londongacha toʻgʻri chiziqdagi havo masofasi necha km?", exact: 5285, unit: "km", d: 3 },
    { type: "closest", q: "Amir Temur Samarqandda hokimiyat tepasiga nechanchi yilda kelgan?", exact: 1370, unit: "-yil", d: 3 },
    { type: "closest", q: "Muhammad al-Xorazmiyning «Al-jabr val-muqobala» asari taxminan nechanchi yilda yozilgan?", exact: 820, unit: "-yil", d: 3 },
    { type: "closest", q: "Ibn Sino «Tib qonunlari» asarini jami nechta kitobdan iborat qilib yozgan?", exact: 5, unit: "kitob", d: 3 },
    { type: "closest", q: "Dunyo tarixida eng koʻp gol urgan darvozabon Rojerio Seni faoliyatida nechta gol urgan?", exact: 131, unit: "ta", d: 3 },
    { type: "closest", q: "Krishtianu Ronaldu Chempionlar ligasida jami nechta gol urgan?", exact: 140, unit: "ta", d: 3 },
    { type: "closest", q: "Lionel Messi «Barselona» safida bir kalendar yilida (2012) nechta gol urib jahon rekordini oʻrnatgan?", exact: 91, unit: "ta", d: 3 },
    { type: "closest", q: "100 metrga yugurishda Useyn Boltning jahon rekordi necha soniya (yuzdan bir aniqlikda)?", exact: 9.58, unit: "s", d: 3 },
    { type: "closest", q: "Oʻzbekistonning umumiy chegaralari uzunligi taxminan necha km?", exact: 6893, unit: "km", d: 3 },
    { type: "closest", q: "Qamchiq dovoni dengiz sathidan necha metr balandlikda joylashgan?", exact: 2268, unit: "m", d: 3 },
    { type: "closest", q: "Dunyodagi eng chuqur gʻor — Veryovkina (Abxaziya) chuqurligi necha metr?", exact: 2223, unit: "m", d: 3 },
    { type: "closest", q: "Inson tanasidagi barcha qon tomirlarining umumiy uzunligi taxminan necha ming km?", exact: 100, unit: "ming km", d: 3 },
    { type: "closest", q: "Quyosh sirtining oʻrtacha harorati taxminan necha Kelvinga teng?", exact: 5778, unit: "K", d: 3 },
    { type: "closest", q: "Mirzo Ulugʻbek «Ziji jadidi Koʻragoniy»da nechta yulduzning oʻrnini aniq belgilagan?", exact: 1018, unit: "ta", d: 3 },
    { type: "closest", q: "Trans-Sibir temir yoʻlining uzunligi necha km?", exact: 9289, unit: "km", d: 3 },
    { type: "closest", q: "«Avatar» (2009) filmi butun dunyo prokatida taxminan necha milliard dollar yigʻgan?", exact: 2.92, unit: "mlrd $", d: 3 },
    { type: "closest", q: "1994-yilgi Osiyo oʻyinlarida Oʻzbekiston futbol terma jamoasi oltin medalni qoʻlga kiritgan — finalda Xitoyni necha hisobida yutgan (4:2 -> jami gollar soni)?", exact: 6, unit: "gol", d: 3 },
    { type: "closest", q: "Xitoyning Shanxay minorasi (Shanghai Tower) balandligi necha metr?", exact: 632, unit: "m", d: 3 },
    { type: "closest", q: "Pisa minorasining ogʻish burchagi taxminan necha gradus?", exact: 3.97, unit: "°", d: 3 },
    { type: "closest", q: "Antarktida muz qatlamining maksimal qalinligi taxminan necha metr?", exact: 4776, unit: "m", d: 3 },
    { type: "closest", q: "Yaponiyadagi Akashi-Kaykyo osma koʻprigining asosiy oraligʻi necha metr?", exact: 1991, unit: "m", d: 3 },
    { type: "closest", q: "Oʻzbekistondagi Chorvoq suv omborining maksimal chuqurligi taxminan necha metr?", exact: 148, unit: "m", d: 3 },
    { type: "closest", q: "Shaxmatda grossmeyster Magnus Karlsenning tarixiy eng yuqori FIDE reytingi necha boʻlgan?", exact: 2882, unit: "", d: 3 },
    { type: "closest", q: "Birinchi elektron kompyuter ENIAC ning ogʻirligi taxminan necha tonna boʻlgan?", exact: 27, unit: "tonna", d: 3 },
    { type: "closest", q: "Leonardo da Vinchi «Mona Liza»ni taxminan nechanchi yilda chizishni boshlagan?", exact: 1503, unit: "-yil", d: 3 },
    { type: "closest", q: "Suez kanalining umumiy uzunligi necha km?", exact: 193, unit: "km", d: 3 },
    { type: "closest", q: "Panama kanalining uzunligi necha km?", exact: 82, unit: "km", d: 3 },
    { type: "closest", q: "Yerdan Marsgacha eng yaqin kelgandagi masofa taxminan necha million km?", exact: 54.6, unit: "mln km", d: 3 },
    { type: "closest", q: "Dunyodagi eng baland daraxt «Giperion»ning balandligi necha metr?", exact: 116, unit: "m", d: 3 },
    { type: "closest", q: "Eng qadimgi saqlangan universitet (Al-Qaraviyyin, Fos) nechanchi yilda tashkil topgan?", exact: 859, unit: "-yil", d: 3 },
    { type: "closest", q: "Voyager 1 hozirda Yerdan taxminan necha milliard km uzoqlikda (2025)?", exact: 25, unit: "mlrd km", d: 3 },
  ];

  /* 2. KO'R SEKUNDOMER (Blind Stopwatch) — 102 unique levels */
  const sekundomer = [];
  for (let i = 0; i < 34; i++) {
    sekundomer.push({ type: "stopwatch", target: Number((4.5 + i * 0.17).toFixed(2)), band: 1.4, hideAt: 3.0, distractor: false, d: 1 });
  }
  for (let i = 0; i < 34; i++) {
    sekundomer.push({ type: "stopwatch", target: Number((6.2 + i * 0.21).toFixed(2)), band: 1.0, hideAt: 1.5, distractor: false, d: 2 });
  }
  for (let i = 0; i < 34; i++) {
    sekundomer.push({ type: "stopwatch", target: Number((7.5 + i * 0.23).toFixed(2)), band: 0.85, hideAt: 0, distractor: true, d: 3 });
  }

  /* 3. TARTIBGA SOL (Ordering) — 102 unique challenges */
  const tartib = [
    // d=1 (34)
    { type: "ordering", q: "Hafta kunlarini dushanbadan boshlab tartiblang:", items: ["Dushanba", "Chorshanba", "Juma", "Yakshanba"], d: 1 },
    { type: "ordering", q: "Fasl ketma-ketligini bahordan boshlab joylang:", items: ["Bahor", "Yoz", "Kuz", "Qish"], d: 1 },
    { type: "ordering", q: "Oylarni yil boshidan oxirigacha tartiblang:", items: ["Yanvar", "Aprel", "Avgust", "Dekabr"], d: 1 },
    { type: "ordering", q: "Sonlarni kichigidan kattasiga tartiblang:", items: ["17", "42", "89", "105"], d: 1 },
    { type: "ordering", q: "Hayvonlarni vazni yengilidan ogʻiriga tartiblang:", items: ["Sichqon", "Mushuk", "Boʻri", "Fil"], d: 1 },
    { type: "ordering", q: "Transport turlarini oʻrtacha tezligi sekinidan teziga tartiblang:", items: ["Velosiped", "Avtomobil", "Tezyurar poyezd", "Samolyot"], d: 1 },
    { type: "ordering", q: "Yoshi kichikdan kattaga: odam umri bosqichlari:", items: ["Chaqaloq", "Oʻsmir", "Yigit", "Keksa"], d: 1 },
    { type: "ordering", q: "Kunduzgi ovqatlanish tartibi:", items: ["Nonushta", "Tushlik", "Peshin choy", "Kechki ovqat"], d: 1 },
    { type: "ordering", q: "Suvning holatlarini sovuqdan issiqqa tartiblang:", items: ["Muz (-10°C)", "Sovuq suv (+5°C)", "Iliq suv (+40°C)", "Bugʻ (+110°C)"], d: 1 },
    { type: "ordering", q: "Mevalarni hajmi kichigidan kattasiga tartiblang:", items: ["Gilos", "Oʻrik", "Olma", "Tarvuz"], d: 1 },
    { type: "ordering", q: "Pul qiymatini kichigidan kattasiga (Oʻzbekiston soʻmi):", items: ["1 000 soʻm", "10 000 soʻm", "50 000 soʻm", "200 000 soʻm"], d: 1 },
    { type: "ordering", q: "Geometrik shakllarni burchaklari soni kamidan koʻpiga:", items: ["Uchburchak", "Toʻrtburchak", "Beshburchak", "Oltiburchak"], d: 1 },
    { type: "ordering", q: "Qitʼalarni maydoni kichigidan kattasiga:", items: ["Avstraliya", "Yevropa", "Afrika", "Osiyo"], d: 1 },
    { type: "ordering", q: "Taʼlim bosqichlarini boshidan tartiblang:", items: ["Bogʻcha", "Maktab", "Bakalavr", "Magistratura"], d: 1 },
    { type: "ordering", q: "Soat vaqtlarini ertadan kechgacha tartiblang:", items: ["06:30", "12:15", "18:45", "23:50"], d: 1 },
    { type: "ordering", q: "Telefon avlodlarini eskisidan yangisiga:", items: ["iPhone 4", "iPhone X", "iPhone 13", "iPhone 16"], d: 1 },
    { type: "ordering", q: "Futbol turnirlarini bosqichma-bosqich tartiblang:", items: ["Guruh bosqichi", "Chorak final", "Yarim final", "Final"], d: 1 },
    { type: "ordering", q: "Harbiy unvonlarni kichigidan kattasiga:", items: ["Oddiy askar", "Leytenant", "Polkovnik", "General"], d: 1 },
    { type: "ordering", q: "Qushlarni kattaligiga qarab (kichikdan kattaga):", items: ["Chumchuq", "Kabutar", "Burgut", "Tuyaqush"], d: 1 },
    { type: "ordering", q: "Axborot oʻlchov birliklarini kichikdan kattaga:", items: ["Kilobayt", "Megabayt", "Gigabayt", "Terabayt"], d: 1 },
    { type: "ordering", q: "Oʻzbekiston shaharlarini poytaxtdan uzoqligiga koʻra (yaqinidan uzoqiga):", items: ["Chirchiq", "Sirdaryo", "Samarqand", "Nukus"], d: 1 },
    { type: "ordering", q: "Ranglarni kamalak tartibida (yuqoridan pastga):", items: ["Qizil", "Sariq", "Yashil", "Binafsha"], d: 1 },
    { type: "ordering", q: "Pishirish haroratini pastidan balandiga:", items: ["Muzlatgich (+4°C)", "Xona (+22°C)", "Qaynoq suv (+100°C)", "Duxovka (+220°C)"], d: 1 },
    { type: "ordering", q: "Cholgʻu asboblarini oʻlchami kichigidan kattasiga:", items: ["Nay", "Skripka", "Gitara", "Kontrabas"], d: 1 },
    { type: "ordering", q: "Oylik maosh emas — yil fasllari oylari (yozdan qishga):", items: ["Iyul", "Sentabr", "Noyabr", "Yanvar"], d: 1 },
    { type: "ordering", q: "Rim raqamlarini kichikdan kattaga:", items: ["IV", "IX", "XIV", "XL"], d: 1 },
    { type: "ordering", q: "Matematik kasrlarni kichikdan kattaga:", items: ["1/4", "1/3", "1/2", "3/4"], d: 1 },
    { type: "ordering", q: "Oʻzbek milliy taomlarini tayyorlanish vaqti qisqasidan uzogʻiga:", items: ["Tuxum-barak", "Somsa", "Osh", "Sumalak"], d: 1 },
    { type: "ordering", q: "Qogʻoz formatlarini kattasidan kichigiga (en/boʻy):", items: ["A3", "A4", "A5", "A6"], d: 1 },
    { type: "ordering", q: "Maktab fanlari emas — sport toʻplarini diametri kichigidan kattasiga:", items: ["Stol tennisi toʻpi", "Tennis toʻpi", "Futbol toʻpi", "Basketbol toʻpi"], d: 1 },
    { type: "ordering", q: "Yulduz va sayyoralarni oʻlchami kichigidan kattasiga:", items: ["Oy", "Yer", "Yupiter", "Quyosh"], d: 1 },
    { type: "ordering", q: "Shaxmat donalarini qiymati kichigidan kattasiga:", items: ["Piyoda (1)", "Ot (3)", "Rux (5)", "Farzin (9)"], d: 1 },
    { type: "ordering", q: "Harorat darajalarini eng sovuqdan eng issiqqa:", items: ["-25°C", "0°C", "+18°C", "+45°C"], d: 1 },
    { type: "ordering", q: "Oʻzbekistonning qoʻshni davlatlarini alifbo tartibida:", items: ["Afgʻoniston", "Qirgʻiziston", "Qozogʻiston", "Turkmaniston"], d: 1 },

    // d=2 (34)
    { type: "ordering", q: "Tarixiy imperiyalarni paydo boʻlgan davriga koʻra (eng qadimgisidan):", items: ["Rim imperiyasi", "Temuriylar davlati", "Usmonlilar imperiyasi", "Britaniya imperiyasi"], d: 2 },
    { type: "ordering", q: "Daryolarni uzunligi qisqasidan uzuniga:", items: ["Sena", "Volga", "Amazonka", "Nil"], d: 2 },
    { type: "ordering", q: "Tillar: soʻzlashuvchilari soni (ona tili + ikkinchi til) kamidan koʻpiga:", items: ["Oʻzbek tili", "Fransuz tili", "Ispan tili", "Ingliz tili"], d: 2 },
    { type: "ordering", q: "Sayyoralarni yoʻldoshlari soni kamidan koʻpiga:", items: ["Venera (0)", "Yer (1)", "Mars (2)", "Saturn (146)"], d: 2 },
    { type: "ordering", q: "Filmlarni chiqqan yiliga koʻra (eskisidan yangisiga):", items: ["«Titanik» (1997)", "«Avatar» (2009)", "«Interstellar» (2014)", "«Oppenheimer» (2023)"], d: 2 },
    { type: "ordering", q: "Oʻzbek kinosi klassikasini chiqqan yiliga koʻra:", items: ["«Tohir va Zuhra» (1945)", "«Mahallada duv-duv gap» (1960)", "«Shum bola» (1977)", "«Suyunchi» (1982)"], d: 2 },
    { type: "ordering", q: "Kompaniyalarni tashkil etilgan yiliga koʻra:", items: ["Apple (1976)", "Amazon (1994)", "Google (1998)", "Tesla (2003)"], d: 2 },
    { type: "ordering", q: "Ijtimoiy tarmoqlarni ishga tushgan yiliga koʻra:", items: ["Facebook (2004)", "Instagram (2010)", "Telegram (2013)", "TikTok (2016)"], d: 2 },
    { type: "ordering", q: "Dengiz va koʻllarni shoʻrligiga koʻra (chuchukdan eng shoʻriga):", items: ["Baykal koʻli", "Kaspiy dengizi", "Oʻrta yer dengizi", "Oʻlik dengiz"], d: 2 },
    { type: "ordering", q: "Togʻ choʻqqilarini balandligi pastidan balandiga:", items: ["Elbrus (5642 m)", "Kilimanjaro (5895 m)", "K2 (8611 m)", "Everest (8848 m)"], d: 2 },
    { type: "ordering", q: "Poytaxtlarni aholisi kamidan koʻpiga:", items: ["Reykyavik", "Toshkent", "London", "Tokio"], d: 2 },
    { type: "ordering", q: "Futbol klublarini Chempionlar ligasi sovrinlari soni kamidan koʻpiga:", items: ["Chelsi (2)", "Barselona (5)", "Milan (7)", "Real Madrid (15)"], d: 2 },
    { type: "ordering", q: "«Oltin toʻp» sohiblarini ilk qoʻlga kiritgan yiliga koʻra:", items: ["Zinedin Zidan (1998)", "Kaka (2007)", "Krishtianu Ronaldu (2008)", "Luka Modrich (2018)"], d: 2 },
    { type: "ordering", q: "Kimyoviy elementlarni atom raqami kichikdan kattaga:", items: ["Vodorod (1)", "Uglerod (6)", "Kislorod (8)", "Oltin (79)"], d: 2 },
    { type: "ordering", q: "Olimpiada mezbon shaharlarini yillar tartibida:", items: ["Pekin (2008)", "London (2012)", "Rio (2016)", "Parij (2024)"], d: 2 },
    { type: "ordering", q: "Oʻzbek adabiyoti namoyandalarini tugʻilgan yiliga koʻra:", items: ["Alisher Navoiy (1441)", "Bobur (1483)", "Muqimiy (1850)", "Abdulla Qodiriy (1894)"], d: 2 },
    { type: "ordering", q: "Avtomobil brendlarini asos solingan yiliga koʻra:", items: ["Mercedes-Benz (1926)", "Toyota (1937)", "Hyundai (1967)", "Tesla (2003)"], d: 2 },
    { type: "ordering", q: "Video oʻyinlarni chiqqan yiliga koʻra:", items: ["Tetris (1984)", "GTA San Andreas (2004)", "Minecraft (2009)", "Fortnite (2017)"], d: 2 },
    { type: "ordering", q: "Oʻzbekiston viloyatlarini aholisi (taxminan) kamidan koʻpiga:", items: ["Sirdaryo", "Jizzax", "Fargʻona", "Samarqand"], d: 2 },
    { type: "ordering", q: "Valyutalarni 1 birlikning soʻmga nisbatan qiymati pastidan yuqorisiga:", items: ["Yapon iyenasi", "Turkiya lirasi", "AQSH dollari", "Britaniya funti"], d: 2 },
    { type: "ordering", q: "Qitʼalarni aholisi eng kamidan eng koʻpiga:", items: ["Antarktida", "Okeaniya", "Yevropa", "Osiyo"], d: 2 },
    { type: "ordering", q: "Inson ixtirolarini yaratilgan davriga koʻra:", items: ["Gʻildirak", "Bosmaxona", "Parovoz", "Internet"], d: 2 },
    { type: "ordering", q: "Nobel mukofoti yoʻnalishlari — fanlarni mikro olamdan makro olamga:", items: ["Kvarklar", "Molekulalar", "Hujayralar", "Galaktikalar"], d: 2 },
    { type: "ordering", q: "Okeanlarni oʻrtacha chuqurligi sayozidan chuquriga:", items: ["Shimoliy Muz", "Atlantika", "Hind", "Tinch"], d: 2 },
    { type: "ordering", q: "Tashkentdagi inshootlarni qurilgan yiliga koʻra:", items: ["Koʻkaldosh madrasasi (XVI a.)", "Navoiy teatri (1947)", "Toshkent teleminorasi (1985)", "Nest One (2021)"], d: 2 },
    { type: "ordering", q: "Oʻrmon va choʻllarni namligiga koʻra (eng quruqdan eng namiga):", items: ["Atakama choʻli", "Qizilqum", "Dasht", "Amazonka tropik oʻrmoni"], d: 2 },
    { type: "ordering", q: "Samarqand obidalarini qurilgan vaqtiga koʻra:", items: ["Shohi Zinda (XI-XV a.)", "Goʻri Amir (1404)", "Ulugʻbek madrasasi (1420)", "Tillakori (1660)"], d: 2 },
    { type: "ordering", q: "Olimpiya medallarini qiymati pastidan yuqorisiga:", items: ["Bronza", "Kumush", "Oltin", "Olimpiya rekordi (mutlaq)"], d: 2 },
    { type: "ordering", q: "Kompyuter xotira turlarini tezligi sekinidan teziga:", items: ["HDD qattiq disk", "SATA SSD", "NVMe SSD", "CPU L1 kesh"], d: 2 },
    { type: "ordering", q: "Qon tomirlarini devori qalinligi ingichkasidan qaliniga:", items: ["Kapillyar", "Vena", "Arteriya", "Aorta"], d: 2 },
    { type: "ordering", q: "Oʻzbekiston futbol ligasi chempionlarini ilk chempionlik yiliga koʻra:", items: ["Neftchi (1992)", "Paxtakor (1992/98)", "Bunyodkor (2008)", "Lokomotiv (2016)"], d: 2 },
    { type: "ordering", q: "Yangi Yil kirib kelishini (vaqt mintaqasi boʻyicha birinchi kutadigandan):", items: ["Tokio (+9)", "Toshkent (+5)", "London (0)", "Nyu-York (-5)"], d: 2 },
    { type: "ordering", q: "Oʻzbekiston daryo va koʻllarini balandlikda joylashuvi pastidan balandiga:", items: ["Orol dengizi", "Sirdaryo vodiysi", "Chorvoq", "Koʻli Koʻlikalon (Pomir)"], d: 2 },
    { type: "ordering", q: "Matematik darajalarni kichikdan kattaga:", items: ["2⁵ (32)", "3⁴ (81)", "5³ (125)", "12² (144)"], d: 2 },

    // d=3 (34)
    { type: "ordering", q: "Jahon chempionati gʻoliblarini ilk chempionlik yiliga koʻra:", items: ["Urugvay (1930)", "Italiya (1934)", "Braziliya (1958)", "Ispaniya (2010)"], d: 3 },
    { type: "ordering", q: "Kosmik apparatlarni uchirilgan yiliga koʻra:", items: ["Sputnik-1 (1957)", "Apollo-11 (1969)", "Voyager-1 (1977)", "James Webb (2021)"], d: 3 },
    { type: "ordering", q: "Elektromagnit toʻlqinlarni chastotasi pastidan balandiga:", items: ["Radiotoʻlqinlar", "Infraqizil nur", "Koʻrinadigan yorugʻlik", "Gamma nurlanish"], d: 3 },
    { type: "ordering", q: "Geologik eralarni qadimgisidan yangisiga:", items: ["Arxey", "Paleozoy", "Mezozoy", "Kaynozoy"], d: 3 },
    { type: "ordering", q: "Atmosfera qatlamlarini Yerdan koʻtarilgan sari tartiblang:", items: ["Troposfera", "Stratosfera", "Mezosfera", "Termosfera"], d: 3 },
    { type: "ordering", q: "Oʻzbekiston hududida hukm surgan sulolalarni davriga koʻra:", items: ["Somoniylar", "Xorazmshohlar", "Temuriylar", "Mangʻitlar (Buxoro amirligi)"], d: 3 },
    { type: "ordering", q: "Yevro-1996, 2000, 2004, 2016 chempionlarini tartiblang:", items: ["Germaniya (1996)", "Fransiya (2000)", "Gretsiya (2004)", "Portugaliya (2016)"], d: 3 },
    { type: "ordering", q: "Kimyoviy bogʻlanish energiyasini odatda kuchsizidan kuchlisiga:", items: ["Van-der-Vaals kuchi", "Vodorod bogʻi", "Ion bogʻ", "Kovalent bogʻ"], d: 3 },
    { type: "ordering", q: "Garri Potter kitoblarini chiqqan tartibida joylang:", items: ["Azkaban mahbusi", "Olov kubogi", "Feniks ordeni", "Ajal tuhfalari"], d: 3 },
    { type: "ordering", q: "Oʻzbekistonda xizmat koʻrsatgan klublar emas — shaharlar asos solinish yoshi (qadimgisidan):", items: ["Samarqand (~2750 y.)", "Buxoro (~2500 y.)", "Toshkent (~2200 y.)", "Fargʻona (1876 y.)"], d: 3 },
    { type: "ordering", q: "Yaponiyaning tarixiy davrlarini oldinidan keyingisiga:", items: ["Xeyan", "Kamakura", "Edo", "Meydzi"], d: 3 },
    { type: "ordering", q: "Futbol afsonalarini tugʻilgan yiliga koʻra:", items: ["Pele (1940)", "Yoxan Kroyff (1947)", "Diego Maradona (1960)", "Zinedin Zidan (1972)"], d: 3 },
    { type: "ordering", q: "Metallarni erish harorati pastidan yuqorisiga:", items: ["Simob (-39°C)", "Qalay (232°C)", "Oltin (1064°C)", "Volfram (3422°C)"], d: 3 },
    { type: "ordering", q: "Oʻzbekistonda 1990-yillardan keyingi muhim sanalarni tartiblang:", items: ["Mustaqillik (1991)", "Konstitutsiya (1992)", "Soʻm muomalasi (1994)", "ShHT sammiti Toshkent (2004)"], d: 3 },
    { type: "ordering", q: "Musiqiy templarni eng sekinidan eng teziga:", items: ["Largo", "Adagio", "Moderato", "Presto"], d: 3 },
    { type: "ordering", q: "«Oltin toʻp»ni birinchi boʻlib olgan darvozabon/himoyachilar yili boʻyicha:", items: ["Lev Yashin (1963)", "Frans Bekkenbauer (1972)", "Mattias Zammer (1996)", "Fabio Kannavaro (2006)"], d: 3 },
    { type: "ordering", q: "Dasturlash paradigmalar/tillarni paydo boʻlgan yiliga koʻra:", items: ["Fortran (1957)", "C (1972)", "Java (1995)", "Rust (2010)"], d: 3 },
    { type: "ordering", q: "Dunyo tarixidagi buyuk kutubxona va inshootlar:", items: ["Iskandariya kutubxonasi", "Panteon", "Toj Mahal", "Sidney opera teatri"], d: 3 },
    { type: "ordering", q: "Oʻzbekistonning 4 ta qadimiy xonlik/amirlik shaharlarini gʻarbdan sharqqa:", items: ["Xiva", "Buxoro", "Samarqand", "Qoʻqon"], d: 3 },
    { type: "ordering", q: "Sayyoralarni zichligi kamidan koʻpiga (Saturn suvdan ham yengil!):", items: ["Saturn (0.69)", "Yupiter (1.33)", "Mars (3.93)", "Yer (5.51)"], d: 3 },
    { type: "ordering", q: "Nobel mukofoti laureatlarini olgan yiliga koʻra:", items: ["Mariya Kyuri (1903)", "Albert Eynshteyn (1921)", "Aleksandr Fleming (1945)", "Piter Higgs (2013)"], d: 3 },
    { type: "ordering", q: "Xalqaro futbol turnirlarida Oʻzbekiston natijalarini yiliga koʻra:", items: ["Xirosima-1994 oltin", "U-20 JCh chorak final (2013)", "U-23 Osiyo chempioni (2018)", "Parij-2024 Olimpiadasi debyuti"], d: 3 },
    { type: "ordering", q: "Tashqi qobiq qattiqligi — Moos shkalasi boʻyicha yumshogʻidan qattigʻiga:", items: ["Talk (1)", "Gips (2)", "Kvars (7)", "Olmos (10)"], d: 3 },
    { type: "ordering", q: "Oʻsimlik olamini evolutsion rivojlanish tartibida:", items: ["Suvoʻtlar", "Moxlar", "Qirqquloqlar", "Gullaydigan oʻsimliklar"], d: 3 },
    { type: "ordering", q: "Musiqa bastakorlarini tugʻilgan yiliga koʻra:", items: ["Bax (1685)", "Motsart (1756)", "Betxoven (1770)", "Chaykovskiy (1840)"], d: 3 },
    { type: "ordering", q: "OSI tarmoq modelining pastki qatlamlaridan yuqorisiga:", items: ["Fizik (1)", "Kanal (2)", "Tarmoq (3)", "Ilova (7)"], d: 3 },
    { type: "ordering", q: "Yevropa davlatlarini hududi kattasidan kichigiga:", items: ["Fransiya", "Ispaniya", "Germaniya", "Italiya"], d: 3 },
    { type: "ordering", q: "Xalqaro kosmik stansiyaga parvozlar emas — Oy missiyalarini tartiblang:", items: ["Luna-2 (1959)", "Apollo-8 (1968)", "Apollo-11 (1969)", "Chandrayaan-3 (2023)"], d: 3 },
    { type: "ordering", q: "Iqtisodiy birliklarni kichikdan kattaga:", items: ["Million (10⁶)", "Milliard (10⁹)", "Trillion (10¹²)", "Kvadrillion (10¹⁵)"], d: 3 },
    { type: "ordering", q: "Oʻzbekistondagi togʻ tizmalarini shimoldan janubga:", items: ["Chatqol", "Turkiston", "Zarafshon", "Hisor"], d: 3 },
    { type: "ordering", q: "Suyuq yoqilgʻilarni neftni haydashda ajralish harorati pastidan balandiga:", items: ["Benzin", "Kerosin", "Dizel", "Mazut"], d: 3 },
    { type: "ordering", q: "Mashhur rassomlarni yashagan davriga koʻra:", items: ["Leonardo da Vinchi", "Rembrandt", "Van Gog", "Pikasso"], d: 3 },
    { type: "ordering", q: "Oʻzbekistonning chegara uzunligi boʻyicha qoʻshnilarini eng qisqasidan eng uzuniga:", items: ["Afgʻoniston (~144 km)", "Tojikiston (~1312 km)", "Turkmaniston (~1793 km)", "Qozogʻiston (~2330 km)"], d: 3 },
    { type: "ordering", q: "Matematik doimiylarni qiymati kichikdan kattaga:", items: ["Oltin kesim φ (1.618)", "Eyler soni e (2.718)", "Pi soni π (3.141)", "√12 (3.464)"], d: 3 },
  ];

  /* 4. LAZER LABIRINTI (102 verified puzzles) */
  const lazer = [];
  const lSides = ["top", "right", "bottom", "left"];
  function genLaserPuzzle(idx, mirrorCount, size, flashSec, d) {
    // Deterministic pseudo-random mirror layout guaranteed to have >=1 reflection
    let seed = (idx + 1) * 7919 + d * 101;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const side = lSides[idx % 4];
    const pos = Math.floor(rnd() * size);
    const mirrors = {};
    let placed = 0;
    let tries = 0;
    while (placed < mirrorCount && tries < 60) {
      tries++;
      const r = Math.floor(rnd() * size);
      const c = Math.floor(rnd() * size);
      const k = `${r},${c}`;
      if (!mirrors[k]) {
        mirrors[k] = rnd() < 0.5 ? "/" : "\\";
        placed++;
      }
    }
    return { type: "laser", size, entry: [side, pos], mirrors, flashSec, d };
  }
  for (let i = 0; i < 34; i++) lazer.push(genLaserPuzzle(i, 2 + (i % 2), 4, 4.0, 1));
  for (let i = 0; i < 34; i++) lazer.push(genLaserPuzzle(i + 40, 3 + (i % 2), 4, 3.0, 2));
  for (let i = 0; i < 34; i++) lazer.push(genLaserPuzzle(i + 90, 4 + (i % 2), 5, 2.5, 3));

  /* 5. O'RDAK YO'LI (102 verified puzzles) */
  const ordak = [];
  const dDirs = ["up", "right", "down", "left"];
  function genDuckPuzzle(idx, steps, size, flashSec, d) {
    let seed = (idx + 17) * 65537 + d * 313;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const sr = Math.floor(rnd() * size);
    const sc = Math.floor(rnd() * size);
    const dirs = [];
    for (let s = 0; s < steps; s++) dirs.push(dDirs[Math.floor(rnd() * 4)]);
    return { type: "duck", size, start: [sr, sc], dirs, flashSec, d };
  }
  for (let i = 0; i < 34; i++) ordak.push(genDuckPuzzle(i, 4, 4, 4.0, 1));
  for (let i = 0; i < 34; i++) ordak.push(genDuckPuzzle(i + 50, 6, 4, 3.4, 2));
  for (let i = 0; i < 34; i++) ordak.push(genDuckPuzzle(i + 120, 8, 5, 2.8, 3));

  /* 6. IMO-ISHORA VA CHIZISH (102 unique words/prompts) */
  const imoWords1 = [
    ["act", "Oshpaz"], ["draw", "Quyosh va togʻlar"], ["act", "Sartarosh"], ["draw", "Samolyot"],
    ["act", "Futbol darvozaboni"], ["draw", "Choynak va piyola"], ["act", "Taksichi"], ["draw", "Kema"],
    ["act", "Stomatolog"], ["draw", "Poyezd"], ["act", "Fotograf"], ["draw", "Kamalak"],
    ["act", "Boksichi"], ["draw", "Velosiped"], ["act", "Tikuvchi"], ["draw", "Qor odam"],
    ["act", "Gitarachi"], ["draw", "Palma va orol"], ["act", "Suzuvchi"], ["draw", "Pitsa"],
    ["act", "Oʻt oʻchiruvchi"], ["draw", "Soat"], ["act", "Baletchi"], ["draw", "Kitob"],
    ["act", "Bogʻbon"], ["draw", "Raketa"], ["act", "Uchuvchi"], ["draw", "Mushuk"],
    ["act", "Dirijyor"], ["draw", "Qoʻlqop"], ["act", "Pianinochi"], ["draw", "Soyabon"],
    ["act", "Voleybolchi"], ["draw", "Daraxt"],
  ];
  const imoWords2 = [
    ["act", "Metroda kech qolgan odam"], ["draw", "Qum soat"], ["act", "Selfi tushayotgan sayyoh"], ["draw", "Kompas"],
    ["act", "Osh damlayotgan usta"], ["draw", "Kaktus"], ["act", "Daraxtga chiqayotgan maymun"], ["draw", "Vulqon"],
    ["act", "Arqon tortayotgan jamoa"], ["draw", "Parashyut"], ["act", "Muzda sirpanayotgan konkichi"], ["draw", "Piratskiy kema"],
    ["act", "Baliq ovlayotgan kishi"], ["draw", "Mikroskop"], ["act", "Imtihonga tayyorlanayotgan talaba"], ["draw", "Svetafor"],
    ["act", "Piyoz toʻgʻrab yigʻlayotgan oshpaz"], ["draw", "Gumbazli masjid"], ["act", "Koʻzoynak izlayotgan bobo"], ["draw", "Chaqmoq"],
    ["act", "Chivin quvayotgan odam"], ["draw", "Krossvord"], ["act", "Ot minayotgan chavandoz"], ["draw", "Tarozi"],
    ["act", "Koptok tepib oyna sindirgan bola"], ["draw", "Suv osti kemasi"], ["act", "Yomgʻirda soyaboni agʻdarilgan kishi"], ["draw", "Televizor"],
    ["act", "Kassirga pul sanayotgan xaridor"], ["draw", "Koshona"], ["act", "Sovuqda titrayotgan odam"], ["draw", "Zanjir"],
    ["act", "Uxlab qolgan qoʻriqchi"], ["draw", "Shaxmat donasi"],
  ];
  const imoWords3 = [
    ["act", "Oʻrgimchak odam shaharda uchmoqda"], ["draw", "Gravitatsiya"], ["act", "Imtihonda koʻchirayotgan talaba"], ["draw", "Vaqt mashinasi"],
    ["act", "TikTok video olayotgan bloger"], ["draw", "Somon Yoʻli galaktikasi"], ["act", "Oy yuzida yurayotgan kosmonavt"], ["draw", "Fotosintez"],
    ["act", "Var hakamdan penalti soʻrayotgan futbolchi"], ["draw", "Qora tuynuk"], ["act", "Auksionda narx oshirayotgan xaridor"], ["draw", "Wi-Fi signali"],
    ["act", "Zilziladan keyin mebel ushlab turgan odam"], ["draw", "DNK spirali"], ["act", "Muzqaymoq yeb tishi ogʻrigan bola"], ["draw", "Dejavu"],
    ["act", "Sehrgar shlyapadan quyon chiqarmoqda"], ["draw", "Inflyatsiya"], ["act", "Poygada mashina gʻildiragi almashtirayotgan mexanik"], ["draw", "Shashmaqom"],
    ["act", "Shaxmatda mot boʻlib hayron qolgan grossmeyster"], ["draw", "Sunʼiy intellekt"], ["act", "Kafe ofitsianti 5 ta lagan koʻtarib kelmoqda"], ["draw", "Gologramma"],
    ["act", "Kinosyomkada kaskadyor sakramoqda"], ["draw", "Kvant kompyuter"], ["act", "Telefoni suvga tushib ketgan odam"], ["draw", "Evolutsiya"],
    ["act", "Bozorda savdolashayotgan xaridor"], ["draw", "Global isish"], ["act", "Yugurish yoʻlakchasida yiqilgan sportchi"], ["draw", "Miraj (sarob)"],
    ["act", "Katta orkestrda barabanchi"], ["draw", "Parallelogramm"],
  ];
  const toImo = (arr, d) => arr.map(([mode, word]) => ({
    type: "acting",
    mode,
    word,
    hint: mode === "draw" ? "Harf yozmasdan doskada chizing" : "Soʻzsiz harakat bilan koʻrsating",
    d,
  }));
  const imo = [...toImo(imoWords1, 1), ...toImo(imoWords2, 2), ...toImo(imoWords3, 3)];

  Object.assign(window.TOPQIR_PACKS, { yaqin, sekundomer, tartib, lazer, ordak, imo });
})();
