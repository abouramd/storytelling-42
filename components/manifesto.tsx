"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { manifesto } from "@/lib/data";

const words = manifesto.text.split(" ");

function Word({ word, index, progress }: { word: string; index: number; progress: MotionValue<number> }) {
  const start = 0.08 + (index / words.length) * 0.78;
  const opacity = useTransform(progress, [start, start + 0.06], [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section ref={ref} className="relative h-[260vh]">
      <figure className="shell sticky top-0 flex h-svh flex-col justify-center">
        <blockquote className="max-w-[24ch] font-display text-[clamp(1.75rem,4.4vw,4.25rem)] leading-[1.1] font-medium tracking-[-0.03em] md:max-w-[26ch]">
          {words.map((word, i) => (
            <Word key={i} word={word} index={i} progress={scrollYProgress} />
          ))}
        </blockquote>
        <figcaption className="mt-10 text-soft">
          {manifesto.name}, {manifesto.role}
        </figcaption>
      </figure>
    </section>
  );
}
