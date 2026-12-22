import { CountUp } from "@/components/count-up";
import { piscine2025, stats, wuri } from "@/lib/data";

const CHART = { width: 560, height: 260, left: 24, right: 536, top: 40, bottom: 210 };

const points = wuri.map(({ year, rank }) => ({
  year,
  rank,
  x: CHART.left + ((year - 2020) / 6) * (CHART.right - CHART.left),
  y: CHART.top + ((rank - 3) / 14) * (CHART.bottom - CHART.top),
}));

function RankChart() {
  return (
    <svg
      viewBox={`0 0 ${CHART.width} ${CHART.height}`}
      role="img"
      aria-label={`WURI rank by year: ${wuri.map((w) => `${w.year}, ${w.rank}`).join("; ")}`}
      className="w-full overflow-visible"
    >
      {points.slice(1).map((p, i) => (
        <line
          key={p.year}
          x1={points[i].x}
          y1={points[i].y}
          x2={p.x}
          y2={p.y}
          stroke="#00babc"
          strokeWidth="2"
          strokeDasharray={p.year - points[i].year > 1 ? "3 6" : undefined}
        />
      ))}
      {points.map((p) => (
        <g key={p.year}>
          <circle cx={p.x} cy={p.y} r="5" className="fill-teal" />
          <text x={p.x} y={p.y - 16} textAnchor="middle" className="fill-paper font-display text-[20px] font-semibold">
            {p.rank}
          </text>
          <text x={p.x} y={CHART.height - 8} textAnchor="middle" className="fill-soft text-[15px]">
            {p.year}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Numbers() {
  return (
    <section id="numbers" className="shell py-28 md:py-44">
      <div className="grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <h2 className="title max-w-[13ch]">Anyone can try. {piscine2025.passRate} in 100 got in.</h2>
          <p className="mt-6 max-w-[46ch] text-soft md:text-lg">
            In 2025, {piscine2025.candidates.toLocaleString("en-US")} people sat the Piscine across the network.
          </p>
          <div
            role="img"
            aria-label={`${piscine2025.passRate} of 100 dots are lit`}
            className="mt-10 grid max-w-[36rem] grid-cols-20 gap-2 md:gap-3"
          >
            {Array.from({ length: 100 }, (_, i) => (
              <span
                key={i}
                className={`aspect-square rounded-full ${i < piscine2025.passRate ? "bg-teal" : "bg-white/12"}`}
              />
            ))}
          </div>
        </div>

        <figure className="md:col-span-4 md:col-start-9 md:self-end">
          <figcaption className="mb-8">
            <h3 className="text-2xl font-semibold tracking-[-0.02em]">Third in the world, twice</h3>
            <p className="mt-2 text-soft">
              42&rsquo;s place in WURI, a ranking of innovative universities. No 2022 figure in our source.
            </p>
          </figcaption>
          <RankChart />
        </figure>
      </div>

      <dl className="mt-20 grid grid-cols-2 border-t border-line md:mt-32 md:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col-reverse justify-end border-line py-8 pr-4 md:py-10 ${
              i % 2 ? "border-l pl-5 md:pl-8" : i ? "md:border-l md:pl-8" : ""
            } ${i > 1 ? "border-t md:border-t-0" : ""}`}
          >
            <dt className="mt-3 text-sm text-soft md:text-base">{stat.label}</dt>
            <dd className="font-display text-[clamp(2.25rem,4.8vw,4.5rem)] leading-none font-bold tracking-[-0.04em]">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
