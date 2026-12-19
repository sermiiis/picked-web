// Shared, mutable motion state read by the 3D scene every frame.
// Written by scroll and pointer listeners in App, never through React state,
// so scrolling does not re-render the page.

// The scene's colours, matched to the Astryx Gothic theme: its page, its ink,
// and the one picked lime of the wordmark.
export const PAPER = "#101314";
export const INK = "#e8f1f6";
export const PICK = "#c8f53c";

/** Point colours a visitor can pick on the try-it page. */
export const SWATCHES = ["#c8f53c", "#e8f1f6", "#4f8cff", "#ff6fb5"] as const;

export type PlayStyle = {
  /** Colour of the body points. */
  colour: string;
  /** 0 round, 1 square, 2 dash. */
  dot: number;
  /** 0 still, 1 wave, 2 swirl. */
  move: number;
  /** Point size. */
  size: number;
  /** Bumped to scatter the points once. */
  burst: number;
};

export const DEFAULT_STYLE: PlayStyle = {
  colour: INK,
  dot: 0,
  move: 0,
  size: 2.6,
  burst: 0,
};

export const motion = {
  /**
   * The shape the points should form, set from the section in the middle of the screen:
   * "wordmark", "laptop", "layers", "video", "phone", "question", "at",
   * or "text:<font>:<words>" to spell words (font 0 bold, 1 light, 2 serif).
   */
  shape: "wordmark",
  /** Pointer position in -1…1, origin at the centre of the viewport. */
  pointerX: 0,
  pointerY: 0,
  /** False until a mouse or pen has moved, so touch screens get no phantom pointer. */
  hasPointer: false,
  /** The try-it page's choices; everywhere else the defaults. */
  style: { ...DEFAULT_STYLE } as PlayStyle,
  /** True when the visitor asked the system for less motion. */
  reduced:
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
};
