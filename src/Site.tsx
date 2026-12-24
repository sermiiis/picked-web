import type { ReactNode } from "react";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import csCZ from "@astryxdesign/core/locales/cs-CZ.generated.js";
import deDE from "@astryxdesign/core/locales/de-DE.generated.js";
import { LangProvider, useLang } from "./i18n";
import { RouterProvider } from "./router";
import { App } from "./App";
import { startAnalytics } from "./analytics";

startAnalytics();

const LOCALE = { cs: "cs-CZ", en: "en", de: "de-DE" } as const;
const MESSAGES = { "cs-CZ": csCZ, "de-DE": deDE };

/** The components' own words ("Required", "Loading") follow the language of the page. */
function ComponentWords({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  return (
    <InternationalizationProvider locale={LOCALE[lang]} messages={MESSAGES}>
      {children}
    </InternationalizationProvider>
  );
}

/** The whole site. Loaded only after the PIN gate opens, so its content is not fetched before. */
export default function Site() {
  return (
    <LangProvider>
      <ComponentWords>
        <RouterProvider>
          <App />
        </RouterProvider>
      </ComponentWords>
    </LangProvider>
  );
}
