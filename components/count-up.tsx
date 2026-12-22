"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Props = { value: number; prefix?: string; suffix?: string };

export function CountUp({ value, prefix = "", suffix = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const digits = Number.isInteger(value) ? 0 : 1;
  const format = (n: number) =>
    prefix +
    n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }) +
    suffix;
  const final = format(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !seen || reduced) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        el.textContent =
          prefix +
          n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }) +
          suffix;
      },
    });
    return () => controls.stop();
  }, [seen, reduced, value, digits, prefix, suffix]);

  // The invisible copy holds the final width so nothing shifts while counting.
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="invisible" aria-hidden="true">
        {final}
      </span>
      <span ref={ref} className="absolute inset-0">
        {final}
      </span>
    </span>
  );
}
