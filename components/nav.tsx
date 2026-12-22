"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { LEVELS } from "@/lib/data";

const items = [
  { href: "#history", label: "History" },
  { href: "#piscine", label: "Piscine" },
  { href: "#curriculum", label: "Curriculum" },
  { href: "#campuses", label: "Campuses" },
];

/** Page progress is shown the way 42 shows a student's: as a level out of 21. */
export function Nav() {
  const level = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (level.current) level.current.textContent = (p * LEVELS.top).toFixed(2).padStart(5, "0");
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/75 backdrop-blur-md">
      <nav aria-label="Main" className="shell flex h-14 items-center justify-between gap-6 text-sm">
        <a href="#top" className="font-display text-xl font-bold tracking-tight">
          42
        </a>
        <ul className="hidden gap-8 md:flex">
          {items.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="py-2 text-soft transition-colors hover:text-paper">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="font-mono text-xs text-soft tabular-nums" aria-hidden="true">
          level <span ref={level} className="text-paper">00.00</span>
        </p>
      </nav>
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-teal"
        style={{ scaleX: bar }}
      />
    </header>
  );
}
