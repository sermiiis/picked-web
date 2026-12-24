import { CONTACT } from "./i18n";

declare global {
  interface Window {
    umami?: { track: (event: string) => void };
  }
}

const OFF_KEY = "umami.disabled";

/** Opening the site with #nepocitat stops counting this browser, #pocitat starts it again. */
function readSwitch() {
  try {
    if (window.location.hash === "#nepocitat") window.localStorage.setItem(OFF_KEY, "1");
    if (window.location.hash === "#pocitat") window.localStorage.removeItem(OFF_KEY);
  } catch {
    // Storage is blocked: nothing to remember.
  }
}

/** Visitor counts through Umami, without cookies. It follows page changes itself and runs only on the live domain. */
export function startAnalytics() {
  readSwitch();
  window.addEventListener("hashchange", readSwitch);
  if (!CONTACT.analyticsId) return;
  const script = document.createElement("script");
  script.src = "https://cloud.umami.is/script.js";
  script.async = true;
  script.dataset.websiteId = CONTACT.analyticsId;
  script.dataset.domains = "picked.cz,www.picked.cz";
  script.dataset.excludeHash = "true";
  document.head.append(script);
}

/** Counts an action. A blocked or missing script changes nothing for the visitor. */
export function count(event: string) {
  try {
    window.umami?.track(event);
  } catch {
    // Counting must never break the page.
  }
}
