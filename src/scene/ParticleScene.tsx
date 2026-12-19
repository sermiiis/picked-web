import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { motion, PICK, PAPER } from "./motion";

/*
 * The site is a field of points. Each section names a shape and, when it reaches
 * the middle of the screen, the points fly into it: the wordmark, a laptop,
 * a website pulled apart into layers, a video frame, a phone, a question mark,
 * an @, or any words, such as the visitor's company name.
 * A few points are lime: in the wordmark they are the dot of the i, the
 * "picked" colour; in the other shapes they mark the one thing that matters.
 * A change of shape starts from wherever the points are, so a new section,
 * a new page or a new letter typed never makes them jump.
 */

const ACCENT_SHARE = 0.035;
const MORPH_SECONDS = 1.6;

type Layout = { cx: number; cy: number; s: number; portrait: boolean };
type Vec = [number, number, number];

/** Visible size of the z = 0 plane for the camera below. */
const CAM_Z = 10;
const FOV = 40;
const viewH = 2 * CAM_Z * Math.tan(((FOV / 2) * Math.PI) / 180);

function layoutFor(aspect: number): Layout {
  const w = viewH * aspect;
  if (aspect < 1) {
    // Phone: the shape sits above the text, smaller.
    return {
      cx: 0,
      cy: viewH * 0.22,
      s: Math.min(0.62, (w * 0.86) / 6),
      portrait: true,
    };
  }
  // Desktop: the shape owns the right half, the text the left.
  return {
    cx: w * 0.24,
    cy: -0.1,
    s: Math.min(1, (w * 0.4) / 6),
    portrait: false,
  };
}

/** The full-screen intro: the shape alone, centred and large, above the headline. */
function centreLayoutFor(aspect: number): Layout {
  const w = viewH * aspect;
  if (aspect < 1) {
    return { cx: 0, cy: viewH * 0.16, s: Math.min(0.78, (w * 0.94) / 6), portrait: true };
  }
  return { cx: 0, cy: viewH * 0.1, s: Math.min(1.55, (w * 0.5) / 6), portrait: false };
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Pixels of a drawing, as points. The canvas is 600 x 400 = 6 x 4 world units. */
function pixels(
  draw: (c: CanvasRenderingContext2D) => void,
): [number, number][] {
  const W = 600;
  const H = 400;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const c = cv.getContext("2d", { willReadFrequently: true })!;
  c.fillStyle = "#fff";
  c.strokeStyle = "#fff";
  c.lineJoin = "round";
  c.lineCap = "round";
  draw(c);
  const d = c.getImageData(0, 0, W, H).data;
  const out: [number, number][] = [];
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (d[(y * W + x) * 4 + 3] > 120)
        out.push([(x - W / 2) / 100, -(y - H / 2) / 100]);
    }
  }
  return out.length ? out : [[0, 0]];
}

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

function rotate([x, y, z]: Vec, rx: number, ry: number): Vec {
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  return [x1, y * cx - z1 * sx, y * sx + z1 * cx];
}

const FONT = "Fustat, system-ui, sans-serif";

/** The wordmark: "p", a drawn i, "cked", and "studio" under its end; the i-dot is returned separately. */
function wordmark(): { body: [number, number][]; dot: [number, number][] } {
  const size = 150;
  const draw = (c: CanvasRenderingContext2D, part: "body" | "dot") => {
    c.font = `800 ${size}px ${FONT}`;
    c.textBaseline = "alphabetic";
    const wp = c.measureText("p").width;
    const wc = c.measureText("cked").width;
    const stemW = size * 0.17;
    const gap = size * 0.03;
    const total = wp + gap + stemW + gap + wc - size * 0.04;
    const x0 = 300 - total / 2;
    const base = 225;
    const stemX = x0 + wp + gap;
    const stemH = size * 0.52;
    const dot = size * 0.22;
    if (part === "body") {
      c.fillText("p", x0, base);
      c.fillRect(stemX, base - stemH, stemW, stemH);
      c.fillText("cked", stemX + stemW + gap - size * 0.04, base);
      // "studio", set under the end of the word like the logo in the menu.
      c.font = `500 ${size * 0.4}px ${FONT}`;
      c.textAlign = "right";
      c.fillText("studio", x0 + total, base + size * 0.48);
      c.textAlign = "left";
    } else {
      c.fillRect(stemX - size * 0.025, base - stemH - size * 0.09 - dot, dot, dot);
    }
  };
  return {
    body: pixels((c) => draw(c, "body")),
    dot: pixels((c) => draw(c, "dot")),
  };
}

