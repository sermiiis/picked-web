import type { Words } from "./ribbon/works";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "cs" | "en" | "de";
export const LANGS: Lang[] = ["cs", "en", "de"];
export const LANG_LABEL: Record<Lang, string> = {
  cs: "CZ",
  en: "EN",
  de: "DE",
};

/** The owner's details, as they stand in the trade register. */
export const CONTACT = {
  email: "info@picked.cz",
  phone: "+420\u00a0777\u00a0902\u00a0229",
  name: "Štěpán Pilař",
  ico: "30410762",
  address: "Vondřichova 1551, Mladá Boleslav III, 293\u00a001 Mladá Boleslav",
  /** The founder's photo, e.g. "/foto.jpg" in public/. Empty: the about page shows none. */
  photo: "",
  /** The Formspark form that passes messages on to `email`. Empty: "Write to us" opens the mail app instead. */
  formId: "4CrEnklbk",
  /** The site's id in Umami, which counts visits. Empty: nothing is counted. */
  analyticsId: "d35d6e99-6f18-41b0-b719-f85d271f9b77",
};

type Item = { name: string; text: string };
type Price = { name: string; what: string; price: string };
type QA = { q: string; a: string };

export type PageId = "home" | "services" | "try" | "about" | "faq" | "contact" | "privacy" | "missing";

export type Copy = {
  htmlLang: string;
  /** What a search result says under each page's title. */
  pageText: Record<PageId, string>;
  pageTitle: Record<PageId, string>;
  nav: Record<PageId, string>;
  langLabel: string;
  navLabel: string;
  menu: string;
  close: string;
  cta: string;
  hero: { head: string; line: string; secondary: string };
  services: { head: string; intro: string; list: Item[]; more: string };
  editor: { head: string; text: string; points: string[] };
  pricing: {
    head: string;
    intro: string;
    from: string;
    list: Price[];
    extra: string;
    note: string;
  };
  process: { head: string; list: Item[] };
  about: {
    head: string;
    role: string;
    text: string;
    more: string;
    skillsHead: string;
    skills: Item[];
    years: string;
  };
  index: { head: string; text: Record<"services" | "try" | "about" | "faq", string> };
  trial: {
    head: string;
    line: string;
    label: string;
    placeholder: string;
    colour: string;
    colours: string[];
    dot: string;
    dots: string[];
    move: string;
    moves: string[];
    font: string;
    fonts: string[];
    size: string;
    burst: string;
    hint: string;
    hintTouch: string;
  };
  faq: { head: string; intro: string; list: QA[] };
  closing: { head: string; line: string };
  /** The home intro: the two headline lines, the small caption, the labels round the edge
   *  and the eight pieces on the ribbon (the first six land in the grid). */
  ribbon: {
    lines: [string, string];
    caption: string;
    tags: string[];
    reel: string;
    scroll: string;
    works: string[];
    words: Words;
  };
  contact: {
    head: string;
    line: string;
    email: string;
    phone: string;
    ico: string;
    owner: string;
    seat: string;
    meet: string;
    meetValue: string;
    register: string;
    form: Record<
      | "email" | "name" | "message" | "placeholder" | "send" | "note"
      | "emailError" | "messageError" | "sent" | "sentLine" | "failed",
      string
    >;
  };
  privacy: { head: string; line: string; list: Item[] };
  missing: { head: string; line: string; back: string };
  footer: { rights: string; top: string };
};

