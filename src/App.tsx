import { lazy, Suspense, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { List, ListItem } from "@astryxdesign/core/List";
import { Card } from "@astryxdesign/core/Card";
import { Grid } from "@astryxdesign/core/Grid";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Slider } from "@astryxdesign/core/Slider";
import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
import { CONTACT, LANGS, LANG_LABEL, useLang, type Lang, type PageId } from "./i18n";
import { PATHS, useRoute } from "./router";
import { count } from "./analytics";
import { DEFAULT_STYLE, INK, motion, SWATCHES } from "./scene/motion";
import { Logo } from "./Logo";
import { Ribbon } from "./ribbon/Ribbon";
import { ContactForm } from "./ContactForm";

// The 3D scene is the heaviest part of the page: load it after the text.
const ParticleScene = lazy(() =>
  import("./scene/ParticleScene").then((m) => ({ default: m.ParticleScene })),
);


const NAV_PAGES: PageId[] = ["services", "try", "about", "faq", "contact"];
/** The pages the home page points on to; each topic lives on its own page only. */
const INDEX_PAGES = ["services", "try", "about", "faq"] as const;

/** The pointer feeds the scene on every page. */
function usePointer() {
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      // A finger only counts on the try-it stage; elsewhere it is scrolling.
      if (e.pointerType === "touch" && !(e.target as Element).closest?.("[data-touch-stage]")) return;
      motion.hasPointer = true;
      motion.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      motion.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onLeave = () => {
      motion.hasPointer = false;
    };
    const onLift = (e: PointerEvent) => {
      if (e.pointerType === "touch") motion.hasPointer = false;
    };
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("pointerup", onLift, { passive: true });
    window.addEventListener("pointercancel", onLift, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("pointerup", onLift);
      window.removeEventListener("pointercancel", onLift);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
}

/**
 * Each section names the shape the points take (data-shape). The section in the
 * middle of the screen wins; typing changes the attribute and the points follow.
 * Also runs the page's one reveal.
 */
function useSections(page: PageId) {
  useEffect(() => {
    let raf = 0;
    const choose = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      let best: HTMLElement | null = null;
      let bestD = Infinity;
      document.querySelectorAll<HTMLElement>("main [data-shape]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const d =
          r.top <= mid && r.bottom >= mid
            ? 0
            : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
        if (d < bestD) {
          bestD = d;
          best = el;
        }
      });
      if (best) {
        const el = best as HTMLElement;
        motion.shape = el.dataset.shape ?? "wordmark";
        // Centred and full-width sections drop the dark wash on the text side.
        document.documentElement.dataset.layout = el.dataset.layout ?? "side";
      }
    };
    const later = () => {
      if (!raf) raf = requestAnimationFrame(choose);
    };
    choose();
    window.addEventListener("scroll", later, { passive: true });
    window.addEventListener("resize", later);
    const main = document.querySelector("main");
    const watch = new MutationObserver(later);
    if (main)
      watch.observe(main, { subtree: true, attributes: true, attributeFilter: ["data-shape"] });

    // One reveal per page: each section fades up once as it enters.
    // Content is visible by default; it is only hidden once this script runs.
    // The browser itself does the watching and the fade, so a slow device or a search engine
    // that barely draws frames still ends up with readable text.
    let reveal: IntersectionObserver | undefined;
    if (!motion.reduced) {
      document.documentElement.classList.add("js-reveal");
      reveal = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add("is-in");
            reveal?.unobserve(e.target);
          }),
        { rootMargin: "0px 0px -12% 0px" },
      );
      document.querySelectorAll("main [data-reveal]").forEach((el) => reveal?.observe(el));
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", later);
      window.removeEventListener("resize", later);
      watch.disconnect();
      reveal?.disconnect();
    };
  }, [page]);
}