function laptop(): { body: [number, number][]; accent: [number, number][] } {
  const body = pixels((c) => {
    c.lineWidth = 7;
    c.beginPath();
    c.roundRect(130, 60, 340, 220, 14);
    c.stroke();
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(90, 300);
    c.lineTo(510, 300);
    c.lineTo(480, 322);
    c.lineTo(120, 322);
    c.closePath();
    c.stroke();
    c.fillRect(160, 88, 60, 8);
    c.fillRect(380, 88, 60, 8);
    c.fillRect(160, 125, 170, 22);
    c.fillRect(160, 158, 120, 22);
    c.fillRect(160, 200, 200, 6);
    c.fillRect(160, 214, 160, 6);
    c.lineWidth = 4;
    c.strokeRect(350, 125, 95, 95);
  });
  const accent = pixels((c) => {
    c.beginPath();
    c.roundRect(160, 238, 80, 22, 11);
    c.fill();
  });
  return { body, accent };
}

function phone(): { body: [number, number][]; accent: [number, number][] } {
  const body = pixels((c) => {
    c.lineWidth = 7;
    c.beginPath();
    c.roundRect(225, 20, 150, 300, 26);
    c.stroke();
    c.beginPath();
    c.roundRect(275, 34, 50, 10, 5);
    c.fill();
    c.lineWidth = 4;
    c.strokeRect(245, 64, 110, 90);
    c.fillRect(245, 170, 90, 14);
    c.fillRect(245, 192, 70, 14);
    c.fillRect(245, 222, 110, 5);
    c.fillRect(245, 234, 90, 5);
  });
  const accent = pixels((c) => {
    c.beginPath();
    c.roundRect(245, 262, 110, 30, 15);
    c.fill();
  });
  return { body, accent };
}

