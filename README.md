# Picked Studio, web (picked.cz)

Web studia ve třech jazycích (CZ, EN, DE) o šesti stránkách:

| Stránka | Adresa | Tvar z bodů |
| --- | --- | --- |
| Úvod | `/` | logo „picked studio“, notebook, vrstvy webu, „Vaše firma“, videorámeček, zavináč |
| Služby a ceník | `/sluzby/` | notebook, mobil (program na úpravy), „4 990 Kč“ |
| Vyzkoušejte | `/vyzkousejte/` | to, co návštěvník napíše, s volbou barvy, písma, tvaru bodů, pohybu a velikosti |
| O nás | `/o-nas/` | videorámeček, vrstvy, zavináč |
| Dotazy | `/dotazy/` | otazník |
| Kontakt | `/kontakt/` | zavináč |

Na pozadí je 3D scéna z asi 9 000 bodů. Každá sekce si řekne o svůj tvar a body se do něj přelijí, když je sekce uprostřed obrazovky. Funguje to i při přechodu mezi stránkami (stránka se nenačítá znovu) a při psaní. Limetkové body tvoří tečku nad i. Body uhýbají kurzoru.

## Spuštění

```
npm install
npm run dev      # http://localhost:5174
npm run build    # hotový web ve složce dist/
```

`npm run build` zapíše do `dist/` i složky `sluzby/`, `vyzkousejte/`, `o-nas/`, `dotazy/` a `kontakt/`, každou s vlastním `index.html`. Web se tak dá nahrát na obyčejný hosting bez dalšího nastavování.

Jazyk se volí přepínačem, uloží se a jde i přes adresu: `?lang=cs`, `?lang=en`, `?lang=de`.

## Co je potřeba doplnit

| Co | Kde |
| --- | --- |
| Fotka na O nás | uložit do `public/` (třeba `foto.jpg`) a v `src/i18n.tsx` nastavit `CONTACT.photo: "/foto.jpg"`. Dokud je prázdné, stránka fotku neukazuje. |

Návštěvnost počítá Umami (`src/analytics.ts`, cloud.umami.is, bez cookies, data v EU). ID webu je `CONTACT.analyticsId`; když je prázdné, nepočítá se nic. Vlastní prohlížeč vyřadíte adresou picked.cz/#nepocitat, zpět ho zařadí /#pocitat.

Kontaktní formulář (`src/ContactForm.tsx`) posílá zprávy přes Formspark na info@picked.cz. ID formuláře je `CONTACT.formId`; když je prázdné, „Napište nám“ otevře poštovní program.

Jméno, IČO, sídlo, e-mail a telefon jsou v `src/i18n.tsx`, objekt `CONTACT`. Jméno, IČO a sídlo jsou i v textu `privacy` ve všech třech jazycích.

Ceny se mění v `src/i18n.tsx`, `pricing.list`; jsou zmíněné i v `pageText` a `index.text`.

## Soubory

- `src/router.tsx` určuje adresy stránek a přepíná mezi nimi bez načítání.
- `src/App.tsx` obsahuje stránky z komponent Astryx (téma Vante). Tvar bodů nastavuje atribut `shape` u každé sekce (`Stop`).
- `src/scene/ParticleScene.tsx` je 3D scéna (React Three Fiber). Tvary se kreslí ve funkcích `wordmark`, `laptop`, `typed`, `layers`, `video`, `phone`, `question` a `at`; klíče tvarů popisuje `src/scene/motion.ts`.
- `src/scene/motion.ts` uchovává aktuální tvar, pozici myši, volby ze stránky Vyzkoušejte a barvy.
- `src/i18n.tsx` jsou všechny texty CZ, EN a DE.
- `src/themes/vante/` je vzhled webu; písma se načítají z vlastního serveru, ne z Googlu.
- `src/site.css` styluje 3D vrstvu, menu a sekce.
- `vite.config.ts` při buildu vytvoří složky stránek a jejich popisy pro vyhledávače.

Při omezení pohybu v systému (`prefers-reduced-motion`) se scéna nehýbe a obsah se zobrazí bez animace.

## Až budou první zakázky

Sekce „Naše práce“ zatím chybí, protože na webu nemají být vymyšlené projekty. Až budou první hotové zakázky, přidá se jako další stránka nebo sekce na úvod.

## Zámek s PINem (dokud web není hotový)

Před webem je okno s PINem (`src/Gate.tsx`). V kódu je jen otisk PINu (`src/pin.ts`), samotný PIN ne. Obsah webu se stáhne až po zadání správného PINu a prohlížeč si ho zapamatuje. Je to ochrana proti běžným návštěvníkům a vyhledávačům, ne proti někomu, kdo umí číst zdrojový kód.

- Změnit PIN: `npm run pin -- 1234`, pak commit a push.
- **Při spuštění webu:** `npm run pin -- off`, pak commit a push. Názvy a popisy stránek, náhled pro sdílení, `robots.txt` a `sitemap.xml` se při buildu zapnou samy (`vite.config.ts`).