/** One full-height stop: the text on the left, the points take `shape` on the right. */
function Stop({
  id,
  shape,
  children,
  wide,
  full,
  className,
}: {
  id: string;
  shape: string;
  children: ReactNode;
  wide?: boolean;
  /** An extra class for a stop with its own layout (the try-it page on phones). */
  className?: string;
  /** Uses the whole container width: cards, a timeline. The points become a quiet field. */
  full?: boolean;
}) {
  return (
    <VStack
      as="section"
      id={id}
      className={className ? `stop ${className}` : "stop"}
      vAlign="center"
      paddingBlock={10}
      data-shape={full ? "field" : shape}
      data-layout={full ? "center" : undefined}
    >
      <VStack
        className={
          full ? "stop__inner stop__inner--full" : wide ? "stop__inner stop__inner--wide" : "stop__inner"
        }
        gap={6}
        data-reveal
      >
        {children}
      </VStack>
    </VStack>
  );
}

function Intro({ head, line, level = 2 }: { head: string; line?: string; level?: 1 | 2 }) {
  return (
    <VStack gap={2}>
      <Heading level={level}>{head}</Heading>
      {line && (
        <Text type="large" color="secondary" as="p" display="block" textWrap="pretty">
          {line}
        </Text>
      )}
    </VStack>
  );
}

function Rows({
  items,
  numbered,
}: {
  items: { name: string; text: string }[];
  numbered?: boolean;
}) {
  return (
    <List
      hasDividers
      density="spacious"
      edge="flush"
      listStyle={numbered ? "decimal" : undefined}
    >
      {items.map((s) => (
        <ListItem
          key={s.name}
          align="first-line"
          startContent={numbered ? undefined : <span className="ray" aria-hidden="true" />}
          label={
            <Text type="large" weight="semibold">
              {s.name}
            </Text>
          }
          description={<Text color="secondary">{s.text}</Text>}
        />
      ))}
    </List>
  );
}

function LanguageSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <SegmentedControl
      label={t.langLabel}
      value={lang}
      onChange={(v) => setLang(v as Lang)}
      size="sm"
    >
      {LANGS.map((l) => (
        <SegmentedControlItem key={l} value={l} label={LANG_LABEL[l]} />
      ))}
    </SegmentedControl>
  );
}

function WriteToUs({ size = "lg", variant = "primary" }: { size?: "sm" | "md" | "lg"; variant?: "primary" | "secondary" }) {
  const { t } = useLang();
  return (
    <Button
      label={t.cta}
      variant={variant}
      size={size}
      href={CONTACT.formId ? PATHS.contact : `mailto:${CONTACT.email}`}
      icon={<span className="dot" aria-hidden="true" />}
    />
  );
}

function Nav() {
  const { t } = useLang();
  const { page } = useRoute();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [page]);
  // While the menu is open: no page scroll behind it, and Escape closes it.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document
      .querySelector<HTMLElement>(".menu a")
      ?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
    return () => {
      root.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <>
      <VStack as="header" className="nav">
        <TopNav
          label={t.navLabel}
          heading={<TopNavHeading headingHref="/" logoLabel="Picked Studio" logo={<Logo />} />}
          endContent={
            <HStack gap={2} vAlign="center">
              <VStack className="nav__wide">
                <WriteToUs size="sm" variant="secondary" />
              </VStack>
              <Button
                label={open ? t.close : t.menu}
                variant="secondary"
                size="sm"
                endContent={<span className={open ? "burger burger--x" : "burger"} aria-hidden="true" />}
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="menu"
              />
            </HStack>
          }
        />
      </VStack>
      <VStack
        as="nav"
        id="menu"
        className="menu"
        data-open={open ? "" : undefined}
        aria-label={t.navLabel}
        aria-hidden={!open}
        inert={!open}
      >
        <Grid className="menu__inner" columns={{ minWidth: 280, max: 2, repeat: "fit" }} gap={8}>
          <VStack as="ul" className="menu__list" gap={1}>
            {(["home", ...NAV_PAGES] as PageId[]).map((p, i) => (
              <VStack as="li" key={p} style={{ "--i": i } as CSSProperties}>
                <a
                  href={PATHS[p]}
                  className="menu__link"
                  aria-current={page === p ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <Text className="menu__n">{String(i + 1).padStart(2, "0")}</Text>
                  {t.nav[p]}
                </a>
              </VStack>
            ))}
          </VStack>
          <VStack className="menu__side" gap={6} vAlign="end">
            <VStack gap={1}>
              <Text type="supporting" color="secondary">
                {t.contact.email}
              </Text>
              <Text type="large">{CONTACT.email}</Text>
            </VStack>
            <VStack gap={2}>
              <Text type="supporting" color="secondary">
                {t.langLabel}
              </Text>
              <HStack>
                <LanguageSwitch />
              </HStack>
            </VStack>
            <HStack className="menu__cta">
              <WriteToUs />
            </HStack>
          </VStack>
        </Grid>
      </VStack>
    </>
  );
}

