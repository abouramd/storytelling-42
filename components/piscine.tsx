"use client";

import { useLenis } from "lenis/react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { PISCINE_LENGTH, dayKinds, piscineDays, type DayKind } from "@/lib/data";

const marks: Record<DayKind, string> = {
  module: "border-white/15",
  review: "border-white/15",
  exam: "border-teal",
  rush: "border-white/15 bg-white/[0.07]",
  final: "border-teal",
};

export function Piscine() {
  const section = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const water = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setIndex(Math.min(PISCINE_LENGTH - 1, Math.floor(p * PISCINE_LENGTH))),
  );

  const lenis = useLenis();

  function goTo(i: number) {
    const el = section.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const target = top + (travel * (i + 0.5)) / PISCINE_LENGTH;
    if (lenis) lenis.scrollTo(target);
    else window.scrollTo({ top: target });
  }

  const today = piscineDays[index];
  const kind = dayKinds[today.kind];
  const title = today.kind === "module" && today.day > 7 ? "On to C" : kind.title;

  return (
    <section ref={section} id="piscine" className="relative h-[620vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={{ scaleY: water }}
          className="absolute inset-0 origin-bottom border-t border-teal bg-gradient-to-t from-teal/25 to-teal/10"
        />

        <div className="shell relative flex h-full flex-col justify-between gap-6 pt-20 pb-8 md:pt-28 md:pb-16 short:gap-3 short:pb-5 short:md:pt-20 short:md:pb-8">
          <div className="md:flex md:items-end md:justify-between md:gap-12">
            <h2 className="title">The Piscine</h2>
            <p className="mt-3 max-w-[46ch] short:max-md:hidden text-sm text-soft md:mt-0 md:text-base">
              French for swimming pool. It is 26 days on campus, seven days a week, and it is how 42 chooses its
              students.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-6">
              <p className="flex items-baseline gap-4 font-display font-bold tracking-[-0.04em]">
                <span className="text-2xl md:text-4xl">Day</span>
                <span className="text-[clamp(5.5rem,min(17vw,26svh),15rem)] leading-[0.8]">{today.day}</span>
              </p>
              <div className="mt-5 min-h-[10.5rem] md:mt-8 md:min-h-[11rem]">
                <p className="text-sm text-teal">
                  {today.weekday}, {kind.label.toLowerCase()}
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] md:text-3xl">{title}</h3>
                <p className="mt-2 max-w-[50ch] text-sm text-[#c9c9ce] md:mt-3 md:text-base">{kind.body}</p>
              </div>
            </div>

            <div className="md:col-span-5 md:col-start-8">
              <ol className="grid grid-cols-7 gap-1.5 md:gap-2" aria-label="The 26 days">
                {piscineDays.map((d, i) => (
                  <li key={d.day}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Day ${d.day}, ${d.weekday}, ${dayKinds[d.kind].label}`}
                      aria-current={i === index ? "step" : undefined}
                      className={`relative flex h-10 w-full items-center justify-center rounded-md border font-mono text-sm tabular-nums transition-colors duration-200 md:aspect-square md:h-auto short:md:aspect-auto short:md:h-12 ${
                        i === index
                          ? "border-paper bg-paper text-ink"
                          : `${marks[d.kind]} hover:border-paper ${i < index ? "text-paper" : "text-soft"}`
                      }`}
                    >
                      {d.day}
                      {d.kind === "review" && (
                        <span aria-hidden="true" className="absolute top-1.5 right-1.5 size-1 rounded-full bg-teal" />
                      )}
                    </button>
                  </li>
                ))}
              </ol>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-soft" aria-label="Key">
                <li className="flex items-center gap-2">
                  <span className="size-3 rounded-[3px] border border-teal" /> Exam
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-3 rounded-[3px] border border-white/15 bg-white/10" /> Rush
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-teal" /> Rush review
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
