"use client";

import { animate, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { campuses, countries } from "@/lib/data";
import { GLYPH_HEIGHT, GLYPH_WIDTH, glyphPoints, type Point } from "@/lib/glyph";
import { LAND_NORTH, LAND_STEP, LAND_WEST, landRows } from "@/lib/land";

const FIRST_DEPARTURE = 0.12;
const LAST_DEPARTURE = 0.76;
const FLIGHT = 0.12;
const LAT_STRETCH = 1.18;

const glyph = glyphPoints(campuses.length);
const departures = campuses.map(
  (_, i) => FIRST_DEPARTURE + ((LAST_DEPARTURE - FIRST_DEPARTURE) * i) / (campuses.length - 1),
);

type Scene = {
  width: number;
  height: number;
  ratio: number;
  from: Point[];
  to: Point[];
  glyphRadius: number;
  mapRadius: number;
  land: HTMLCanvasElement;
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

function buildScene(width: number, height: number): Scene {
  const wide = width >= 768;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  const unit = wide
    ? Math.min((width * 0.4) / GLYPH_WIDTH, (height * 0.6) / GLYPH_HEIGHT)
    : Math.min((width * 0.74) / GLYPH_WIDTH, (height * 0.36) / GLYPH_HEIGHT);
  const glyphX = (wide ? width * 0.72 : width * 0.5) - (GLYPH_WIDTH * unit) / 2;
  const glyphY = (wide ? height * 0.5 : height * 0.31) - (GLYPH_HEIGHT * unit) / 2;

  // Phones crop the empty Pacific side so Europe stays legible.
  const [west, east] = wide ? [LAND_WEST, 156] : [-62, 150];
  const north = LAND_NORTH;
  const south = -40;
  const scale = Math.min(
    (width * (wide ? 0.94 : 1)) / (east - west),
    (height * 0.84) / ((north - south) * LAT_STRETCH),
  );
  const mapX = (width - (east - west) * scale) / 2;
  const mapY = (wide ? height * 0.48 : height * 0.36) - ((north - south) * LAT_STRETCH * scale) / 2;
  const project = (lat: number, lon: number): Point => ({
    x: mapX + (lon - west) * scale,
    y: mapY + (north - lat) * LAT_STRETCH * scale,
  });

  const land = document.createElement("canvas");
  land.width = width * ratio;
  land.height = height * ratio;
  const ctx = land.getContext("2d");
  if (ctx) {
    ctx.scale(ratio, ratio);
    ctx.fillStyle = "rgb(245 245 245 / 0.2)";
    const r = Math.max(0.6, scale * LAND_STEP * 0.17);
    landRows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] !== "#") continue;
        const p = project(LAND_NORTH - y * LAND_STEP, LAND_WEST + x * LAND_STEP);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  return {
    width,
    height,
    ratio,
    from: glyph.map((g) => ({ x: glyphX + g.x * unit, y: glyphY + g.y * unit })),
    to: campuses.map((c) => project(c.lat, c.lon)),
    glyphRadius: unit * 0.17,
    mapRadius: wide ? Math.max(2.6, scale * 0.62) : 2.1,
    land,
  };
}

function drawScene(ctx: CanvasRenderingContext2D, scene: Scene, progress: number, intro: number, fly: boolean) {
  ctx.setTransform(scene.ratio, 0, 0, scene.ratio, 0, 0);
  ctx.clearRect(0, 0, scene.width, scene.height);

  ctx.globalAlpha = smooth(clamp((progress - 0.08) / 0.22));
  ctx.drawImage(scene.land, 0, 0, scene.width, scene.height);

  campuses.forEach((_, i) => {
    const raw = clamp((progress - departures[i]) / FLIGHT);
    const t = smooth(raw);
    const appear = smooth(clamp(intro * 2.2 - (i / campuses.length) * 1.2));
    const a = scene.from[i];
    const b = scene.to[i];
    const lift = Math.sin(t * Math.PI) * Math.hypot(b.x - a.x, b.y - a.y) * 0.16;
    const x = fly ? a.x + (b.x - a.x) * t : t < 0.5 ? a.x : b.x;
    const y = fly ? a.y + (b.y - a.y) * t - lift : t < 0.5 ? a.y : b.y;
    const radius = (scene.glyphRadius + (scene.mapRadius - scene.glyphRadius) * t) * appear;

    const ripple = clamp((progress - departures[i] - FLIGHT) / 0.07);
    if (ripple > 0 && ripple < 1) {
      ctx.globalAlpha = (1 - ripple) * 0.7;
      ctx.strokeStyle = "#00babc";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(b.x, b.y, scene.mapRadius + ripple * 22, 0, Math.PI * 2);
      ctx.stroke();
    }

    const teal = i === 0 ? 1 : t;
    ctx.globalAlpha = appear * (fly ? 1 : Math.abs(t - 0.5) * 2);
    ctx.fillStyle = `rgb(${245 - 245 * teal} ${245 - 59 * teal} ${245 - 57 * teal})`;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const intro = useRef(0);
  const [landed, setLanded] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  const draw = useCallback(() => {
    const ctx = canvas.current?.getContext("2d");
    if (ctx && scene.current) drawScene(ctx, scene.current, scrollYProgress.get(), intro.current, !reduced);
  }, [reduced, scrollYProgress]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      scene.current = buildScene(w, h);
      el.width = w * scene.current.ratio;
      el.height = h * scene.current.ratio;
      draw();
    });
    observer.observe(el);
    const controls = animate(0, 1, {
      duration: reduced ? 0 : 1.6,
      ease: "linear",
      onUpdate: (v) => {
        intro.current = v;
        draw();
      },
    });
    return () => {
      observer.disconnect();
      controls.stop();
    };
  }, [draw, reduced]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    draw();
    setLanded(departures.filter((d) => p >= d + FLIGHT * 0.8).length);
  });

  const introOpacity = useTransform(scrollYProgress, [0.02, 0.11], [1, 0]);
  const introY = useTransform(scrollYProgress, [0.02, 0.11], [0, -48]);
  const introEvents = useTransform(scrollYProgress, (p) => (p > 0.1 ? "none" : "auto"));
  const counterOpacity = useTransform(scrollYProgress, [0.13, 0.2], [0, 1]);

  // Campuses without a confirmed year land last and never name the counter.
  const latest = campuses.slice(0, Math.max(1, landed)).findLast((c) => c.year) ?? campuses[0];
  const complete = landed === campuses.length;

  return (
    <section ref={section} className="relative h-[480vh]" aria-label="Introduction">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="ambient -top-1/4 right-[-10%] size-[90vmax]" />
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />

        <motion.div
          style={{ opacity: introOpacity, y: introY, pointerEvents: introEvents }}
          className="shell absolute inset-x-0 bottom-[8svh] md:top-14 md:bottom-0 md:flex md:flex-col md:justify-center"
        >
          <h1 className="max-w-[9ch] font-display text-[clamp(3.25rem,7.4vw,6.75rem)] leading-[0.94] font-bold tracking-[-0.04em]">
            A school with no teachers
          </h1>
          <p className="mt-6 max-w-[42ch] text-base text-soft md:mt-8 md:text-lg">
            42 opened in Paris in 2013. It has no classes and charges no tuition. Each of these lights is one of
            its campuses. Scroll to send them home.
          </p>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ opacity: counterOpacity }}
          className="shell pointer-events-none absolute inset-x-0 bottom-[5svh]"
        >
          <p className="font-display text-[clamp(4.5rem,8vw,7rem)] leading-[0.85] font-bold tracking-[-0.04em]">
            {latest.year}
          </p>
          <p className="mt-4 text-soft md:text-lg">
            <span className="text-paper tabular-nums">{Math.max(1, landed)}</span>
            {complete
              ? ` campuses in ${countries.length} countries`
              : `${landed > 1 ? " campuses" : " campus"}, most recently ${latest.city}`}
          </p>
        </motion.div>

        <p className="sr-only">
          A world map lights up as campuses open, from Paris in 2013 to {campuses.length} listed today.
        </p>
      </div>
    </section>
  );
}
