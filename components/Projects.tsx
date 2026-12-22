import Image from "next/image";
import { moreProjects, projects, type Project } from "@/data";
import { site, ui } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import ExternalLink from "./ExternalLink";

const tones: Record<Project["tone"], { panel: string; wedge: string }> = {
  dusk: { panel: "bg-dusk", wedge: "fill-cobalt" },
  cobalt: { panel: "bg-cobalt-deep", wedge: "fill-sky" },
  slate: { panel: "bg-slate", wedge: "fill-ipe" },
  night: { panel: "bg-cobalt-night", wedge: "fill-cobalt" },
};

const button = "btn bg-moon text-night hover:bg-sky";

const Projects = ({ lang }: { lang: Lang }) => (
  <section id="projects" className="shell py-20 lg:py-32">
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
      <h2 className="display">{ui.projects[lang]}</h2>
      <p className="max-w-[34ch] text-lg leading-snug lg:text-xl">
        {ui.projectsIntro[lang]}{" "}
        <ExternalLink
          lang={lang}
          href={site.github}
          className="link-line font-medium"
        >
          GitHub
        </ExternalLink>
        .
      </p>
    </div>

    <div className="mt-12 space-y-6 lg:mt-20">
      {projects.map((project, i) => {
        const tone = tones[project.tone];
        return (
          <article
            key={project.id}
            className={`project relative grid overflow-clip lg:min-h-[min(38rem,74svh)] lg:grid-cols-12 ${tone.panel}`}
            style={{ "--i": i } as React.CSSProperties}
          >
            <div className="relative z-10 flex flex-col justify-between gap-10 p-6 sm:p-10 lg:col-span-5">
              <div>
                <h3 className="text-4xl leading-none font-medium tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                  {project.title}
                </h3>
                <p className="mt-6 max-w-[40ch] text-lg leading-snug">
                  {project.description[lang]}
                </p>
              </div>
              <div>
                <p className="max-w-[40ch] leading-relaxed">
                  {project.tools.join(", ")}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {project.demo && (
                    <ExternalLink
                      lang={lang}
                      href={project.demo}
                      className={button}
                    >
                      {ui.openSite[lang]}
                      <span className="sr-only">: {project.title}</span>
                    </ExternalLink>
                  )}
                  <ExternalLink
                    lang={lang}
                    href={project.code}
                    className={project.demo ? "link-line font-medium" : button}
                  >
                    {ui.seeCode[lang]}
                    <span className="sr-only">: {project.title}</span>
                  </ExternalLink>
                </div>
              </div>
            </div>

            <div className="relative flex items-end pl-6 sm:pl-10 lg:col-span-7 lg:pl-0">
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className={`absolute right-0 bottom-0 h-[118%] w-auto lg:h-full ${tone.wedge}`}
              >
                <path d="M100 0v100H0A100 100 0 0 1 100 0z" />
              </svg>
              <Image
                src={project.image}
                alt={project.alt[lang]}
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 58vw, 92vw"
                className="shot relative h-auto w-full"
              />
            </div>
          </article>
        );
      })}
    </div>

    <div className="relative mt-20 bg-night lg:mt-32">
      <h3 className="text-3xl font-medium tracking-[-0.03em] lg:text-4xl">
        {ui.moreOnGithub[lang]}
      </h3>
      <ul className="mt-8 border-b border-moon/25">
        {moreProjects.map(({ title, description, tools, code, demo }) => (
          <li
            key={title}
            className="grid gap-x-8 gap-y-3 border-t border-moon/25 py-6 lg:grid-cols-12 lg:items-baseline"
          >
            <h4 className="text-2xl font-medium tracking-[-0.02em] lg:col-span-3">
              {title}
            </h4>
            <div className="lg:col-span-6">
              <p className="max-w-[56ch] text-lg leading-snug">
                {description[lang]}
              </p>
              <p className="mt-1.5 text-moon/75">{tools}</p>
            </div>
            <div className="flex gap-6 font-medium text-sky lg:col-span-3 lg:justify-end">
              {demo && (
                <ExternalLink lang={lang} href={demo} className="link-line">
                  {ui.site[lang]}
                  <span className="sr-only">: {title}</span>
                </ExternalLink>
              )}
              <ExternalLink lang={lang} href={code} className="link-line">
                {ui.code[lang]}
                <span className="sr-only">: {title}</span>
              </ExternalLink>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