/* Home */

/** The intro: the headline lines pass each other while a ribbon of live pieces sweeps
 *  round the viewer, then six of them land in a grid; each one opens its page. */
function Hero() {
  const { t } = useLang();
  const r = t.ribbon;
  const where = [PATHS.services, PATHS.services, PATHS.services, PATHS.services, `${PATHS.services}#editor`, PATHS.about, PATHS.try, PATHS.contact];
  return (
    <Ribbon
      label={`Picked Studio: ${t.hero.head}`}
      lines={r.lines}
      caption={r.caption}
      blurb={t.hero.line}
      tags={r.tags}
      hint={{ label: t.hero.secondary, href: PATHS.services }}
      reel={{ label: r.reel, href: PATHS.try }}
      works={r.works.map((title, i) => ({ title, href: where[i] }))}
      words={r.words}
      scroll={r.scroll}
    />
  );
}

/** The three main services side by side, "and much more" under them. */
function ServiceCards() {
  const { t } = useLang();
  const main = t.services.list.slice(0, 3);
  const extra = t.services.list[3];
  return (
    <VStack gap={6}>
      <Grid columns={{ minWidth: 240, max: 3, repeat: "fit" }} gap={4}>
        {main.map((s) => (
          <Card key={s.name} className="tile">
            <VStack gap={3}>
              <span className="ray" aria-hidden="true" />
              <Heading level={3}>{s.name}</Heading>
              <Text color="secondary" as="p" display="block" textWrap="pretty">
                {s.text}
              </Text>
            </VStack>
          </Card>
        ))}
      </Grid>
      <VStack gap={1} className="tile__more">
        <Text type="large" weight="semibold">
          {extra.name}
        </Text>
        <Text color="secondary">{extra.text}</Text>
      </VStack>
    </VStack>
  );
}

/** The four steps on one line, each under a numbered mark. */
function Timeline() {
  const { t } = useLang();
  return (
    <Grid columns={{ minWidth: 200, max: 4, repeat: "fit" }} gap={5}>
      {t.process.list.map((s, i) => (
        <VStack key={s.name} gap={2} className="step">
          <Text weight="semibold" className="step__n">
            {String(i + 1).padStart(2, "0")}
          </Text>
          <Text type="large" weight="semibold">
            {s.name}
          </Text>
          <Text color="secondary" as="p" display="block" textWrap="pretty">
            {s.text}
          </Text>
        </VStack>
      ))}
    </Grid>
  );
}

function Home() {
  const { t } = useLang();
  return (
    <>
      <Hero />
      <Stop id="how" shape="field" full>
        <Heading level={2}>{t.process.head}</Heading>
        <Timeline />
      </Stop>
      <Stop id="next" shape="layers" wide>
        <Heading level={2}>{t.index.head}</Heading>
        <List hasDividers density="spacious" edge="flush">
          {INDEX_PAGES.map((p) => (
            <ListItem
              key={p}
              href={PATHS[p]}
              label={
                <Text type="large" weight="semibold" className="index__name">
                  {t.nav[p]}
                </Text>
              }
              description={
                <Text color="secondary" as="p" display="block" textWrap="pretty">
                  {t.index.text[p]}
                </Text>
              }
            />
          ))}
        </List>
      </Stop>
      <Closing />
    </>
  );
}

