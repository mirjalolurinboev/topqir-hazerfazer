/* Expanded Uzbek categories + 6 HazerFazer interactive categories + Flag/Logo visual questions */

const EXTRA_KATEGORIYALAR = [
  /* ---------- 1. BAYROQLAR (SVG Visual Flags) ---------- */
  {
    id: "bayroq",
    nom: "Bayroqlar",
    belgi: "🏳️",
    isNew: true,
    s200: [
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Oʻzbekiston", flag: "uz" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Turkiya", flag: "tr" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Yaponiya", flag: "jp" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Braziliya", flag: "br" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Fransiya", flag: "fr" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Italiya", flag: "it" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Germaniya", flag: "de" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "AQSH", flag: "us" },
    ],
    s400: [
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Janubiy Koreya", flag: "kr" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Kanada", flag: "ca" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Argentina", flag: "ar" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Shveysariya", flag: "ch" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Ispaniya", flag: "es" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Qozogʻiston", flag: "kz" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Saudiya Arabistoni", flag: "sa" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "BAA", flag: "ae" },
    ],
    s600: [
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Shvetsiya", flag: "se" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Norvegiya", flag: "no" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Gretsiya", flag: "gr" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Portugaliya", flag: "pt" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Meksika", flag: "mx" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Janubiy Afrika", flag: "za" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Nepal", flag: "np" },
      { q: "Bu qaysi davlatning bayrogʻi?", a: "Ozarbayjon", flag: "az" },
    ],
  },

  /* ---------- 2. POYTAXTLAR ---------- */
  {
    id: "poytaxt",
    nom: "Poytaxtlar",
    belgi: "🏛️",
    s200: [
      ["Turkiyaning poytaxti qaysi shahar?", "Anqara (Istanbul emas)"],
      ["Yaponiyaning poytaxti qaysi shahar?", "Tokio"],
      ["Fransiyaning poytaxti qaysi shahar?", "Parij"],
      ["Italiyaning poytaxti qaysi shahar?", "Rim"],
      ["Qozogʻistonning poytaxti qaysi shahar?", "Ostona"],
      ["Misrning poytaxti qaysi shahar?", "Qohira"],
    ],
    s400: [
      ["Avstraliyaning poytaxti qaysi shahar?", "Kanberra (Sidney emas)"],
      ["Kanadaning poytaxti qaysi shahar?", "Ottava"],
      ["Braziliyaning poytaxti qaysi shahar?", "Braziliya"],
      ["Shveysariyaning amaldagi poytaxti qaysi shahar?", "Bern"],
      ["Janubiy Koreyaning poytaxti qaysi shahar?", "Seul"],
      ["Marokashning poytaxti qaysi shahar?", "Rabot (Kasablanka emas)"],
    ],
    s600: [
      ["Yangi Zelandiyaning poytaxti qaysi shahar?", "Vellington"],
      ["Shri-Lankaning maʼmuriy poytaxti qaysi shahar?", "Sri-Jayavardenepura-Kotte"],
      ["Boliviyaning konstitutsiyaviy poytaxti qaysi shahar?", "Sukre (hukumat qarorgohi La-Pas)"],
      ["Myanmaning poytaxti qaysi shahar?", "Neypido"],
      ["Kot-dʼIvuarning rasmiy poytaxti qaysi shahar?", "Yamusukro"],
      ["Nigeriyaning poytaxti qaysi shahar?", "Abuja (Lagos emas)"],
    ],
  },

  /* ---------- 3. SUPERQAHRAMONLAR ---------- */
  {
    id: "superqahramon",
    nom: "Superqahramonlar",
    belgi: "⚡",
    isNew: true,
    s200: [
      ["Oʻrgimchak odamning haqiqiy ismi nima?", "Piter Parker"],
      ["Temir odam kostyumini yaratgan milliarder kim?", "Toni Stark"],
      ["Betmen qaysi shaharni himoya qiladi?", "Gotem"],
      ["Supermenning zaif tomoni boʻlgan tosh nomi nima?", "Kriptonit"],
      ["Kapitan Amerikaning qalqoni qaysi metalldan yasalgan?", "Vibranium"],
      ["Yashil devga aylanuvchi olim kim?", "Bryus Benner (Xalk)"],
    ],
    s400: [
      ["Torning bolgʻasi nima deb ataladi?", "Myolnir"],
      ["Qora Pantera qaysi xayoliy davlatning qiroli?", "Vakanda"],
      ["Tanos qoʻlqopida nechta Cheksizlik toshi bor?", "6 ta"],
      ["Fleshning haqiqiy ismi (eng mashhur versiyasi) kim?", "Barri Allen"],
      ["Doktor Strenj avval qaysi kasbda ishlagan?", "Neyroxirurg"],
      ["Akvamenning asl ismi nima?", "Artur Karri"],
    ],
    s600: [
      ["Sten Li va Stiv Ditko Oʻrgimchak odamni ilk bor nechanchi yilda chiqargan?", "1962-yilda"],
      ["X-Men jamoasining asoschisi professor kim?", "Charlz Ksaver (Professor X)"],
      ["Marvel olamida adamantium skeletga ega qahramon kim?", "Rosomaxa (Wolverine)"],
      ["Daredevil (Jasur) qahramonining haqiqiy ismi va kasbi nima?", "Mett Merdok, advokat"],
      ["DC komikslaridagi Joker qaysi kimyoviy moddalar zavodida oʻzgargan?", "Ace Chemicals"],
      ["«Qasoskorlar: Final» filmida Toni Starkning soʻnggi mashhur gapi nima?", "«Men — Temir odamman» (I am Iron Man)"],
    ],
  },

  /* ---------- 4. TAXTLAR OʻYINI (GAME OF THRONES) ---------- */
  {
    id: "taxtlar",
    nom: "Taxtlar oʻyini",
    belgi: "👑",
    s200: [
      ["«Taxtlar oʻyini» serialining asosiy nomi inglizcha qanday?", "Game of Thrones", ["House of the Dragon", "Lord of the Rings", "Vikings"], 1],
      ["Starklar xonadoni boshqargan shimoldagi asosiy qalʼa qanday ataladi?", "Vinterfell (Winterfell)", ["Kasterli Qoyasi", "Ejdarho Tosh", "Qirollik Bandargohi"], 1],
      ["Deyeneris Targaryenning nechta ajdahosi bor edi?", "3 ta", ["1 ta", "2 ta", "5 ta"], 1],
      ["Lannisterlar xonadonining norasmiy mashhur iborasi qanday?", "«Lannister doim qarzini toʻlaydi»", ["«Qish kelmoqda»", "«Olov va qon»", "«Oʻlgan narsa oʻlmaydi»"], 1],
      ["Tungi Qoʻriqchilar (Night's Watch) aʼzolari qaysi rangda kiyinadilar?", "Qora rangda", ["Oq rangda", "Qizil rangda", "Yashil rangda"], 1],
      ["Shimolni Yovvoyilar va Oq Yuruvchilardan toʻsib turuvchi ulkan muz inshoot nima?", "Devor (The Wall)", ["Qora Daryo", "Temir Taxt", "Egizaklar koʻprigi"], 1],
    ],
    s400: [
      ["Deyeneris Targaryenning asosiy va eng katta qora ajdahosi ismi nima?", "Drogon", ["Reygal", "Vizerion", "Balerion"], 2],
      ["Starklarning gerbida qaysi jonivor tasvirlangan?", "Kulrang ulkan boʻri (Direwolf)", ["Oltin sher", "Uch boshli ajdaho", "Tojli kiyik"], 2],
      ["Tirion Lannister boshidan oʻtkazgan mashhur «Qora suv jangi» (Battle of the Blackwater) qaysi poytaxt yaqinida boʻlgan?", "Qirollik Bandargohida (King's Landing)", ["Vinterfellda", "Braavosda", "Mierinda"], 2],
      ["«Valar Morghulis» iborasining maʼnosi nima?", "«Barcha insonlar oʻlimlidir»", ["«Barcha insonlar xizmat qilishi shart»", "«Qish kelmoqda»", "«Olov bilan qon»"], 2],
      ["Jon Snouga Lord-komandir Jeor Mormont sovgʻa qilgan Valiriya poʻlatidan yasalgan qilich nomi nima?", "Uzun Tirnoq (Longclaw)", ["Muz (Ice)", "Igna (Needle)", "Olovli Qilich"], 2],
      ["Yuzsizlar (Faceless Men) ibodatxonasi — Qora va Oq uy qaysi erkin shaharda joylashgan?", "Braavosda", ["Pentosda", "Volantisda", "Kvartda"], 2],
    ],
    s600: [
      ["«Taxtlar oʻyini» asarlari turkumining asl kitob nomi nima?", "«Muz va Olov qoʻshigʻi» (A Song of Ice and Fire)", ["«Ajdarholar raqsi»", "«Yetti Qirollik qissasi»", "«Qish shamollari»"], 3],
      ["Targaryenlar gerbidagi uch boshli ajdaho qaysi rangda tasvirlanadi?", "Qora fonda qizil rangda", ["Oq fonda koʻk rangda", "Qizil fonda oltin rangda", "Koʻk fonda kumush rangda"], 3],
      ["Piter Beylish (Mizinets) ning shaxsiy gerbi qaysi qush edi?", "Masxaraqush (Mockingbird)", ["Qargʻa", "Lochin", "Burgut"], 3],
      ["Lannisterlarning oilaviy qilichi (Icedan eritib yasalgan ikki qilichdan kattasi) kimga berilgan?", "Joffri Barateonga («Gʻamlar qoʻshigʻi» / Widow's Wail)", ["Arya Starkka", "Sansa Starkka", "Tirion Lannisterga"], 3],
      ["Sakkizinchi faslda «Temir Taxt»ni eritib yuborgan ajdaho qaysi edi?", "Drogon", ["Reygal", "Vizerion", "Karakses"], 3],
      ["Serial yakunida Mustaqil Shimol Qirolichasi deb eʼlon qilingan qahramon kim?", "Sansa Stark", ["Arya Stark", "Deyeneris Targaryen", "Yara Greyjoy"], 3],
    ],
  },

  /* ---------- 5. VIDEO OʻYINLAR ---------- */
  {
    id: "oyinlar",
    nom: "Video oʻyinlar",
    belgi: "🎮",
    isNew: true,
    s200: [
      ["Bloklardan dunyo quriladigan eng mashhur oʻyin qaysi?", "Minecraft"],
      ["PUBG oʻyinida gʻolib chiqqanda ekranda nima yoziladi?", "Winner Winner Chicken Dinner!"],
      ["Mario kasbi boʻyicha kim?", "Santexnik (quvur ustasi)"],
      ["GTA V voqealari qaysi xayoliy shaharda boʻladi?", "Los-Santos"],
      ["Counter-Strike oʻyinida bombani zararsizlantirish uchun necha soniya ketadi (kit bilan)?", "5 soniya (kitsiz 10 soniya)"],
      ["FIFA seriyasi 2023-yildan boshlab qanday nomlandi?", "EA Sports FC"],
    ],
    s400: [
      ["Minecraftʼdagi yashil portlovchi mavjudot nomi nima?", "Kriper (Creeper)"],
      ["«The Witcher 3» bosh qahramonining ismi kim?", "Riviylik Geralt"],
      ["Red Dead Redemption 2 bosh qahramoni kim?", "Artur Morgan"],
      ["Dota 2 oʻyinida har bir jamoada nechta oʻyinchi boʻladi?", "5 tadan"],
      ["«God of War» qahramoni Kratosning oʻgʻlining ismi nima?", "Atrey"],
      ["Roblox platformasi qaysi yilda ommaga taqdim etilgan?", "2006-yilda"],
    ],
    s600: [
      ["Tarixdagi eng koʻp sotilgan video oʻyin qaysi (300 mln+ nusxa)?", "Minecraft"],
      ["«The Last of Us» oʻyinida zamburugʻ infeksiyasi nomi nima?", "Kordiseps"],
      ["PlayStation 2 konsoli nechanchi yilda chiqqan?", "2000-yilda"],
      ["«Elden Ring» oʻyinining dunyo mifologiyasini yaratishda qaysi yozuvchi qatnashgan?", "Jorj R. R. Martin"],
      ["Tetris oʻyinini 1984-yilda kim yaratgan?", "Aleksey Pajitnov"],
      ["CS2 da Mirage xaritasida B saytga olib boruvchi mashhur tor yoʻlak nima deyiladi?", "Apartments (Apps)"],
    ],
  },

  /* ---------- 6. ANIME ---------- */
  {
    id: "anime",
    nom: "Anime",
    belgi: "🌸",
    isNew: true,
    s200: [
      ["«Naruto» animesidagi bosh qahramonning orzusi nima?", "Xokage boʻlish"],
      ["«One Piece»dagi somon shlyapali qaroqchi kim?", "Monki D. Luffi"],
      ["«Oʻlim daftari»da (Death Note) kimning ismi yozilsa nima boʻladi?", "Oʻladi"],
      ["«Pokemon»dagi sariq elektr sichqonning ismi nima?", "Pikachu"],
      ["«Titanlar hujumi»dagi bosh qahramonning ismi kim?", "Eren Yeger"],
      ["«Dragon Ball»dagi bosh qahramon kim?", "Son Goku"],
    ],
    s400: [
      ["Naruto ichidagi toʻqqiz dumli tulkining ismi nima?", "Kurama"],
      ["«Demon Slayer»da Tanjiro Kamadoning singlisining ismi nima?", "Nezuko"],
      ["«Jujutsu Kaisen»da eng kuchli sehrgar oʻqituvchi kim?", "Satoru Gojo"],
      ["«Solo Leveling» bosh qahramonining ismi nima?", "Song Jin-Vu"],
      ["«Oʻlim daftari»dagi olma yaxshi koʻradigan shinigami kim?", "Ryuk"],
      ["Studio Ghibli asoschilaridan biri, «Ruhlar bilan olib ketilganlar» rejissyori kim?", "Xayao Miyazaki"],
    ],
    s600: [
      ["«One Piece»da Luffi yegan shayton mevasining asl nomi nima?", "Gomu Gomu no Mi (Hito Hito no Mi, Model: Nika)"],
      ["«Fullmetal Alchemist»da aka-uka Elriklar nimani buzgani uchun tanalarini yoʻqotishadi?", "Inson transmutatsiyasi taqiqini"],
      ["«Hunter × Hunter»dagi oʻrgimchaklar toʻdasi nima deb ataladi?", "Fantom truppasi (Geney Ryodan)"],
      ["«Attack on Titan»dagi Levi qaysi boʻlinma kapitani?", "Razvedka korpusi (Survey Corps)"],
      ["«Dr. Stone»da insoniyat necha ming yil toshga aylanib qoladi?", "Taxminan 3700 yil"],
      ["«Bleach»da Ichigo Kurosaki qilichining (Zanpakuto) nomi nima?", "Zangetsu"],
    ],
  },

  /* ---------- 7. MUSIQA ---------- */
  {
    id: "musiqa",
    nom: "Musiqa",
    belgi: "🎵",
    s200: [
      ["Oʻzbek milliy torli cholgʻu asbobi — uzun dastali ikki torli asbob nima?", "Dutor"],
      ["Pianinoda nechta oktava boʻladi (standart 88 klavishli)?", "7 ta toʻliq (va biroz qoʻshimcha)"],
      ["«Pop qiroli» unvoniga ega jahon yulduzi kim?", "Maykl Jekson"],
      ["Skripkada nechta tor bor?", "4 ta"],
      ["«Bohemian Rhapsody» qoʻshigʻini qaysi guruh kuylagan?", "Queen"],
      ["Oʻzbekistonda «Yalla» guruhi qaysi mashhur qoʻshigʻi bilan tanilgan?", "«Uchkuduk» (Uchquduq)"],
    ],
    s400: [
      ["Shashmaqom nechta maqomdan iborat?", "6 ta (Buzruk, Rost, Navo, Dugoh, Segoh, Iroq)"],
      ["Gitara standart sozlashda nechta torga ega?", "6 ta"],
      ["«Munojot» kuyini mashhur qilgan oʻzbek hofizi/bastakori kim?", "Toʻxtasin Jalilov / Komiljon Otaniyozov ijrolari"],
      ["Kar boʻlib qolgan holda 9-simfoniyani yozgan nemis bastakori kim?", "Lyudvig van Betxoven"],
      ["«Shape of You» qoʻshigʻi muallifi kim?", "Ed Shiran"],
      ["K-Pop yoʻnalishidagi «BTS» guruhida nechta aʼzo bor?", "7 ta"],
    ],
    s600: [
      ["«Toʻrt fasl» (The Four Seasons) asarini qaysi italyan bastakori yozgan?", "Antonio Vivaldi"],
      ["Musiqa notalarining nomlarini (do, re, mi...) kim joriy etgan?", "Gvido dʼArezzo"],
      ["YouTubeʼda ilk bor 1 milliard koʻrishga yetgan klip qaysi?", "Psy — «Gangnam Style»"],
      ["Oʻzbekistondagi eng baland ovozli mis puflama cholgʻu asbobi nima?", "Karnay"],
      ["«Thriller» albomi nechanchi yilda chiqqan?", "1982-yilda"],
      ["Jaz musiqasi AQSHning qaysi shahrida vujudga kelgan?", "Yangi Orlean (New Orleans)"],
    ],
  },

  /* ---------- 8. JAHON KUBOGI & YEVROPA LIGASI ---------- */
  {
    id: "jahon_kubogi",
    nom: "Jahon kubogi",
    belgi: "🏆",
    s200: [
      ["Eng koʻp marta Jahon chempioni boʻlgan terma jamoa qaysi?", "Braziliya (5 marta)"],
      ["2022-yilgi Jahon chempionati qaysi davlatda oʻtkazilgan?", "Qatar"],
      ["2022-yilgi Jahon chempionati finalida kimlar oʻynagan?", "Argentina va Fransiya"],
      ["2026-yilgi Jahon chempionati qaysi uch davlatda oʻtkaziladi?", "AQSH, Kanada va Meksika"],
      ["Jahon chempionatlari tarixida eng koʻp gol urgan futbolchi kim?", "Miroslav Kloze (16 ta gol)"],
      ["2018-yilgi Jahon chempionatini qaysi davlat yutgan?", "Fransiya"],
    ],
    s400: [
      ["Birinchi Jahon chempionati 1930-yilda qayerda oʻtgan va kim yutgan?", "Urugvayda oʻtgan va Urugvay yutgan"],
      ["2010-yilda Afrikada ilk bor oʻtgan Jahon chempionatiga qaysi davlat mezbonlik qilgan?", "Janubiy Afrika"],
      ["Pele nechta Jahon chempionatini yutgan?", "3 ta (1958, 1962, 1970)"],
      ["2022-yilgi Jahon chempionatida Oltin butsa (eng yaxshi toʻpurar) kimga nasib qildi?", "Kilian Mbappe (8 ta gol)"],
      ["2006-yilgi Jahon chempionati finalida Zidan kimning koʻkragiga bosh bilan urgan?", "Marko Materatssi"],
      ["Oʻzbekiston milliy terma jamoasi tarixda ilk bor qaysi Jahon chempionatiga yoʻllanma oldi?", "2026-yilgi JChga"],
    ],
    s600: [
      ["1966-yilgi Jahon chempionati finalida xet-trik qilgan yagona ingliz futbolchisi kim?", "Jeff Xyorst"],
      ["2002-yilgi Jahon chempionatida Turkiya nechanchi oʻrinni egallagan?", "3-oʻrinni"],
      ["Maradona «Xudoning qoʻli» golini nechanchi yilda va kimga qarshi urgan?", "1986-yil, Angliyaga qarshi"],
      ["Bir turnirda eng koʻp gol urgan futbolchi kim (13 ta gol, 1958)?", "Jyust Fonten (Fransiya)"],
      ["2014-yilgi yarim finalda Germaniya Braziliyani necha hisobida yutgan?", "7:1"],
      ["Jahon kubogi sovrinini futbolchi sifatida ham, murabbiy sifatida ham yutgan 3 kishidan biri?", "Mario Zagallo / Frans Bekkenbauer / Didye Desham"],
    ],
  },

  {
    id: "yevropa_liga",
    nom: "Chempionlar ligasi",
    belgi: "⭐",
    s200: [
      ["Chempionlar ligasini eng koʻp yutgan klub qaysi?", "Real Madrid (15 marta)"],
      ["Chempionlar ligasi tarixidagi eng yaxshi toʻpurar kim?", "Krishtianu Ronaldu"],
      ["2023-yilda «Manchester Siti» finalda qaysi klubni yutib chempion boʻldi?", "Inter Milan"],
      ["2024-yilda «Real Madrid» finalda qaysi klubni magʻlub etdi?", "Borussiya Dortmund"],
      ["Chempionlar ligasi madhiyasini qaysi bastakor aranjirovka qilgan (Gendel asari asosida)?", "Toni Britten"],
      ["«Milan» klubi Chempionlar ligasini necha marta yutgan?", "7 marta"],
    ],
    s400: [
      ["2005-yilgi mashhur «Istanbul moʻjizasi»da «Liverpul» 0:3 dan qaytib kimni yutgan?", "Milan"],
      ["Bir mavsumda Chempionlar ligasida eng koʻp gol urgan futbolchi kim (17 ta)?", "Krishtianu Ronaldu (2013/14)"],
      ["2012-yilda «Chelsi» finalda qaysi klubni penaltilarda yutgan?", "Bavariya Myunxen"],
      ["«Barselona» necha marta Chempionlar ligasini yutgan?", "5 marta"],
      ["1999-yilgi finalda «Manchester Yunayted» soʻnggi daqiqalarda 2 ta gol urib kimni yutgan?", "Bavariya Myunxen"],
      ["2020-yilda COVID sababli Lissabonda oʻtgan finalda «Bavariya» kimni yutgan?", "PSJ (1:0)"],
    ],
    s600: [
      ["Turnir 1992-yilda «Chempionlar ligasi» nomini olganidan beri ketma-ket 3 marta yutgan yagona klub?", "Real Madrid (2016, 2017, 2018)"],
      ["Chempionlar ligasida eng tezkor gol (10,12 soniya) muallifi kim?", "Roy Makay (2007)"],
      ["Turnirni uchta turli klub bilan yutgan yagona futbolchi kim?", "Klarens Zeedorf (Ayaks, Real, Milan)"],
      ["1995-yilgi finalda «Ayaks» tarkibida oʻynagan va keyinchalik «Real»ni boshqargan golland kim?", "Klarens Zeedorf / Frank Raykard (murabbiy Barselonada)"],
      ["2004-yilda Joze Mourinyo qaysi klub bilan Chempionlar ligasini yutgan?", "Portu"],
      ["Chempionlar ligasida eng koʻp oʻyin oʻtkazgan futbolchi kim (183 ta)?", "Krishtianu Ronaldu"],
    ],
  },

  /* ---------- 9. KOINOT ---------- */
  {
    id: "koinot",
    nom: "Koinot",
    belgi: "🪐",
    s200: [
      ["Quyoshga eng yaqin sayyora qaysi?", "Merkuriy"],
      ["Qizil sayyora deb qaysi sayyorani atashadi?", "Mars"],
      ["Yerning tabiiy yoʻldoshi nima?", "Oy"],
      ["Koinotga chiqqan birinchi inson kim?", "Yuriy Gagarin"],
      ["Quyosh sistemasidagi halqalari bilan mashhur sayyora qaysi?", "Saturn"],
      ["Bizning galaktikamiz qanday ataladi?", "Somon Yoʻli"],
    ],
    s400: [
      ["Quyosh sistemasidagi eng issiq sayyora qaysi?", "Venera (Zuhro)"],
      ["Oyga birinchi boʻlib qadam qoʻygan inson kim?", "Nil Armstrong (1969)"],
      ["Yorugʻlik Quyoshdan Yerga taxminan necha daqiqada yetib keladi?", "8 daqiqa 20 soniyada"],
      ["Quyosh sistemasidagi eng baland togʻ (Olimp vulqoni) qaysi sayyorada?", "Marsda"],
      ["Eng katta yoʻldosh — Ganimed qaysi sayyora atrofida aylanadi?", "Yupiter"],
      ["2006-yilda sayyoralar roʻyxatidan chiqarilib mitti sayyora deb topilgan jism qaysi?", "Pluton"],
    ],
    s600: [
      ["Somon Yoʻliga eng yaqin yirik spiral galaktika qaysi?", "Andromeda galaktikasi"],
      ["Bir astronomik birlik (AU) nimaga teng?", "Yerdan Quyoshgacha boʻlgan oʻrtacha masofa (~150 mln km)"],
      ["Voyager 1 kosmik apparati qaysi yilda uchirilgan?", "1977-yilda"],
      ["Quyosh sistemasida oʻz oʻqi atrofida teskari (soat strelkasi yoʻnalishida) aylanadigan sayyora?", "Venera (va Uran yonboshlab)"],
      ["Neytron yulduzning bir choy qoshigʻi taxminan qancha ogʻirlikda boʻladi?", "Yuz millionlab tonna (Everest togʻichalik)"],
      ["Jeyms Uebb kosmik teleskopi qaysi yilda koinotga uchirilgan?", "2021-yil 25-dekabrda"],
    ],
  },

  /* ---------- 10. QAYSI YIL? ---------- */
  {
    id: "qaysi_yil",
    nom: "Qaysi yil?",
    belgi: "⏳",
    s200: [
      ["Oʻzbekiston mustaqilligi nechanchi yilda eʼlon qilingan?", "1991-yilda"],
      ["Ikkinchi jahon urushi nechanchi yilda tugagan?", "1945-yilda"],
      ["Birinchi iPhone nechanchi yilda taqdim etilgan?", "2007-yilda"],
      ["Toshkent metrosi nechanchi yilda ochilgan?", "1977-yilda"],
      ["COVID-19 pandemiyasi dunyo boʻylab qaysi yilda boshlandi?", "2020-yilda"],
      ["Oʻzbekiston Konstitutsiyasi nechanchi yilda qabul qilingan?", "1992-yilda"],
    ],
    s400: [
      ["Inson ilk bor Oyga nechanchi yilda qoʻngan?", "1969-yilda"],
      ["Titanik kemasi nechanchi yilda choʻkkan?", "1912-yilda"],
      ["YouTube sayti nechanchi yilda yaratilgan?", "2005-yilda"],
      ["Telegram messenjeri nechanchi yilda ishga tushirilgan?", "2013-yilda"],
      ["Oʻzbekiston milliy valyutasi — soʻm nechanchi yilda muomalaga kiritilgan?", "1994-yilda"],
      ["Berlin devori nechanchi yilda qulagan?", "1989-yilda"],
    ],
    s600: [
      ["Birinchi Jahon urushi nechanchi yilda boshlangan?", "1914-yilda"],
      ["Toshkent zilzilasi nechanchi yilda yuz bergan?", "1966-yilda"],
      ["Bitcoin tarmogʻi nechanchi yilda ishga tushirilgan?", "2009-yilda"],
      ["Chernobil AES falokati nechanchi yilda sodir boʻlgan?", "1986-yilda"],
      ["Alisher Navoiy nechanchi yilda tugʻilgan?", "1441-yilda"],
      ["Amir Temur nechanchi yilda tugʻilgan?", "1336-yilda"],
    ],
  },

  /* ---------- 11. JAHON REKORDLARI ---------- */
  {
    id: "rekordlar",
    nom: "Jahon rekordlari",
    belgi: "🌟",
    s200: [
      ["Dunyodagi eng baland bino qaysi va qayerda?", "Burj Xalifa (828 m), Dubay"],
      ["Quruqlikdagi eng tez yuguruvchi hayvon qaysi?", "Gepard"],
      ["Dunyodagi eng katta choʻl qaysi?", "Sahroi Kabir (yoki Antarktida qutb choʻli)"],
      ["Dunyodagi eng baland togʻ choʻqqisi qaysi?", "Everest (Jomolungma, 8848 m)"],
      ["Dunyodagi eng uzun daryo qaysi (ikkitadan biri)?", "Nil yoki Amazonka"],
      ["Insoniyat tarixida eng tez 100 metr yugurgan sportchi kim?", "Useyn Bolt (9,58 s)"],
    ],
    s400: [
      ["Dunyodagi eng chuqur koʻl qaysi?", "Baykal koʻli (1642 m)"],
      ["Dunyodagi eng katta orol qaysi?", "Grenlandiya"],
      ["Okeandagi eng chuqur joy nima deb ataladi?", "Mariana botigʻi (~11 km)"],
      ["Dunyodagi eng qimmat sotilgan rasm qaysi?", "Leonardo da Vinchi — «Salvator Mundi» ($450 mln)"],
      ["Dunyodagi eng kichik mustaqil davlat qaysi?", "Vatikan"],
      ["Eng uzoq umr koʻrgan qayd etilgan inson (Janna Kalman) necha yoshgacha yashagan?", "122 yosh"],
    ],
    s600: [
      ["Qaysi daraxt turi dunyodagi eng baland tirik daraxt hisoblanadi?", "Sekvoyya (GiPerion — 115,9 m)"],
      ["Bir oʻyinda eng koʻp gol urilgan xalqaro futbol uchrashuvi hisobi qancha?", "Avstraliya 31:0 Amerika Samoasi (2001)"],
      ["Dunyodagi eng uzun temir yoʻl marshruti qaysi?", "Trans-Sibir magistrali (9289 km)"],
      ["Eng baland sharshara (Anxel) qaysi davlatda joylashgan?", "Venesuelada (979 m)"],
      ["Eng koʻp tilga tarjima qilingan badiiy asar (diniy kitoblardan tashqari) qaysi?", "«Kichkina shahzoda» (Antuan de Sent-Ekzyuperi)"],
      ["Eng qimmat sotilgan futbolchi transferi qaysi?", "Neymar («Barselona»dan «PSJ»ga, 222 mln yevro)"],
    ],
  },

  /* ---------- 12. TEXNOLOGIYA VA ILOVALAR ---------- */
  {
    id: "texno",
    nom: "Texnologiya",
    belgi: "💻",
    s200: [
      ["Google kompaniyasining bosh qidiruv tizimi qaysi yilda ishga tushgan?", "1998-yilda"],
      ["«Wi-Fi» qaysi texnologiya uchun ishlatiladi?", "Simsiz lokal tarmoq (internet uzatish)"],
      ["HTML nimaning qisqartmasi?", "HyperText Markup Language"],
      ["Telegram asoschisi kim?", "Pavel Durov"],
      ["Apple kompaniyasi asoschilari kimlar?", "Stiv Jobs, Stiv Voznyak va Ronald Ueyn"],
      ["Android operatsion tizimi qaysi kompaniyaga tegishli?", "Google"],
    ],
    s400: [
      ["«AI» atamasi inglizchada nimani anglatadi?", "Artificial Intelligence (Sunʼiy intellekt)"],
      ["1 baytda nechta bit bor?", "8 ta bit"],
      ["GitHub platformasi qaysi dasturiy vosita asosida ishlaydi?", "Git versiya nazorati"],
      ["HTTP 404 xato kodi nimani bildiradi?", "Sahifa topilmadi (Not Found)"],
      ["USB qisqartmasining maʼnosi nima?", "Universal Serial Bus"],
      ["ChatGPT ni qaysi kompaniya yaratgan?", "OpenAI"],
    ],
    s600: [
      ["Python dasturlash tilini kim yaratgan?", "Gvido van Rossum"],
      ["Birinchi kompyuter dasturchisi deb kim tan olingan?", "Ada Lavleys"],
      ["Linux yadrosini 1991-yilda kim yaratgan?", "Linus Torvalds"],
      ["IPv4 manzili necha bitdan iborat?", "32 bit"],
      ["DNS internetda qanday vazifani bajaradi?", "Domen nomlarini IP manzilga aylantiradi"],
      ["«WWW» (World Wide Web) ixtirochisi kim?", "Tim Berners-Li"],
    ],
  },

  /* ---------- 13. BREND LOGOTIPLARI (SVG) ---------- */
  {
    id: "brend_logo",
    nom: "Logotiplar",
    belgi: "🏷️",
    isNew: true,
    s200: [
      { q: "Bu qaysi brendning logotipi?", a: "Apple", logo: "apple" },
      { q: "Bu qaysi brendning logotipi?", a: "Nike", logo: "nike" },
      { q: "Bu qaysi brendning logotipi?", a: "McDonald's", logo: "mcdonalds" },
      { q: "Bu qaysi brendning logotipi?", a: "YouTube", logo: "youtube" },
      { q: "Bu qaysi brendning logotipi?", a: "Telegram", logo: "telegram" },
      { q: "Bu qaysi brendning logotipi?", a: "Instagram", logo: "instagram" },
    ],
    s400: [
      { q: "Bu qaysi brendning logotipi?", a: "Adidas", logo: "adidas" },
      { q: "Bu qaysi brendning logotipi?", a: "Spotify", logo: "spotify" },
      { q: "Bu qaysi brendning logotipi?", a: "Tesla", logo: "tesla" },
      { q: "Bu qaysi brendning logotipi?", a: "Mercedes-Benz", logo: "mercedes" },
      { q: "Bu qaysi brendning logotipi?", a: "Audi", logo: "audi" },
      { q: "Bu qaysi brendning logotipi?", a: "Pepsi", logo: "pepsi" },
    ],
    s600: [
      { q: "Bu qaysi brendning logotipi?", a: "Starbucks", logo: "starbucks" },
      { q: "Bu qaysi brendning logotipi?", a: "Airbnb", logo: "airbnb" },
      { q: "Bu qaysi brendning logotipi?", a: "Toyota", logo: "toyota" },
      { q: "Bu qaysi brendning logotipi?", a: "Target", logo: "target" },
      { q: "Bu qaysi brendning logotipi?", a: "PlayStation", logo: "playstation" },
      { q: "Bu qaysi musobaqaning ramzi?", a: "Olimpiya oʻyinlari", logo: "olympics" },
    ],
  },

  /* ---------- 14. SOGʻLIQ VA TIBBIYOT ---------- */
  {
    id: "sogliq",
    nom: "Sogʻliq",
    belgi: "🩺",
    s200: [
      ["Katta odamda odatda nechta tish boʻladi?", "32 ta"],
      ["Inson tanasining normal harorati taxminan necha daraja?", "36,6 °C"],
      ["Quyosh nuri taʼsirida terida qaysi vitamin hosil boʻladi?", "D vitamini"],
      ["Odam tanasidagi eng katta aʼzo qaysi?", "Teri"],
      ["Qon guruhlari nechta asosiy turga boʻlinadi?", "4 ta (I, II, III, IV)"],
      ["Qaysi aʼzo qonni tozalash va zaharlarni zararsizlantirishda asosiy rol oʻynaydi?", "Jigar"],
    ],
    s400: [
      ["Odam skeletida taxminan nechta suyak bor?", "206 ta"],
      ["Yurak bir daqiqada tinch holatda oʻrtacha necha marta uradi?", "60–80 marta"],
      ["S vitamini yetishmasligidan kelib chiqadigan kasallik nima?", "Singa (tsinga)"],
      ["Insulin gormonini qaysi bez ishlab chiqaradi?", "Oshqozon osti bezi"],
      ["Qizil qon tanachalari nima deb ataladi?", "Eritrotsitlar"],
      ["Odamdagi eng uzun va eng baquvvat suyak qaysi?", "Son suyagi"],
    ],
    s600: [
      ["Inson miyasi tananing umumiy vaznining necha foizini tashkil qiladi (taxminan)?", "2% atrofi (lekin energiyaning ~20% ini sarflaydi)"],
      ["Koʻzning rangli qismi nima deb ataladi?", "Kamalak parda (Iris)"],
      ["Penitsillin antibiotikini kim kashf etgan?", "Aleksandr Fleming (1928)"],
      ["Qon bosimini oʻlchaydigan asbob nomi nima?", "Tonometr"],
      ["Odam tanasida nechta juft qovurgʻa bor?", "12 juft (24 ta)"],
      ["Qaysi qon guruhi universal donor hisoblanadi?", "I (O) Rh−"],
    ],
  },

  /* ---------- 15. MASHHURLAR VA IJTIMOIY TARMOQLAR ---------- */
  {
    id: "mashhurlar",
    nom: "Mashhurlar",
    belgi: "📱",
    s200: [
      ["YouTubeʼda eng koʻp obunachiga ega shaxs kim?", "MrBeast (Jimmy Donaldson)"],
      ["Instagramda eng koʻp obunachiga ega futbolchi kim?", "Krishtianu Ronaldu"],
      ["TikTokʼda soʻzlamasdan qoʻl ishoralari bilan mashhur boʻlgan ijodkor kim?", "Khaby Lame"],
      ["Tesla va SpaceX rahbari kim?", "Ilon Mask"],
      ["«Oltin toʻp»ni rekord darajada — 8 marta qoʻlga kiritgan futbolchi kim?", "Lionel Messi"],
      ["Facebook va Meta asoschisi kim?", "Mark Sukerberg"],
    ],
    s400: [
      ["«Oskar» mukofotini ilk bor «Omon qolgan» filmi uchun olgan mashhur aktyor kim?", "Leonardo DiKaprio"],
      ["Amazon kompaniyasi asoschisi kim?", "Jeff Bezos"],
      ["«Taylor Swift»ning butun dunyo boʻylab rekord daromad keltirgan turi nima deb ataladi?", "The Eras Tour"],
      ["UFC tarixida 29-0 natija bilan faoliyatini yakunlagan chempion kim?", "Xabib Nurmagomedov"],
      ["«Squid Game» seriali qaysi davlatda suratga olingan?", "Janubiy Koreya"],
      ["«Oppenheimer» filmi rejissyori kim?", "Kristofer Nolan"],
    ],
    s600: [
      ["«Forbes» roʻyxatida birinchi trillionerlikka daʼvogar qaysi kosmik soha rahbari?", "Ilon Mask"],
      ["Microsoft asoschilaridan biri va xayriya fondi rahbari kim?", "Bill Geyts"],
      ["«Peaky Blinders»da Tomas Shelbi rolini kim ijro etgan?", "Killian Myorfi"],
      ["Appleʼni boshqargan Tim Kukdan oldingi bosh direktor kim edi?", "Stiv Jobs"],
      ["Formula 1 da 7 karra jahon chempionlari kimlar?", "Mixael Shumaxer va Lyuis Xemilton"],
      ["«Minecraft» yaratuvchisining taxallusi nima?", "Notch (Markus Persson)"],
    ],
  },

  /* ---------- 16. BIZNES VA PUL ---------- */
  {
    id: "biznes",
    nom: "Pul va biznes",
    belgi: "💼",
    s200: [
      ["Dunyo boʻylab eng keng qoʻllaniladigan zaxira valyutasi qaysi?", "AQSH dollari"],
      ["Yaponiyaning pul birligi nima?", "Iyena"],
      ["Buyuk Britaniyaning pul birligi nima?", "Funt sterling"],
      ["Dunyodagi eng qimmat kompaniyalardan biri «NVIDIA» asosan nima ishlab chiqaradi?", "Grafik protsessorlar (GPU) va AI chiplari"],
      ["Xalqaro savdoda «B2B» qisqartmasi nimani bildiradi?", "Business to Business (Biznesdan biznesga)"],
      ["Qaysi mamlakat pul birligi «Riyal»?", "Saudiya Arabistoni (yoki Qatar, Eron)"],
    ],
    s400: [
      ["Shveysariya valyutasi nima?", "Shveysariya franki"],
      ["«ROI» biznes atamasi nimani anglatadi?", "Return on Investment (Investitsiya qaytimi)"],
      ["Dunyo tarixidagi ilk qogʻoz pullar qaysi mamlakatda paydo boʻlgan?", "Xitoyda"],
      ["«Berkshire Hathaway» kompaniyasining afsonaviy investori kim?", "Uorren Baffet"],
      ["Janubiy Koreyaning pul birligi nima?", "Von"],
      ["«IPO» nimani anglatadi?", "Kompaniya aksiyalarini birjaga ilk bor chiqarish"],
    ],
    s600: [
      ["Birinchi kriptovalyuta — Bitcoin muallifi qanday taxallus ostida maqola chop etgan?", "Satoshi Nakamoto"],
      ["Inflyatsiya va deflyatsiya oʻrtasidagi farq nima?", "Inflyatsiya — narxlar oshishi, deflyatsiya — pasayishi"],
      ["Yevro valyutasi naqd muomalaga nechanchi yilda kiritilgan?", "2002-yilda (naqdsiz 1999-yilda)"],
      ["«Unicorn» (Yakkashox) startap deganda qiymati qanchadan oshgan kompaniya tushuniladi?", "1 milliard dollardan oshgan"],
      ["Dunyodagi eng yirik fond birjasi (bozor kapitallashuvi boʻyicha) qaysi?", "Nyu-York fond birjasi (NYSE)"],
      ["«GDP» (YaIM) nimani oʻlchaydi?", "Mamlakatda maʼlum davrda yaratilgan barcha tovar va xizmatlar qiymatini"],
    ],
  },

  /* ---------- 17-22. HAZERFAZER INTERAKTIV KATEGORIYALARI (6 ta) ---------- */
  {
    id: "yaqin",
    nom: "Eng yaqin yutadi",
    belgi: "🎯",
    isInteractive: true,
    s200: [
      { type: "closest", q: "Everest choʻqqisining balandligi necha metr?", exact: 8848, unit: "m" },
      { type: "closest", q: "Inson tanasida nechta suyak bor?", exact: 206, unit: "ta" },
      { type: "closest", q: "Bir yilda nechta soat bor (oddiy 365 kunlik yilda)?", exact: 8760, unit: "soat" },
      { type: "closest", q: "Toshkent teleminorasining balandligi necha metr?", exact: 375, unit: "m" },
      { type: "closest", q: "Futbol maydonining standart uzunligi oʻrtacha necha metr?", exact: 105, unit: "m" },
      { type: "closest", q: "Eyfel minorasining balandligi (antennasi bilan) necha metr?", exact: 330, unit: "m" },
    ],
    s400: [
      { type: "closest", q: "Yerdan Oygacha boʻlgan oʻrtacha masofa necha ming km?", exact: 384, unit: "ming km" },
      { type: "closest", q: "Amir Temur nechanchi yilda tavallud topgan?", exact: 1336, unit: "-yil" },
      { type: "closest", q: "Burj Xalifa binosining balandligi necha metr?", exact: 828, unit: "m" },
      { type: "closest", q: "Oʻzbekiston hududining maydoni necha ming km²?", exact: 449, unit: "ming km²" },
      { type: "closest", q: "Qurʼoni Karimda nechta oyat bor?", exact: 6236, unit: "ta" },
      { type: "closest", q: "«Titanik» kemasida taxminan necha kishi boʻlgan?", exact: 2224, unit: "kishi" },
    ],
    s600: [
      { type: "closest", q: "Yorugʻlikning vakuumdagi tezligi sekundiga necha kilometr?", exact: 299792, unit: "km/s" },
      { type: "closest", q: "Mariana botigʻining maksimal chuqurligi necha metr?", exact: 10984, unit: "m" },
      { type: "closest", q: "Dunyodagi eng uzun daryo — Nilning uzunligi necha km?", exact: 6650, unit: "km" },
      { type: "closest", q: "Mirzo Ulugʻbek rasadxonasi nechanchi yilda qurilgan?", exact: 1428, unit: "-yil" },
      { type: "closest", q: "Bir marafon masofasi necha metr?", exact: 42195, unit: "m" },
      { type: "closest", q: "Birinchi kompyuter sichqonchasi nechanchi yilda namoyish etilgan?", exact: 1968, unit: "-yil" },
    ],
  },

  {
    id: "sekundomer",
    nom: "Koʻr sekundomer",
    belgi: "⏱️",
    isInteractive: true,
    s200: [
      { type: "stopwatch", target: 6.0, band: 1.5, hideAt: 3.0, distractor: false },
      { type: "stopwatch", target: 7.0, band: 1.5, hideAt: 3.0, distractor: false },
      { type: "stopwatch", target: 5.5, band: 1.2, hideAt: 3.0, distractor: false },
      { type: "stopwatch", target: 8.0, band: 1.5, hideAt: 3.0, distractor: false },
      { type: "stopwatch", target: 6.5, band: 1.4, hideAt: 3.0, distractor: false },
      { type: "stopwatch", target: 7.5, band: 1.5, hideAt: 3.0, distractor: false },
    ],
    s400: [
      { type: "stopwatch", target: 9.0, band: 1.2, hideAt: 1.5, distractor: false },
      { type: "stopwatch", target: 10.0, band: 1.2, hideAt: 1.5, distractor: false },
      { type: "stopwatch", target: 8.5, band: 1.0, hideAt: 1.5, distractor: false },
      { type: "stopwatch", target: 11.0, band: 1.2, hideAt: 1.5, distractor: false },
      { type: "stopwatch", target: 9.5, band: 1.0, hideAt: 1.5, distractor: false },
      { type: "stopwatch", target: 7.77, band: 1.0, hideAt: 1.5, distractor: false },
    ],
    s600: [
      { type: "stopwatch", target: 12.0, band: 1.0, hideAt: 0, distractor: true },
      { type: "stopwatch", target: 10.5, band: 0.9, hideAt: 0, distractor: true },
      { type: "stopwatch", target: 13.0, band: 1.0, hideAt: 0, distractor: true },
      { type: "stopwatch", target: 11.5, band: 0.9, hideAt: 0, distractor: true },
      { type: "stopwatch", target: 14.0, band: 1.1, hideAt: 0, distractor: true },
      { type: "stopwatch", target: 9.99, band: 0.9, hideAt: 0, distractor: true },
    ],
  },

  {
    id: "tartib",
    nom: "Tartibga sol",
    belgi: "📊",
    isInteractive: true,
    s200: [
      { type: "ordering", q: "Sayyoralarni Quyoshga yaqinidan uzoqiga qarab tartiblang:", items: ["Merkuriy", "Venera", "Yer", "Mars"] },
      { type: "ordering", q: "Shaharlarni aholisi koʻpidan kamiga tartiblang:", items: ["Tokio", "Nyu-York", "Toshkent", "Samarqand"] },
      { type: "ordering", q: "Vaqt birliklarini eng kichigidan kattasiga tartiblang:", items: ["Soniya", "Daqiqa", "Soat", "Sutka"] },
      { type: "ordering", q: "Hayvonlarni boʻyi kichigidan kattasiga tartiblang:", items: ["Mushuk", "It", "Ot", "Jirafa"] },
      { type: "ordering", q: "Tarixiy shaxslarni yashagan davriga koʻra (oldinidan keyingisiga) tartiblang:", items: ["Al-Xorazmiy", "Amir Temur", "Alisher Navoiy", "Abdulla Qodiriy"] },
      { type: "ordering", q: "Matematik amallarni bajarilish tartibida joylashtiring (kichikdan kattaga natija):", items: ["2+2", "3×3", "4×4", "5×5"] },
    ],
    s400: [
      { type: "ordering", q: "Ilovalarni yaratilgan yiliga koʻra (oldinidan keyingisiga) tartiblang:", items: ["YouTube (2005)", "Instagram (2010)", "Telegram (2013)", "TikTok (2016)"] },
      { type: "ordering", q: "Davlatlarni hududi kattaligidan kichikligiga tartiblang:", items: ["Rossiya", "Qozogʻiston", "Oʻzbekiston", "Tojikiston"] },
      { type: "ordering", q: "Mashhur binolarni balandligidan pastligiga tartiblang:", items: ["Burj Xalifa", "Toshkent teleminorasi", "Eyfel minorasi", "Ozodlik haykali"] },
      { type: "ordering", q: "Oʻzbekiston viloyatlarini gʻarbdan sharqqa qarab tartiblang:", items: ["Xorazm", "Buxoro", "Samarqand", "Andijon"] },
      { type: "ordering", q: "Raqamlarni kichikdan kattaga tartiblang:", items: ["π (3.14)", "e (2.71) × 2", "√49", "2³ + 1"] },
      { type: "ordering", q: "Jahon chempionati mezbonlarini yillar tartibida joylang:", items: ["Braziliya (2014)", "Rossiya (2018)", "Qatar (2022)", "AQSH/Kanada/Meksika (2026)"] },
    ],
    s600: [
      { type: "ordering", q: "Okeanlarni maydoni kattasidan kichigiga tartiblang:", items: ["Tinch okeani", "Atlantika okeani", "Hind okeani", "Shimoliy Muz okeani"] },
      { type: "ordering", q: "Metallarni zichligi (ogʻirligi) yengilidan ogʻiriga tartiblang:", items: ["Alyuminiy", "Temir", "Kumush", "Oltin"] },
      { type: "ordering", q: "Tarixiy voqealarni sodir boʻlgan vaqtiga koʻra tartiblang:", items: ["Titanik choʻkishi", "Ikkinchi jahon urushi tugashi", "Gagarin parvozi", "Oyga qoʻnish"] },
      { type: "ordering", q: "Tillar oilasini dunyoda soʻzlashuvchilari soniga koʻra (koʻpidan kamiga):", items: ["Ingliz tili", "Ispan tili", "Rus tili", "Oʻzbek tili"] },
      { type: "ordering", q: "Fizik birliklarni katta-kichikligiga koʻra (kichikdan kattaga):", items: ["Millimetr", "Santimetr", "Metr", "Kilometr"] },
      { type: "ordering", q: "Dasturlash tillarini paydo boʻlgan yiliga koʻra (eskisidan yangisiga):", items: ["C (1972)", "Python (1991)", "JavaScript (1995)", "TypeScript (2012)"] },
    ],
  },

  {
    id: "lazer",
    nom: "Lazer labirinti",
    belgi: "🔦",
    isInteractive: true,
    s200: [
      { type: "laser", size: 4, entry: ["left", 1], mirrors: { "1,2": "/" }, flashSec: 4 },
      { type: "laser", size: 4, entry: ["top", 1], mirrors: { "2,1": "\\" }, flashSec: 4 },
      { type: "laser", size: 4, entry: ["left", 2], mirrors: { "2,1": "\\", "3,1": "/" }, flashSec: 4 },
      { type: "laser", size: 4, entry: ["top", 2], mirrors: { "1,2": "/", "1,1": "\\" }, flashSec: 4 },
      { type: "laser", size: 4, entry: ["right", 1], mirrors: { "1,1": "\\" }, flashSec: 4 },
      { type: "laser", size: 4, entry: ["bottom", 2], mirrors: { "1,2": "/" }, flashSec: 4 },
    ],
    s400: [
      { type: "laser", size: 4, entry: ["left", 0], mirrors: { "0,2": "\\", "2,2": "/", "2,0": "\\" }, flashSec: 3.2 },
      { type: "laser", size: 4, entry: ["top", 0], mirrors: { "2,0": "\\", "2,3": "/" }, flashSec: 3.2 },
      { type: "laser", size: 4, entry: ["right", 2], mirrors: { "2,1": "/", "0,1": "\\" }, flashSec: 3.2 },
      { type: "laser", size: 4, entry: ["bottom", 1], mirrors: { "1,1": "/", "1,3": "\\" }, flashSec: 3.2 },
      { type: "laser", size: 4, entry: ["left", 3], mirrors: { "3,2": "/", "1,2": "\\", "1,0": "/" }, flashSec: 3.2 },
      { type: "laser", size: 4, entry: ["top", 3], mirrors: { "1,3": "/", "1,1": "\\", "3,1": "/" }, flashSec: 3.2 },
    ],
    s600: [
      { type: "laser", size: 4, entry: ["left", 1], mirrors: { "1,1": "\\", "3,1": "/", "3,3": "\\", "0,3": "/" }, flashSec: 2.5 },
      { type: "laser", size: 4, entry: ["top", 2], mirrors: { "2,2": "/", "2,0": "\\", "0,0": "/", "3,0": "\\" }, flashSec: 2.5 },
      { type: "laser", size: 4, entry: ["right", 0], mirrors: { "0,1": "/", "2,1": "\\", "2,3": "/" }, flashSec: 2.5 },
      { type: "laser", size: 4, entry: ["bottom", 3], mirrors: { "1,3": "/", "1,0": "\\", "3,0": "/" }, flashSec: 2.5 },
      { type: "laser", size: 4, entry: ["left", 2], mirrors: { "2,2": "/", "0,2": "\\", "0,0": "/", "3,0": "\\" }, flashSec: 2.5 },
      { type: "laser", size: 4, entry: ["top", 1], mirrors: { "1,1": "\\", "1,3": "/", "3,3": "\\" }, flashSec: 2.5 },
    ],
  },

  {
    id: "ordak",
    nom: "Oʻrdak yoʻli",
    belgi: "🦆",
    isInteractive: true,
    s200: [
      { type: "duck", size: 4, start: [3, 0], dirs: ["up", "up", "right", "right"], flashSec: 4 },
      { type: "duck", size: 4, start: [0, 0], dirs: ["right", "down", "down", "right"], flashSec: 4 },
      { type: "duck", size: 4, start: [2, 3], dirs: ["left", "left", "up", "left"], flashSec: 4 },
      { type: "duck", size: 4, start: [1, 1], dirs: ["right", "right", "down", "left"], flashSec: 4 },
      { type: "duck", size: 4, start: [3, 2], dirs: ["up", "left", "up", "right"], flashSec: 4 },
      { type: "duck", size: 4, start: [0, 3], dirs: ["down", "left", "down", "left"], flashSec: 4 },
    ],
    s400: [
      { type: "duck", size: 4, start: [3, 1], dirs: ["up", "right", "up", "left", "up", "right"], flashSec: 3.5 },
      { type: "duck", size: 4, start: [0, 2], dirs: ["down", "left", "down", "right", "right", "up"], flashSec: 3.5 },
      { type: "duck", size: 4, start: [2, 0], dirs: ["right", "up", "right", "down", "down", "left"], flashSec: 3.5 },
      { type: "duck", size: 4, start: [1, 3], dirs: ["left", "down", "left", "up", "left", "down"], flashSec: 3.5 },
      { type: "duck", size: 4, start: [3, 3], dirs: ["left", "up", "left", "up", "right", "down"], flashSec: 3.5 },
      { type: "duck", size: 4, start: [0, 0], dirs: ["down", "right", "right", "down", "left", "up"], flashSec: 3.5 },
    ],
    s600: [
      { type: "duck", size: 4, start: [2, 2], dirs: ["up", "left", "down", "left", "up", "up", "right", "down"], flashSec: 2.8 },
      { type: "duck", size: 4, start: [3, 0], dirs: ["up", "right", "right", "up", "left", "down", "right", "down"], flashSec: 2.8 },
      { type: "duck", size: 4, start: [1, 1], dirs: ["right", "down", "right", "up", "up", "left", "left", "down"], flashSec: 2.8 },
      { type: "duck", size: 4, start: [0, 3], dirs: ["left", "down", "down", "left", "up", "right", "down", "right"], flashSec: 2.8 },
      { type: "duck", size: 4, start: [3, 3], dirs: ["up", "left", "up", "left", "down", "down", "right", "up"], flashSec: 2.8 },
      { type: "duck", size: 4, start: [1, 0], dirs: ["right", "up", "right", "down", "down", "left", "up", "right"], flashSec: 2.8 },
    ],
  },

  {
    id: "imo",
    nom: "Imo-ishora va Chizish",
    belgi: "🎭",
    isInteractive: true,
    s200: [
      { type: "acting", mode: "act", word: "Oshpaz", hint: "Soʻzsiz harakat bilan koʻrsating" },
      { type: "acting", mode: "draw", word: "Quyosh va togʻlar", hint: "Doskada chizing, gapirmang" },
      { type: "acting", mode: "act", word: "Sartarosh", hint: "Soʻzsiz harakat bilan koʻrsating" },
      { type: "acting", mode: "draw", word: "Samolyot", hint: "Doskada chizing, gapirmang" },
      { type: "acting", mode: "act", word: "Futbol darvozaboni", hint: "Soʻzsiz harakat bilan koʻrsating" },
      { type: "acting", mode: "draw", word: "Choynak va piyola", hint: "Doskada chizing, gapirmang" },
    ],
    s400: [
      { type: "acting", mode: "act", word: "Metroda kech qolgan odam", hint: "Soʻzsiz harakat bilan koʻrsating" },
      { type: "acting", mode: "draw", word: "Qum soat", hint: "Doskada chizing, gapirmang" },
      { type: "acting", mode: "act", word: "Selfi tushayotgan sayyoh", hint: "Soʻzsiz harakat bilan koʻrsating" },
      { type: "acting", mode: "draw", word: "Kompas", hint: "Doskada chizing, gapirmang" },
      { type: "acting", mode: "act", word: "Osh damlayotgan usta", hint: "Soʻzsiz harakat bilan koʻrsating" },
      { type: "acting", mode: "draw", word: "Kaktus", hint: "Doskada chizing, gapirmang" },
    ],
    s600: [
      { type: "acting", mode: "act", word: "Oʻrgimchak odam shaharda uchmoqda", hint: "Soʻzsiz harakat bilan koʻrsating" },
      { type: "acting", mode: "draw", word: "Gravitatsiya", hint: "Harf yozmasdan doskada chizing" },
      { type: "acting", mode: "act", word: "Imtihonda koʻchirayotgan talaba", hint: "Soʻzsiz harakat bilan koʻrsating" },
      { type: "acting", mode: "draw", word: "Vaqt mashinasi", hint: "Harf yozmasdan doskada chizing" },
      { type: "acting", mode: "act", word: "TikTok video olayotgan bloger", hint: "Soʻzsiz harakat bilan koʻrsating" },
      { type: "acting", mode: "draw", word: "Somon Yoʻli galaktikasi", hint: "Harf yozmasdan doskada chizing" },
    ],
  },
];