function at(): [number, number][] {
  return pixels((c) => {
    c.font = `700 330px ${FONT}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("@", 300, 215);
  });
}

/** The site taken apart: four planes (ground, image, text, button), stacked in depth. */
function layers(n: number, accentN: number): Vec[] {
  const out: Vec[] = [];
  const sheet = pixels((c) => {
    c.lineWidth = 6;
    c.beginPath();
    c.roundRect(200, 40, 200, 320, 16);
    c.stroke();
  });
  const image = pixels((c) => {
    c.lineWidth = 5;
    c.strokeRect(220, 62, 160, 120);
    c.beginPath();
    c.moveTo(225, 175);
    c.lineTo(280, 115);
    c.lineTo(320, 150);
    c.lineTo(345, 128);
    c.lineTo(375, 175);
    c.stroke();
  });
  const text = pixels((c) => {
    c.fillRect(220, 205, 140, 16);
    c.fillRect(220, 230, 100, 16);
    c.fillRect(220, 262, 150, 5);
    c.fillRect(220, 274, 120, 5);
  });
  const button = pixels((c) => {
    c.beginPath();
    c.roundRect(220, 300, 90, 30, 15);
    c.fill();
  });
  const groups = [sheet, image, text];
  const gap = 1.05;
  for (let i = 0; i < n; i++) {
    let p: [number, number];
    let level: number;
    if (i < accentN) {
      p = pick(button);
      level = 3;
    } else {
      level = i % 3;
      p = pick(groups[level]);
    }
    // Lie the sheet down, then lift each layer above the last.
    const v = rotate([p[0], p[1], 0], -0.78, 0.62);
    out.push([v[0], v[1] + (level - 1.5) * gap, v[2]]);
  }
  return out;
}

const TYPE_FACES = [`800 SIZEpx ${FONT}`, `300 SIZEpx ${FONT}`, `700 SIZEpx Georgia, "Times New Roman", serif`];

/** Words fitted to the frame, ending in a lime full stop; font 0 bold, 1 light, 2 serif. */
function typed(text: string, font = 0): { body: [number, number][]; dot: [number, number][] } {
  const label = text.slice(0, 24);
  const face = (s: number) => (TYPE_FACES[font] ?? TYPE_FACES[0]).replace("SIZE", String(s));
  const fit = (c: CanvasRenderingContext2D) => {
    let size = 170;
    c.font = face(size);
    const w = c.measureText(label).width;
    if (w > 500) size = Math.max(40, (size * 500) / w);
    c.font = face(size);
    c.textBaseline = "alphabetic";
    const width = c.measureText(label).width;
    const dot = size * 0.2;
    const x0 = 300 - (width + dot * 1.4) / 2;
    const base = 200 + size * 0.36;
    return { size, width, dot, x0, base };
  };
  const body = pixels((c) => {
    const g = fit(c);
    c.fillText(label, g.x0, g.base);
  });
  const dot = pixels((c) => {
    const g = fit(c);
    c.fillRect(g.x0 + g.width + g.dot * 0.4, g.base - g.dot, g.dot, g.dot);
  });
  return { body, dot };
}

/** A video frame with a play mark: the founder also makes videos. */
function video(): { body: [number, number][]; accent: [number, number][] } {
  const body = pixels((c) => {
    c.lineWidth = 7;
    c.beginPath();
    c.roundRect(110, 70, 380, 214, 22);
    c.stroke();
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(130, 318);
    c.lineTo(470, 318);
    c.stroke();
    c.beginPath();
    c.arc(250, 318, 9, 0, Math.PI * 2);
    c.fill();
  });
  const accent = pixels((c) => {
    c.beginPath();
    c.moveTo(272, 135);
    c.lineTo(272, 219);
    c.lineTo(342, 177);
    c.closePath();
    c.fill();
  });
  return { body, accent };
}

function question(): [number, number][] {
  return pixels((c) => {
    c.font = `800 340px ${FONT}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("?", 300, 215);
  });
}

function place(p: [number, number], L: Layout, depth: number, ry = 0): Vec {
  const v = rotate([p[0], p[1], rand(-depth, depth)], 0, ry);
  return [L.cx + v[0] * L.s, L.cy + v[1] * L.s, v[2] * L.s];
}

/** dim: brightness on a wide screen; dimP: on a phone, where shapes sit behind the text. */
type Shape = { pos: Float32Array; text: boolean; dim: number; dimP: number };

/** Builds the points of one shape key; see motion.shape for the keys. */
function buildShape(fullKey: string, n: number, aspect: number): Shape {
  // "@c" centres the shape for the full-screen intro.
  const centred = fullKey.endsWith("@c");
  const key = centred ? fullKey.slice(0, -2) : fullKey;
  const L = centred ? centreLayoutFor(aspect) : layoutFor(aspect);
  const accentN = Math.floor(n * ACCENT_SHARE);
  const a = new Float32Array(n * 3);
  const fill = (fn: (i: number) => Vec) => {
    for (let i = 0; i < n; i++) a.set(fn(i), i * 3);
  };
  const two = (
    s: { body: [number, number][]; accent?: [number, number][]; dot?: [number, number][] },
    depth: number,
    ry: number,
  ) => {
    const acc = s.accent ?? s.dot;
    fill((i) => place(acc && i < accentN ? pick(acc) : pick(s.body), L, depth, ry));
  };
  if (key.startsWith("text:")) {
    const [, font, ...rest] = key.split(":");
    if (L.portrait) {
      // Phones: the name sits in the empty stage under the bar (site.css .play__stage, 32svh),
      // so the controls below never cover it.
      const h = Math.max(1, window.innerHeight);
      const navPx = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.75;
      L.cy = viewH * (0.5 - 0.16 - navPx / h);
    }
    two(typed(rest.join(":") || " ", Number(font) || 0), 0.1, -0.22);
    return { pos: a, text: true, dim: 1, dimP: 0.8 };
  }
  switch (key) {
    case "field": {
      // A loose field behind sections that use the full width: present, never in the way.
      const w = viewH * aspect;
      fill(() => [rand(-w * 0.55, w * 0.55), rand(-viewH * 0.55, viewH * 0.55), rand(-3, 1)]);
      return { pos: a, text: false, dim: 0.32, dimP: 0.28 };
    }
    case "laptop":
      two(laptop(), 0.08, -0.38);
      break;
    case "layers": {
      const ly = layers(n, accentN);
      fill((i) => {
        const v = ly[i];
        return [L.cx + v[0] * L.s, L.cy + v[1] * L.s * 0.9, v[2] * L.s];
      });
      break;
    }
    case "video":
      two(video(), 0.08, -0.3);
      break;
    case "phone":
      two(phone(), 0.08, 0.35);
      break;
    case "question": {
      const q = question();
      fill(() => place(pick(q), L, 0.15, 0.2));
      break;
    }
    case "at": {
      const s = at();
      fill(() => place(pick(s), L, 0.15, -0.2));
      break;
    }
    default:
      two(wordmark(), 0.12, -0.18);
      return { pos: a, text: false, dim: 1, dimP: 1 };
  }
  return { pos: a, text: false, dim: 1, dimP: 0.45 };
}

