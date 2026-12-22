import { about } from "@/data";
import { ui } from "@/data/site";
import type { Lang } from "@/lib/i18n";

const About = ({ lang }: { lang: Lang }) => {
  const words = about.statement[lang].split(" ");

  return (
    <section
      id="about"
      aria-label={ui.about[lang]}
      className="shell py-24 lg:py-40"
    >
      <p className="statement max-w-[26ch] text-[clamp(1.9rem,4.4vw,4.25rem)] leading-[1.06] font-medium tracking-[-0.035em]">
        {words.map((word, i) => (
          <span
            key={i}
            className="word"
            style={{ "--p": i / words.length } as React.CSSProperties}
          >
            {word}{" "}
          </span>
        ))}
      </p>

      <dl className="mt-16 grid gap-x-8 gap-y-8 sm:grid-cols-3 lg:mt-28">
        {about.facts.map(({ label, value, detail }) => (
          <div key={label.pt} className="border-t border-moon/25 pt-4">
            <dt className="text-moon/75">{label[lang]}</dt>
            <dd className="mt-3 text-xl leading-tight font-medium lg:text-2xl">
              {value[lang]}
              <span className="mt-1 block text-base font-normal text-moon/75">
                {detail[lang]}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default About;
