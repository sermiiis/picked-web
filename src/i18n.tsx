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

// Placeholders the owner still has to fill in. They are marked "vzor" in the
// UI (see Placeholder in App.tsx) so nobody mistakes them for real details.
export const CONTACT = {
  email: "info@picked.cz",
  phone: "+420\u00a0777\u00a0902\u00a0229",
  ico: "00000000",
  name: "[Jméno / Name]",
};

type Item = { name: string; text: string };
type Price = { name: string; what: string; price: string };
type QA = { q: string; a: string };

export type PageId = "home" | "services" | "try" | "about" | "faq" | "contact";

export type Copy = {
  htmlLang: string;
  title: string;
  description: string;
  pageTitle: Record<PageId, string>;
  nav: Record<PageId, string>;
  langLabel: string;
  navLabel: string;
  menu: string;
  close: string;
  cta: string;
  placeholder: string;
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
    photo: string;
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
    where: string;
    whereValue: string;
  };
  footer: { rights: string; top: string };
};

const cs: Copy = {
  htmlLang: "cs",
  title: "Picked Studio: weby, loga a vizuální styl na zakázku",
  description:
    "Navrhujeme weby, loga a vizuální styl pro firmy v Česku i v zahraničí. Každý projekt na míru, bez šablon.",
  pageTitle: {
    home: "Picked Studio: weby, loga a vizuální styl na zakázku",
    services: "Picked Studio: služby a ceník",
    try: "Picked Studio: vyzkoušejte si to",
    about: "Picked Studio: kdo za ním stojí",
    faq: "Picked Studio: časté dotazy",
    contact: "Picked Studio: kontakt",
  },
  nav: {
    home: "Úvod",
    services: "Služby a ceník",
    try: "Vyzkoušejte",
    about: "O nás",
    faq: "Dotazy",
    contact: "Kontakt",
  },
  langLabel: "Jazyk",
  navLabel: "Hlavní menu",
  menu: "Menu",
  close: "Zavřít",
  cta: "Napište nám",
  placeholder: "vzor",
  hero: {
    head: "Weby, které si lidé zapamatují.",
    line: "Navrhujeme weby, loga a vizuální styl na míru vaší firmě.",
    secondary: "Služby a ceník",
  },
  services: {
    head: "Co pro vás uděláme",
    intro:
      "Každý projekt začínáme od nuly. Žádné šablony a nic, co by mohlo patřit komukoli jinému.",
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
    note: "Ceny jsou individuální a mohou se změnit.",
  },
  process: {
    head: "Jak spolupráce probíhá",
    list: [
      {
        name: "E-mail",
        text: "Pošlete nám e-mailem svou představu: co firma dělá, pro koho, na co se máme zaměřit a třeba i weby, které se vám líbí.",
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
    photo: "Místo pro fotku",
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
        a: "Podmínky platby domluvíme v nabídce, ještě než začneme.",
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
    line: "Stačí pár vět o firmě e-mailem. Ozveme se s návrhem dalšího postupu.",
  },
  ribbon: {
    lines: ["Weby, které si", "lidé zapamatují."],
    caption: "Každý projekt začínáme od nuly.",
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
    line: "Pro kontakt použijte e-mail nebo telefon. Svou představu nám ideálně pošlete e-mailem: pár vět o firmě a o tom, co potřebujete.",
    email: "E-mail",
    phone: "Telefon",
    ico: "IČO",
    where: "Kde jsme",
    whereValue: "Česko, na dálku pro celou Evropu",
  },
  footer: { rights: "Picked Studio", top: "Nahoru" },
};

const en: Copy = {
  htmlLang: "en",
  title: "Picked Studio: websites, logos and visual identity, made to order",
  description:
    "We design websites, logos and visual identities for businesses in Czechia and abroad. Every project made to measure, no templates.",
  pageTitle: {
    home: "Picked Studio: websites, logos and visual identity, made to order",
    services: "Picked Studio: services and pricing",
    try: "Picked Studio: try it yourself",
    about: "Picked Studio: who is behind it",
    faq: "Picked Studio: questions",
    contact: "Picked Studio: contact",
  },
  nav: {
    home: "Home",
    services: "Services and pricing",
    try: "Try it",
    about: "About",
    faq: "Questions",
    contact: "Contact",
  },
  langLabel: "Language",
  navLabel: "Main menu",
  menu: "Menu",
  close: "Close",
  cta: "Write to us",
  placeholder: "sample",
  hero: {
    head: "Websites people remember.",
    line: "We design websites, logos and visual identities made for your business.",
    secondary: "Services and pricing",
  },
  services: {
    head: "What we do for you",
    intro:
      "Every project starts from zero. No templates, nothing that could belong to anyone else.",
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
    note: "Prices are individual and may change.",
  },
  process: {
    head: "How we work together",
    list: [
      {
        name: "Email",
        text: "Email us your idea: what the business does, for whom, what we should focus on, and perhaps sites you like.",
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
    photo: "Space for a photo",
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
        a: "We agree on payment terms in the quote, before we start.",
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
    line: "A few sentences about the business by email are enough. We reply with the next steps.",
  },
  ribbon: {
    lines: ["Websites people", "remember."],
    caption: "Every project starts from zero.",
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
    line: "Reach us by email or phone. Ideally, email us your idea: a few sentences about the business and what you need.",
    email: "Email",
    phone: "Phone",
    ico: "Company ID",
    where: "Where we are",
    whereValue: "Czechia, working remotely across Europe",
  },
  footer: { rights: "Picked Studio", top: "Back to top" },
};

const de: Copy = {
  htmlLang: "de",
  title: "Picked Studio: Websites, Logos und Erscheinungsbild nach Maß",
  description:
    "Wir gestalten Websites, Logos und Erscheinungsbilder für Firmen in Tschechien und im Ausland. Jedes Projekt nach Maß, ohne Vorlagen.",
  pageTitle: {
    home: "Picked Studio: Websites, Logos und Erscheinungsbild nach Maß",
    services: "Picked Studio: Leistungen und Preise",
    try: "Picked Studio: selbst ausprobieren",
    about: "Picked Studio: wer dahintersteht",
    faq: "Picked Studio: häufige Fragen",
    contact: "Picked Studio: Kontakt",
  },
  nav: {
    home: "Start",
    services: "Leistungen und Preise",
    try: "Ausprobieren",
    about: "Über uns",
    faq: "Fragen",
    contact: "Kontakt",
  },
  langLabel: "Sprache",
  navLabel: "Hauptmenü",
  menu: "Menü",
  close: "Schließen",
  cta: "Schreiben Sie uns",
  placeholder: "Muster",
  hero: {
    head: "Websites, die man nicht vergisst.",
    line: "Wir gestalten Websites, Logos und Erscheinungsbilder nach Maß für Ihre Firma.",
    secondary: "Leistungen und Preise",
  },
  services: {
    head: "Was wir für Sie tun",
    intro:
      "Jedes Projekt beginnt bei null. Keine Vorlagen, nichts, was auch jemand anderem gehören könnte.",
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
    note: "Die Preise sind individuell und können sich ändern.",
  },
  process: {
    head: "So läuft die Zusammenarbeit",
    list: [
      {
        name: "E-Mail",
        text: "Sie schicken uns Ihre Vorstellung per E-Mail: was die Firma macht, für wen, worauf wir uns konzentrieren sollen und gern auch Websites, die Ihnen gefallen.",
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
    photo: "Platz für ein Foto",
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
        a: "Die Zahlungsbedingungen vereinbaren wir im Angebot, bevor wir beginnen.",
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
    line: "Ein paar Sätze über die Firma per E-Mail reichen. Wir antworten mit den nächsten Schritten.",
  },
  ribbon: {
    lines: ["Websites, die man", "nicht vergisst."],
    caption: "Jedes Projekt beginnt bei null.",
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
    line: "Erreichen Sie uns per E-Mail oder Telefon. Am besten schicken Sie uns Ihre Vorstellung per E-Mail: ein paar Sätze über die Firma und was Sie brauchen.",
    email: "E-Mail",
    phone: "Telefon",
    ico: "Firmen-ID",
    where: "Wo wir sind",
    whereValue: "Tschechien, aus der Ferne für ganz Europa",
  },
  footer: { rights: "Picked Studio", top: "Nach oben" },
};

export const COPY: Record<Lang, Copy> = { cs, en, de };

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl && (LANGS as string[]).includes(fromUrl)) return fromUrl as Lang;
  const saved = window.localStorage.getItem("picked-lang");
  if (saved && (LANGS as string[]).includes(saved)) return saved as Lang;
  const nav = navigator.language.slice(0, 2);
  if (nav === "de") return "de";
  if (nav === "cs" || nav === "sk") return "cs";
  return "en";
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
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.description);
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
