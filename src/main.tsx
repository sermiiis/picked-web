import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "./fonts.css";
import "./site.css";
import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug, themeModes } from "./astryx-themes";
import { Gate } from "./Gate";

const Site = lazy(() => import("./Site"));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? "dark"}>
      <Gate>
        <Suspense fallback={null}>
          <Site />
        </Suspense>
      </Gate>
    </Theme>
  </StrictMode>,
);
