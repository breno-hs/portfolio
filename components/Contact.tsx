import { site, ui } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import CopyEmail from "./CopyEmail";
import ExternalLink from "./ExternalLink";
import Mural from "./Mural";

const quiet = "btn bg-slate hover:bg-cobalt-deep";

const Contact = ({ lang }: { lang: Lang }) => (
  <section id="contact">
    <div className="shell pt-20 pb-16 lg:pt-32 lg:pb-28">
      <h2 className="display">{ui.contact[lang]}</h2>
      <p className="mt-6 max-w-[44ch] text-lg leading-snug text-moon/90 lg:mt-8 lg:text-xl">
        {ui.contactText[lang]}
      </p>
      <a
        href={`mailto:${site.email}`}
        className="link-line mt-12 inline-block text-[clamp(1.5rem,5vw,4.5rem)] leading-tight font-medium tracking-[-0.035em] text-sky lg:mt-20"
      >
        {site.email}
      </a>
      <div className="mt-10 flex flex-wrap gap-3">
        <CopyEmail
          lang={lang}
          className="btn bg-cobalt text-moon hover:bg-sky hover:text-night"
        />
        <ExternalLink lang={lang} href={site.linkedin} className={quiet}>
          LinkedIn
        </ExternalLink>
        <ExternalLink lang={lang} href={site.github} className={quiet}>
          GitHub
        </ExternalLink>
      </div>
    </div>

    <div className="mural-frame">
      <Mural seed={12} start={1} className="closing-mural" />
    </div>

    <footer className="shell flex flex-wrap justify-between gap-x-12 gap-y-3 py-8 text-moon/75">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
      <p className="max-w-[62ch]">{ui.muralNote[lang]}</p>
    </footer>
  </section>
);

export default Contact;