const vertex = /* glsl */ `
  uniform float uMix;
  uniform float uFlight;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uCalm;
  uniform vec2 uPointer;
  uniform float uDimFrom;
  uniform float uDimTo;
  uniform float uIntro;
  uniform float uMove;
  uniform float uBurst;
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aRand;
  attribute float aAccent;
  varying float vAccent;
  varying float vAlpha;

  void main() {
    // Each point leaves at its own moment, so the shape pours rather than jumps.
    float t = smoothstep(0.0, 1.0, clamp((uMix - aRand * 0.4) / 0.6, 0.0, 1.0));
    vec3 p = mix(aFrom, aTo, t);
    float flight = sin(t * 3.14159) * uFlight * uCalm;
    // In flight the points swing out toward the camera, in a curl.
    p.z += flight * (1.2 + aRand * 2.6);
    p.x += flight * sin(aRand * 40.0) * 0.9;
    p.y += flight * cos(aRand * 30.0) * 0.6;
    // On load the points arrive from a wide cloud, each at its own moment.
    vec3 away = normalize(vec3(sin(aRand * 91.7), cos(aRand * 57.3), sin(aRand * 23.1 + 1.0)));
    float arrive = smoothstep(0.0, 1.0, clamp((uIntro - aRand * 0.45) / 0.55, 0.0, 1.0));
    p = mix(away * (7.0 + aRand * 7.0), p, arrive);
    // A slow breath so the shape never sits dead still.
    p += vec3(sin(uTime * 0.7 + aRand * 50.0), cos(uTime * 0.6 + aRand * 31.0), sin(uTime * 0.5 + aRand * 17.0)) * 0.025 * uCalm;
    // The try-it page's motions: a wave through the shape, or each point circling.
    if (uMove > 0.5 && uMove < 1.5) {
      p.y += sin(p.x * 1.4 - uTime * 2.4) * 0.16 * uCalm;
      p.z += cos(p.x * 1.1 - uTime * 1.8) * 0.3 * uCalm;
    } else if (uMove > 1.5) {
      float a = uTime * 1.4 + aRand * 6.2831;
      p += vec3(cos(a), sin(a), sin(a * 0.7)) * vec3(0.12, 0.12, 0.25) * uCalm;
    }
    // A scatter that falls back into shape.
    p += away * uBurst * (1.5 + aRand * 4.5);
    // The pointer pushes points aside and lifts them.
    vec2 d = p.xy - uPointer;
    float push = smoothstep(1.4, 0.0, length(d)) * uCalm;
    p.xy += normalize(d + 0.0001) * push * 0.55;
    p.z += push * 0.9;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * (1.0 + aAccent * 0.9) * (0.75 + aRand * 0.5);
    gl_PointSize = size * uPixelRatio * (${CAM_Z.toFixed(1)} / -mv.z);
    vAccent = aAccent;
    vAlpha = mix(uDimFrom, uDimTo, t) * (0.55 + push * 0.45 + aAccent * 0.4);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uPick;
  uniform float uDot;
  varying float vAccent;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float soft;
    if (uDot > 1.5) {
      // A dash: a short level stroke.
      if (abs(c.y) > 0.11) discard;
      soft = smoothstep(0.5, 0.3, abs(c.x));
    } else if (uDot > 0.5) {
      // A square.
      float e = max(abs(c.x), abs(c.y));
      if (e > 0.36) discard;
      soft = 1.0;
    } else {
      float r = length(c);
      if (r > 0.5) discard;
      soft = smoothstep(0.5, 0.15, r);
    }
    gl_FragColor = vec4(mix(uInk, uPick, vAccent), soft * vAlpha);
  }
`;

