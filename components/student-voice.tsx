import { studentQuote } from "@/lib/data";

export function StudentVoice() {
  return (
    <section className="border-y border-line bg-surface">
      <figure className="shell py-28 md:grid md:grid-cols-12 md:gap-8 md:py-48">
        <blockquote className="font-display text-[clamp(2.25rem,5.6vw,5.25rem)] leading-[1.02] font-medium tracking-[-0.035em] text-balance md:col-span-10 md:col-start-3">
          &ldquo;{studentQuote.text}&rdquo;
        </blockquote>
        <figcaption className="mt-10 text-soft md:col-span-6 md:col-start-3">
          {studentQuote.name}, {studentQuote.role}. They came to 42 after dropping out of a university AI course.
        </figcaption>
      </figure>
    </section>
  );
}
