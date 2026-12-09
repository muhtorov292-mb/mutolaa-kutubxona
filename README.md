# Mutolaa — Zamonaviy Elektron Kutubxona

**Mutolaa** — iOS / iPhone Glassmorphism (Blur) uslubida yaratilgan, mobil qurilmalar va kompyuterlar uchun moslashuvchan zamonaviy elektron kutubxona frontend ilovasi (React + Vite).

## Asosiy imkoniyatlar

- **iPhone iOS Glassmorphism dizayni**: `backdrop-filter: blur()` qatlamlari, ortidagi harakatlanuvchi rangli ambient orblar, pastki suzuvchi mobil Tab Bar, hamda telefondan kirilganda pastdan ochiluvchi Bottom Sheet modallar.
- **Kitoblar haqida batafsil ma'lumot**: Har bir kitob uchun muallif tarjimai holi, to'liq annotatsiya, asosiy xulosalar, boblar mundarijasi, mashhur iqtiboslar (1 bosishda nusxalash), texnik pasport (ISBN, sahifalar, nashriyot, yil, hajm) va interaktiv sharhlar tizimi.
- **Onlayn Kitob O'quvchi (Reader)**: Boblar bo'yicha o'tish, Yorug' / Sepia / Tungi rejimlar, shrift o'lchami va turini (Serif / Sans) sozlash, mundarija paneli hamda o'qish jarayonini `localStorage` da avtomatik saqlash.
- **Offline yuklab olish**: Kitoblarni **HTML (Offline E-Kitob)**, **TXT** yoki **PDF (Chop etish / Saqlash)** ko'rinishida yuklab olish.
- **Tezkor qidiruv va saralash**: Kategoriya filtrlari, `/` tugmasi bilan tezkor qidiruv, reyting/yangi nashr/mashhurlik bo'yicha saralash va Sevimlilar (Saqlanganlar) bo'limi.

## Loyiha tuzilmasi (Modulli arxitektura)

```text
src/
├── components/
│   ├── BookCard/          # Kitob kartochkasi va tezkor tugmalar
│   ├── BookCover/         # 3D effektli vektor muqovalar
│   ├── BookDetailModal/   # Batafsil ma'lumot, mundarija, iqtiboslar va sharhlar
│   ├── BookGrid/          # Haftaning sara kitoblari va katalog setkasi
│   ├── CategoryFilter/    # Kategoriya va saralash filtrlari
│   ├── DownloadModal/     # Format tanlash va yuklab olish oynasi
│   ├── Footer/            # Sayt quyi qismi
│   ├── Hero/              # Bosh sahifa vitrinasi
│   ├── MobileTabBar/      # iPhone uslubidagi pastki navigatsiya
│   ├── Navbar/            # Yuqori shaffof navigatsiya va qidiruv
│   ├── OnlineReader/      # To'liq ekranli onlayn o'quvchi
│   └── StatsAndQuotes/    # Kutubxona afzalliklari va iqtibos
├── data/
│   ├── books/             # Kitoblar bazasi (O'zbek, Jahon, IT va Rivojlanish)
│   ├── booksData.js       # Kitoblarni birlashtiruvchi modul
│   └── categoriesData.js  # Kategoriyalar va saralash turlari
├── hooks/
│   └── useLocalStorage.js # Ma'lumotlarni brauzerda saqlash hooki
├── styles/                # variables.css, glass.css, animations.css, global.css
└── utils/
    └── downloadHelper.js  # HTML / TXT / PDF fayllarni generatsiya qilish
```

## Ishga tushirish

```bash
# Bog'liqliklarni o'rnatish
npm install

# Dasturlash serverini ishga tushirish
npm run dev

# Production (GitHub Pages / Vercel) uchun yig'ish
npm run build
```
