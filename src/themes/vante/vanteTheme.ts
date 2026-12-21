import { defineTheme } from "@astryxdesign/core/theme";
import { gothicTheme } from "@astryxdesign/theme-gothic";

/**
 * Vante: black, quiet and exact. Near-black paper, warm off-white ink, a grey for the quiet
 * parts and hairlines. Inter Tight for words, IBM Plex Mono for the small technical labels.
 * Buttons are pills: the main one filled with ink, the other an ink outline.
 * Dark only (the site is dark by design), so each token is one value.
 */
const PAPER = "#0a0a0b";
const INK = "#f4f1ea";
const MID = "#8d8b86";
const LINE = "rgba(244, 241, 234, 0.14)";
const SANS = '"Inter Tight", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const vanteTheme = defineTheme({
  name: "vante",
  extends: gothicTheme,

  typography: {
    body: { family: "Inter Tight", fallbacks: 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' },
    heading: { family: "Inter Tight", fallbacks: 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' },
    code: { family: "IBM Plex Mono", fallbacks: '"SF Mono", Monaco, Consolas, monospace' },
  },

  tokens: {
    "--color-accent": INK,
    "--color-accent-muted": "rgba(244, 241, 234, 0.12)",
    "--color-on-accent": PAPER,
    "--color-text-accent": INK,
    "--color-icon-accent": INK,

    "--color-background-body": PAPER,
    "--color-background-surface": PAPER,
    "--color-background-muted": "rgba(244, 241, 234, 0.06)",
    "--color-background-card": "#111113",
    "--color-background-popover": "#141416",
    "--color-background-inverted": INK,
    "--color-overlay": "rgba(10, 10, 11, 0.86)",
    "--color-overlay-hover": "rgba(244, 241, 234, 0.08)",
    "--color-overlay-pressed": "rgba(244, 241, 234, 0.14)",
    "--color-neutral": "rgba(244, 241, 234, 0.1)",

    "--color-text-primary": INK,
    "--color-text-secondary": MID,
    "--color-text-disabled": "rgba(244, 241, 234, 0.35)",
    "--color-icon-primary": INK,
    "--color-icon-secondary": MID,
    "--color-on-dark": INK,
    "--color-on-light": PAPER,

    "--color-border": LINE,
    "--color-border-emphasized": "rgba(244, 241, 234, 0.28)",
    "--color-border-control": "rgba(244, 241, 234, 0.4)",

    // Headings are light and large, never bold: the size carries them.
    "--text-heading-1-weight": "400",
    "--text-heading-2-weight": "400",
    "--text-heading-3-weight": "500",
    "--text-heading-4-weight": "500",
  },

  components: {
    button: {
      base: { borderRadius: "var(--radius-full)", fontWeight: "500", letterSpacing: "0.04em" },
      "variant:primary": {
        backgroundColor: INK,
        color: PAPER,
        ":hover": { backgroundColor: "#ffffff" },
      },
      "variant:secondary": {
        backgroundColor: "transparent",
        color: INK,
        boxShadow: "inset 0 0 0 1px rgba(244, 241, 234, 0.55)",
        ":hover": { backgroundColor: INK, color: PAPER },
      },
    },
    card: {
      base: {
        backgroundColor: "#111113",
        boxShadow: `inset 0 0 0 1px ${LINE}`,
        borderRadius: "var(--radius-inner)",
      },
    },
    // The gothic display face is blackletter; here display sizes stay in Inter Tight.
    text: {
      "type:display-1": { fontFamily: SANS },
      "type:display-2": { fontFamily: SANS },
      "type:display-3": { fontFamily: SANS },
    },
  },
});
