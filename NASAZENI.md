# Jak dostat web na picked.cz (GitHub Pages)

## Jak to funguje

- **GitHub** uchovává kód webu (repozitář) a zdarma ho zveřejňuje (GitHub Pages).
- **Web4U** je místo, kde máš doménu picked.cz. Tam se nastaví, že picked.cz ukazuje na GitHub.
- Po každé změně kódu na GitHubu se web sám znovu sestaví a nahraje. Postará se o to soubor `.github/workflows/deploy.yml`.
- HTTPS certifikát (zámeček v prohlížeči) vydá GitHub zdarma.

## Co je v projektu už připravené

- `public/CNAME`: GitHub z něj pozná, že web patří na picked.cz.
- `.github/workflows/deploy.yml`: automatické sestavení a nahrání po každém pushi do `main`.
- `404.html`: při neznámé adrese se otevře úvodní stránka.
- `.gitignore`: na GitHub se nenahraje `node_modules`, `dist`, návrhy fotek ani `.claude`.
- Každá stránka má svou složku (`/sluzby/`, `/o-nas/` …), takže fungují i přímé odkazy.

## Co uděláš ty

### 1. GitHub

1. Založ si účet na github.com.
2. Vytvoř nový repozitář, třeba `picked-web`. Na účtu zdarma musí být **veřejný (Public)**, jinak GitHub Pages nejde.
3. Nahraj do něj obsah složky `refrakt-web` (`refrakt-web` bude kořen repozitáře). Rád to udělám, až budeš mít účet a přihlášení: stačí napsat.
4. V repozitáři otevři **Settings → Pages**:
   - Source: **GitHub Actions**.
   - Custom domain: `picked.cz` → Save.
5. Doporučeno: **Settings → Pages → Verify domain** (ověření domény přes TXT záznam). Tím zabráníš, aby doménu použil někdo cizí.

### 2. Web4U (DNS záznamy domény)

V administraci Web4U najdi u domény picked.cz správu DNS záznamů.

**Smaž** stávající A záznamy pro `picked.cz` (teď ukazují na 172.66.3.26 a 162.159.143.30) a záznam pro `www` (81.91.86.14).

**Přidej:**

| Typ | Název | Hodnota |
|---|---|---|
| A | picked.cz (nebo @) | 185.199.108.153 |
| A | picked.cz (nebo @) | 185.199.109.153 |
| A | picked.cz (nebo @) | 185.199.110.153 |
| A | picked.cz (nebo @) | 185.199.111.153 |
| AAAA | picked.cz (nebo @) | 2606:50c0:8000::153 |
| AAAA | picked.cz (nebo @) | 2606:50c0:8001::153 |
| AAAA | picked.cz (nebo @) | 2606:50c0:8002::153 |
| AAAA | picked.cz (nebo @) | 2606:50c0:8003::153 |
| CNAME | www | TVOJE-JMENO.github.io |

`TVOJE-JMENO` je uživatelské jméno na GitHubu.

**Nesahej na MX záznamy** (mx1/mx2.mailchannels.net). Patří k e-mailu u Web4U. Kdybys je smazal, přestala by chodit pošta na @picked.cz.

### 3. Počkat a zapnout HTTPS

- Změna DNS se projeví za pár minut až 24 hodin.
- Pak v **Settings → Pages** zaškrtni **Enforce HTTPS**. Certifikát se může vydávat až hodinu.

## Před spuštěním doplnit na webu

Tyhle údaje jsou zatím vzorové (žlutý štítek „vzor“):

- e-mail (`ahoj@picked.cz`): tahle schránka musí opravdu existovat u Web4U,
- telefon,
- **IČO a jméno**: podnikatel je musí mít na webu uvedené,
- fotka a jméno v sekci O nás.

Všechno je v `src/i18n.tsx` (konstanta `CONTACT`) a v komponentě `Person` v `src/App.tsx`.

## Zdroje

- GitHub: [Správa vlastní domény](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- GitHub: [Ověření domény](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- GitHub: [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
