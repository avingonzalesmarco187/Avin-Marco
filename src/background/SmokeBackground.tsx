import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  animate,
  createDrawable,
  createScope,
  createTimeline,
  utils,
} from "animejs";
import { parallax } from "../lib/parallax";
import "./background.css";

/* ───────────────────────── Smoke textures ───────────────────────── */

type RGB = readonly [number, number, number];

/**
 * Two faint smoke layers: grey at the top of the screen, violet at the bottom.
 * `fade` bakes the vertical fade into the bitmap, so no CSS mask is needed (masks are slow).
 */
const SMOKE_LAYERS: readonly {
  key: string;
  seed: number;
  fade: "top" | "bottom";
  /** How far (in % of screen height) the layer moves up over the whole page scroll. */
  depth: number;
  color: RGB;
}[] = [
  { key: "grey", seed: 7, fade: "top", depth: 10, color: [0.85, 0.85, 0.92] },
  { key: "violet", seed: 27, fade: "bottom", depth: 22, color: [0.5, 0.4, 1] },
];

// Small texture, stretched to the screen: smoke is soft, so the slight blur only helps.
const TEXTURE_W = 960;
const TEXTURE_H = 600;

function smokeSvg(seed: number, [r, g, b]: RGB) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${TEXTURE_W}' height='${TEXTURE_H}'>
<filter id='s' x='0' y='0' width='100%' height='100%'>
<feTurbulence type='fractalNoise' baseFrequency='0.006 0.009' numOctaves='4' seed='${seed}'/>
<feColorMatrix values='0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  1.6 0 0 0 -0.55'/>
</filter>
<rect width='100%' height='100%' filter='url(#s)'/>
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Renders the noise once into a bitmap (with its fade) so moving it costs almost nothing. */
async function rasterize(
  svgUrl: string,
  fade: "top" | "bottom",
): Promise<string | null> {
  try {
    const img = new Image();
    img.src = svgUrl;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = TEXTURE_W;
    canvas.height = TEXTURE_H;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0);
    const g = ctx.createLinearGradient(
      0,
      fade === "top" ? 0 : TEXTURE_H,
      0,
      fade === "top" ? TEXTURE_H : 0,
    );
    g.addColorStop(0, "#000");
    g.addColorStop(0.15, "#000");
    g.addColorStop(0.7, "transparent");
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, TEXTURE_W, TEXTURE_H);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.85),
    );
    return blob ? URL.createObjectURL(blob) : null;
  } catch {
    return null;
  }
}

/* ───────────────────────── Lightning ───────────────────────── */

const VIEW_W = 1600;
const VIEW_H = 900;
const BOLT_COUNT = 6;

/** Small seeded PRNG so the bolts are the same on every load. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A jagged lightning bolt with one or two small branches, as an SVG path. */
function boltPath(rand: () => number) {
  let x = 100 + rand() * (VIEW_W - 200);
  let y = rand() * VIEW_H * 0.6;
  let angle = Math.PI / 2 + (rand() - 0.5) * 1.2; // mostly downward
  const points: [number, number][] = [[x, y]];
  const segments = 6 + Math.floor(rand() * 5);
  for (let i = 0; i < segments; i++) {
    angle += (rand() - 0.5) * 1.1;
    angle = Math.min(Math.max(angle, 0.5), Math.PI - 0.5);
    const step = 18 + rand() * 30;
    x += Math.cos(angle) * step;
    y += Math.sin(angle) * step;
    points.push([x, y]);
  }
  const f = (n: number) => n.toFixed(1);
  let d = `M${points.map(([px, py]) => `${f(px)} ${f(py)}`).join(" L")}`;

  const branches = 1 + Math.floor(rand() * 2);
  for (let b = 0; b < branches; b++) {
    let [bx, by] = points[2 + Math.floor(rand() * (points.length - 3))];
    let bAngle = Math.PI / 2 + (rand() > 0.5 ? 1 : -1) * (0.5 + rand() * 0.5);
    d += ` M${f(bx)} ${f(by)}`;
    for (let i = 0; i < 2 + Math.floor(rand() * 2); i++) {
      bAngle += (rand() - 0.5) * 0.9;
      bx += Math.cos(bAngle) * (14 + rand() * 22);
      by += Math.sin(bAngle) * (14 + rand() * 22);
      d += ` L${f(bx)} ${f(by)}`;
    }
  }
  return d;
}