const cs: Copy = {
  htmlLang: "cs",
  pageText: {
    home: "Weby, loga a vizuální styl na míru vaší firmě. Weby od 4 990 Kč, loga od 2 990 Kč.",
    services: "Weby od 4 990 Kč, pokročilé weby s programem na úpravy od 7 990 Kč a loga od 2 990 Kč.",
    try: "Napište název své firmy a poskládejte ho z bodů. Barva, písmo i pohyb podle vás.",
    about: "Za Picked stojí Štěpán Pilař: weby, loga, reklamní materiály, pohyb a 3D.",
    faq: "Úpravy webu, doména, termíny a platba: odpovědi na to, na co se firmy ptají nejčastěji.",
    contact: "Napište na info@picked.cz nebo zavolejte. Stačí pár vět o firmě a o tom, co potřebujete.",
    privacy: "Jak Picked Studio zachází s osobními údaji.",
    missing: "Tahle stránka tu není.",
  },
  pageTitle: {
    home: "Picked Studio: weby, loga a vizuální styl na zakázku",
    services: "Picked Studio: služby a ceník",
    try: "Picked Studio: vyzkoušejte si to",
    about: "Picked Studio: kdo za ním stojí",
    faq: "Picked Studio: časté dotazy",
    contact: "Picked Studio: kontakt",
    privacy: "Picked Studio: ochrana osobních údajů",
    missing: "Picked Studio: stránka nenalezena",
  },
  nav: {
    home: "Úvod",
    services: "Služby a ceník",
    try: "Vyzkoušejte",
    about: "O nás",
    faq: "Dotazy",
    contact: "Kontakt",
    privacy: "Ochrana osobních údajů",
    missing: "Stránka nenalezena",
  },
  langLabel: "Jazyk",
  navLabel: "Hlavní menu",
  menu: "Menu",
  close: "Zavřít",
  cta: "Napište nám",
  hero: {
    head: "Weby, které si lidé zapamatují.",
    line: "Navrhujeme weby, loga a vizuální styl na míru vaší firmě.",
    secondary: "Služby a ceník",
  },
  services: {
    head: "Co pro vás uděláme",
    intro:
      "Každý projekt ladíme na míru vaší firmě: texty, barvy, rozložení i pohyb.",
    more: "Celý ceník",
    list: [
      {
        name: "Weby",
        text: "Velké i jednoduché moderní weby na míru. Můžeme je obohatit animacemi, 3D scénami a pohybem, který reaguje na návštěvníka.",
      },
      {
        name: "Logo a reklamní materiály",
        text: "Navrhneme logo, barvy a písmo vaší značky a k tomu reklamní materiály: letáky, vizitky, polepy a další.",
      },
      {
        name: "Program na úpravy webu",
        text: "Uděláme vám vlastní program, ve kterém si texty, fotky a nabídku na webu upravíte sami. Bez programování.",
      },
      {
        name: "A mnohem víc",
        text: "Prezentace, návrh aplikace nebo něco, co tu vůbec není? Stačí se domluvit.",
      },
    ],
  },
  editor: {
    head: "Web, který si upravíte sami",
    text: "K pokročilému webu dostanete vlastní program na úpravy. Nebo správu necháte na nás, jak vám to bude vyhovovat.",
    points: [
      "Texty, fotky a ceny změníte sami, bez programování.",
      "Vzhled webu zůstane takový, jaký jsme spolu navrhli.",
      "Když nebudete chtít, správa zůstane v našich rukou.",
    ],
  },
  pricing: {
    head: "Ceník",
    intro: "Tady je, od čeho začínáme. Přesnou cenu pošleme, až nám napíšete svou představu.",
    from: "od",
    list: [
      {
        name: "Web",
        what: "Návrh jednostránkového nebo menšího webu.",
        price: "4 990 Kč",
      },
      {
        name: "Pokročilý web",
        what: "Větší web s více stránkami a vlastním programem na úpravy. Animace a 3D podle domluvy.",
        price: "7 990 Kč",
      },
      {
        name: "Návrh loga",
        what: "Logo vaší firmy, připravené pro web i tisk.",
        price: "2 990 Kč",
      },
    ],
    extra: "Reklamní materiály, správa webu a další věci na domluvě.",
    note: "Nejsme plátci DPH, k cenám se žádná daň nepřipočítává. Nabídka je určená podnikatelům a firmám. Konečnou cenu najdete v nabídce, kterou vám pošleme.",
  },
  process: {
    head: "Jak spolupráce probíhá",
    list: [
      {
        name: "Zpráva",
        text: "Napište nám přes formulář svou představu: co firma dělá, pro koho, na co se máme zaměřit a třeba i weby, které se vám líbí.",
      },
      {
        name: "Návrh a nabídka",
        text: "Podle vaší představy vytvoříme návrh, jak by web mohl vypadat. Společně doladíme, co přidat a co dát pryč, a představíme cenovou nabídku.",
      },
      {
        name: "Tvorba",
        text: "Začneme web stavět. Průběžně vás informujeme a řekneme, kdy dodáme hotový web.",
      },
      {
        name: "Předání",
        text: "Představíme hotový web a domluvíme se, jak se o něj starat. Buď vám uděláme program na úpravy, nebo správa zůstane u nás. Všechno je individuální.",
      },
    ],
  },
  about: {
    head: "Kdo za Picked stojí",
    role: "Designer",
    text: "Tři roky se věnuji navrhování webů, log a reklamních předmětů. Každý projekt vedu od prvního e-mailu až po hotovou věc, takže víte, s kým mluvíte. A když se to firmě hodí, přidám pohyb a 3D, jaké vidíte i tady.",
    more: "Více o nás",
    skillsHead: "Co dělám",
    skills: [
      {
        name: "Weby",
        text: "Návrh a stavba webů na míru, od jedné stránky po rozsáhlé weby s vlastním programem na úpravy.",
      },
      {
        name: "Loga a vizuální styl",
        text: "Logo, barvy a písmo, aby firma vypadala stejně všude, kde ji lidé potkají.",
      },
      {
        name: "Reklamní předměty",
        text: "Letáky, vizitky, polepy a další tiskoviny ve stylu vaší značky.",
      },
      {
        name: "Pohyb a 3D",
        text: "Animace a 3D scény pro weby. Točím i videa na YouTube, takže pohyb je moje parketa.",
      },
    ],
    years: "3 roky",
  },
  index: {
    head: "Kam dál",
    text: {
      services: "Co pro vás uděláme a kolik to stojí. Ceny od 2\u00a0990\u00a0Kč.",
      try: "Napište název své firmy a poskládejte ho z bodů.",
      about: "Kdo za studiem stojí: tři roky webů, log a reklamy.",
      faq: "Termíny, platba, úpravy a správa webu.",
    },
  },
  trial: {
    head: "Vyzkoušejte si to",
    line: "Napište název své firmy a hrajte si: barva, tvar bodů, písmo i pohyb.",
    label: "Název firmy",
    placeholder: "Vaše firma",
    colour: "Barva",
    colours: ["Limetková", "Bílá", "Modrá", "Růžová"],
    dot: "Tvar bodů",
    dots: ["Body", "Čtverečky", "Čárky"],
    move: "Pohyb",
    moves: ["Klid", "Vlna", "Víření"],
    font: "Písmo",
    fonts: ["Tučné", "Tenké", "Patkové"],
    size: "Velikost bodů",
    burst: "Rozpadnout",
    hint: "Najeďte myší na nápis a body uhnou.",
    hintTouch: "Přejeďte prstem po nápisu a body uhnou.",
  },
  faq: {
    head: "Časté dotazy",
    intro: "Nenašli jste odpověď? Napište nám.",
    list: [
      {
        q: "Co od nás budete potřebovat?",
        a: "Stačí vaše představa: co firma dělá, pro koho a co má web nebo logo umět. Texty a fotky můžete dodat sami, nebo se domluvíme, jak je připravit.",
      },
      {
        q: "Můžeme si web potom upravovat sami?",
        a: "Ano. K pokročilému webu uděláme vlastní program, ve kterém si texty, fotky a ceny upravíte bez programování. Nebo správu necháte na nás.",
      },
      {
        q: "Kolik stojí doména a provoz webu?",
        a: "Doménu a hosting platíte přímo jejich poskytovateli a ceny se liší podle služby. Pomůžeme vám vybrat a všechno nastavit.",
      },
      {
        q: "Najdou nás lidé na Googlu?",
        a: "Web stavíme tak, aby mu vyhledávače rozuměly: rychlé načítání, správné nadpisy a popisky. Konkrétní pozici ve výsledcích ale nikdo poctivě zaručit nemůže.",
      },
      {
        q: "Co když se nám návrh nebude líbit?",
        a: "Návrh ladíme společně, dokud nesedí. Kolik kol úprav je v ceně, domluvíme předem v nabídce.",
      },
      {
        q: "Jak dlouho tvorba trvá?",
        a: "Záleží na rozsahu. Termín řekneme v nabídce a během tvorby vás průběžně informujeme.",
      },
      {
        q: "Jak se platí?",
        a: "Zálohu i zbytek platby domluvíme v nabídce, ještě než začneme. Výše zálohy záleží na velikosti a náročnosti projektu.",
      },
      {
        q: "Umíte web i v angličtině a němčině?",
        a: "Ano. Tenhle web sám běží česky, anglicky i německy a přeložit se dá i do dalších jazyků.",
      },
      {
        q: "Pracujete i pro firmy mimo Česko?",
        a: "Ano, na dálku pro firmy po celé Evropě.",
      },
    ],
  },
  closing: {
    head: "Máte nápad? Pojďme ho probrat.",
    line: "Stačí pár vět o firmě. Ozveme se s návrhem dalšího postupu.",
  },
  ribbon: {
    lines: ["Weby, které si", "lidé zapamatují."],
    caption: "Každý web ladíme na míru vaší firmě.",
    tags: ["Weby", "Loga", "Tiskoviny", "3D"],
    reel: "Vyzkoušejte",
    scroll: "Scrollujte dolů",
    works: ["Web na míru", "Logo", "Vizuální styl", "Tiskoviny", "Program na úpravy", "Pohyb a 3D", "Vaše jméno z bodů", "Aplikace a prezentace"],
    words: {
      brand: "Vaše firma",
      menu: ["O nás", "Nabídka", "Kontakt"],
      since: "od roku 2025",
      write: "Napište nám",
      person: "Jméno Příjmení",
      mail: "info@vasefirma.cz",
      headline: "čerstvě každé ráno",
      save: "Uložit",
      saved: "Uloženo",
      fields: ["Nadpis", "Fotka", "Cena"],
      points: "bodů",
      app: "Aplikace",
      deck: "Prezentace",
    },
  },
  contact: {
    head: "Kontakt",
    line: "Napište nám pár vět o firmě a o tom, co potřebujete. Ozveme se vám a domluvíme další postup.",
    email: "E-mail",
    phone: "Telefon",
    ico: "IČO",
    owner: "Podnikatel",
    seat: "Sídlo (fakturační adresa)",
    meet: "Osobní schůzka",
    meetValue: "Po domluvě, třeba v kavárně nebo u vás ve firmě",
    register: "Fyzická osoba zapsaná v živnostenském rejstříku.",
    form: {
      email: "Váš e-mail",
      name: "Jméno nebo firma",
      message: "Zpráva",
      placeholder: "Co vaše firma dělá a co potřebujete",
      send: "Odeslat zprávu",
      note: "Odpovíme vám na tento e-mail. Jak s údaji zacházíme:",
      emailError: "Zadejte prosím platný e-mail, ať vám můžeme odpovědět.",
      messageError: "Napište nám prosím pár slov.",
      sent: "Děkujeme, zpráva je odeslaná.",
      sentLine: "Odpovíme vám na",
      failed: "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám napište na",
    },
  },
  privacy: {
    head: "Ochrana osobních údajů",
    line: "Jaké údaje od vás máme, proč a co s nimi děláme.",
    list: [
      {
        name: "Kdo údaje spravuje",
        text: "Štěpán Pilař, IČO 30410762, se sídlem Vondřichova 1551, Mladá Boleslav III, 293 01 Mladá Boleslav. Napsat můžete na info@picked.cz.",
      },
      {
        name: "Jaké údaje a proč",
        text: "Když nám napíšete nebo zavoláte, máme vaše jméno, kontakt a to, co nám sdělíte. Potřebujeme je, abychom vám odpověděli, připravili nabídku a splnili zakázku. Právním důvodem je jednání o smlouvě a její plnění, u zaměstnanců firem náš oprávněný zájem s firmou komunikovat. Fakturační údaje zpracováváme, protože nám to ukládá zákon. Údaje nám dáváte dobrovolně, bez kontaktu vám ale nemůžeme odpovědět. Nerozhodujeme o vás automaticky.",
      },
      {
        name: "Jak dlouho je máme",
        text: "Poptávky, ze kterých nic nevzejde, mažeme nejpozději do 12 měsíců. Údaje k zakázkám držíme po dobu zakázky a záruky, faktury tak dlouho, jak vyžadují daňové zákony.",
      },
      {
        name: "Kdo další k nim má přístup",
        text: "Zprávy z formuláře nám předává služba Formspark (Trampoline Software SRL, Belgie). Ukládá je v EU spolu s IP adresou a údaji o prohlížeči, aby odfiltrovala spam. E-maily nám provozuje Web4U, příchozí poštu filtruje služba MailChannels (Kanada). Web běží na GitHub Pages (GitHub, USA), který kvůli bezpečnosti zaznamenává IP adresy návštěvníků, na čemž máme oprávněný zájem. GitHub je zapojený do rámce EU–USA pro ochranu údajů (Data Privacy Framework), který Evropská komise uznala za dostatečnou ochranu. Údaje neprodáváme a nepoužíváme k rozesílání reklamy.",
      },
      {
        name: "Cookies a měření",
        text: "Web nepoužívá cookies. Ve vašem prohlížeči si pamatuje jen zvolený jazyk. Návštěvnost počítá služba Umami (Umami Software, Inc., USA): které stránky se otevřely, odkud návštěva přišla, přibližné místo, typ zařízení, prohlížeč a jazyk a jestli někdo klikl na kontakt nebo odeslal formulář, ne však co v něm napsal. IP adresu použije jen k výpočtu a do statistiky ji neukládá. Statistiku máme uloženou v EU nejdéle 6 měsíců. Měříme z oprávněného zájmu vědět, jak web funguje. Když nechcete být započítaní, otevřete picked.cz/#nepocitat a váš prohlížeč si to zapamatuje. Co napíšete na stránce Vyzkoušejte, zůstane u vás a nikam se neposílá.",
      },
      {
        name: "Vaše práva",
        text: "Můžete chtít své údaje vidět, opravit, smazat, přenést nebo omezit jejich zpracování a můžete proti zpracování vznést námitku. Stačí napsat na info@picked.cz. Stížnost můžete podat u Úřadu pro ochranu osobních údajů (uoou.gov.cz).",
      },
    ],
  },
  missing: { head: "Tahle stránka tu není", line: "Odkaz je starý, nebo je v adrese překlep.", back: "Zpět na úvod" },
  footer: { rights: "Picked Studio", top: "Nahoru" },
};

