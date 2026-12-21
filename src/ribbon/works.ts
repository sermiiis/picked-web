/**
 * The pieces on the ribbon: small live demos of what the studio makes, drawn on a canvas
 * every frame (no videos, no made-up clients). The brand on them is the visitor's own:
 * "Your company", in the page's language.
 */

/** The words drawn on the pieces, in the page's language. */
export type Words = {
  brand: string;
  menu: [string, string, string];
  since: string;
  write: string;
  person: string;
  mail: string;
  headline: string;
  save: string;
  saved: string;
  fields: [string, string, string];
  points: string;
  app: string;
  deck: string;
};

export type Draw = (g: CanvasRenderingContext2D, w: number, h: number, t: number, s: Words) => void;

const PAPER = "#0a0a0b";
const INK = "#f4f1ea";
const MID = "#8d8b86";
const LIME = "#c8f53c";
const SANS = '"Inter Tight", system-ui, sans-serif';
const MONO = '"IBM Plex Mono", monospace';

const ease = (x: number) => x * x * (3 - 2 * x);
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const span = (x: number, a: number, b: number) => clamp((x - a) / (b - a));

function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}
function font(g: CanvasRenderingContext2D, size: number, weight = 500, family = SANS) {
  g.font = `${weight} ${size}px ${family}`;
}
/** Text squeezed to fit a width, the way the site sets its headlines. */
function fit(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, size: number, weight = 500, spacing = -0.04) {
  font(g, size, weight);
  g.letterSpacing = `${spacing * size}px`;
  const m = g.measureText(text).width;
  if (m > max) {
    size *= max / m;
    font(g, size, weight);
    g.letterSpacing = `${spacing * size}px`;
  }
  g.fillText(text, x, y);
  g.letterSpacing = "0px";
  return size;
}

/** 1. Web: a site in a browser window, scrolling by itself. */
const web: Draw = (g, w, h, t, s) => {
  g.fillStyle = "#16181d";
  g.fillRect(0, 0, w, h);
  const pad = w * 0.06, top = h * 0.08, bw = w - pad * 2, bh = h - top - h * 0.02;
  rr(g, pad, top, bw, bh + 40, 14);
  g.fillStyle = "#f3efe6";
  g.fill();
  g.save();
  g.clip();
  // window bar
  g.fillStyle = "#e4dfd3";
  g.fillRect(pad, top, bw, 30);
  ["#e76f51", "#e9c46a", "#7fb069"].forEach((c, i) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(pad + 18 + i * 16, top + 15, 4.5, 0, 7);
    g.fill();
  });
  rr(g, pad + bw * 0.3, top + 8, bw * 0.4, 14, 7);
  g.fillStyle = "#f3efe6";
  g.fill();
  // the page, scrolling
  const brand = s.brand;
  const loop = 520, y0 = top + 30 - ((t * 38) % loop);
  for (let k = 0; k < 2; k++) {
    const y = y0 + k * loop;
    g.fillStyle = "#1d1b18";
    font(g, 11, 600);
    g.fillText(brand.toUpperCase(), pad + 22, y + 26);
    font(g, 10, 500);
    g.fillStyle = "#6d675e";
    s.menu.forEach((m, i) => g.fillText(m, pad + bw - 190 + i * 58, y + 26));
    // hero image: a warm gradient with a sun
    const grad = g.createLinearGradient(0, y + 44, 0, y + 214);
    grad.addColorStop(0, "#f4a261");
    grad.addColorStop(1, "#e76f51");
    rr(g, pad + 22, y + 44, bw - 44, 170, 10);
    g.fillStyle = grad;
    g.fill();
    g.fillStyle = "rgba(255,240,210,.85)";
    g.beginPath();
    g.arc(pad + bw - 120, y + 120 + Math.sin(t * 0.8) * 6, 34, 0, 7);
    g.fill();
    g.fillStyle = "#1d1b18";
    fit(g, brand, pad + 40, y + 150, bw * 0.55, 46, 600);
    font(g, 12, 500);
    g.fillStyle = "rgba(29,27,24,.75)";
    g.fillText(`—— ${s.since}`, pad + 42, y + 180);
    // three cards
    for (let i = 0; i < 3; i++) {
      const cw = (bw - 44 - 24) / 3, cx = pad + 22 + i * (cw + 12);
      rr(g, cx, y + 232, cw, 110, 8);
      g.fillStyle = ["#2a9d8f", "#264653", "#e9c46a"][i];
      g.fill();
      g.fillStyle = "#1d1b18";
      g.fillRect(cx, y + 352, cw * 0.7, 8);
      g.fillStyle = "#b9b2a5";
      g.fillRect(cx, y + 366, cw * 0.5, 6);
    }
    g.fillStyle = "#1d1b18";
    fit(g, `${s.write} →`, pad + 22, y + 430, bw * 0.6, 30, 600);
    g.fillStyle = "#d9d3c6";
    g.fillRect(pad + 22, y + 470, bw - 44, 1);
  }
  g.restore();
};

