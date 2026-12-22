import { education, freelance, jobs } from "@/data";
import { ui } from "@/data/site";
import type { Lang, Text } from "@/lib/i18n";
import { formatPeriod, monthIndex, type YearMonth } from "@/lib/time";

type Bar = {
  id: string;
  company: Text | string;
  short: string;
  start: YearMonth;
  end: YearMonth | null;
};

const FIRST_YEAR = 2020;

/** Linha do tempo em escala: cada mês ocupa a mesma largura. */
const TimelineChart = ({ today, lang }: { today: YearMonth; lang: Lang }) => {
  const origin = monthIndex([FIRST_YEAR, 1]);
  const total = monthIndex([today[0] + 1, 1]) - origin;
  const at = (month: number) => (month - origin) / total;
  const years = Array.from(
    { length: today[0] - FIRST_YEAR + 1 },
    (_, i) => FIRST_YEAR + i,
  );

  const lanes: { name: Text; bars: Bar[]; tone: string }[] = [
    { name: ui.work, bars: jobs, tone: "bg-sky text-night hover:bg-moon" },
    {
      name: ui.sideWork,
      bars: freelance,
      tone: "bg-cobalt text-moon hover:bg-cobalt-deep",
    },
    {
      name: ui.education,
      bars: education,
      tone: "bg-moon text-night hover:bg-sky",
    },
  ];

  return (
    <div className="chart relative pt-10">
      <div aria-hidden="true" className="absolute inset-0">
        {years.map((year, i) => (
          <div
            key={year}
            className="chart-year absolute inset-y-0 border-l border-moon/20 pl-2 text-sm tabular-nums sm:text-base"
            style={{ "--from": i / years.length } as React.CSSProperties}
          >
            <span className="sm:hidden">’{String(year).slice(2)}</span>
            <span className="hidden sm:inline">{year}</span>
          </div>
        ))}
      </div>

      <div className="relative space-y-6 pb-6">
        {lanes.map(({ name, bars, tone }) => (
          <div key={name.pt}>
            <h3 className="mb-2 pl-2 text-sm text-moon/80">{name[lang]}</h3>
            <ul className="relative h-(--row)">
              {bars.map(({ id, company, short, start, end }) => {
                const label = typeof company === "string" ? company : company[lang];
                const from = at(monthIndex(start));
                const span = at(monthIndex(end ?? today) + 1) - from;
                // Barras curtas demais levam o nome ao lado, não dentro.
                const outside = span < 0.09;
                const tight = span < 0.15;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-label={`${label}, ${formatPeriod(start, end, lang)}`}
                      className={`chart-bar absolute inset-y-0 flex items-center transition-colors ${end ? tone : "bg-ipe text-night hover:bg-moon"}`}
                      style={
                        { "--from": from, "--span": span } as React.CSSProperties
                      }
                    >
                      {!outside && (
                        <span
                          className={`truncate px-1 text-sm min-[22rem]:px-2 font-medium sm:px-3 sm:text-base lg:text-lg ${tight ? "hidden lg:block" : ""}`}
                        >
                          <span className="lg:hidden">{short}</span>
                          <span className="hidden lg:inline">{label}</span>
                        </span>
                      )}
                    </a>
                    {tight && (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-0 flex items-center pl-2 text-sm font-medium sm:pl-3 sm:text-base lg:text-lg ${outside ? "" : "lg:hidden"}`}
                        style={{ left: `${(from + span) * 100}%` }}
                      >
                        <span className="lg:hidden">{short}</span>
                        <span className="hidden lg:inline">{label}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimelineChart;
