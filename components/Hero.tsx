"use client";

import { useRef, useState } from "react";
import { hero, ui } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { chance } from "@/lib/mural";
import CopyEmail from "./CopyEmail";
import Mural, { type MuralHandle } from "./Mural";

const Hero = ({ lang }: { lang: Lang }) => {
  const mural = useRef<MuralHandle>(null);
  const [composition, setComposition] = useState(chance.name);
  const lines = hero.title[lang];

  return (
    <section className="mural-frame" aria-label={ui.intro[lang]}>
      <div className="hero">
        <div className="hero-text flex flex-col justify-between gap-10 bg-night px-(--gutter) pt-10 pb-8 lg:gap-6 lg:pt-[min(3.5rem,6svh)] lg:pb-[min(2.5rem,4svh)]">
          <h1 className="hero-title">
            {lines.map((line, i) => (
              <span
                key={line}
                className="rise"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span>
                  {line}
                  {i < lines.length - 1 ? " " : ""}
                </span>
              </span>
            ))}
          </h1>

          <div className="fade flex flex-col gap-7">
            <p className="max-w-[38rem] text-lg leading-snug text-moon/90 lg:text-xl">
              {hero.text[lang]}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="btn bg-cobalt text-moon hover:bg-sky hover:text-night"
              >
                {ui.seeProjects[lang]}
              </a>
              <CopyEmail lang={lang} className="btn bg-slate hover:bg-cobalt-deep" />
              <button
                type="button"
                onClick={() => mural.current?.recompose()}
                className="btn group -ml-3 px-3 lg:ml-auto"
              >
                <svg
                  viewBox="0 0 20 20"
                  className="size-5 transition-transform duration-500 ease-tile group-hover:rotate-90"
                  aria-hidden="true"
                >
                  <path d="M0 0h20v20H0z" className="fill-cobalt" />
                  <path d="M0 0h20A20 20 0 0 1 0 20z" className="fill-ipe" />
                </svg>
                <span>
                  {ui.recompose[lang]}
                  <span className="sr-only" aria-live="polite">
                    . {ui.composition[lang]}: {composition[lang]}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
        <Mural
          ref={mural}
          seed={3100}
          className="hero-mural"
          onCompose={setComposition}
        />
      </div>
    </section>
  );
};

export default Hero;