/* ───────────────────────── Component ───────────────────────── */

type Textures = Record<string, string>;

/**
 * Fixed page background for dark mode: a dark gradient with two faint drifting smoke layers and
 * an occasional lightning bolt. Motion is driven by anime.js and stops for visitors
 * who prefer reduced motion.
 */
export function SmokeBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [textures, setTextures] = useState<Textures>({});
  const bolts = useMemo(() => {
    const rand = seeded(2024);
    return Array.from({ length: BOLT_COUNT }, () => boltPath(rand));
  }, []);

  // Build the smoke bitmaps once.
  useEffect(() => {
    let cancelled = false;
    const urls: string[] = [];
    (async () => {
      for (const layer of SMOKE_LAYERS) {
        const url = await rasterize(
          smokeSvg(layer.seed, layer.color),
          layer.fade,
        );
        if (url) urls.push(url);
        if (cancelled) return;
        if (url) setTextures((prev) => ({ ...prev, [layer.key]: url }));
      }
    })();
    return () => {
      cancelled = true;
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  // anime.js motion.
  useLayoutEffect(() => {
    const scope = createScope({
      root: rootRef,
      mediaQueries: { reduce: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduce) return;
      const root = rootRef.current!;
      const [grey, violet] = Array.from(
        root.querySelectorAll<HTMLElement>(".smoke-layer"),
      );

      // 1 — Smoke: slow sideways drift. Only `transform` changes, which the GPU handles on its own.
      const drift = { ease: "inOutSine", alternate: true, loop: true } as const;
      animate(grey, {
        x: ["-4%", "4%"],
        y: ["-1%", "1%"],
        duration: 40000,
        ...drift,
      });
      animate(violet, {
        x: ["4%", "-4%"],
        y: ["1%", "-1%"],
        duration: 48000,
        ...drift,
      });

      // Scroll parallax: each layer rises at its own speed as you scroll down, and sinks back as you scroll up.
      root
        .querySelectorAll(".smoke-depth")
        .forEach((el, i) => parallax(el, SMOKE_LAYERS[i].depth));
      parallax(root.querySelector(".smoke-bolts-depth")!, 16);

      // 2 — Lightning: every few seconds one bolt strikes. It draws itself in quickly,
      //     flickers, fades out, and the sky behind it flashes faintly.
      const groups = Array.from(
        root.querySelectorAll<SVGGElement>(".smoke-bolt"),
      );
      const flash = root.querySelector<HTMLElement>(".smoke-flash")!;
      let last = -1;
      let timer = 0;

      const strike = () => {
        let i = utils.random(0, groups.length - 1);
        if (i === last) i = (i + 1) % groups.length;
        last = i;
        const group = groups[i];
        const paths = Array.from(
          group.querySelectorAll<SVGPathElement>("path"),
        );
        const drawables = createDrawable(paths);

        createTimeline()
          .set(group, { opacity: 1 })
          .add(
            drawables,
            { draw: ["0 0", "0 1"], duration: 320, ease: "outQuad" },
            0,
          )
          .add(
            group,
            { opacity: [1, 0.35, 1, 0], duration: 900, ease: "linear" },
            320,
          )
          .add(
            flash,
            { opacity: [0, 1, 0], duration: 700, ease: "outQuad" },
            120,
          );

        timer = window.setTimeout(strike, utils.random(3500, 8000));
      };
      timer = window.setTimeout(strike, 1800);
      return () => window.clearTimeout(timer);
    });
    return () => scope.revert();
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="smoke-bg">
      <div className="smoke-flash" />
      {SMOKE_LAYERS.map((layer) => (
        <div key={layer.key} className="smoke-depth">
          <div
            className={`smoke-layer smoke-layer--${layer.key}`}
            style={{
              backgroundImage: textures[layer.key]
                ? `url("${textures[layer.key]}")`
                : undefined,
            }}
          />
        </div>
      ))}
      <div className="smoke-bolts-depth">
        <svg
          className="smoke-bolts"
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMid slice"
        >
          {bolts.map((d, i) => (
            <g key={i} className="smoke-bolt">
              <path className="smoke-bolt-glow" d={d} />
              <path className="smoke-bolt-core" d={d} />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
