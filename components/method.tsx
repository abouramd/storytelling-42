"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { CountUp } from "@/components/count-up";
import { LEVELS, pillars, type Pillar, type PillarId } from "@/lib/data";

const byId = Object.fromEntries(pillars.map((p) => [p.id, p])) as Record<PillarId, Pillar>;

const PEERS = 11;
const ring = Array.from({ length: PEERS }, (_, i) => {
  const a = (i / PEERS) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.round(200 + 160 * Math.cos(a)), y: Math.round(200 + 160 * Math.sin(a)) };
});

function PeerWeb() {
  return (
    <svg viewBox="0 0 400 400" className="size-full" aria-hidden="true">
      {ring.map((p, i) => (
        <g key={i} className="group/peer">
          {ring.map((q, j) =>
            i === j ? null : (
              <line
                key={j}
                x1={p.x}
                y1={p.y}
                x2={q.x}
                y2={q.y}
                stroke="#00babc"
                className="opacity-[0.09] transition-opacity duration-300 group-hover/peer:opacity-90"
              />
            ),
          )}
          <circle cx={p.x} cy={p.y} r="24" fill="transparent" />
          <circle
            cx={p.x}
            cy={p.y}
            r="7"
            className="fill-paper transition-colors duration-300 group-hover/peer:fill-teal"
          />
        </g>
      ))}
    </svg>
  );
}

function Tile({ className, children }: { className: string; children: ReactNode }) {
  return (
    <li className={`spotlit glass relative overflow-hidden rounded-xl p-6 md:p-8 ${className}`}>
      <span className="spot" aria-hidden="true" />
      <div className="relative flex h-full flex-col">{children}</div>
    </li>
  );
}

function Copy({ pillar }: { pillar: Pillar }) {
  return (
    <div className="mt-auto pt-8">
      <h3 className="text-xl font-semibold tracking-[-0.02em] md:text-2xl">{pillar.title}</h3>
      <p className="mt-2 max-w-[48ch] text-soft">{pillar.body}</p>
    </div>
  );
}

export function Method() {
  const grid = useRef<HTMLUListElement>(null);

  function trackPointer(event: PointerEvent) {
    for (const tile of grid.current?.children ?? []) {
      const box = tile.getBoundingClientRect();
      (tile as HTMLElement).style.setProperty("--x", `${event.clientX - box.left}px`);
      (tile as HTMLElement).style.setProperty("--y", `${event.clientY - box.top}px`);
    }
  }

  return (
    <section id="method" className="relative overflow-clip py-28 md:py-40">
      <div className="ambient top-1/4 left-[-20%] size-[80vmax]" />
      <div className="shell relative">
        <h2 className="title max-w-[17ch]">Take away the teachers and people teach each other</h2>

        <ul
          ref={grid}
          onPointerMove={trackPointer}
          className="mt-14 grid gap-4 md:mt-20 md:grid-cols-12 md:gap-5"
        >
          <Tile className="md:col-span-7 md:row-span-2">
            <div className="mx-auto aspect-square w-full max-w-[25rem]">
              <PeerWeb />
            </div>
            <Copy pillar={byId.peers} />
          </Tile>

          <Tile className="md:col-span-5">
            <div aria-hidden="true">
              <div className="flex h-20 items-stretch justify-between">
                {Array.from({ length: 24 }, (_, h) => (
                  <span key={h} className={`w-[2px] ${h % 6 === 0 ? "bg-teal" : "bg-teal/35"}`} />
                ))}
              </div>
              <div className="mt-3 flex justify-between font-mono text-xs text-soft">
                <span>00:00</span>
                <span>12:00</span>
                <span>23:59</span>
              </div>
            </div>
            <Copy pillar={byId.hours} />
          </Tile>

          <Tile className="md:col-span-5">
            <h3 className="flex flex-wrap items-baseline gap-x-4 font-display">
              <span className="text-[clamp(5rem,9vw,8rem)] leading-[0.85] font-bold tracking-[-0.04em] text-teal">
                €0
              </span>
              <span className="text-xl font-semibold tracking-[-0.02em] md:text-2xl">{byId.tuition.title}</span>
            </h3>
            <p className="mt-auto max-w-[40ch] pt-8 text-soft">{byId.tuition.body}</p>
          </Tile>

          <Tile className="md:col-span-5">
            <div aria-hidden="true">
              <div className="flex gap-1">
                {Array.from({ length: LEVELS.top }, (_, i) => (
                  <span
                    key={i}
                    className={`h-10 flex-1 rounded-[2px] ${i < LEVELS.advancedFrom ? "bg-teal" : "border border-white/20"}`}
                  />
                ))}
              </div>
              <div className="mt-3 flex font-mono text-xs text-soft">
                <span className="w-[47.6%] text-right text-paper">{LEVELS.advancedFrom}</span>
                <span className="flex-1 text-right">{LEVELS.top}</span>
              </div>
            </div>
            <Copy pillar={byId.levels} />
          </Tile>

          <Tile className="md:col-span-4">
            <h3 className="text-2xl leading-tight font-medium tracking-[-0.02em] md:text-3xl">
              {byId.failure.title}
            </h3>
            <p className="mt-auto pt-8 text-soft">{byId.failure.body}</p>
          </Tile>

          <Tile className="md:col-span-3">
            <h3>
              <span className="block text-6xl font-bold tracking-[-0.04em]">
                <CountUp value={50} suffix="%" />
              </span>
              <span className="mt-2 block text-lg font-semibold tracking-[-0.01em]">{byId.door.title}</span>
            </h3>
            <p className="mt-auto pt-8 text-soft">{byId.door.body}</p>
          </Tile>
        </ul>
      </div>
    </section>
  );
}