/** 2. Logo: the mark built on its construction grid, then the wordmark under it. */
const logo: Draw = (g, w, h, t, s) => {
  g.fillStyle = "#0f1a2e";
  g.fillRect(0, 0, w, h);
  const brand = s.brand;
  const T = t % 7, cx = w / 2, cy = h * 0.42, R = h * 0.2;
  // grid
  g.strokeStyle = "rgba(244,241,234,.12)";
  g.lineWidth = 1;
  for (let x = cx % 40; x < w; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = cy % 40; y < h; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  // guide circles draw on
  const gs = ease(span(T, 0, 1.4));
  g.strokeStyle = "rgba(200,245,60,.55)";
  g.setLineDash([4, 5]);
  [R, R * 0.62, R * 1.38].forEach((r, i) => {
    g.beginPath();
    g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(gs * 1.3 - i * 0.15));
    g.stroke();
  });
  g.setLineDash([]);
  // the mark: a solid disc with a cut, then the lime point
  const ms = ease(span(T, 1.2, 2.4));
  g.save();
  g.translate(cx, cy);
  g.rotate((1 - ms) * -0.6);
  g.scale(0.6 + 0.4 * ms, 0.6 + 0.4 * ms);
  g.globalAlpha = ms;
  g.fillStyle = INK;
  g.beginPath();
  g.arc(0, 0, R, 0, Math.PI * 2);
  g.arc(R * 0.32, -R * 0.1, R * 0.5, 0, Math.PI * 2, true);
  g.fill("evenodd");
  g.fillStyle = LIME;
  const ps = ease(span(T, 2.2, 2.9));
  g.beginPath();
  g.arc(R * 0.32, -R * 0.1, R * 0.2 * ps, 0, 7);
  g.fill();
  g.restore();
  // wordmark
  const ws = ease(span(T, 2.8, 3.6));
  g.globalAlpha = ws * (1 - span(T, 6.4, 7));
  g.fillStyle = INK;
  g.textAlign = "center";
  fit(g, brand, cx, h * 0.84 + (1 - ws) * 12, w * 0.7, 44, 600, -0.05);
  font(g, 10, 400, MONO);
  g.fillStyle = MID;
  g.fillText("LOGO · 2025", cx, h * 0.93);
  g.textAlign = "left";
  g.globalAlpha = 1;
  // corner marks
  font(g, 10, 400, MONO);
  g.fillStyle = MID;
  g.fillText(`R ${Math.round(R)}`, 16, 22);
  g.fillText("GRID 40", w - 70, 22);
};

