import { education, freelance, jobs, type Workstream } from "@/data";
import { ui } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { currentMonth, formatDuration, formatPeriod } from "@/lib/time";
import TimelineChart from "./TimelineChart";

const Stream = ({ stream, lang }: { stream: Workstream; lang: Lang }) => {
  const { client, text, highlights } = stream;
  // Sem cliente, os destaques ficam direto sob o cargo (h3).
  const Title = client ? "h5" : "h4";

  return (
    <div
      className={
        client ? "mt-14 border-t border-moon/25 pt-5 lg:mt-20" : "mt-10 lg:mt-14"
      }
    >
      {client && (
        <h4 className="text-2xl leading-tight font-medium tracking-[-0.02em] text-sky lg:text-3xl">
          {client[lang]}
        </h4>
      )}
      {text && (
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-moon/90">
          {text[lang]}
        </p>
      )}
      {highlights && (
        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:gap-y-10">
          {highlights.map(({ title, text }) => (
            <li key={title.pt} className="reveal">
              <Title className="text-lg font-semibold">{title[lang]}</Title>
              <p className="mt-1.5 max-w-[46ch] leading-relaxed text-moon/80">
                {text[lang]}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const Experience = ({ lang }: { lang: Lang }) => {
  const today = currentMonth();

  return (
    <section id="experience" className="bg-dusk">
      <div className="shell py-20 lg:py-32">
        <h2 className="display">{ui.experience[lang]}</h2>

        <div className="mt-12 lg:mt-20">
          <TimelineChart today={today} lang={lang} />
        </div>

        <div className="mt-20 lg:mt-32">
          {jobs.map((job) => (
            <article
              key={job.id}
              id={job.id}
              className="grid gap-x-8 gap-y-8 border-t border-moon/45 pt-6 pb-20 lg:grid-cols-12 lg:pb-28"
            >
              <header className="lg:col-span-4">
                <div className="lg:sticky lg:top-[calc(var(--header)+1.5rem)]">
                  <h3 className="text-4xl leading-none font-medium tracking-[-0.035em] lg:text-5xl">
                    {job.company}
                  </h3>
                  <p className="mt-4 text-xl leading-snug">{job.role[lang]}</p>
                  <p className="mt-6 text-moon/80">
                    {formatPeriod(job.start, job.end, lang)}
                    <br />
                    {formatDuration(job.start, job.end ?? today, lang)}
                  </p>
                  <p className="mt-4 max-w-[28ch] text-moon/80">
                    {job.context[lang]}
                  </p>
                </div>
              </header>

              <div className="lg:col-span-8">
                <p className="text-2xl leading-tight font-medium tracking-[-0.02em] lg:text-[2.1rem]">
                  {job.summary[lang]}
                </p>
                {job.streams.map((stream, i) => (
                  <Stream key={i} stream={stream} lang={lang} />
                ))}
                <p className="mt-12 leading-relaxed text-moon/80">
                  {ui.alsoUsed[lang]}: {job.tools.join(", ")}.
                </p>
              </div>
            </article>
          ))}

          <div className="grid gap-x-8 gap-y-14 border-t border-moon/45 pt-6 md:grid-cols-3">
            {[...freelance, ...education].map((item) => (
              <article key={item.id} id={item.id} className="reveal">
                <h3 className="text-2xl leading-tight font-medium tracking-[-0.02em]">
                  {item.company[lang]}
                </h3>
                <p className="mt-2 text-lg leading-snug">{item.role[lang]}</p>
                <p className="mt-3 text-moon/80">
                  {formatPeriod(item.start, item.end, lang)}
                </p>
                <p className="mt-4 max-w-[42ch] leading-relaxed text-moon/80">
                  {item.text[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
