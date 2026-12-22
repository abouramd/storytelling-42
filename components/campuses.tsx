"use client";

import { useMemo, useState } from "react";
import { campuses, countries, regions, type Region } from "@/lib/data";

const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const fieldClass =
  "h-11 w-full rounded-md border border-white/15 bg-surface px-3 text-paper placeholder:text-soft hover:border-white/35";

export function Campuses() {
  const [region, setRegion] = useState<Region | null>(null);
  const [country, setCountry] = useState("");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = plain(query.trim());
    return campuses.filter(
      (c) =>
        (!region || c.region === region) &&
        (!country || c.country === country) &&
        (!q || plain(`${c.name} ${c.city} ${c.country}`).includes(q)),
    );
  }, [region, country, query]);

  function pickRegion(next: Region | null) {
    setRegion(next);
    if (next && country && !campuses.some((c) => c.region === next && c.country === country)) setCountry("");
  }

  const options = region
    ? countries.filter((name) => campuses.some((c) => c.country === name && c.region === region))
    : countries;

  return (
    <section id="campuses" className="shell py-28 md:py-44">
      <h2 className="title max-w-[14ch]">Find the light nearest you</h2>
      <p className="mt-6 max-w-[52ch] text-soft md:text-lg">
        {campuses.length} campuses from the network&rsquo;s own directory, oldest first. The Piscine and the Common
        Core are the same at every one.
      </p>

      <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Region" className="flex flex-wrap gap-2">
          {[null, ...regions].map((r) => {
            const count = r ? campuses.filter((c) => c.region === r).length : campuses.length;
            return (
              <button
                key={r ?? "all"}
                type="button"
                aria-pressed={region === r}
                onClick={() => pickRegion(r)}
                className={`h-11 rounded-md border px-4 text-sm transition-colors ${
                  region === r
                    ? "border-teal bg-teal font-medium text-ink"
                    : "border-white/15 text-soft hover:border-white/35 hover:text-paper"
                }`}
              >
                {r ?? "All"} <span className="tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-2 gap-2 lg:w-[26rem]">
          <select
            aria-label="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={fieldClass}
          >
            <option value="">Every country</option>
            {options.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <input
            type="search"
            aria-label="Search campuses"
            placeholder="Search a city"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <p role="status" className="sr-only">
        {visible.length} campuses shown
      </p>

      <ul className="mt-8 grid min-h-64 content-start gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => (
          <li key={c.id} className="border-b border-line">
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full items-start gap-4 py-4 transition-colors hover:text-teal"
            >
              <span className="w-10 shrink-0 pt-0.5 text-sm text-soft tabular-nums">
                {c.year ?? <span title="Opening year not confirmed">n/a</span>}
              </span>
              <span className="flex-1">
                <span className="block font-display text-lg leading-snug font-medium">{c.name}</span>
                <span className="block text-sm text-soft">
                  {c.city === c.country ? c.country : `${c.city}, ${c.country}`}
                </span>
                {c.note && <span className="mt-1 block text-xs text-soft">{c.note}</span>}
              </span>
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="mt-1.5 size-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal"
              >
                <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </li>
        ))}
        {visible.length === 0 && (
          <li className="col-span-full py-10 text-soft">
            No campus matches that.{" "}
            <button
              type="button"
              onClick={() => {
                setRegion(null);
                setCountry("");
                setQuery("");
              }}
              className="text-teal underline underline-offset-4"
            >
              Show all {campuses.length}
            </button>
          </li>
        )}
      </ul>
    </section>
  );
}
