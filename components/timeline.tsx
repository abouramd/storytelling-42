"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { timeline } from "@/lib/data";

export function Timeline() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start center", "end center"] });
  const line = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  return (
    <section id="history" className="shell py-28 md:py-40">
      <h2 className="title max-w-[16ch]">From one building in Paris to thirty countries</h2>

      <div className="mt-16 md:mt-24 md:grid md:grid-cols-12 md:gap-8">
        <div className="hidden md:col-span-6 md:block">
          <div className="sticky top-0 flex h-svh items-center" aria-hidden="true">
            <div className="relative h-[clamp(8rem,17vw,16rem)] w-full overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.p
                  key={active}
                  initial={{ y: "60%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-60%", opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 flex items-center font-display text-[clamp(8rem,17vw,16rem)] leading-none font-bold tracking-[-0.04em]"
                >
                  {timeline[active].year}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <ol ref={list} className="relative pl-8 md:col-span-5 md:col-start-8 md:pl-12">
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-line">
            <motion.div className="h-full w-px origin-top bg-teal" style={{ scaleY: line }} />
          </div>
          {timeline.map((item, i) => (
            <motion.li
              key={item.when}
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: "-50% 0px -50% 0px" }}
              className={`flex flex-col justify-center py-10 transition-opacity duration-500 md:min-h-[72svh] ${
                active === i ? "" : "md:opacity-35"
              }`}
            >
              <time className="text-sm text-teal">{item.when}</time>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] md:text-4xl">{item.title}</h3>
              <p className="mt-4 max-w-[46ch] text-soft md:text-lg">{item.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