const smooth = (x: number) => x * x * (3 - 2 * x);

function Field({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const size = useThree((s) => s.size);
  const aspect = size.width / Math.max(1, size.height);
  const portrait = aspect < 1;
  // Rebuild when the page turns between portrait and landscape,
  // or the width changes enough to move the layout.
  const bucket = portrait ? "p" : `l${Math.round(aspect * 4)}`;

  // Shapes are drawn once per layout and kept; typed words are drawn as they come.
  const cache = useMemo(() => new Map<string, Shape>(), [count, bucket]); // eslint-disable-line react-hooks/exhaustive-deps
  const shapeOf = (key: string) => {
    let s = cache.get(key);
    if (!s) {
      s = buildShape(key, count, aspect);
      if (key.startsWith("text:") && cache.size > 40) {
        for (const k of cache.keys()) if (k.startsWith("text:")) { cache.delete(k); break; }
      }
      cache.set(key, s);
    }
    return s;
  };
  const dimOf = (s: Shape) => (portrait ? s.dimP : s.dim);

  const rand = useMemo(() => {
    const r = new Float32Array(count);
    for (let i = 0; i < count; i++) r[i] = Math.random();
    return r;
  }, [count]);

  const now = useRef({ key: motion.shape, at: -1 });
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const start = shapeOf(now.current.key).pos;
    g.setAttribute("position", new THREE.BufferAttribute(start.slice(), 3));
    g.setAttribute("aFrom", new THREE.BufferAttribute(start.slice(), 3));
    g.setAttribute("aTo", new THREE.BufferAttribute(start.slice(), 3));
    const acc = new Float32Array(count);
    const accentN = Math.floor(count * ACCENT_SHARE);
    for (let i = 0; i < count; i++) acc[i] = i < accentN ? 1 : 0;
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    g.setAttribute("aAccent", new THREE.BufferAttribute(acc, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cache, rand]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uMix: { value: 1 },
          uFlight: { value: 1 },
          uTime: { value: 0 },
          uSize: { value: 2.6 },
          uPixelRatio: { value: 1 },
          uCalm: { value: motion.reduced ? 0 : 1 },
          uPointer: { value: new THREE.Vector2(99, 99) },
          uDimFrom: { value: 1 },
          uDimTo: { value: 1 },
          uIntro: { value: motion.reduced ? 1 : 0 },
          uMove: { value: 0 },
          uBurst: { value: 0 },
          uDot: { value: 0 },
          uInk: { value: new THREE.Color(motion.style.colour) },
          uPick: { value: new THREE.Color(PICK) },
        },
      }),
    [],
  );

  const burst = useRef({ seen: motion.style.burst, at: -10 });
  useFrame((state, delta) => {
    const u = material.uniforms;
    const time = state.clock.elapsedTime;
    const cur = now.current;
    const shapeNow = shapeOf(cur.key);
    u.uDimTo.value = dimOf(shapeNow);

    // A new shape: start it from wherever the points are right now.
    // Typed letters change several times a second, so they are taken at most every 0.12 s.
    if (motion.shape !== cur.key && time - cur.at > 0.12) {
      const next = shapeOf(motion.shape);
      const from = geometry.getAttribute("aFrom") as THREE.BufferAttribute;
      const to = geometry.getAttribute("aTo") as THREE.BufferAttribute;
      const fa = from.array as Float32Array;
      const ta = to.array as Float32Array;
      const m = u.uMix.value as number;
      const fl = (u.uFlight.value as number) * (u.uCalm.value as number);
      for (let i = 0; i < count; i++) {
        const r = rand[i];
        const t = smooth(Math.min(1, Math.max(0, (m - r * 0.4) / 0.6)));
        const f = Math.sin(t * Math.PI) * fl;
        const j = i * 3;
        fa[j] = fa[j] + (ta[j] - fa[j]) * t + f * Math.sin(r * 40) * 0.9;
        fa[j + 1] = fa[j + 1] + (ta[j + 1] - fa[j + 1]) * t + f * Math.cos(r * 30) * 0.6;
        fa[j + 2] = fa[j + 2] + (ta[j + 2] - fa[j + 2]) * t + f * (1.2 + r * 2.6);
      }
      ta.set(next.pos);
      from.needsUpdate = true;
      to.needsUpdate = true;
      u.uDimFrom.value = (u.uDimFrom.value as number) + ((u.uDimTo.value as number) - (u.uDimFrom.value as number)) * Math.min(1, m);
      u.uDimTo.value = dimOf(next);
      // Words respelled into words travel low; a new section gets the full flight.
      u.uFlight.value = next.text && shapeNow.text ? 0.25 : 1;
      u.uMix.value = 0;
      cur.key = motion.shape;
      cur.at = time;
    }
    u.uMix.value = motion.reduced
      ? 1
      : Math.min(1, (u.uMix.value as number) + delta / MORPH_SECONDS);

    // The try-it page's choices.
    const st = motion.style;
    (u.uInk.value as THREE.Color).set(st.colour);
    u.uDot.value = st.dot;
    u.uMove.value = st.move;
    u.uSize.value += (st.size - (u.uSize.value as number)) * 0.2;
    const b = burst.current;
    if (st.burst !== b.seen) {
      b.seen = st.burst;
      b.at = time;
    }
    const since = time - b.at;
    u.uBurst.value = motion.reduced || since > 2.2 ? 0 : since < 0.25 ? since / 0.25 : Math.pow(1 - (since - 0.25) / 1.95, 3);

    u.uTime.value = time;
    if (u.uIntro.value < 1) u.uIntro.value = Math.min(1, u.uIntro.value + delta / 2.6);
    u.uPixelRatio.value = state.gl.getPixelRatio();
    const w = viewH * aspect;
    const tx = motion.hasPointer ? motion.pointerX * (w / 2) : 99;
    const ty = motion.hasPointer ? motion.pointerY * (viewH / 2) : 99;
    const pv = u.uPointer.value as THREE.Vector2;
    pv.x += (tx - pv.x) * 0.2;
    pv.y += (ty - pv.y) * 0.2;
    if (ref.current && !motion.reduced) {
      // The whole field leans a little toward the pointer.
      ref.current.rotation.y +=
        (motion.pointerX * 0.12 - ref.current.rotation.y) * 0.05;
      ref.current.rotation.x +=
        (-motion.pointerY * 0.06 - ref.current.rotation.x) * 0.05;
    }
  });

  return (
    <points
      ref={ref}
      geometry={geometry}
      material={material}
      frustumCulled={false}
    />
  );
}

export function ParticleScene() {
  // Wait for the brand face so every word is drawn in it, not in a fallback.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    Promise.all([
      document.fonts.load(`800 150px Fustat`),
      document.fonts.load(`500 60px Fustat`),
      document.fonts.load(`300 150px Fustat`),
    ])
      .catch(() => undefined)
      .then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);
  const count =
    typeof window !== "undefined" && window.innerWidth < 700 ? 5000 : 9000;
  return (
    <Canvas
      className="scene"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 0.1, far: 60 }}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      }}
      aria-hidden="true"
    >
      <color attach="background" args={[PAPER]} />
      {ready && <Field count={count} />}
    </Canvas>
  );
}
