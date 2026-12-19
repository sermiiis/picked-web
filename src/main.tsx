import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "./fonts.css";
import "./site.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug, themeModes } from "./astryx-themes";
import { LangProvider } from "./i18n";
import { RouterProvider } from "./router";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? "dark"}>
      <LangProvider>
        <RouterProvider>
          <App />
        </RouterProvider>
      </LangProvider>
    </Theme>
  </StrictMode>,
);