/** 3. Visual style: the palette, the type and the colours of a brand, cycling. */
const PALETTES = [
  ["#264653", "#2a9d8f", "#e9c46a", "#f4a261", "#e76f51"],
  ["#0b132b", "#3a506b", "#5bc0be", "#c8f53c", "#f4f1ea"],
  ["#3d1f2b", "#8c2f39", "#d1495b", "#edae49", "#f9f4ec"],
];
const style: Draw = (g, w, h, t, s) => {
  const brand = s.brand;
  const k = Math.floor(t / 3.2) % PALETTES.length, f = span(t % 3.2, 0, 0.7);
  const pal = PALETTES[k], prev = PALETTES[(k + PALETTES.length - 1) % PALETTES.length];
  g.fillStyle = "#f4f1ea";
  g.fillRect(0, 0, w, h);
  const sw = w / 5;
  pal.forEach((c, i) => {
    const d = ease(clamp(f * 1.6 - i * 0.12));
    g.fillStyle = prev[i];
    g.fillRect(i * sw, h * 0.58, sw + 1, h * 0.42);
    g.fillStyle = c;
    g.fillRect(i * sw, h * 0.58 + h * 0.42 * (1 - d), sw + 1, h * 0.42 * d);
    font(g, 10, 400, MONO);
    g.fillStyle = i < 2 ? "rgba(244,241,234,.85)" : "rgba(10,10,11,.7)";
    if (k === 1 && i >= 3) g.fillStyle = "rgba(10,10,11,.7)";
    g.fillText(c.toUpperCase(), i * sw + 12, h - 14);
  });
  // type specimen
  g.fillStyle = pal[0];
  font(g, h * 0.34, 600);
  g.letterSpacing = `${-0.05 * h * 0.34}px`;
  g.fillText("Aa", w * 0.06, h * 0.45);
  g.letterSpacing = "0px";
  g.fillStyle = "#0a0a0b";
  fit(g, brand, w * 0.45, h * 0.26, w * 0.5, 30, 600);
  font(g, 11, 400, MONO);
  g.fillStyle = "#6d675e";
  g.fillText("INTER TIGHT · 400 / 600", w * 0.45, h * 0.36);
  g.fillText("ABCDEFGHIJ 0123456789", w * 0.45, h * 0.44);
  g.fillStyle = pal[3];
  g.fillRect(w * 0.45, h * 0.49, w * 0.12 * (0.4 + 0.6 * ease(f)), 3);
};

/** 4. Print: a business card turning over, a flyer behind it. */
const print: Draw = (g, w, h, t, s) => {
  const brand = s.brand;
  g.fillStyle = "#2b2622";
  g.fillRect(0, 0, w, h);
  // flyer
  g.save();
  g.translate(w * 0.3, h * 0.5);
  g.rotate(-0.12);
  g.fillStyle = "#f4f1ea";
  g.fillRect(-w * 0.15, -h * 0.4, w * 0.3, h * 0.8);
  g.fillStyle = "#e76f51";
  g.fillRect(-w * 0.13, -h * 0.37, w * 0.26, h * 0.36);
  g.fillStyle = "#1d1b18";
  fit(g, brand, -w * 0.13, h * 0.1, w * 0.26, 22, 700);
  g.fillStyle = "#8d877c";
  for (let i = 0; i < 4; i++) g.fillRect(-w * 0.13, h * 0.16 + i * 10, w * (0.2 - i * 0.03), 4);
  g.restore();
  // the card, turning
  const a = t * 0.9, c = Math.cos(a), front = c > 0;
  const cw = w * 0.36, ch = cw * 0.58;
  g.save();
  g.translate(w * 0.68, h * 0.52);
  g.rotate(0.06);
  g.scale(Math.max(0.02, Math.abs(c)), 1);
  g.shadowColor = "rgba(0,0,0,.45)";
  g.shadowBlur = 24;
  g.shadowOffsetY = 10;
  rr(g, -cw / 2, -ch / 2, cw, ch, 6);
  g.fillStyle = front ? "#f4f1ea" : LIME;
  g.fill();
  g.shadowColor = "transparent";
  g.fillStyle = "#0a0a0b";
  if (front) {
    fit(g, brand, -cw / 2 + 16, -ch / 2 + 34, cw - 32, 20, 700);
    font(g, 9, 400, MONO);
    g.fillStyle = "#6d675e";
    g.fillText(s.person, -cw / 2 + 16, ch / 2 - 30);
    g.fillText(s.mail, -cw / 2 + 16, ch / 2 - 16);
  } else {
    g.beginPath();
    g.arc(0, 0, ch * 0.22, 0, 7);
    g.fill();
  }
  g.restore();
};

