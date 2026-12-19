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

Všechno označené na webu žlutým štítkem „vzor“ jsou ukázkové údaje:

| Co | Kde |
| --- | --- |
| IČO (e-mail info@picked.cz a telefon jsou skutečné) | `src/i18n.tsx`, objekt `CONTACT`, a `index.html` (verze bez JavaScriptu) |
| Jméno a fotka | jméno v `src/i18n.tsx`, `CONTACT.name`; fotka místo prvku `about__photo` v `src/App.tsx` (komponenta `Person`) |
| Text o vás | `src/i18n.tsx`, `about.text` a `about.skills`. Vychází z toho, co jste řekli (designer, tři roky webů, log a reklamních předmětů); zkontrolujte ho. |
| Odpovědi v dotazech | `src/i18n.tsx`, `faq.list`. Počet kol úprav, platba a doba tvorby jsou napsané obecně („domluvíme v nabídce“); doplňte je, až je budete mít pevně dané. |
| Doména | picked.cz je koupená; schránka info@picked.cz běží na webhostingu Vizitka u Web4U |

Ceny (4 990, 7 990 a 2 990 Kč) jsou skutečné a štítek nemají. Mění se v `src/i18n.tsx`, `pricing.list`.

Po doplnění skutečných údajů smažte štítek „vzor“: komponenta `Placeholder` a `Token` s `t.placeholder` v `src/App.tsx`.

## Soubory

- `src/router.tsx` určuje adresy stránek a přepíná mezi nimi bez načítání.
- `src/App.tsx` obsahuje stránky z komponent Astryx (téma Gothic). Tvar bodů nastavuje atribut `shape` u každé sekce (`Stop`).
- `src/scene/ParticleScene.tsx` je 3D scéna (React Three Fiber). Tvary se kreslí ve funkcích `wordmark`, `laptop`, `typed`, `layers`, `video`, `phone`, `question` a `at`; klíče tvarů popisuje `src/scene/motion.ts`.
- `src/scene/motion.ts` uchovává aktuální tvar, pozici myši, volby ze stránky Vyzkoušejte a barvy.
- `src/i18n.tsx` jsou všechny texty CZ, EN a DE.
- `src/fonts.css` načítá písmo Fustat z vlastního serveru, ne z Googlu.
- `src/site.css` styluje 3D vrstvu, menu a sekce.
- `vite.config.ts` při buildu vytvoří složky stránek.

Při omezení pohybu v systému (`prefers-reduced-motion`) se scéna nehýbe a obsah se zobrazí bez animace.

## Až budou první zakázky

Sekce „Naše práce“ zatím chybí, protože na webu nemají být vymyšlené projekty. Až budou první hotové zakázky, přidá se jako další stránka nebo sekce na úvod.

## Zámek s PINem (dokud web není hotový)

Před webem je okno s PINem (`src/Gate.tsx`). V kódu je jen otisk PINu (`src/pin.ts`), samotný PIN ne. Obsah webu se stáhne až po zadání správného PINu a prohlížeč si ho zapamatuje. Je to ochrana proti běžným návštěvníkům a vyhledávačům, ne proti někomu, kdo umí číst zdrojový kód.

- Změnit PIN: `npm run pin -- 1234`, pak commit a push.
- **Při spuštění webu:** `npm run pin -- off`, smazat `public/robots.txt`, v `index.html` odebrat `<meta name="robots">` a vrátit plný `<title>` a `<meta name="description">` (najdeš je v historii gitu).
