# Leonida Kalauz – GTA VI magyar küldetéskalauz (web)

Önálló, GitHub Pagesen futó magyar GTA VI kalauz: az első **40 főküldetés** lépésről
lépésre, angol célfeliratokkal és magyar magyarázattal, **18 Easter Egg** és
**35 WAiNK Különlegesség** képpel, térképjelölővel, kereséssel és szűrőkkel.
A haladás (kész küldetések, lépéspipák, megtalált titkok, gyűjthetők) a böngésző
`localStorage`-ában tárolódik, és **haladáskóddal exportálható/importálható**
másik eszközre vagy böngészőbe. Telepíthető appként (PWA) is működik, offline móddal.

Ez a változat a korábbi WordPress plugin (v0.5.1) tartalmát viszi tovább önálló
weboldalként, azonos tárolókulcsokkal, így a haladáskód a két változat között is
kompatibilis. A későbbi Android app alapja is ez a webes változat lesz.

## Fájlok

- `index.html` – a teljes kalauz oldala
- `styles.css` – neon dizájn (telefonon egymás alatti fejléc)
- `app.js` – szűrők, keresés, térképek, haladás, export/import, PWA
- `data.js` – küldetés-, Easter Egg- és gyűjthető-adatok (`window.LK_DATA`)
- `images-*.js` – a képek base64 data URI-ként beágyazva (`window.LK_IMAGES`),
  lusta betöltéssel; külön bináris képfájl nincs a repóban
- `manifest.webmanifest`, `sw.js` – PWA manifest és offline service worker
- `SOURCES.md` – forrásnapló (adat- és képforrások, ellenőrzési dátumok)

## Frissítés

1. A tartalom módosítása után emeld a verziót a `sw.js` `LK_CACHE` nevében
   (pl. `leonida-kalauz-web-v2`), különben a régi gyorsítótár maradhat aktív.
2. Commitold és pushold a `main` ágra; a GitHub Pages automatikusan újraépül.
3. Új képekhez a megfelelő `images-*.js` fájl térképébe kell új bejegyzés
   (`"kategoria/fajlnev": "data:image/webp;base64,..."`), és az `index.html`-ben
   `data-img="kategoria/fajlnev"` attribútumú `<img>` hivatkozik rá.

## Jog

Nem hivatalos rajongói kalauz, nem áll kapcsolatban a Rockstar Games-szel.
A Grand Theft Auto VI, Jason, Lucia, Leonida, a promókép, a játékképek és a térkép
a Rockstar Games tulajdonai. A magyar leírások eredeti megfogalmazásúak.

Harmony Development Team