function Closing() {
  const { t } = useLang();
  return (
    <Stop id="talk" shape="at">
      <Intro head={t.closing.head} line={t.closing.line} />
      <HStack>
        <WriteToUs />
      </HStack>
    </Stop>
  );
}

/** The founder: the photo once there is one, name, role and the short story. */
function Person() {
  const { t } = useLang();
  return (
    <VStack gap={5}>
      <HStack gap={5} vAlign="center" wrap="wrap">
        {CONTACT.photo && <img className="about__photo" src={CONTACT.photo} alt={CONTACT.name} />}
        <VStack gap={1}>
          <Text type="large">{CONTACT.name}</Text>
          <Text color="secondary">{t.about.role}</Text>
        </VStack>
      </HStack>
      <Text type="large" as="p" display="block" textWrap="pretty">
        {t.about.text}
      </Text>
    </VStack>
  );
}

/* Services and pricing */

function Services() {
  const { t } = useLang();
  return (
    <>
      <Stop id="top" shape="field" full>
        <Intro head={t.services.head} line={t.services.intro} level={1} />
        <ServiceCards />
      </Stop>
      <Stop id="editor" shape="phone">
        <Intro head={t.editor.head} line={t.editor.text} />
        <List hasDividers density="spacious" edge="flush">
          {t.editor.points.map((p) => (
            <ListItem
              key={p}
              align="first-line"
              startContent={<span className="ray" aria-hidden="true" />}
              label={<Text>{p}</Text>}
            />
          ))}
        </List>
      </Stop>
      <Stop id="pricing" shape="field" full>
        <Intro head={t.pricing.head} line={t.pricing.intro} />
        <Grid columns={{ minWidth: 240, max: 3, repeat: "fit" }} gap={4}>
          {t.pricing.list.map((p) => (
            <Card key={p.name} className="tile">
              <VStack gap={3}>
                <Heading level={3}>{p.name}</Heading>
                <HStack gap={1.5} vAlign="end" wrap="wrap">
                  <Text color="secondary">{t.pricing.from}</Text>
                  <Text type="large" weight="semibold" className="price">
                    {p.price}
                  </Text>
                </HStack>
                <Text color="secondary" as="p" display="block" textWrap="pretty">
                  {p.what}
                </Text>
              </VStack>
            </Card>
          ))}
        </Grid>
        <HStack gap={4} vAlign="center" hAlign="between" wrap="wrap">
          <VStack gap={1}>
            <Text color="secondary" as="p" display="block">
              {t.pricing.extra}
            </Text>
            <Text type="supporting" color="secondary" as="p" display="block">
              {t.pricing.note}
            </Text>
          </VStack>
          <WriteToUs />
        </HStack>
      </Stop>
    </>
  );
}

/* Try it */

function Choice({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <VStack gap={2}>
      <Text type="supporting" color="secondary">
        {label}
      </Text>
      <SegmentedControl label={label} value={value} onChange={onChange}>
        {options.map((o, i) => (
          <SegmentedControlItem key={o} value={String(i)} label={o} />
        ))}
      </SegmentedControl>
    </VStack>
  );
}