/** 5. Editor: the site's own editing program, a headline being typed and shown live. */
const editor: Draw = (g, w, h, t, s) => {
  g.fillStyle = "#121316";
  g.fillRect(0, 0, w, h);
  const side = w * 0.36;
  g.fillStyle = "#1a1c20";
  g.fillRect(0, 0, side, h);
  font(g, 10, 400, MONO);
  g.fillStyle = MID;
  g.fillText(s.fields[0].toUpperCase(), 18, 34);
  const full = `${s.brand}: ${s.headline}`;
  const T = t % 8, n = Math.floor(clamp((T - 0.6) / 3.2) * full.length), typed = full.slice(0, n);
  rr(g, 16, 44, side - 32, 56, 6);
  g.strokeStyle = "rgba(244,241,234,.35)";
  g.stroke();
  g.fillStyle = INK;
  font(g, 12, 500);
  // wrap the typed text in the field
  const words = typed.split(" ");
  let line = "", ly = 66;
  for (const wd of words) {
    const test = line ? `${line} ${wd}` : wd;
    if (g.measureText(test).width > side - 52) { g.fillText(line, 26, ly); line = wd; ly += 16; }
    else line = test;
  }
  g.fillText(line, 26, ly);
  if (Math.floor(t * 2) % 2 === 0) g.fillRect(26 + g.measureText(line).width + 2, ly - 11, 1.5, 14);
  g.fillStyle = MID;
  font(g, 10, 400, MONO);
  g.fillText(s.fields[1].toUpperCase(), 18, 130);
  rr(g, 16, 140, side - 32, 70, 6);
  g.fillStyle = "#2a9d8f";
  g.fill();
  g.fillStyle = MID;
  g.fillText(s.fields[2].toUpperCase(), 18, 236);
  rr(g, 16, 246, side - 32, 30, 6);
  g.strokeStyle = "rgba(244,241,234,.35)";
  g.stroke();
  g.fillStyle = INK;
  font(g, 12, 500);
  g.fillText("49,–", 26, 266);
  const saved = T > 4.4;
  rr(g, 16, h - 52, side - 32, 34, 17);
  g.fillStyle = saved ? LIME : INK;
  g.fill();
  g.fillStyle = PAPER;
  font(g, 11, 600);
  g.textAlign = "center";
  g.fillText(saved ? `${s.saved} ✓` : s.save, side / 2, h - 31);
  g.textAlign = "left";
  // live preview
  const px = side + 20, pw = w - side - 40;
  rr(g, px, 20, pw, h - 40, 8);
  g.fillStyle = "#f3efe6";
  g.fill();
  const grad = g.createLinearGradient(0, 30, 0, 160);
  grad.addColorStop(0, "#2a9d8f");
  grad.addColorStop(1, "#264653");
  rr(g, px + 14, 34, pw - 28, 120, 6);
  g.fillStyle = grad;
  g.fill();
  g.fillStyle = "#1d1b18";
  const pl = typed || " ";
  font(g, 20, 700);
  const pwords = pl.split(" ");
  let pline = "", py = 186;
  for (const wd of pwords) {
    const test = pline ? `${pline} ${wd}` : wd;
    if (g.measureText(test).width > pw - 28) { g.fillText(pline, px + 14, py); pline = wd; py += 24; }
    else pline = test;
  }
  g.fillText(pline, px + 14, py);
  g.fillStyle = "#b9b2a5";
  g.fillRect(px + 14, py + 18, pw * 0.6, 6);
  g.fillRect(px + 14, py + 30, pw * 0.45, 6);
};