/* Merge legacy KATEGORIYALAR + EXTRA_KATEGORIYALAR into a unified registry */
const ALL_KATEGORIYALAR = (() => {
  const base = typeof KATEGORIYALAR !== "undefined" ? KATEGORIYALAR : [];
  const map = new Map();
  [...base, ...EXTRA_KATEGORIYALAR].forEach((k) => {
    map.set(k.id, k);
  });
  return [...map.values()];
})();

const PICKER_SECTIONS = [
  { id: "ommabop", nom: "Eng koʻp oʻynalgan", color: "#ffc400", ids: ["uzb", "bayroq", "kino", "futbol", "yaqin", "topishmoq"] },
  { id: "interaktiv", nom: "Interaktiv oʻyinlar", color: "#ff3d00", ids: ["yaqin", "sekundomer", "tartib", "lazer", "ordak", "imo"] },
  { id: "umumiy", nom: "Umumiy bilim", color: "#2f7bff", ids: ["mantiq", "topishmoq", "kimmen", "texno", "sogliq", "rekordlar", "mashhurlar", "biznes"] },
  { id: "vatan", nom: "Oʻzbekiston va madaniyat", color: "#00c2ff", ids: ["uzb", "oshxona", "adabiyot", "din"] },
  { id: "kino_musiqa", nom: "Kino, Anime va Musiqa", color: "#ff2d55", ids: ["kino", "superqahramon", "taxtlar", "anime", "musiqa"] },
  { id: "sport", nom: "Sport", color: "#00e676", ids: ["futbol", "jahon_kubogi", "yevropa_liga"] },
  { id: "geo", nom: "Davlatlar va Geografiya", color: "#4dfa9a", ids: ["geo", "bayroq", "poytaxt"] },
  { id: "fan_tarix", nom: "Fan, Koinot va Tarix", color: "#6a2bd9", ids: ["fan", "koinot", "tarix", "qaysi_yil", "hayvon"] },
  { id: "oyin_brend", nom: "Oʻyinlar va Brendlar", color: "#ffc400", ids: ["oyinlar", "brend", "brend_logo"] },
];