function Playground() {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [colour, setColour] = useState("1");
  const [dot, setDot] = useState("0");
  const [move, setMove] = useState("0");
  const [font, setFont] = useState("0");
  const [size, setSize] = useState(DEFAULT_STYLE.size);

  useEffect(() => {
    const c = Number(colour);
    Object.assign(motion.style, {
      colour: c === 1 ? INK : SWATCHES[c],
      dot: Number(dot),
      move: Number(move),
      size,
    });
  }, [colour, dot, move, size]);
  // Leaving the page puts the points back the way the rest of the site has them.
  useEffect(
    () => () => {
      Object.assign(motion.style, { ...DEFAULT_STYLE, burst: motion.style.burst });
    },
    [],
  );

  const words = name.trim() || t.trial.placeholder;
  const touch = useMemo(() => window.matchMedia("(pointer: coarse)").matches, []);
  return (
    <Stop id="top" shape={`text:${font}:${words}`} wide className="stop--play">
      {/* Phones only: an empty window under the bar where the name shows; a finger here moves the points. */}
      <VStack className="play__stage" data-touch-stage aria-hidden="true" />
      <VStack className="play__panel" gap={6}>
      <Intro head={t.trial.head} line={t.trial.line} level={1} />
      <VStack gap={5} className="play">
        <TextInput
          label={t.trial.label}
          value={name}
          onChange={(v) => setName(v.slice(0, 24))}
          placeholder={t.trial.placeholder}
          size="lg"
          autoComplete="organization"
        />
        <Choice label={t.trial.colour} value={colour} onChange={setColour} options={t.trial.colours} />
        <Choice label={t.trial.font} value={font} onChange={setFont} options={t.trial.fonts} />
        <Choice label={t.trial.dot} value={dot} onChange={setDot} options={t.trial.dots} />
        <Choice label={t.trial.move} value={move} onChange={setMove} options={t.trial.moves} />
        <Slider
          label={t.trial.size}
          value={size}
          onChange={(v: number) => setSize(v)}
          min={1.4}
          max={5}
          step={0.2}
          valueDisplay="none"
        />
        <HStack gap={4} vAlign="center" wrap="wrap">
          <Button
            label={t.trial.burst}
            variant="secondary"
            onClick={() => {
              motion.style.burst += 1;
            }}
          />
          <Text type="supporting" color="secondary">
            {touch ? t.trial.hintTouch : t.trial.hint}
          </Text>
        </HStack>
      </VStack>
      </VStack>
    </Stop>
  );
}

/* About */

function About() {
  const { t } = useLang();
  return (
    <>
      <Stop id="top" shape="video">
        <Heading level={1}>{t.about.head}</Heading>
        <Person />
      </Stop>
      <Stop id="skills" shape="layers" wide>
        <Heading level={2}>{t.about.skillsHead}</Heading>
        <Rows items={t.about.skills} />
        <HStack>
          <WriteToUs />
        </HStack>
      </Stop>
    </>
  );
}

/* Questions */

function Faq() {
  const { t } = useLang();
  return (
    <Stop id="top" shape="question" wide>
      <Intro head={t.faq.head} line={t.faq.intro} level={1} />
      <CollapsibleGroup type="single" hasDividers density="spacious">
        {t.faq.list.map((item) => (
          <Collapsible
            key={item.q}
            value={item.q}
            trigger={
              <Text type="large" weight="semibold">
                {item.q}
              </Text>
            }
          >
            <Text color="secondary" as="p" display="block" textWrap="pretty">
              {item.a}
            </Text>
          </Collapsible>
        ))}
      </CollapsibleGroup>
      <HStack>
        <WriteToUs />
      </HStack>
    </Stop>
  );
}

/* Contact */

function Contact() {
  const { t } = useLang();
  const rows: [string, ReactNode][] = [
    [
      t.contact.email,
      <a className="contact__mail" href={`mailto:${CONTACT.email}`} onClick={() => count("Klik na e-mail")}>
        <Text type="large">{CONTACT.email}</Text>
      </a>,
    ],
    [
      t.contact.phone,
      <a
        className="contact__mail"
        href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
        onClick={() => count("Klik na telefon")}
      >
        <Text type="large">{CONTACT.phone}</Text>
      </a>,
    ],
    [t.contact.owner, <Text type="large">{CONTACT.name}</Text>],
    [t.contact.ico, <Text type="large">{CONTACT.ico}</Text>],
    [t.contact.seat, <Text type="large">{CONTACT.address}</Text>],
    [t.contact.meet, <Text type="large">{t.contact.meetValue}</Text>],
  ];
  return (
    <Stop id="top" shape="at" wide>
      <Intro head={t.contact.head} line={t.contact.line} level={1} />
      {CONTACT.formId && <ContactForm />}
      <VStack gap={4}>
        {rows.map(([label, value]) => (
          <VStack key={label} gap={1}>
            <Text type="supporting" color="secondary">
              {label}
            </Text>
            {value}
          </VStack>
        ))}
        <Text type="supporting" color="secondary">
          {t.contact.register}
        </Text>
      </VStack>
      {!CONTACT.formId && (
        <HStack>
          <WriteToUs />
        </HStack>
      )}
    </Stop>
  );
}

