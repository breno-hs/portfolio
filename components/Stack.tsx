import { layers } from "@/data";
import { ui } from "@/data/site";
import type { Lang } from "@/lib/i18n";

// Cada camada desce um tom: da interface, mais clara, à infraestrutura.
const depth = [
  "bg-cobalt",
  "bg-cobalt-deep",
  "bg-cobalt-night",
  "bg-dusk",
];

const Stack = ({ lang }: { lang: Lang }) => (
  <section id="skills">
    <div className="shell pt-10 pb-12 lg:pt-16 lg:pb-20">
      <h2 className="display">{ui.skills[lang]}</h2>
    </div>
    {layers.map(({ title, text, tools }, i) => (
      <div key={title.pt} className={depth[i]}>
        <div className="shell grid gap-x-8 gap-y-5 py-10 lg:grid-cols-12 lg:py-16">
          <h3 className="text-4xl leading-none font-medium tracking-[-0.04em] lg:col-span-4 lg:text-6xl">
            {title[lang]}
          </h3>
          <p className="max-w-[34ch] text-lg leading-snug lg:col-span-3 lg:pt-2">
            {text[lang]}
          </p>
          <ul className="flex flex-wrap content-start gap-x-6 gap-y-1 text-xl font-medium tracking-[-0.015em] lg:col-span-5 lg:pt-1.5 lg:text-2xl">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    ))}
  </section>
);

export default Stack;
