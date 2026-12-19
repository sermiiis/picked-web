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
};

export const PAGES = Object.keys(PATHS) as PageId[];

function pageFromPath(path: string): PageId {
  const clean = path.endsWith("/") ? path : `${path}/`;
  return PAGES.find((p) => p !== "home" && PATHS[p] === clean) ?? "home";
}

const RouteContext = createContext<{ page: PageId; go: (p: PageId) => void } | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageId>(() => pageFromPath(window.location.pathname));

  const go = useCallback((p: PageId) => {
    const url = new URL(window.location.href);
    url.pathname = PATHS[p];
    url.hash = "";
    window.history.pushState(null, "", url);
    setPage(p);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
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
      go(next);
    };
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
