"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import {
  coreTotals,
  graphSteps,
  modules,
  projects,
  specialisations,
  type ModuleId,
  type Project,
} from "@/lib/data";

const RADII = [0, 112, 212, 316, 398];
const OUTER = 470;
const LAST = graphSteps.length - 1;

function polar(radius: number, angle: number) {
  const a = ((angle - 90) * Math.PI) / 180;
  return { x: Math.round(radius * Math.cos(a) * 10) / 10, y: Math.round(radius * Math.sin(a) * 10) / 10 };
}

const nodes = projects.map((p) => ({ ...p, ...polar(RADII[p.ring], p.angle) }));
type Node = (typeof nodes)[number];

// Each module is a chain that starts at Libft and runs outward ring by ring.
const edges = modules.flatMap(({ id }) => {
  const own = nodes.filter((n) => n.module === id);
  const chain = id === "c" ? own.slice(1).map((n) => [own[0], n]) : [[nodes[0], own[0]], ...own.slice(1).map((n, i) => [own[i], n])];
  return chain.map(([from, to]) => ({ from, to, module: id }));
}) as { from: Node; to: Node; module: ModuleId }[];

const branches = specialisations.map((s) => ({
  ...s,
  from: polar(RADII[4], s.angle),
  to: polar(OUTER, s.angle),
}));

function moduleOf(project: Project) {
  return modules.find((m) => m.id === project.module)!;
}

export function Graph() {
  const section = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(LAST, Math.floor(p * graphSteps.length));
    if (next !== step) {
      setStep(next);
      setSelected(null);
    }
  });

  const picked = nodes.find((n) => n.id === selected);
  const pickedModule = picked && moduleOf(picked);
  const here = nodes.filter((n) => n.ring === step);

  return (
    <section ref={section} id="curriculum" className="relative h-[620vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="ambient top-[-10%] right-[-15%] size-[100vmax]" />
        <div className="shell relative flex h-full flex-col gap-4 pt-18 pb-6 md:pt-24 md:pb-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:pt-14 lg:pb-0">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-soft md:text-2xl">
              Students call it the Holy Graph
            </h2>

            <div className="mt-3 min-h-[15rem] md:mt-6 lg:mt-8 lg:min-h-[23rem]" aria-live="polite">
              {picked && pickedModule ? (
                <motion.div key={picked.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] md:text-5xl">{picked.name}</h3>
                  <p className="mt-3 md:mt-5 md:text-xl">{picked.body}</p>
                  <p className="mt-4 border-t border-line pt-4 text-sm text-soft md:mt-8 md:pt-6 md:text-base">
                    Part of <span className="text-teal">{pickedModule.name}</span>. {pickedModule.body}{" "}
                    {pickedModule.projects} {pickedModule.projects > 1 ? "projects" : "project"},{" "}
                    {pickedModule.skills} skills.
                  </p>
                </motion.div>
              ) : (
                <motion.div key={step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                  <h3 className="max-w-[16ch] font-display text-3xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-5xl">
                    {graphSteps[step].title}
                  </h3>
                  <p className="mt-3 max-w-[44ch] text-sm text-soft md:mt-5 md:text-lg">{graphSteps[step].body}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm md:mt-8 md:text-base">
                    {here.map((n) => (
                      <li key={n.id}>
                        <button
                          type="button"
                          onClick={() => setSelected(n.id)}
                          className="py-1 font-mono text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
                        >
                          {n.name}
                        </button>
                      </li>
                    ))}
                    {step === LAST && specialisations.map((s) => <li key={s.name} className="py-1 text-teal">{s.name}</li>)}
                  </ul>
                </motion.div>
              )}
            </div>

            <p className="hidden text-soft md:block">
              {coreTotals.modules} modules, {coreTotals.projects} projects, {coreTotals.skills} skills
            </p>
          </div>

          <div className="order-1 flex min-h-0 flex-1 items-center justify-center lg:order-2 lg:col-span-7 lg:h-full">
            <svg
              viewBox="-530 -505 1060 1010"
              role="group"
              aria-label="Common Core projects arranged in rings"
              className="h-full max-h-[86svh] w-full"
            >
              {[...RADII.slice(1), OUTER].map((r, i) => (
                <circle
                  key={r}
                  r={r}
                  fill="none"
                  stroke={step > i ? "#00babc" : "#fff"}
                  strokeOpacity={step > i ? 0.32 : 0.08}
                  strokeDasharray={r === OUTER ? "2 10" : undefined}
                  className="transition-[stroke-opacity] duration-700"
                />
              ))}

              {edges.map(({ from, to, module }) => {
                const lit = step >= to.ring;
                const focus = picked?.module === module;
                return (
                  <line
                    key={`${from.id}-${to.id}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={focus ? "#00babc" : "#f5f5f5"}
                    strokeWidth={focus ? 3 : 1.5}
                    className="transition-opacity duration-700"
                    opacity={focus ? 1 : lit ? 0.3 : 0.05}
                  />
                );
              })}

              {branches.map((b) => (
                <g key={b.name} className="transition-opacity duration-700" opacity={step === LAST ? 1 : 0.07}>
                  <line x1={b.from.x} y1={b.from.y} x2={b.to.x} y2={b.to.y} stroke="#00babc" strokeWidth="2" />
                  <rect x={b.to.x - 8} y={b.to.y - 8} width="16" height="16" className="fill-teal" transform={`rotate(45 ${b.to.x} ${b.to.y})`} />
                  <text
                    x={b.to.x}
                    y={b.to.y + (b.to.y > 0 ? 34 : -20)}
                    textAnchor={b.to.x > 300 ? "end" : b.to.x < -300 ? "start" : "middle"}
                    dx={b.to.x > 300 ? 50 : b.to.x < -300 ? -50 : 0}
                    className="fill-paper text-[20px] max-md:hidden"
                  >
                    {b.name}
                  </text>
                </g>
              ))}

              {nodes.map((n) => {
                const lit = step >= n.ring;
                const current = step === n.ring || n.id === selected;
                const below = n.y >= 0 || n.ring === 0;
                return (
                  <g
                    key={n.id}
                    role="button"
                    tabIndex={lit ? 0 : -1}
                    aria-label={`${n.name}, ${moduleOf(n).name}`}
                    onClick={() => setSelected(n.id)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setSelected(n.id)}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setSelected(null)}
                    onFocus={() => setSelected(n.id)}
                    onBlur={() => setSelected(null)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected(n.id);
                      }
                    }}
                    className="cursor-pointer outline-offset-8 transition-opacity duration-700"
                    opacity={lit ? 1 : 0.2}
                  >
                    <circle cx={n.x} cy={n.y} r="34" fill="transparent" />
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={n.ring === 0 ? 24 : 14}
                      fill={current ? "#00babc" : "#050505"}
                      stroke={lit ? "#00babc" : "#71717a"}
                      strokeWidth="3"
                      className="transition-colors duration-500"
                    />
                    <text
                      x={n.x}
                      y={n.y + (below ? (n.ring === 0 ? 50 : 38) : -26)}
                      textAnchor="middle"
                      stroke="#050505"
                      strokeWidth="6"
                      paintOrder="stroke"
                      className={`font-mono text-[34px] md:text-[17px] ${current ? "fill-paper" : "fill-soft max-md:opacity-0"}`}
                    >
                      {n.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
