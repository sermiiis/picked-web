import { LangProvider } from "./i18n";
import { RouterProvider } from "./router";
import { App } from "./App";

/** The whole site. Loaded only after the PIN gate opens, so its content is not fetched before. */
export default function Site() {
  return (
    <LangProvider>
      <RouterProvider>
        <App />
      </RouterProvider>
    </LangProvider>
  );
}
