import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { PageId } from "./i18n";

/** One address per page. The build writes an index.html into each folder, so plain hosting serves them. */
export const PATHS: Record<PageId, string> = {
  home: "/",
  services: "/sluzby/",
  try: "/vyzkousejte/",
  about: "/o-nas/",
  faq: "/dotazy/",
  contact: "/kontakt/",
  privacy: "/soukromi/",
  // GitHub Pages answers an unknown address with this file.
  missing: "/404.html",
};

export const PAGES = Object.keys(PATHS) as PageId[];

function pageFromPath(path: string): PageId {
  const clean = path.replace(/index\.html$/, "").replace(/\/?$/, "/");
  return PAGES.find((p) => PATHS[p] === clean) ?? "missing";
}

const RouteContext = createContext<{ page: PageId; go: (p: PageId, hash?: string) => void } | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageId>(() => pageFromPath(window.location.pathname));

  /** Opens a page at its top, or at the section `hash` names once the page has drawn. */
  const go = useCallback((p: PageId, hash = "") => {
    const url = new URL(window.location.href);
    url.pathname = PATHS[p];
    url.hash = hash;
    window.history.pushState(null, "", url);
    setPage(p);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (hash)
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" as ScrollBehavior }),
        ),
      );
  }, []);

  useEffect(() => {
    const onPop = () => setPage(pageFromPath(window.location.pathname));
    // Links to our own pages change the page without reloading, so the
    // 3D scene keeps running and the points fly into the next page's shape.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/")) return;
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      const next = pageFromPath(url.pathname);
      if (PATHS[next] !== (url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`)) return;
      e.preventDefault();
      go(next, url.hash);
    };
    // An address opened straight at a section: the page draws after the lock, so go there then.
    const first = window.location.hash.slice(1);
    if (first) setTimeout(() => document.getElementById(first)?.scrollIntoView(), 300);
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, [go]);

  const value = useMemo(() => ({ page, go }), [page, go]);
  return <RouteContext.Provider value={value}>{children}</RouteContext.Provider>;
}

export function useRoute() {
  const v = useContext(RouteContext);
  if (!v) throw new Error("useRoute outside RouterProvider");
  return v;
}
