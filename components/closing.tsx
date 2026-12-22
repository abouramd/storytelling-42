import { admission, links, sources } from "@/lib/data";

export function Closing() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="ambient bottom-[-40%] left-1/4 size-[90vmax]" />
      <div className="shell relative pt-28 md:pt-44">
        <h2 className="max-w-[12ch] font-display text-[clamp(3rem,8vw,7rem)] leading-[0.94] font-bold tracking-[-0.04em]">
          The answer is 42. Bring a question.
        </h2>
        <p className="mt-8 max-w-[50ch] text-soft md:text-lg">
          The name comes from The Hitchhiker&rsquo;s Guide to the Galaxy, where a computer works out that the answer to
          life, the universe and everything is 42. Then nobody can say what the question was.
        </p>

        <ol className="mt-16 grid gap-8 md:mt-24 md:grid-cols-3">
          {admission.map((item, i) => (
            <li key={item.title} className="border-t border-white/20 pt-5">
              <h3 className="text-xl font-semibold tracking-[-0.02em]">
                {i + 1}. {item.title}
              </h3>
              <p className="mt-2 text-soft">{item.body}</p>
            </li>
          ))}
        </ol>

        <a
          href={links.directory}
          target="_blank"
          rel="noreferrer"
          className="mt-14 inline-flex h-14 items-center rounded-md bg-teal px-7 font-medium text-ink transition-colors hover:bg-paper"
        >
          Choose a campus and apply
        </a>

        <footer className="mt-28 grid gap-8 border-t border-line py-12 text-sm text-soft md:mt-40 md:grid-cols-12">
          <p className="max-w-[44ch] md:col-span-5">
            An independent tribute, not an official 42 website. Figures come from the pages listed here and were
            checked in December 2026.
          </p>
          <ul className="gap-x-8 md:col-span-6 md:col-start-7 md:columns-2">
            {Object.values(sources).map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block py-1 underline decoration-white/20 underline-offset-4 hover:text-paper hover:decoration-teal"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  );
}