const en: Copy = {
  htmlLang: "en",
  pageText: {
    home: "Websites, logos and visual identities tailored to your business. Based in Czechia, working across Europe.",
    services: "What we make and what it costs: websites, advanced websites with an editing program, and logos.",
    try: "Type your company name and build it out of points. Pick the colour, the type and the motion.",
    about: "Picked is Štěpán Pilař: websites, logos, promotional material, motion and 3D.",
    faq: "Editing the site, the domain, timing and payment: answers to what businesses ask most.",
    contact: "Write to info@picked.cz or call. A few sentences about the business and what you need are enough.",
    privacy: "How Picked Studio handles personal data.",
    missing: "This page is not here.",
  },
  pageTitle: {
    home: "Picked Studio: websites, logos and visual identity, made to order",
    services: "Picked Studio: services and pricing",
    try: "Picked Studio: try it yourself",
    about: "Picked Studio: who is behind it",
    faq: "Picked Studio: questions",
    contact: "Picked Studio: contact",
    privacy: "Picked Studio: privacy",
    missing: "Picked Studio: page not found",
  },
  nav: {
    home: "Home",
    services: "Services and pricing",
    try: "Try it",
    about: "About",
    faq: "Questions",
    contact: "Contact",
    privacy: "Privacy",
    missing: "Page not found",
  },
  langLabel: "Language",
  navLabel: "Main menu",
  menu: "Menu",
  close: "Close",
  cta: "Write to us",
  hero: {
    head: "Websites people remember.",
    line: "We design websites, logos and visual identities made for your business.",
    secondary: "Services and pricing",
  },
  services: {
    head: "What we do for you",
    intro:
      "Every project is tailored to your business: the words, the colours, the layout and the motion.",
    more: "Full pricing",
    list: [
      {
        name: "Websites",
        text: "Large or simple modern websites, made to measure. We can add animation, 3D scenes and motion that answers the visitor.",
      },
      {
        name: "Logo and promotional material",
        text: "We design your logo, colours and type, plus promotional material: flyers, business cards, vehicle wraps and more.",
      },
      {
        name: "A program to edit your site",
        text: "We build you your own program to change the texts, photos and offer on your website yourself. No coding.",
      },
      {
        name: "And much more",
        text: "A presentation, an app design or something not listed here at all? Just get in touch.",
      },
    ],
  },
  editor: {
    head: "A website you can edit yourself",
    text: "An advanced website comes with its own editing program. Or leave the care to us, whichever suits you.",
    points: [
      "Change texts, photos and prices yourself, without coding.",
      "The look of the site stays the way we designed it together.",
      "If you prefer, the care stays in our hands.",
    ],
  },
  pricing: {
    head: "Pricing",
    intro: "Here is where we start. We send an exact price once you write us your idea.",
    from: "from",
    list: [
      {
        name: "Website",
        what: "Design of a one-page or small website.",
        price: "4,990 CZK",
      },
      {
        name: "Advanced website",
        what: "A larger site with several pages and its own editing program. Animation and 3D by agreement.",
        price: "7,990 CZK",
      },
      {
        name: "Logo design",
        what: "Your company logo, ready for the web and for print.",
        price: "2,990 CZK",
      },
    ],
    extra: "Promotional material, site care and more by agreement.",
    note: "We are not registered for VAT, so no tax is added to the prices. The offer is for businesses and sole traders. The final price is in the quote we send you.",
  },
  process: {
    head: "How we work together",
    list: [
      {
        name: "Message",
        text: "Tell us your idea through the form: what the business does, for whom, what we should focus on, and perhaps sites you like.",
      },
      {
        name: "Design and quote",
        text: "Based on your idea we design how the site could look. Together we decide what to add and what to drop, and we present a quote.",
      },
      {
        name: "Build",
        text: "We start building. We keep you posted and tell you when the finished site will be ready.",
      },
      {
        name: "Handover",
        text: "We present the finished site and agree on how to look after it. Either we build you an editing program, or the care stays with us. Everything is individual.",
      },
    ],
  },
  about: {
    head: "Who is behind Picked",
    role: "Designer",
    text: "For three years I have been designing websites, logos and promotional items. I take every project from the first email to the finished work, so you always know who you are talking to. And where it suits the business, I add motion and 3D like you see here.",
    more: "More about us",
    skillsHead: "What I do",
    skills: [
      {
        name: "Websites",
        text: "Custom design and build, from a single page to large sites with their own editing program.",
      },
      {
        name: "Logos and visual identity",
        text: "Logo, colours and type, so the business looks the same wherever people meet it.",
      },
      {
        name: "Promotional items",
        text: "Flyers, business cards, vehicle wraps and other print in your brand's style.",
      },
      {
        name: "Motion and 3D",
        text: "Animation and 3D scenes for websites. I also make YouTube videos, so motion is home ground.",
      },
    ],
    years: "3 years",
  },
  index: {
    head: "Where next",
    text: {
      services: "What we make for you and what it costs. Prices from 2,990\u00a0CZK.",
      try: "Type your company name and build it out of dots.",
      about: "Who is behind the studio: three years of websites, logos and print.",
      faq: "Timing, payment, changes and looking after the site.",
    },
  },
  trial: {
    head: "Try it yourself",
    line: "Type your company name and play: colour, dot shape, type and motion.",
    label: "Company name",
    placeholder: "Your company",
    colour: "Colour",
    colours: ["Lime", "White", "Blue", "Pink"],
    dot: "Dot shape",
    dots: ["Dots", "Squares", "Dashes"],
    move: "Motion",
    moves: ["Still", "Wave", "Swirl"],
    font: "Type",
    fonts: ["Bold", "Light", "Serif"],
    size: "Dot size",
    burst: "Scatter",
    hint: "Move the mouse over the name and the dots step aside.",
    hintTouch: "Drag a finger across the name and the dots step aside.",
  },
  faq: {
    head: "Questions",
    intro: "Didn't find your answer? Write to us.",
    list: [
      {
        q: "What will you need from us?",
        a: "Just your idea: what the business does, for whom and what the website or logo should do. You can supply texts and photos yourself, or we agree on how to get them made.",
      },
      {
        q: "Can we edit the website ourselves later?",
        a: "Yes. With an advanced website we build your own editing program, so you can change texts, photos and prices without coding. Or leave the care to us.",
      },
      {
        q: "What do the domain and hosting cost?",
        a: "You pay for the domain and hosting directly to the provider, and prices vary by service. We help you choose and set everything up.",
      },
      {
        q: "Will people find us on Google?",
        a: "We build sites that search engines understand: fast loading, proper headings and descriptions. Nobody can honestly guarantee a specific position in the results, though.",
      },
      {
        q: "What if we don't like the design?",
        a: "We refine the design together until it fits. How many rounds of changes are included, we agree up front in the quote.",
      },
      {
        q: "How long does it take?",
        a: "It depends on the scope. We give you a date in the quote and keep you posted while we build.",
      },
      {
        q: "How do we pay?",
        a: "We agree on the deposit and the rest of the payment in the quote, before we start. The deposit depends on how large and demanding the project is.",
      },
      {
        q: "Can the website be in English and German too?",
        a: "Yes. This site itself runs in Czech, English and German, and it can be translated into other languages as well.",
      },
      {
        q: "Do you work for businesses outside Czechia?",
        a: "Yes, remotely for businesses across Europe.",
      },
    ],
  },
  closing: {
    head: "Got an idea? Let's talk it through.",
    line: "A few sentences about the business are enough. We reply with the next steps.",
  },
  ribbon: {
    lines: ["Websites people", "remember."],
    caption: "Every website, tailored to your business.",
    tags: ["Websites", "Logos", "Print", "3D"],
    reel: "Try it",
    scroll: "Scroll down",
    works: ["Custom website", "Logo", "Visual identity", "Print", "Editing program", "Motion and 3D", "Your name in points", "Apps and decks"],
    words: {
      brand: "Your company",
      menu: ["About", "Menu", "Contact"],
      since: "since 2025",
      write: "Write to us",
      person: "First Last",
      mail: "hello@yourcompany.com",
      headline: "fresh every morning",
      save: "Save",
      saved: "Saved",
      fields: ["Headline", "Photo", "Price"],
      points: "points",
      app: "App",
      deck: "Deck",
    },
  },
  contact: {
    head: "Contact",
    line: "Write us a few sentences about the business and what you need. We will reply by email and agree on the next steps.",
    email: "Email",
    phone: "Phone",
    ico: "Company ID",
    owner: "Business owner",
    seat: "Registered office (billing address)",
    meet: "Meeting in person",
    meetValue: "By arrangement, in a café or at your company",
    register: "Sole trader, entered in the Czech trade register.",
    form: {
      email: "Your email",
      name: "Name or company",
      message: "Message",
      placeholder: "What your business does and what you need",
      send: "Send message",
      note: "We will reply to this email address. How we handle your data:",
      emailError: "Please enter a valid email address so we can reply.",
      messageError: "Please write us a few words.",
      sent: "Thank you, your message has been sent.",
      sentLine: "We will reply to",
      failed: "The message could not be sent. Please try again, or write to",
    },
  },
  privacy: {
    head: "Privacy",
    line: "What data we have from you, why, and what we do with it.",
    list: [
      {
        name: "Who is responsible",
        text: "Štěpán Pilař, company ID (IČO) 30410762, registered office Vondřichova 1551, Mladá Boleslav III, 293 01 Mladá Boleslav, Czechia. You can write to info@picked.cz.",
      },
      {
        name: "What data and why",
        text: "When you write or call, we have your name, your contact and what you tell us. We need it to reply, prepare a quote and do the work. The legal basis is negotiating and performing a contract, and for employees of companies our legitimate interest in communicating with the company. We process billing details because the law requires it. Giving us your data is voluntary, but without a contact we cannot reply. We make no automated decisions about you.",
      },
      {
        name: "How long we keep it",
        text: "Enquiries that lead to nothing are deleted within 12 months at the latest. Project data is kept for the length of the project and its warranty, invoices for as long as tax law requires.",
      },
      {
        name: "Who else has access",
        text: "Messages from the form are passed on to us by Formspark (Trampoline Software SRL, Belgium). It stores them in the EU together with the IP address and browser details, to filter out spam. Our email is run by Web4U, and incoming mail is filtered by MailChannels (Canada). The website runs on GitHub Pages (GitHub, USA), which logs visitors' IP addresses for security, which is our legitimate interest. GitHub takes part in the EU-U.S. Data Privacy Framework, which the European Commission has recognised as adequate protection. We do not sell data or use it for mailings.",
      },
      {
        name: "Cookies and analytics",
        text: "The site uses no cookies. Your browser only remembers the language you chose. Visits are counted by Umami (Umami Software, Inc., USA): which pages were opened, where the visit came from, the approximate location, the type of device, the browser and language, and whether someone clicked a contact or sent the form, but not what they wrote in it. It uses the IP address only for the calculation and does not store it in the statistics. The statistics are stored in the EU for up to 6 months. The legal basis is our legitimate interest in knowing how the site works. If you do not want to be counted, open picked.cz/#nepocitat and your browser will remember it. What you type on the Try it page stays with you and is not sent anywhere.",
      },
      {
        name: "Your rights",
        text: "You can ask to see, correct, delete or transfer your data or restrict its processing, and you can object to it. Just write to info@picked.cz. You can also complain to the Czech Office for Personal Data Protection (uoou.gov.cz).",
      },
    ],
  },
  missing: { head: "This page is not here", line: "The link is old, or there is a typo in the address.", back: "Back to the home page" },
  footer: { rights: "Picked Studio", top: "Back to top" },
};

