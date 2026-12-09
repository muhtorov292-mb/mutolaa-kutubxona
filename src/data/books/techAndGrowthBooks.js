export const TECH_AND_GROWTH_BOOKS = [
  {
    id: 'clean-code',
    title: 'Toza Kod (Clean Code)',
    subtitle: "Professional dasturlash arxitekturasi va o'qilishi oson kod yozish qo'llanmasi",
    author: 'Robert S. Martin',
    authorBio:
      "Robert Sesil Martin (Uncle Bob) — dasturiy ta'minot muhandisi, Agile manifesti mualliflaridan biri va SOLID tamoyillarini ommalashtirgan mashhur mentor.",
    category: 'it',
    categoryLabel: 'IT va Dasturlash',
    featured: true,
    coverTheme: {
      gradient: 'linear-gradient(145deg, #064e3b 0%, #0284c7 55%, #6366f1 100%)',
      accent: '#34d399',
      pattern: 'code',
      spine: '#042f2e',
      badge: 'IT Qo‘llanma',
    },
    year: 2008,
    publisher: 'Prentice Hall / O‘zbekcha nashr',
    language: "O'zbek tili (Texnik)",
    pages: 464,
    readTime: '10 soat 15 daqiqa',
    isbn: '978-0-13-235088-4',
    ageLimit: '12+',
    fileSize: '3.8 MB',
    formats: ['HTML', 'TXT', 'PDF'],
    rating: 4.9,
    reviewsCount: 1415,
    downloadsCount: 28900,
    readsCount: 39400,
    ratingBreakdown: { 5: 88, 4: 9, 3: 2, 2: 1, 1: 0 },
    tags: ['Dasturlash', 'SOLID', 'Arxitektura', 'Refactoring', 'Best Practices'],
    shortDesc:
      "Ishlaydigan kod yozish yetarli emas — kelajakdagi dasturchilar va o'zingiz uchun tushunarli, testlanadigan va nafis tizimlar yaratish san'ati.",
    fullDescription: [
      "«Clean Code» har bir jiddiy dasturchining stol usti kitobi hisoblanadi. Kitobda yomon kod qanday qilib loyihalarni sekinlashtirishi va texnik qarzga botirishi hayotiy misollar orqali ko'rsatiladi.",
      "Muallif o'zgaruvchilar va funksiyalarga mazmunli nom berish, kichik va bitta vazifali funksiyalar tuzish, keraksiz izohlardan qochish, xatolarni to'g'ri qayta ishlash va unit-testlar yozish bo'yicha aniq qoidalarni taqdim etadi.",
      "Kitobning amaliy bo'limlarida haqiqiy kod bloklari bosqichma-bosqich refaktoring qilinib, tartibsiz kodning qanday qilib toza arxitekturaga aylanishi namoyish etiladi."
    ],
    keyTakeaways: [
      "Kod yozilishidan ko'ra 10 barobar ko'proq o'qiladi — shuning uchun o'qilishi qulaylik birinchi o'rinda.",
      "Har bir funksiya faqat bitta vazifani bajarishi va kichik bo'lishi kerak (SRP).",
      "Skaut qoidasi: kod bazasini har doim kelganingizdan ko'ra tozaroq holatda qoldiring.",
      "Testlar loyiha tezligini pasaytirmaydi, aksincha qo'rquvsiz o'zgarish kiritish erkinligini beradi."
    ],
    quotes: [
      "Toza kod xuddi yaxshi yozilgan nasrga o'xshaydi — muallifning niyatini hech qachon yashirmaydi.",
      "Har qanday ahmoq kompyuter tushunadigan kod yoza oladi. Yaxshi dasturchi esa odamlar tushunadigan kod yozadi.",
      "Keyinroq tuzataman degan narsa ko'pincha hech qachon deganidir."
    ],
    tableOfContents: [
      { number: 1, title: "Toza kod nima va nega u muhim?", pages: "1–36", summary: "Texnik qarz narxi, mahsuldorlikning pasayishi va hunarmandchilik madaniyati." },
      { number: 2, title: "Mazmunli nomlar va Funksiyalar", pages: "37–112", summary: "O'zgaruvchi, klass va metodlarni to'g'ri nomlash hamda qisqa funksiyalar siri." },
      { number: 3, title: "Klasslar, Ob'ektlar va Xatolar", pages: "113–215", summary: "Inkapsulyatsiya, try/catch intizomi va null qiymatlardan himoya." },
      { number: 4, title: "Unit Testlar va Refaktoring", pages: "216–360", summary: "F.I.R.S.T. test tamoyillari va real modullarni qayta ishlash." },
      { number: 5, title: "Kod hidlari (Code Smells) katalogi", pages: "361–464", summary: "Eng ko'p uchraydigan 60 dan ortiq xato va ularni bartaraf etish usullari." },
    ],
    reviews: [
      {
        id: 'rev-cc-1',
        user: 'Jasur Abdullayev',
        avatar: 'JA',
        date: '2026-12-03',
        rating: 5,
        comment: "Frontend va React loyihalarimni yozishda ushbu kitobdagi tamoyillar juda katta foyda berdi."
      }
    ],
    chapters: [
      {
        title: "1-bob: Toza kod falsafasi",
        content: [
          "Siz qachondir shoshilinch ravishda yozilgan, chalkash kod tufayli bir necha kunlab vaqtingizni yo'qotganmisiz? Dasturchilar orasida bunga «kod botqog'i» deyiladi. Loyiha boshida tez ketayotgandek tuyuladi, ammo bir necha oydan so'ng har bir kichik o'zgarish ikki-uchta yangi xatoni keltirib chiqara boshlaydi.",
          "Yagona tez yurish yo'li — doimo toza kod yozishdir. Toza kod o'z-o'zini tushuntiradi, unda takrorlanishlar yo'q va har bir modul aniq chegaralarga ega."
        ]
      },
      {
        title: "2-bob: Mazmunli nomlash san'ati",
        content: [
          "Nom tanlashga ikki soniya emas, ikki daqiqa sarflang. `d` o'rniga `elapsedTimeInDays` deb yozish izoh yozish zaruratini yo'qotadi. Yaxshi tanlangan nom savollarga javob beradi: bu nima uchun mavjud, nima vazifa bajaradi va qanday ishlatiladi.",
          "Funksiyalar nomi fe'l bilan boshlanishi (`getUserProfile`, `calculateDiscount`), klasslar esa ot so'z turkumida (`BookCatalog`, `ReaderEngine`) bo'lishi maqsadga muvofiq."
        ]
      },
      {
        title: "3-bob: Funksiyalar qoidasi",
        content: [
          "Funksiyaning birinchi qoidasi — u kichik bo'lishi kerak. Ikkinchi qoidasi — undan ham kichikroq bo'lishi kerak! Har bir funksiya yagona abstraksiya darajasida ishlashi va faqat bitta aniq vazifani bajarishi lozim.",
          "Agar funksiyangizda chuqur ichma-ich `if/else` bloklari ko'payib ketsa, ularni alohida nomlangan yordamchi funksiyalarga ajrating."
        ]
      },
      {
        title: "4-bob: Skaut qoidasi va doimiy takomillashuv",
        content: [
          "Toza kod bir martada mukammal yozilmaydi. Dastlab muammoni hal qiladigan kod yoziladi, so'ngra testlar bilan himoyalanib, tartibga keltiriladi.",
          "Har safar faylni ochganingizda kichik bir yaxshilanish kiriting: ortiqcha o'zgaruvchini o'chiring, uzun funksiyani bo'ling. Shunda loyiha yillar davomida yosh va chaqqon bo'lib qoladi."
        ]
      }
    ]
  },
  {
    id: 'atom-odatlar',
    title: 'Atom Odatlar',
    subtitle: "Har kuni 1% yaxshilanish orqali katta natijalarga erishish tizimi",
    author: 'Jeyms Klir',
    authorBio:
      "Jeyms Klir — odatlar shakllanishi, qaror qabul qilish va uzluksiz takomillashuv bo'yicha dunyoga mashhur mutaxassis va yozuvchi. Uning asarlari 60 dan ortiq tillarda 20 million nusxadan ko'proq sotilgan.",
    category: 'psixologiya',
    categoryLabel: 'Rivojlanish',
    featured: true,
    coverTheme: {
      gradient: 'linear-gradient(145deg, #1e1b4b 0%, #4338ca 50%, #06b6d4 100%)',
      accent: '#38bdf8',
      pattern: 'atom',
      spine: '#131133',
      badge: '№1 Bestseller',
    },
    year: 2018,
    publisher: 'Asaxiy Books',
    language: "O'zbek tiliga tarjima",
    pages: 320,
    readTime: '6 soat 40 daqiqa',
    isbn: '978-9943-65-118-2',
    ageLimit: '12+',
    fileSize: '2.1 MB',
    formats: ['HTML', 'TXT', 'PDF'],
    rating: 4.9,
    reviewsCount: 2890,
    downloadsCount: 41200,
    readsCount: 68500,
    ratingBreakdown: { 5: 91, 4: 7, 3: 1, 2: 1, 1: 0 },
    tags: ['Odatlar', 'Samaradorlik', 'Intizom', 'Psixologiya', 'Karyera'],
    shortDesc:
      "Katta o'zgarishlar birdaniga sodir bo'lmaydi. Har kuni 1% ga o'sish bir yil oxirida sizni 37 barobar kuchliroq qilishi haqidagi ilmiy va amaliy qo'llanma.",
    fullDescription: [
      "«Atom Odatlar» nega yaxshi odatlarni shakllantirish qiyin, yomonlaridan qutulish esa undan-da mushkul ekanligini neyrobiologiya va psixologiya asosida tushuntirib beradi.",
      "Jeyms Klir maqsadlarga emas, balki kundalik TIZIMga e'tibor qaratishni tavsiya qiladi. U xatti-harakatni o'zgartirishning to'rtta oltin qonunini taqdim etadi: uni yaqqol, jozibali, oson va qoniqarli qilish.",
      "Kitob o'quvchiga kitob o'qish, sport bilan shug'ullanish, yangi til yoki dasturlashni o'rganish kabi foydali odatlarni hayot tarziga aylantirishning aniq texnikalarini beradi."
    ],
    keyTakeaways: [
      "Maqsadlar darajasiga ko'tarilmaysiz — tizimlaringiz darajasiga tushasiz.",
      "Har kuni 1% yaxshilanish bir yilda 37.78 barobar o'sish beradi.",
      "2 daqiqa qoidasi: yangi odatni boshlash juda oson bo'lishi kerak.",
      "Shaxsiyatga asoslangan odatlar: «Men kitob o'qimoqchiman» emas, «Men kitobxonman»."
    ],
    quotes: [
      "Siz o'z maqsadlaringiz darajasiga ko'tarilmaysiz, balki tizimlaringiz darajasiga tushasiz.",
      "Odatlar — bu o'zini takomillashtirishning murakkab foizidir.",
      "Har bir harakatingiz — qanday inson bo'lishni xohlashingiz uchun berilgan ovozdir."
    ],
    tableOfContents: [
      { number: 1, title: "Atom odatlarning hayratlanarli kuchi", pages: "1–62", summary: "1% qoidasi, yashirin imkoniyatlar vodiysi va tizimlar ustunligi." },
      { number: 2, title: "1-qonun: Uni yaqqol qiling", pages: "63–124", summary: "Odatlar kartasi, amalga oshirish niyati va muhitni loyihalash." },
      { number: 3, title: "2-qonun: Uni jozibali qiling", pages: "125–186", summary: "Dofamin sikli, istaklar bog'lanishi va ijtimoiy muhit ta'siri." },
      { number: 4, title: "3 va 4-qonunlar: Oson va Qoniqarli", pages: "187–268", summary: "2 daqiqa qoidasi, odatlar trekeri va zanjirni uzmaslik." },
      { number: 5, title: "Ilg'or taktikalar", pages: "269–320", summary: "Oltin qoida (Goldilocks) va zerikishni yengish." },
    ],
    reviews: [
      {
        id: 'rev-ao-1',
        user: 'Shahnoza Karimova',
        avatar: 'SK',
        date: '2026-12-04',
        rating: 5,
        comment: "2 daqiqa qoidasi tufayli har kuni kamida 20 bet kitob o'qiydigan bo'ldim!"
      }
    ],
    chapters: [
      {
        title: "1-bob: 1 foizlik o'zgarishlarning mo'jizasi",
        content: [
          "Ko'pchiligimiz katta natija uchun katta harakat kerak deb o'ylaymiz. Ammo kundalik hayotda kichik, deyarli sezilmaydigan yaxshilanishlar vaqt o'tishi bilan aql bovar qilmas farq yaratadi.",
          "Matematik hisobga ko'ra, agar har kuni bor-yo'g'i 1% yaxshilansangiz, yil oxirida avvalgi holatingizdan 37 barobar samaraliroq bo'lasiz. Aksincha, har kuni 1% yomonlashsangiz, natija deyarli nolga tushadi."
        ]
      },
      {
        title: "2-bob: Odatlar shaxsiyatni qanday shakllantiradi",
        content: [
          "Odatlarni o'zgartirishning uch qatlami bor: natijalar, jarayonlar va shaxsiyat. Eng mustahkam o'zgarish ichkaridan — o'zingizga bo'lgan ishonch va shaxsiyatdan boshlanadi.",
          "Maqsad marafon yugurish emas, balki yuguruvchiga aylanishdir. Maqsad kitobni tugatish emas, balki kitobxonga aylanishdir."
        ]
      },
      {
        title: "3-bob: Muhit irodadan kuchliroq",
        content: [
          "Agar telefon yostig'ingiz yonida tursa, ertalab ijtimoiy tarmoqqa kirish odati yengadi. Agar stol ustida ochiq kitob tursa, qo'lingiz o'z-o'zidan kitobga cho'ziladi.",
          "Muvaffaqiyatli odamlar iroda kuchiga tayanmaydi — ular yaxshi odatlarni ko'rinadigan va oson, yomon odatlarni esa ko'rinmas va qiyin qilib qo'yadi."
        ]
      },
      {
        title: "4-bob: Zanjirni uzmang",
        content: [
          "Hech qachon ketma-ket ikki kun o'tkazib yubormang. Bir kun charchoq yoki favqulodda ish tufayli o'qiy olmasangiz, bu muammo emas. Ammo ertasi kuni albatta qayta boshlang — chunki muvaffaqiyat mukammallikda emas, barqarorlikdadir."
        ]
      }
    ]
  },
  {
    id: 'deep-work',
    title: 'Diqqat (Deep Work)',
    subtitle: "Chalg'ituvchi dunyoda chuqur fikrlash va noyob natija yaratish qoidalari",
    author: 'Kel Nyuport',
    authorBio:
      "Kel Nyuport — Jorjtaun universiteti kompyuter fanlari professori va zamonaviy samaradorlik bo'yicha eng nufuzli mualliflardan biri.",
    category: 'psixologiya',
    categoryLabel: 'Rivojlanish',
    featured: false,
    coverTheme: {
      gradient: 'linear-gradient(145deg, #0c4a6e 0%, #0369a1 52%, #14b8a6 100%)',
      accent: '#2dd4bf',
      pattern: 'focus',
      spine: '#082f49',
      badge: 'Produktivlik',
    },
    year: 2016,
    publisher: 'Factor Books',
    language: "O'zbek tiliga tarjima",
    pages: 296,
    readTime: '6 soat 10 daqiqa',
    isbn: '978-9943-78-401-6',
    ageLimit: '14+',
    fileSize: '1.9 MB',
    formats: ['HTML', 'TXT', 'PDF'],
    rating: 4.8,
    reviewsCount: 980,
    downloadsCount: 15600,
    readsCount: 24300,
    ratingBreakdown: { 5: 83, 4: 13, 3: 3, 2: 1, 1: 0 },
    tags: ['Fokus', 'Chuqur ish', 'Raqamli minimalizm', 'Karyera'],
    shortDesc:
      "Har besh daqiqada xabarnomalarga chalg'iyotgan zamonda uzluksiz chuqur diqqat qobiliyati qanday qilib sizni o'z sohangizning tengsiz ustasiga aylantiradi?",
    fullDescription: [
      "Kel Nyuport zamonaviy iqtisodiyotda ikki xil qobiliyat eng qimmatli ekanligini ta'kidlaydi: murakkab bilimlarni tez o'zlashtirish va yuqori sifatli natijani tez yaratish. Ikkalasi ham «Chuqur ish» (Deep Work) — chalg'ituvchi omillarsiz to'liq diqqat jamlash qobiliyatiga bog'liq.",
      "Muallif kun tartibini bloklarga bo'lish, ijtimoiy tarmoqlardan ongli voz kechish, zerikishga chidashni mashq qilish va ish kunini aniq vaqtda tugatish marosimlari haqida batafsil so'z yuritadi."
    ],
    keyTakeaways: [
      "Sayoz ish (xabarlar, cheksiz yig'ilishlar) band ko'rsatadi, lekin haqiqiy qiymat yaratmaydi.",
      "Har bir vazifa almashinuvi «diqqat qoldig'i» qoldirib, unumdorlikni 40% gacha tushiradi.",
      "Kunning eng sermahsul 3–4 soatini faqat eng muhim intellektual ishga ajrating."
    ],
    quotes: [
      "Chuqur ish qobiliyati tobora kamyoblashib bormoqda, ayni paytda uning qiymati keskin oshib bormoqda.",
      "Siz nima haqida o'ylasangiz, hayotingiz shundan iborat bo'ladi — diqqatingizni ehtiyot qiling."
    ],
    tableOfContents: [
      { number: 1, title: "Chuqur ish g'oyasi va uning qiymati", pages: "1–84", summary: "Axborot iqtisodiyotida diqqatning iqtisodiy kuchi." },
      { number: 2, title: "1-qoida: Chuqur ishlang", pages: "85–158", summary: "Monastik, bimodalli va ritmik jadvallar tuzish." },
      { number: 3, title: "2-qoida: Zerikishni qabul qiling", pages: "159–214", summary: "Miyani doimiy chalg'ishga o'rganishdan qutqarish." },
      { number: 4, title: "3 va 4-qoidalar: Sayoz ishni kamaytirish", pages: "215–296", summary: "Ijtimoiy tarmoqlar filtri va kechki dam olish marosimi." },
    ],
    reviews: [
      {
        id: 'rev-dw-1',
        user: 'Otabek Xolmatov',
        avatar: 'OX',
        date: '2026-11-15',
        rating: 5,
        comment: "Pomodoro va 90 daqiqalik chuqur sessiyalar bilan o'qish tezligim ikki barobar oshdi."
      }
    ],
    chapters: [
      {
        title: "Chuqur ish va Sayoz ish farqi",
        content: [
          "Chuqur ish — bu chalg'ishlardan xoli muhitda kognitiv imkoniyatlaringizni maksimal darajada ishlatib bajariladigan kasbiy faoliyatdir. Bunday mehnat yangi qiymat yaratadi va uni boshqalar osonlikcha takrorlay olmaydi.",
          "Sayoz ish esa logistika xarakteridagi, tez-tez chalg'igan holda ham bajariladigan vazifalardir. Zamonaviy mutaxassislarning eng katta xatosi — sayoz ishni haqiqiy natija deb o'ylashidir."
        ]
      },
      {
        title: "Diqqat qoldig'i tuzog'i",
        content: [
          "Tadqiqotlar shuni ko'rsatadiki, bir vazifadan boshqasiga o'tganingizda, diqqatingiz darhol to'liq ko'chmaydi. Uning bir qismi oldingi vazifada qolib ketadi. Agar har 10 daqiqada telefoningizga qarasangiz, miyangiz hech qachon to'liq quvvatga chiqa olmaydi."
        ]
      },
      {
        title: "Ritmik chuqur ish jadvali",
        content: [
          "Eng samarali usul — har kuni aynan bir xil vaqtda, masalan, ertalab 8:00 dan 11:00 gacha telefonni boshqa xonaga qo'yib, faqat bitta murakkab vazifa bilan shug'ullanishdir.",
          "Kalendaringizda ketma-ket uzilmagan kunlarni belgilab boring — bu sizda kuchli intizom hissini uyg'otadi."
        ]
      },
      {
        title: "Kechki to'xtatish marosimi",
        content: [
          "Soat 18:00 dan keyin ish haqida o'ylashni to'xtating. Sifatli dam olish ertangi chuqur fikrlash uchun zarur bo'lgan aqliy quvvatni tiklaydi."
        ]
      }
    ]
  },
  {
    id: 'sapiens',
    title: 'Sapiens: Insoniyatning qisqacha tarixi',
    subtitle: "Tosh asridan sun'iy intellekt davrigacha bo'lgan hayratlanarli sayohat",
    author: 'Yuval Noy Harari',
    authorBio:
      "Yuval Noy Harari — Quddus universiteti tarix professori, «Sapiens», «Homo Deus» va «21-asr uchun 21 saboq» kabi jahon bestsellerlari muallifi.",
    category: 'tarix',
    categoryLabel: 'Tarix va Fan',
    featured: true,
    coverTheme: {
      gradient: 'linear-gradient(145deg, #31102f 0%, #701a75 48%, #f43f5e 100%)',
      accent: '#fda4af',
      pattern: 'cosmos',
      spine: '#1e081d',
      badge: 'Ilmiy-ommabop',
    },
    year: 2011,
    publisher: 'Asaxiy Books',
    language: "O'zbek tiliga tarjima",
    pages: 512,
    readTime: '11 soat 00 daqiqa',
    isbn: '978-9943-65-332-2',
    ageLimit: '16+',
    fileSize: '3.4 MB',
    formats: ['HTML', 'TXT', 'PDF'],
    rating: 4.8,
    reviewsCount: 1750,
    downloadsCount: 25800,
    readsCount: 42100,
    ratingBreakdown: { 5: 85, 4: 11, 3: 3, 2: 1, 1: 0 },
    tags: ['Tarix', 'Antropologiya', 'Sivilizatsiya', 'Fan', 'Kelajak'],
    shortDesc:
      "Nima uchun aynan Homo sapiens yer yuzining hukmdoriga aylandi? Kognitiv, qishloq xo'jaligi va ilmiy inqiloblar insoniyatni qayerga yetaklamoqda?",
    fullDescription: [
      "Bundan 100 ming yil muqaddam yer yuzida kamida olti xil inson turi yashagan, bugun esa faqat biz — Homo sapiens qolganmiz. Yuval Noy Harari bu fenomenning sabablarini biologiya, tarix, iqtisodiyot va sotsiologiya kesishmasida tahlil qiladi.",
      "Kitob insoniyat tarixidagi uchta buyuk burilish nuqtasini — Kognitiv inqilob, Qishloq xo'jaligi inqilobi va Ilmiy inqilobni — kutilmagan, dadil va nihoyatda qiziqarli rakursdan ochib beradi.",
      "Pullar, imperiyalar, dinlar va yirik kompaniyalar qanday qilib millionlab notanish odamlarni bir maqsad yo'lida hamkorlik qilishga o'rgatgani haqidagi boblar kitobxon dunyoqarashini tubdan kengaytiradi."
    ],
    keyTakeaways: [
      "Insoniyatning eng katta ustunligi — jismoniy kuch emas, balki umumiy g'oyalar atrofida katta jamoa bo'lib hamkorlik qila olishidir.",
      "Ilmiy inqilob «biz hamma narsani bilmaymiz» degan tan olishdan boshlangan.",
      "Tarixni tushunish kelajak texnologiyalari qarshisida ongli tanlov qilishga yordam beradi."
    ],
    quotes: [
      "Ilmiy inqilob bilim inqilobi emas, balki bilimsizlik inqilobi edi — buyuk kashfiyotlar «biz bilmaymiz» deyishdan boshlangan.",
      "Tarix — muqarrar taqdir emas, balki cheksiz imkoniyatlar ufqidir."
    ],
    tableOfContents: [
      { number: 1, title: "Kognitiv inqilob", pages: "1–118", summary: "Tilning paydo bo'lishi va jamoaviy hamkorlikning boshlanishi." },
      { number: 2, title: "Qishloq xo'jaligi inqilobi", pages: "119–234", summary: "Bug'doyni xonakilashtirish, ilk shaharlar va yozuv ixtirosi." },
      { number: 3, title: "Insoniyatning birlashuvi", pages: "235–364", summary: "Pul, savdo yo'llari va madaniyatlar almashinuvi." },
      { number: 4, title: "Ilmiy inqilob va kelajak", pages: "365–512", summary: "Ilm-fan, sanoat, baxt masalasi va biotexnologiya asri." },
    ],
    reviews: [
      {
        id: 'rev-sap-1',
        user: 'Temurmalik Rustamov',
        avatar: 'TR',
        date: '2026-11-28',
        rating: 5,
        comment: "Tarixga mutlaqo yangi ko'z bilan qaradim. O'qish juda maroqli."
      }
    ],
    chapters: [
      {
        title: "1-qism: Kognitiv inqilob va til qudrati",
        content: [
          "Taxminan 70 ming yil muqaddam Homo sapiens miyasida sodir bo'lgan o'zgarish insoniyatga murakkab g'oyalarni ifodalash, kelajakni rejalashtirish va yirik guruhlarga birlashish imkonini berdi.",
          "Yuz ellik kishidan katta guruhlarda hamkorlik qilish qobiliyati — insoniyatning eng buyuk sivilizatsiyalarni barpo etishiga poydevor bo'ldi."
        ]
      },
      {
        title: "2-qism: Yozuv va xotira inqilobi",
        content: [
          "Shumerliklar dastlabki mixxat belgilarini she'r yozish uchun emas, balki don va soliq hisob-kitoblarini yuritish uchun o'ylab topdilar. Ammo ko'p o'tmay yozuv insoniyat xotirasini miya chegarasidan tashqariga olib chiqdi.",
          "Bugungi raqamli kodlar va ma'lumotlar bazalari ham o'sha qadimgi loy taxtachalarining zamonaviy davomidir."
        ]
      },
      {
        title: "3-qism: Bilimsizlikni tan olish — Ilm ibtidosi",
        content: [
          "Qadimgi xaritalarda noma'lum dengizlar chetiga «Bu yerda ajdarlar bor» deb yozilar edi. Ilmiy inqilob davri xaritashunoslari esa bo'sh joy qoldirishni boshladilar — bu «biz hali bu yerni kashf qilmadik, borib ko'rishimiz kerak» degan jasoratli bayonot edi."
        ]
      },
      {
        title: "4-qism: Kelajak mas'uliyati",
        content: [
          "Bugun insoniyat qo'lida mislsiz texnologik qudrat mujassam. Eng muhim savol «biz nimalarga qodirmiz?» emas, balki «biz qanday dunyoda yashashni xohlaymiz?» degan savoldir."
        ]
      }
    ]
  },
  {
    id: 'react-architecture',
    title: 'Zamonaviy React va Frontend Arxitekturasi',
    subtitle: "Komponentlar dizayni, Performance, Glassmorphism UI va real loyiha standartlari",
    author: 'Azizbek Karimov',
    authorBio:
      "Azizbek Karimov — Senior Frontend Arxitektor va texnik muallif. 10 yildan ortiq vaqt davomida yuqori yuklamali web-ilovalar va dizayn tizimlari ustida ishlagan.",
    category: 'it',
    categoryLabel: 'IT va Dasturlash',
    featured: false,
    coverTheme: {
      gradient: 'linear-gradient(145deg, #0f172a 0%, #2563eb 52%, #06b6d4 100%)',
      accent: '#67e8f9',
      pattern: 'grid',
      spine: '#090f1d',
      badge: 'Yangi 2026',
    },
    year: 2026,
    publisher: 'UzDev Press',
    language: "O'zbek tili (Lotin)",
    pages: 340,
    readTime: '7 soat 20 daqiqa',
    isbn: '978-9943-90-104-5',
    ageLimit: '12+',
    fileSize: '2.9 MB',
    formats: ['HTML', 'TXT', 'PDF'],
    rating: 4.9,
    reviewsCount: 640,
    downloadsCount: 14200,
    readsCount: 21500,
    ratingBreakdown: { 5: 90, 4: 8, 3: 2, 2: 0, 1: 0 },
    tags: ['React', 'JavaScript', 'CSS Glassmorphism', 'UI/UX', 'Mobile-First'],
    shortDesc:
      "React loyihalarini bitta faylga tiqib qo'ymasdan modullarga bo'lish, iOS darajasidagi silliq animatsiyalar va tez ishlovchi frontend arxitekturasini qurish.",
    fullDescription: [
      "Ko'plab boshlovchi dasturchilar barcha kodni bitta katta faylga yozib, loyiha kengaygan sari uni boshqarishda qiynaladilar. Ushbu kitob React ilovalarini haqiqiy real loyihalar talabiga mos ravishda papkalar va modullarga ajratishni o'rgatadi.",
      "Unda CSS Custom Properties yordamida Dark/Light mavzular yaratish, GPU-tezlashtirilgan animatsiyalar, responsive mobile-first dizayn (iPhone tab bar va bottom sheet namunalari) hamda custom hooklar arxitekturasi amaliy misollar bilan tushuntirilgan."
    ],
    keyTakeaways: [
      "Komponentlarni UI, Data, Hooks va Utils qatlamlariga ajratish loyiha barqarorligini ta'minlaydi.",
      "Glassmorphism effektlari ortida boy rangli fon bo'lgandagina haqiqiy chuqurlik beradi.",
      "Mobil foydalanuvchilar uchun bosh barmoq yetadigan pastki navigatsiya (Bottom Tab Bar) eng qulay yechimdir."
    ],
    quotes: [
      "Yaxshi interfeys foydalanuvchini o'ylantirmaydi — u qo'lda tabiiy ravishda oqadi.",
      "Modullarga bo'lingan kod — jamoaviy ish va kelajakdagi kengayish kalitidir."
    ],
    tableOfContents: [
      { number: 1, title: "Loyiha tuzilmasi va Modullilik", pages: "1–78", summary: "Components, hooks, data va styles papkalarini to'g'ri tashkil etish." },
      { number: 2, title: "Zamonaviy CSS va Blur Effektlar", pages: "79–165", summary: "Backdrop-filter, iOS Spring Easing va yorug'/tungi mavzular." },
      { number: 3, title: "State boshqaruvi va LocalStorage", pages: "166–245", summary: "Custom hooklar, qidiruv va filtrlash optimizatsiyasi." },
      { number: 4, title: "Deploy va GitHub Workflow", pages: "246–340", summary: "Vite build, README hujjatlashtirish va GitHub Pages/Vercel." },
    ],
    reviews: [
      {
        id: 'rev-ra-1',
        user: 'Muhammadali Toxirov',
        avatar: 'MT',
        date: '2026-12-06',
        rating: 5,
        comment: "Aynan o'zbek tilida bunday zamonaviy frontend kitob yetishmayotgan edi!"
      }
    ],
    chapters: [
      {
        title: "1-bob: Nega kodni alohida fayllarga bo'lish shart?",
        content: [
          "Har bir professional frontend muhandisining birinchi qoidasi — mas'uliyatlarni ajratish (Separation of Concerns). Bitta index faylga minglab qator kod yozish vaqtinchalik qulay tuyulsa-da, keyinchalik xato topishni va dizaynni yangilashni qiyinlashtiradi.",
          "Har bir komponent o'zining `.jsx` mantiqi va `.css` uslubiga ega bo'lganda, loyihaning istalgan qismini boshqa joyni buzmasdan takomillashtirish mumkin."
        ]
      },
      {
        title: "2-bob: iOS Glassmorphism sirlari",
        content: [
          "Haqiqiy iPhone effekti faqatgina yarim shaffof fon emas. U uchta elementning uyg'unligidir: `backdrop-filter: blur(24px) saturate(185%)`, nozik yorqin qirra (`1px solid rgba(255,255,255,0.18)`) va ichki yuqori nur (`inset 0 1px 0`).",
          "Bundan tashqari, shisha ortida harakatlanuvchi yumshoq rangli gradient doiralar bo'lsa, foydalanuvchi sahifani aylantirganda chuqurlik va jonlilik yaqqol seziladi."
        ]
      },
      {
        title: "3-bob: Mobil-birinchi (Mobile-First) tajriba",
        content: [
          "Bugungi kunda foydalanuvchilarning 75 foizdan ortig'i saytlarga smartfondan kiradi. Shuning uchun mobil versiya shunchaki kichraytirilgan desktop emas, balki alohida ilova kabi his etilishi kerak.",
          "Pastki suzuvchi tab-panel va pastdan yumshoq ko'tariluvchi modallar (Bottom Sheet) mobil foydalanuvchiga ajoyib qulaylik beradi."
        ]
      },
      {
        title: "4-bob: GitHubga tayyor loyiha",
        content: [
          "Loyihangizni GitHubga yuklashdan avval `.gitignore` faylida `node_modules` va `dist` chiqarib tashlanganiga, `README.md` esa loyiha imkoniyatlari va ishga tushirish buyruqlarini aniq tushuntirishiga ishonch hosil qiling."
        ]
      }
    ]
  },
  {
    id: 'mirzo-ulugbek',
    title: 'Mirzo Ulug‘bek va Ziji Jadidi Ko‘ragoniy',
    subtitle: "Samarqand rasadxonasi, yulduzlar jadvali va Temuriylar Renessansi",
    author: 'Akademik Tahlil To‘plami',
    authorBio:
      "O'zbekiston ilm-fan tarixchilari va astronomlari hamkorligida tayyorlangan ushbu nashr XV asr Samarqand ilmiy maktabining jahon sivilizatsiyasiga qo'shgan hissasini yoritadi.",
    category: 'tarix',
    categoryLabel: 'Tarix va Fan',
    featured: false,
    coverTheme: {
      gradient: 'linear-gradient(145deg, #082f49 0%, #1e3a8a 50%, #eab308 100%)',
      accent: '#fde047',
      pattern: 'stars',
      spine: '#051b2b',
      badge: 'Ilmiy Meros',
    },
    year: 2023,
    publisher: 'Fan va Texnologiya',
    language: "O'zbek tili (Lotin)",
    pages: 384,
    readTime: '8 soat 05 daqiqa',
    isbn: '978-9943-55-774-9',
    ageLimit: '12+',
    fileSize: '2.8 MB',
    formats: ['HTML', 'TXT', 'PDF'],
    rating: 4.8,
    reviewsCount: 512,
    downloadsCount: 9840,
    readsCount: 16200,
    ratingBreakdown: { 5: 86, 4: 11, 3: 2, 2: 1, 1: 0 },
    tags: ['Astronomiya', 'Samarqand', 'Ulug‘bek', 'Renessans', 'Matematika'],
    shortDesc:
      "XV asrda Samarqandda barpo etilgan ulkan rasadxona, 1018 ta yulduz koordinatasi va quyosh yili uzunligini hayratlanarli aniqlikda hisoblagan olimlar faoliyati.",
    fullDescription: [
      "Mirzo Ulug'bek nafaqat buyuk davlat arbobi, balki o'z davrining eng peshqadam astronomi va matematigi edi. U 1420-yillarda Samarqandda qurdirgan rasadxona va madrasada Qozizoda Rumiy, G'iyosiddin Jamshid Koshiy hamda Ali Qushchi kabi allomalar bilan hamkorlikda olamshumul kashfiyotlar qilgan.",
      "«Ziji Jadidi Ko'ragoniy» asari 1018 ta yulduzning aniq joylashuvini qamrab olib, asrlar davomida Yevropa va Sharq astronomlari uchun asosiy qo'llanma bo'lib xizmat qilgan."
    ],
    keyTakeaways: [
      "Ulug'bek hisoblagan yil davomiyligi zamonaviy atom soatlaridan bor-yo'g'i 58 soniyaga farq qiladi.",
      "Ilm-fan taraqqiyoti kuchli maktab, ustoz-shogird an'anasi va jamoaviy izlanishga tayanadi.",
      "Samarqand madrasasi o'z davrining xalqaro universiteti vazifasini bajargan."
    ],
    quotes: [
      "Dinlar tuman kabi tarqalib ketadi, podshohliklar yo'qoladi, ammo olimlarning asarlari abadiy qoladi.",
      "Ilm olish har bir erkak va ayol uchun farzdir."
    ],
    tableOfContents: [
      { number: 1, title: "Samarqand — ilm poytaxti", pages: "1–94", summary: "Registon maydonidagi madrasa va ilk ilmiy bahslar." },
      { number: 2, title: "Rasadxona mo'jizasi", pages: "95–198", summary: "40 metrlik ulkan sekstantning qurilishi va ishlash printsipi." },
      { number: 3, title: "1018 yulduz xaritasi", pages: "199–310", summary: "Ziji Ko'ragoniyning tuzilishi va trigonometrik jadvallar." },
      { number: 4, title: "Ali Qushchi va jahon ilmiga ta'sir", pages: "311–384", summary: "Ilmiy merosning Istanbul va Yevropaga tarqalishi." },
    ],
    reviews: [
      {
        id: 'rev-mu-1',
        user: 'Farrux Shokirov',
        avatar: 'FS',
        date: '2026-10-20',
        rating: 5,
        comment: "Ajdodlarimizning ilmiy yutuqlari bilan faxrlandim. Juda tushunarli tilda yozilgan."
      }
    ],
    chapters: [
      {
        title: "Samarqanddagi ulug' akademiya",
        content: [
          "XV asr boshlarida Samarqand osmoni ostida noyob ilmiy muhit shakllandi. Mirzo Ulug'bek o'z saroyiga eng kuchli riyoziyotchilar va falakiyot olimlarini to'pladi.",
          "U tashkil etgan madrasada ma'ruzalar tinglash uchun Yaqin Sharq va Markaziy Osiyoning turli shaharlaridan yuzlab talabalar kelar edi."
        ]
      },
      {
        title: "Tosh sekstant va yulduzlar hisobi",
        content: [
          "Ko'hak tepaligida qad rostlagan uch qavatli rasadxonaning markazida ulkan marmar yoy — sekstant joylashgan edi. Quyosh va sayyoralar nuri maxsus tuynukdan o'tib, marmar sirtdagi darajalarga tushar va nihoyatda aniq o'lchovlar olinar edi.",
          "Natijada «Ziji Jadidi Ko'ragoniy» yaratildi — unda bir yilning uzunligi 365 kun, 6 soat, 10 daqiqa va 8 soniya deb hisoblangan!"
        ]
      },
      {
        title: "Abadiy ilmiy meros",
        content: [
          "Ulug'bekning sadoqatli shogirdi Ali Qushchi ustozining ilmiy qo'lyozmalarini saqlab qolib, ularni jahon ilm-faniga yetkazdi. Bugun Oydagi kraterlardan biri va ko'plab ilmiy markazlar Mirzo Ulug'bek nomi bilan ataladi."
        ]
      },
      {
        title: "Yangi avlodga chaqiriq",
        content: [
          "Samarqand rasadxonasi bizga bir haqiqatni eslatib turadi: ilmga sarmoya kiritgan va tafakkurni qadrlagan xalq hech qachon tarix sahnasidan tushmaydi."
        ]
      }
    ]
  }
];