const POWERUP_DEFS = [
  { key: "ikki", emoji: "×2", nom: "Ikki baravar", when: "Savoldan oldin (oʻz navbatingizda)", desc: "Savoldan oldin ochsangiz, bu katakdagi ochko ikki baravar hisoblanadi." },
  { key: "tortib", emoji: "🫳", nom: "Tortib olish", when: "Raqib navbatida (savol davomida)", desc: "Raqibning savolini tortib olib, oʻzingiz javob berasiz." },
  { key: "tuzoq", emoji: "🪤", nom: "Tuzoq", when: "Oʻz savolingizda", desc: "Savolingizni raqibga uzatasiz: agar topolmasa, katak ochkosini yoʻqotadi." },
  { key: "hujum", emoji: "⚔️", nom: "Hujum", when: "Oʻz savolingizda", desc: "Toʻgʻri topsangiz, siz olgan ochko raqib hisobidan ham ayriladi." },
  { key: "uxlat", emoji: "😴", nom: "Uxlat", when: "Oʻz savolingizda", desc: "Raqib jamoaning eng kuchli oʻyinchisi bu savolda jim turadi." },
  { key: "almashtir", emoji: "🔄", nom: "Almashtir", when: "Savol yoqmasa", desc: "Savol yoqmadimi? Shu narxdagi boshqa yangi savolga almashtiring." },
  { key: "ikki_urinish", emoji: "🎯", nom: "Ikki urinish", when: "Javob berishda", desc: "Bitta oʻrniga ikkita taxmin aytish huquqi — bittasi toʻgʻri chiqsa kifoya." },
];