const de: Copy = {
  htmlLang: "de",
  pageText: {
    home: "Websites, Logos und Erscheinungsbilder, abgestimmt auf Ihre Firma. Aus Tschechien für ganz Europa.",
    services: "Was wir machen und was es kostet: Websites, erweiterte Websites mit Bearbeitungsprogramm und Logos.",
    try: "Schreiben Sie Ihren Firmennamen und bauen Sie ihn aus Punkten. Farbe, Schrift und Bewegung wählen Sie.",
    about: "Hinter Picked steht Štěpán Pilař: Websites, Logos, Werbematerial, Bewegung und 3D.",
    faq: "Bearbeitung, Domain, Termine und Bezahlung: Antworten auf die häufigsten Fragen von Firmen.",
    contact: "Schreiben Sie an info@picked.cz oder rufen Sie an. Ein paar Sätze über Ihre Firma genügen.",
    privacy: "Wie Picked Studio mit personenbezogenen Daten umgeht.",
    missing: "Diese Seite gibt es hier nicht.",
  },
  pageTitle: {
    home: "Picked Studio: Websites, Logos und Erscheinungsbild nach Maß",
    services: "Picked Studio: Leistungen und Preise",
    try: "Picked Studio: selbst ausprobieren",
    about: "Picked Studio: wer dahintersteht",
    faq: "Picked Studio: häufige Fragen",
    contact: "Picked Studio: Kontakt",
    privacy: "Picked Studio: Datenschutz",
    missing: "Picked Studio: Seite nicht gefunden",
  },
  nav: {
    home: "Start",
    services: "Leistungen und Preise",
    try: "Ausprobieren",
    about: "Über uns",
    faq: "Fragen",
    contact: "Kontakt",
    privacy: "Datenschutz",
    missing: "Seite nicht gefunden",
  },
  langLabel: "Sprache",
  navLabel: "Hauptmenü",
  menu: "Menü",
  close: "Schließen",
  cta: "Schreiben Sie uns",
  hero: {
    head: "Websites, die man nicht vergisst.",
    line: "Wir gestalten Websites, Logos und Erscheinungsbilder nach Maß für Ihre Firma.",
    secondary: "Leistungen und Preise",
  },
  services: {
    head: "Was wir für Sie tun",
    intro:
      "Jedes Projekt stimmen wir auf Ihre Firma ab: Texte, Farben, Aufbau und Bewegung.",
    more: "Alle Preise",
    list: [
      {
        name: "Websites",
        text: "Große oder schlichte moderne Websites nach Maß. Auf Wunsch mit Animationen, 3D-Szenen und Bewegung, die auf Besucher reagiert.",
      },
      {
        name: "Logo und Werbematerial",
        text: "Wir gestalten Logo, Farben und Schrift Ihrer Marke und dazu Werbematerial: Flyer, Visitenkarten, Fahrzeugbeschriftungen und mehr.",
      },
      {
        name: "Programm zum Bearbeiten der Website",
        text: "Wir bauen Ihnen ein eigenes Programm, mit dem Sie Texte, Fotos und Angebot auf der Website selbst ändern. Ohne Programmieren.",
      },
      {
        name: "Und vieles mehr",
        text: "Eine Präsentation, ein App-Entwurf oder etwas, das hier gar nicht steht? Sprechen Sie uns einfach an.",
      },
    ],
  },
  editor: {
    head: "Eine Website, die Sie selbst pflegen",
    text: "Zur erweiterten Website gehört ein eigenes Bearbeitungsprogramm. Oder Sie überlassen die Pflege uns, ganz wie es Ihnen passt.",
    points: [
      "Texte, Fotos und Preise ändern Sie selbst, ohne Programmieren.",
      "Das Aussehen der Website bleibt so, wie wir es gemeinsam entworfen haben.",
      "Wenn Sie möchten, bleibt die Pflege in unseren Händen.",
    ],
  },
  pricing: {
    head: "Preise",
    intro: "Hier fangen wir an. Den genauen Preis schicken wir, sobald Sie uns Ihre Vorstellung schreiben.",
    from: "ab",
    list: [
      {
        name: "Website",
        what: "Entwurf einer einseitigen oder kleinen Website.",
        price: "4.990 CZK",
      },
      {
        name: "Erweiterte Website",
        what: "Eine größere Website mit mehreren Seiten und eigenem Bearbeitungsprogramm. Animation und 3D nach Absprache.",
        price: "7.990 CZK",
      },
      {
        name: "Logo-Entwurf",
        what: "Das Logo Ihrer Firma, bereit für Web und Druck.",
        price: "2.990 CZK",
      },
    ],
    extra: "Werbematerial, Website-Pflege und mehr nach Absprache.",
    note: "Wir sind nicht mehrwertsteuerpflichtig, zu den Preisen kommt keine Steuer hinzu. Das Angebot richtet sich an Unternehmer und Firmen. Den Endpreis finden Sie im Angebot, das wir Ihnen senden.",
  },
  process: {
    head: "So läuft die Zusammenarbeit",
    list: [
      {
        name: "Nachricht",
        text: "Sie schicken uns Ihre Vorstellung über das Formular: was die Firma macht, für wen, worauf wir uns konzentrieren sollen und gern auch Websites, die Ihnen gefallen.",
      },
      {
        name: "Entwurf und Angebot",
        text: "Nach Ihrer Vorstellung entwerfen wir, wie die Website aussehen könnte. Gemeinsam entscheiden wir, was dazukommt und was wegfällt, und legen ein Angebot vor.",
      },
      {
        name: "Umsetzung",
        text: "Wir beginnen mit dem Bau. Wir halten Sie auf dem Laufenden und sagen Ihnen, wann die fertige Website kommt.",
      },
      {
        name: "Übergabe",
        text: "Wir stellen die fertige Website vor und besprechen die Pflege. Entweder bauen wir Ihnen ein Bearbeitungsprogramm, oder die Pflege bleibt bei uns. Alles ist individuell.",
      },
    ],
  },
  about: {
    head: "Wer hinter Picked steht",
    role: "Designer",
    text: "Seit drei Jahren gestalte ich Websites, Logos und Werbeartikel. Jedes Projekt begleite ich von der ersten E-Mail bis zum fertigen Ergebnis, Sie wissen also immer, mit wem Sie sprechen. Und wo es zur Firma passt, kommen Bewegung und 3D dazu, wie Sie sie hier sehen.",
    more: "Mehr über uns",
    skillsHead: "Was ich mache",
    skills: [
      {
        name: "Websites",
        text: "Entwurf und Bau nach Maß, von einer Seite bis zu großen Websites mit eigenem Bearbeitungsprogramm.",
      },
      {
        name: "Logos und Erscheinungsbild",
        text: "Logo, Farben und Schrift, damit die Firma überall gleich aussieht, wo man ihr begegnet.",
      },
      {
        name: "Werbeartikel",
        text: "Flyer, Visitenkarten, Fahrzeugbeschriftungen und andere Drucksachen im Stil Ihrer Marke.",
      },
      {
        name: "Bewegung und 3D",
        text: "Animationen und 3D-Szenen für Websites. Ich mache auch YouTube-Videos, Bewegung ist also mein Terrain.",
      },
    ],
    years: "3 Jahre",
  },
  index: {
    head: "Weiter",
    text: {
      services: "Was wir für Sie machen und was es kostet. Preise ab 2.990\u00a0CZK.",
      try: "Tippen Sie Ihren Firmennamen ein und bauen Sie ihn aus Punkten.",
      about: "Wer hinter dem Studio steht: drei Jahre Webs, Logos und Werbung.",
      faq: "Termine, Zahlung, Änderungen und Pflege der Website.",
    },
  },
  trial: {
    head: "Probieren Sie es aus",
    line: "Tippen Sie Ihren Firmennamen ein und spielen Sie: Farbe, Punktform, Schrift und Bewegung.",
    label: "Firmenname",
    placeholder: "Ihre Firma",
    colour: "Farbe",
    colours: ["Limette", "Weiß", "Blau", "Rosa"],
    dot: "Punktform",
    dots: ["Punkte", "Quadrate", "Striche"],
    move: "Bewegung",
    moves: ["Ruhe", "Welle", "Wirbel"],
    font: "Schrift",
    fonts: ["Fett", "Leicht", "Serif"],
    size: "Punktgröße",
    burst: "Zerstreuen",
    hint: "Fahren Sie mit der Maus über den Namen, und die Punkte weichen aus.",
    hintTouch: "Streichen Sie mit dem Finger über den Namen, und die Punkte weichen aus.",
  },
  faq: {
    head: "Häufige Fragen",
    intro: "Keine Antwort gefunden? Schreiben Sie uns.",
    list: [
      {
        q: "Was brauchen Sie von uns?",
        a: "Nur Ihre Vorstellung: was die Firma macht, für wen und was die Website oder das Logo leisten soll. Texte und Fotos können Sie selbst liefern, oder wir besprechen, wie sie entstehen.",
      },
      {
        q: "Können wir die Website später selbst bearbeiten?",
        a: "Ja. Zur erweiterten Website bauen wir ein eigenes Programm, mit dem Sie Texte, Fotos und Preise ohne Programmieren ändern. Oder Sie überlassen die Pflege uns.",
      },
      {
        q: "Was kosten Domain und Hosting?",
        a: "Domain und Hosting bezahlen Sie direkt beim Anbieter, die Preise hängen vom Dienst ab. Wir helfen bei der Auswahl und richten alles ein.",
      },
      {
        q: "Findet man uns bei Google?",
        a: "Wir bauen Websites so, dass Suchmaschinen sie verstehen: schnelles Laden, saubere Überschriften und Beschreibungen. Eine bestimmte Position in den Ergebnissen kann aber niemand ehrlich garantieren.",
      },
      {
        q: "Was, wenn uns der Entwurf nicht gefällt?",
        a: "Wir verfeinern den Entwurf gemeinsam, bis er passt. Wie viele Korrekturrunden im Preis sind, vereinbaren wir vorab im Angebot.",
      },
      {
        q: "Wie lange dauert es?",
        a: "Das hängt vom Umfang ab. Den Termin nennen wir im Angebot und halten Sie während der Arbeit auf dem Laufenden.",
      },
      {
        q: "Wie wird bezahlt?",
        a: "Anzahlung und Restbetrag vereinbaren wir im Angebot, bevor wir beginnen. Die Höhe der Anzahlung hängt von Größe und Aufwand des Projekts ab.",
      },
      {
        q: "Geht die Website auch auf Englisch und Deutsch?",
        a: "Ja. Diese Seite läuft selbst auf Tschechisch, Englisch und Deutsch und lässt sich in weitere Sprachen übersetzen.",
      },
      {
        q: "Arbeiten Sie auch für Firmen außerhalb Tschechiens?",
        a: "Ja, aus der Ferne für Firmen in ganz Europa.",
      },
    ],
  },
  closing: {
    head: "Eine Idee? Sprechen wir darüber.",
    line: "Ein paar Sätze über die Firma reichen. Wir antworten mit den nächsten Schritten.",
  },
  ribbon: {
    lines: ["Websites, die man", "nicht vergisst."],
    caption: "Jede Website, abgestimmt auf Ihre Firma.",
    tags: ["Websites", "Logos", "Print", "3D"],
    reel: "Ausprobieren",
    scroll: "Nach unten scrollen",
    works: ["Website nach Maß", "Logo", "Visuelle Identität", "Print", "Bearbeitungsprogramm", "Bewegung und 3D", "Ihr Name aus Punkten", "Apps und Präsentationen"],
    words: {
      brand: "Ihre Firma",
      menu: ["Über uns", "Angebot", "Kontakt"],
      since: "seit 2025",
      write: "Schreiben Sie uns",
      person: "Vorname Nachname",
      mail: "info@ihrefirma.de",
      headline: "jeden Morgen frisch",
      save: "Speichern",
      saved: "Gespeichert",
      fields: ["Überschrift", "Foto", "Preis"],
      points: "Punkte",
      app: "App",
      deck: "Präsentation",
    },
  },
  contact: {
    head: "Kontakt",
    line: "Schreiben Sie uns ein paar Sätze über die Firma und was Sie brauchen. Wir antworten per E-Mail und besprechen die nächsten Schritte.",
    email: "E-Mail",
    phone: "Telefon",
    ico: "Firmen-ID",
    owner: "Inhaber",
    seat: "Sitz (Rechnungsadresse)",
    meet: "Persönliches Treffen",
    meetValue: "Nach Absprache, im Café oder bei Ihnen in der Firma",
    register: "Einzelunternehmer, eingetragen im tschechischen Gewerberegister.",
    form: {
      email: "Ihre E-Mail",
      name: "Name oder Firma",
      message: "Nachricht",
      placeholder: "Was Ihre Firma macht und was Sie brauchen",
      send: "Nachricht senden",
      note: "Wir antworten an diese E-Mail-Adresse. So gehen wir mit Ihren Daten um:",
      emailError: "Bitte geben Sie eine gültige E-Mail-Adresse ein, damit wir antworten können.",
      messageError: "Bitte schreiben Sie uns ein paar Worte.",
      sent: "Danke, Ihre Nachricht ist gesendet.",
      sentLine: "Wir antworten an",
      failed: "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an",
    },
  },
  privacy: {
    head: "Datenschutz",
    line: "Welche Daten wir von Ihnen haben, warum und was wir damit tun.",
    list: [
      {
        name: "Wer verantwortlich ist",
        text: "Štěpán Pilař, Firmen-ID (IČO) 30410762, Sitz Vondřichova 1551, Mladá Boleslav III, 293 01 Mladá Boleslav, Tschechien. Sie erreichen uns unter info@picked.cz.",
      },
      {
        name: "Welche Daten und warum",
        text: "Wenn Sie schreiben oder anrufen, haben wir Ihren Namen, Ihren Kontakt und das, was Sie uns mitteilen. Wir brauchen es, um zu antworten, ein Angebot zu erstellen und den Auftrag zu erfüllen. Rechtsgrundlage sind die Anbahnung und Erfüllung eines Vertrags, bei Mitarbeitern von Firmen unser berechtigtes Interesse an der Kommunikation mit der Firma. Rechnungsdaten verarbeiten wir, weil das Gesetz es verlangt. Die Angabe ist freiwillig, ohne Kontakt können wir aber nicht antworten. Wir treffen keine automatisierten Entscheidungen über Sie.",
      },
      {
        name: "Wie lange wir sie behalten",
        text: "Anfragen, aus denen nichts wird, löschen wir spätestens nach 12 Monaten. Projektdaten behalten wir für die Dauer des Auftrags und der Gewährleistung, Rechnungen so lange, wie es das Steuerrecht verlangt.",
      },
      {
        name: "Wer sonst Zugriff hat",
        text: "Nachrichten aus dem Formular leitet Formspark (Trampoline Software SRL, Belgien) an uns weiter. Der Dienst speichert sie in der EU zusammen mit der IP-Adresse und Browserdaten, um Spam herauszufiltern. Unsere E-Mails betreibt Web4U, eingehende Post filtert MailChannels (Kanada). Die Website läuft auf GitHub Pages (GitHub, USA), das aus Sicherheitsgründen die IP-Adressen der Besucher protokolliert, woran wir ein berechtigtes Interesse haben. GitHub nimmt am EU-U.S. Data Privacy Framework teil, das die Europäische Kommission als angemessenen Schutz anerkannt hat. Wir verkaufen keine Daten und verschicken damit keine Werbung.",
      },
      {
        name: "Cookies und Statistik",
        text: "Die Website nutzt keine Cookies. Ihr Browser merkt sich nur die gewählte Sprache. Besuche zählt der Dienst Umami (Umami Software, Inc., USA): welche Seiten geöffnet wurden, woher der Besuch kam, den ungefähren Ort, Gerätetyp, Browser und Sprache und ob jemand einen Kontakt angeklickt oder das Formular gesendet hat, nicht aber, was darin steht. Die IP-Adresse dient nur der Berechnung und wird nicht in der Statistik gespeichert. Die Statistik liegt höchstens 6 Monate in der EU. Rechtsgrundlage ist unser berechtigtes Interesse zu wissen, wie die Website funktioniert. Wenn Sie nicht gezählt werden möchten, öffnen Sie picked.cz/#nepocitat, und Ihr Browser merkt es sich. Was Sie auf der Seite Ausprobieren schreiben, bleibt bei Ihnen und wird nirgendwohin gesendet.",
      },
      {
        name: "Ihre Rechte",
        text: "Sie können Ihre Daten einsehen, berichtigen, löschen, übertragen oder ihre Verarbeitung einschränken lassen und ihr widersprechen. Schreiben Sie einfach an info@picked.cz. Beschweren können Sie sich bei der tschechischen Datenschutzbehörde (uoou.gov.cz).",
      },
    ],
  },
  missing: { head: "Diese Seite gibt es hier nicht", line: "Der Link ist veraltet oder in der Adresse steckt ein Tippfehler.", back: "Zur Startseite" },
  footer: { rights: "Picked Studio", top: "Nach oben" },
};

export const COPY: Record<Lang, Copy> = { cs, en, de };

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl && (LANGS as string[]).includes(fromUrl)) return fromUrl as Lang;
  const saved = window.localStorage.getItem("picked-lang");
  if (saved && (LANGS as string[]).includes(saved)) return saved as Lang;
  // The plain address is always Czech. Guessing from the browser would show the English page
  // to Google, which reads the site with an English browser.
  return "cs";
}

const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Copy;
} | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = COPY[lang];
  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    window.localStorage.setItem("picked-lang", lang);
    const url = new URL(window.location.href);
    // Czech is the default, so its address stays clean; EN and DE keep ?lang= for shareable links.
    if (lang === "cs") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url);
  }, [lang, t]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const v = useContext(LangContext);
  if (!v) throw new Error("useLang outside LangProvider");
  return v;
}