/** 6. Motion and 3D: a sphere of points turning, one of them picked in lime. */
const SPHERE = Array.from({ length: 420 }, (_, i) => {
  const y = 1 - (i / 419) * 2, r = Math.sqrt(1 - y * y), a = i * 2.399963;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
const motion3d: Draw = (g, w, h, t, words) => {
  const grad = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.6);
  grad.addColorStop(0, "#1d2433");
  grad.addColorStop(1, "#0a0a0b");
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  const R = h * 0.36, ay = t * 0.5, ax = 0.35 + Math.sin(t * 0.3) * 0.15;
  const ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(ax), sb = Math.sin(ax);
  SPHERE.forEach(([x, y, z], i) => {
    const wob = 1 + 0.08 * Math.sin(t * 2 + y * 6);
    let X = x * ca + z * sa, Z = -x * sa + z * ca;
    const Y = y * cb - Z * sb;
    Z = y * sb + Z * cb;
    X *= wob;
    const s = 3 / (3 + Z), px = w / 2 + X * R * s, py = h / 2 + Y * R * wob * s;
    const pick = i === 137;
    g.fillStyle = pick ? LIME : `rgba(244,241,234,${0.25 + 0.6 * (1 - (Z + 1) / 2)})`;
    g.beginPath();
    g.arc(px, py, (pick ? 5 : 1.6) * s, 0, 7);
    g.fill();
  });
  font(g, 10, 400, MONO);
  g.fillStyle = MID;
  g.fillText(`420 ${words.points.toUpperCase()}`, 16, h - 16);
};

/** 7. Try it: points gathering into the visitor's name. */
let nameCache = { text: "", w: 0, pts: [] as [number, number][] };
function namePoints(text: string, w: number, h: number) {
  if (nameCache.text === text && nameCache.w === w) return nameCache.pts;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  fit(g, text, w / 2, h / 2, w * 0.82, h * 0.34, 800, -0.04);
  const d = g.getImageData(0, 0, w, h).data, pts: [number, number][] = [];
  for (let y = 0; y < h; y += 5) for (let x = 0; x < w; x += 5) if (d[(y * w + x) * 4 + 3] > 128) pts.push([x, y]);
  nameCache = { text, w, pts };
  return pts;
}
const tryit: Draw = (g, w, h, t, s) => {
  g.fillStyle = PAPER;
  g.fillRect(0, 0, w, h);
  const pts = namePoints(s.brand, w, h), T = t % 6;
  const m = ease(span(T, 0.3, 2.2)) * (1 - ease(span(T, 4.8, 5.8)));
  pts.forEach(([x, y], i) => {
    const a = i * 12.9898, sx = (Math.sin(a) * 0.5 + 0.5) * w, sy = (Math.cos(a * 1.7) * 0.5 + 0.5) * h;
    const px = sx + (x - sx) * m + Math.sin(t * 2 + i) * 1.2, py = sy + (y - sy) * m + Math.cos(t * 2 + i) * 1.2;
    g.fillStyle = i % 97 === 0 ? LIME : INK;
    g.fillRect(px, py, 2.4, 2.4);
  });
};

/** 8. And more: an app screen with cards sliding past. */
const more: Draw = (g, w, h, t, s) => {
  const brand = s.brand;
  g.fillStyle = "#1c1430";
  g.fillRect(0, 0, w, h);
  const pw = h * 0.5, ph = h * 0.9, px = w / 2 - pw / 2, py = h * 0.05;
  rr(g, px, py, pw, ph, 26);
  g.fillStyle = "#0a0a0b";
  g.fill();
  rr(g, px + 8, py + 8, pw - 16, ph - 16, 20);
  g.fillStyle = "#f4f1ea";
  g.fill();
  g.save();
  g.clip();
  g.fillStyle = "#1d1b18";
  fit(g, brand, px + 22, py + 50, pw - 44, 20, 700);
  for (let i = 0; i < 6; i++) {
    const y = py + 70 + ((i * 74 - t * 30) % 444 + 444) % 444;
    rr(g, px + 20, y, pw - 40, 62, 10);
    g.fillStyle = ["#c8f53c", "#5bc0be", "#e9c46a", "#d1495b", "#3a506b", "#f4a261"][i];
    g.fill();
    g.fillStyle = "rgba(10,10,11,.75)";
    g.fillRect(px + 32, y + 16, (pw - 64) * 0.55, 7);
    g.fillRect(px + 32, y + 30, (pw - 64) * 0.35, 5);
  }
  g.restore();
  // side notes
  font(g, 10, 400, MONO);
  g.fillStyle = "rgba(244,241,234,.6)";
  g.fillText(s.app.toUpperCase(), 18, 26);
  g.textAlign = "right";
  g.fillText(s.deck.toUpperCase(), w - 18, h - 18);
  g.textAlign = "left";
};

export const DRAWS: Draw[] = [web, logo, style, print, editor, motion3d, tryit, more];
