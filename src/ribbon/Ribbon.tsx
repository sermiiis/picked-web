import { useEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { DRAWS, type Words } from "./works";
import "./ribbon.css";

/**
 * The home intro, after the Vante ribbon: on a near-black page the two headline lines slide
 * past each other while a ribbon of live pieces spirals round the viewer in 3D, then six of
 * them land in a calm grid. One number, the smoothed scroll progress p, drives everything.
 */

type Work = { title: string; href: string };

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const out = (t: number) => 1 - (1 - t) ** 3;
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

const CARD_W = 2.1, CARD_H = 1.32, GAP = 0.03, STEP = CARD_W + GAP, NX = 28, NY = 3;
const TEX_W = 640, TEX_H = Math.round((TEX_W * CARD_H) / CARD_W);
const FOV = 35, GZ = 8, SAMPLES = 1200, PH0 = -1.5, PH1 = Math.PI * 2 + 1.35;
const RIB_A = 0.14, RIB_B = 0.63;

const VS = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS = `uniform sampler2D map;uniform float aspect,radius;varying vec2 vUv;
void main(){
  vec2 q=(abs(vUv-.5)-.5)*vec2(aspect,1.)+radius;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float px=fwidth(d),a=1.-smoothstep(-px,px,d);
  if(a<.01)discard;
  vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
  vec3 c=texture2D(map,uv).rgb;
  float edge=smoothstep(-.012-px,-.012,d);
  gl_FragColor=vec4(mix(c,vec3(1.),edge*.1),a);
}`;

export function Ribbon({
  lines,
  caption,
  blurb,
  tags,
  hint,
  reel,
  works,
  words,
  label,
  scroll,
}: {
  lines: [string, string];
  caption: string;
  blurb: string;
  tags: string[];
  hint: { label: string; href: string };
  reel: { label: string; href: string };
  works: Work[];
  words: Words;
  label: string;
  /** The cue on the first frame that the page moves on scroll. */
  scroll: string;
}) {
  const trackRef = useRef<HTMLElement>(null);
  // The latest words and pieces, read every frame so a language switch shows at once.
  const live = useRef({ words, works });
  live.current = { words, works };

  useEffect(() => {
    const track = trackRef.current!;
    const q = <T extends HTMLElement>(sel: string) => track.querySelector<T>(sel)!;
    const l1 = q(".rb__l1"), l2 = q(".rb__l2"), cap = q(".rb__cap"), rule = q(".rb__rule");
    const intro = [".rb__hint", ".rb__cross", ".rb__glow", ".rb__scroll"].map((s) => q(s));
    const nameEl = q(".rb__name"), canvas = q<HTMLCanvasElement>(".rb__gl");
    const root = document.documentElement;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      renderer = null; // No WebGL: the headline still runs, the pieces show as a plain list.
    }
    if (!renderer) track.classList.add("rb--flat");
    renderer?.setClearColor(0, 0);
    if (renderer) renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

    /* the rail: a shallow arc close to the camera, then long runs far behind it */
    const pathP: THREE.Vector3[] = [], pathT: THREE.Vector3[] = [];
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i++) {
      const t = i / 160, ph = mix(PH0, PH1, t), cs = Math.cos(ph), u = 2 * t - 1;
      const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
      const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
      pts.push(new THREE.Vector3(edge * Math.sin(ph) * depth * 0.561, 0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63, -depth));
    }
    const path = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    path.arcLengthDivisions = 1500;
    const PATH_L = path.getLength();
    for (let i = 0; i <= SAMPLES; i++) {
      pathP.push(path.getPointAt(i / SAMPLES));
      pathT.push(path.getTangentAt(i / SAMPLES));
    }
    const at = (s: number, op: THREE.Vector3, ot: THREE.Vector3) => {
      const f = clamp(s / PATH_L) * SAMPLES, i = Math.min(SAMPLES - 1, Math.floor(f)), k = f - i;
      op.lerpVectors(pathP[i], pathP[i + 1], k);
      ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
    };

    /* the pieces: each one a canvas redrawn while it is on screen */
    type Grid = { x: number; y: number; w: number; h: number; vw: number; vh: number; c: number; r: number };
    const cards = DRAWS.map((draw, i) => {
      const cv = document.createElement("canvas");
      cv.width = TEX_W;
      cv.height = TEX_H;
      const g = cv.getContext("2d")!;
      const tex = new THREE.CanvasTexture(cv);
      tex.colorSpace = THREE.NoColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
      const mat = new THREE.ShaderMaterial({
        vertexShader: VS,
        fragmentShader: FS,
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: { map: { value: tex }, aspect: { value: CARD_W / CARD_H }, radius: { value: 0.018 } },
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);
      return { i, draw, g, tex, geo, mat, mesh, rect: null as Grid | null };
    });

    /* layout */
    let W = 1, H = 1, asp = 1, cols = 3, rows = 2, tanH = 0.3153, runEnd = 76;
    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      asp = W / H;
      renderer?.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer?.setSize(W, H, false);
      camera.aspect = asp;
      // Narrower than 16:9: keep the horizontal view, so the ribbon is never squashed.
      camera.fov = asp < 16 / 9 ? (Math.atan(0.561 / asp) * 360) / Math.PI : FOV;
      camera.updateProjectionMatrix();
      tanH = Math.tan((camera.fov * Math.PI) / 360);
      cols = asp < 0.9 ? 2 : 3;
      rows = asp < 0.9 ? 3 : 2;
      // Long lines must still leave the screen whole: run until the far end is past the edge.
      const widest = Math.max(l1.firstElementChild!.getBoundingClientRect().width, l2.firstElementChild!.getBoundingClientRect().width);
      runEnd = Math.max(76, 50 + ((widest / W) * 100) / 2 + 17);
    };
    window.addEventListener("resize", resize);
    resize();
    const grid = (i: number): Grid => {
      const vh = 2 * GZ * tanH, vw = vh * asp, gw = vw * (cols === 3 ? 0.74 : 0.88), gap = gw * 0.017;
      const cw = (gw - gap * (cols - 1)) / cols, ch = cw / (CARD_W / CARD_H), gh = ch * rows + gap * 1.6 * (rows - 1);
      const c = i % cols, r = Math.floor(i / cols);
      return { x: -gw / 2 + cw / 2 + c * (cw + gap), y: gh / 2 - ch / 2 - r * (ch + gap * 1.6), w: cw, h: ch, vw, vh, c, r };
    };

    /* scroll */
    let target = 0, p = 0;
    const readScroll = () => {
      const r = track.getBoundingClientRect();
      target = clamp(-r.top / (track.offsetHeight - window.innerHeight));
      // While the stage fills the screen the site bar sits clear over it.
      root.classList.toggle("rb-on", r.bottom > window.innerHeight * 0.5);
    };
    window.addEventListener("scroll", readScroll, { passive: true });
    readScroll();
    p = target;

    /* pose */
    const op = new THREE.Vector3(), ot = new THREE.Vector3(), up = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), vp = new THREE.Vector3();
    const poseRibbon = (c: (typeof cards)[number], head: number) => {
      const pos = c.geo.attributes.position, centre = head - c.i * STEP;
      for (let iy = 0; iy <= NY; iy++)
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix, lu = ix / NX - 0.5, lv = 0.5 - iy / NY;
          at(centre + lu * CARD_W, op, ot);
          up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
          vp.copy(op).addScaledVector(up, lv * CARD_H);
          pos.setXYZ(k, vp.x, vp.y, vp.z);
        }
      pos.needsUpdate = true;
    };
    const poseGrid = (c: (typeof cards)[number], qv: number) => {
      const g = grid(c.i), pos = c.geo.attributes.position;
      const dx = (g.c - (cols - 1) / 2) * 1.2, dy = g.r < rows / 2 ? 1 : -1;
      const ox = dx * g.vw * 0.62 * (1 - qv), oy = dy * g.vh * (g.c === 1 ? 0.95 : 0.34) * (1 - qv);
      const tilt = (1 - qv) * 0.22 * (g.c - 1 || 0.5) * dy, cs = Math.cos(tilt), sn = Math.sin(tilt);
      for (let iy = 0; iy <= NY; iy++)
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix, x = (ix / NX - 0.5) * g.w, y = (0.5 - iy / NY) * g.h;
          pos.setXYZ(k, g.x + ox + x * cs - y * sn, g.y + oy + x * sn + y * cs, -GZ - (1 - qv) * 0.6 * Math.sin((ix / NX) * Math.PI));
        }
      pos.needsUpdate = true;
      c.rect = g;
    };

    const render = (time: number) => {
      const pp = p;
      // the headline runs right across the page in opposite directions
      const rise = 1 - out(span(pp, 0, 0.12));
      const run = mix(-50, runEnd, span(pp, 0, 0.58));
      l1.style.transform = `translate3d(${run}vw,${rise * 34}vh,0)`;
      l2.style.transform = `translate3d(${-run}vw,${rise * 34}vh,0)`;
      cap.style.opacity = String(1 - span(pp, 0.52, 0.57));
      cap.style.transform = `translate(-50%,calc(-50% + ${rise * 34}vh))`;
      const fade = String(1 - span(pp, 0, 0.05));
      intro.forEach((el) => (el.style.opacity = fade));
      rule.style.transform = `scaleX(${ease(span(pp, 0.72, 0.86))})`;
      if (!renderer) return;
      // the ribbon, then the grid
      const pr = span(pp, RIB_A, RIB_B), head = mix(0, PATH_L + cards.length * STEP, pr);
      for (const c of cards) {
        const s = head - c.i * STEP, end = PATH_L - CARD_W;
        if (s < end) {
          c.mesh.visible = s > CARD_W;
          c.rect = null;
          if (c.mesh.visible) poseRibbon(c, head);
        } else if (c.i < cols * rows) {
          // each piece flies to its slot the moment it leaves the rail
          const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / (PATH_L + cards.length * STEP));
          const qv = out(span(pp, st, st + 0.13));
          c.mesh.visible = qv > 0.001;
          if (c.mesh.visible) poseGrid(c, qv);
        } else {
          c.mesh.visible = false;
          c.rect = null;
        }
        if (c.mesh.visible) {
          c.draw(c.g, TEX_W, TEX_H, time / 1000 + c.i * 1.7, live.current.words);
          c.tex.needsUpdate = true;
        }
      }
      renderer.render(scene, camera);
    };

    /* hover and click on the grid */
    let hit: (typeof cards)[number] | null = null;
    const hitAt = (cx: number, cy: number) => {
      if (p <= 0.86) return null;
      const nx = cx / W - 0.5, ny = 0.5 - cy / H;
      let found: (typeof cards)[number] | null = null;
      for (const c of cards) {
        const g = c.rect;
        if (!g) continue;
        const x = nx * g.vw, y = ny * g.vh;
        if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) found = c;
      }
      return found;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      hit = hitAt(e.clientX, e.clientY);
      nameEl.style.opacity = hit ? "1" : "0";
      track.style.cursor = hit ? "pointer" : "";
      if (hit) {
        nameEl.textContent = live.current.works[hit.i]?.title ?? "";
        nameEl.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`;
      }
    };
    // A click on a piece follows its link in the list below, so the site's router takes it.
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest("a")) return;
      const c = hitAt(e.clientX, e.clientY);
      if (c) track.querySelectorAll<HTMLAnchorElement>(".rb__works a")[c.i]?.click();
    };
    const stage = q(".rb__stage");
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("click", onClick);

    /* loop: runs only while the stage is on screen */
    let raf = 0, onScreen = true;
    const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    seen.observe(track);
    const loop = (time: number) => {
      if (onScreen) {
        p += (target - p) * 0.09;
        if (Math.abs(target - p) < 0.00005) p = target;
        render(time);
      }
      raf = requestAnimationFrame(loop);
    };
    // Line widths change once the font arrives and when the language changes.
    document.fonts.ready.then(resize);
    const lineWatch = new ResizeObserver(() => resize());
    lineWatch.observe(l1.firstElementChild!);
    lineWatch.observe(l2.firstElementChild!);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      lineWatch.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", readScroll);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("click", onClick);
      root.classList.remove("rb-on");
      cards.forEach((c) => {
        c.geo.dispose();
        c.mat.dispose();
        c.tex.dispose();
      });
      renderer?.dispose();
    };
  }, []);

  return (
    <VStack as="section" ref={trackRef} className="rb" aria-label={label}>
      <VStack className="rb__stage">
        <h1 className="rb__h1" aria-label={lines.join(" ")}>
          <span className="rb__hl rb__l1" aria-hidden="true">
            <span>{lines[0]}</span>
          </span>
          <span className="rb__hl rb__l2" aria-hidden="true">
            <span>{lines[1]}</span>
          </span>
        </h1>
        <Text className="rb__cap">{caption}</Text>
        <VStack className="rb__glow" aria-hidden="true" />
        <VStack className="rb__cross" aria-hidden="true">
          <Text className="rb__plus">+</Text>
        </VStack>
        <VStack className="rb__rule" aria-hidden="true" />
        <canvas className="rb__gl" aria-hidden="true" />
        <a className="rb__hint" href={hint.href}>
          {hint.label}&nbsp; →
        </a>
        <HStack as="footer" className="rb__bot">
          <Text as="p" className="rb__blurb">
            {blurb}
          </Text>
          <Text className="rb__tags">
            {tags.map((tag, i) => (
              <Slash key={tag} first={i === 0}>
                {tag}
              </Slash>
            ))}
          </Text>
          <a className="rb__reel" href={reel.href}>
            {reel.label}
          </a>
        </HStack>
        <Text className="rb__scroll" aria-hidden="true">
          {scroll}
        </Text>
        {/* The pieces as real links: for the keyboard and screen readers, for clicks on the
            canvas, and shown as a plain list where there is no WebGL. */}
        <VStack as="ul" className="rb__works">
          {works.map((w) => (
            <VStack as="li" key={w.title}>
              <a href={w.href}>{w.title}</a>
            </VStack>
          ))}
        </VStack>
        <Text className="rb__name" aria-hidden="true">{""}</Text>
      </VStack>
    </VStack>
  );
}

function Slash({ first, children }: { first: boolean; children: ReactNode }) {
  return (
    <>
      {!first && <s>/</s>}
      {children}
    </>
  );
}