/* Privacy */

function Privacy() {
  const { t } = useLang();
  return (
    <Stop id="top" shape="field" wide>
      <Intro head={t.privacy.head} line={t.privacy.line} level={1} />
      {t.privacy.list.map((s) => (
        <VStack key={s.name} gap={2}>
          <Text as="h2" type="large" weight="semibold" className="legal__head">
            {s.name}
          </Text>
          <Text color="secondary" as="p" display="block" textWrap="pretty">
            {s.text}
          </Text>
        </VStack>
      ))}
    </Stop>
  );
}

/* An address that does not exist */

function Missing() {
  const { t } = useLang();
  return (
    <Stop id="top" shape="question" wide>
      <Intro head={t.missing.head} line={t.missing.line} level={1} />
      <HStack>
        <Button label={t.missing.back} variant="primary" size="lg" href={PATHS.home} />
      </HStack>
    </Stop>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <VStack as="footer" className="footer" gap={6} paddingBlock={8}>
      <Divider />
      {/* Top: the wordmark and the address on one side, the pages as a two-column list on the other. */}
      <Grid className="footer__top" columns={{ minWidth: 260, max: 2, repeat: "fit" }} gap={6}>
        <VStack gap={3}>
          <Logo size="lg" />
          <a className="footer__mail" href={`mailto:${CONTACT.email}`} onClick={() => count("Klik na e-mail")}>
            {CONTACT.email}
          </a>
        </VStack>
        <VStack as="ul" className="footer__links" aria-label={t.navLabel}>
          {NAV_PAGES.map((p) => (
            <VStack as="li" key={p}>
              <a className="footer__link" href={PATHS[p]}>
                {t.nav[p]}
              </a>
            </VStack>
          ))}
        </VStack>
      </Grid>
      {/* Bottom: the year on one side, the language and the way back up on the other. */}
      <HStack className="footer__bottom" hAlign="between" vAlign="center" gap={4} wrap="wrap">
        <Text type="supporting" color="secondary" className="footer__year">
          © {new Date().getFullYear()} {t.footer.rights} · {CONTACT.name} · {t.contact.ico} {CONTACT.ico}
          {" · "}
          <a className="footer__legal" href={PATHS.privacy}>
            {t.nav.privacy}
          </a>
        </Text>
        <HStack className="footer__tools" gap={3} vAlign="center" hAlign="between">
          <LanguageSwitch />
          <Button
            label={t.footer.top}
            variant="ghost"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: motion.reduced ? "auto" : "smooth" })
            }
          />
        </HStack>
      </HStack>
    </VStack>
  );
}

const PAGE_VIEW: Record<PageId, () => ReactNode> = {
  home: Home,
  services: Services,
  try: Playground,
  about: About,
  faq: Faq,
  contact: Contact,
  privacy: Privacy,
  missing: Missing,
};

export function App() {
  const { page } = useRoute();
  const { t } = useLang();
  usePointer();
  useSections(page);
  useEffect(() => {
    document.title = t.pageTitle[page];
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.pageText[page]);
  }, [page, t]);
  const View = PAGE_VIEW[page];
  return (
    <>
      {/* The points live on the try-it page only; every other page is plain black. */}
      {page === "try" && (
        <Suspense fallback={null}>
          <ParticleScene />
        </Suspense>
      )}
      <Nav />
      <main key={page} className={page === "home" ? "main main--home" : "main"}>
        <View />
      </main>
      <Footer />
    </>
  );
}
