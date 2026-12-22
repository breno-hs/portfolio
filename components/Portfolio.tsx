import { role, site, ui } from "@/data/site";
import { paths, type Lang } from "@/lib/i18n";
import About from "./About";
import Contact from "./Contact";
import Experience from "./Experience";
import Header from "./Header";
import Hero from "./Hero";
import Projects from "./Projects";
import Stack from "./Stack";

const Portfolio = ({ lang }: { lang: Lang }) => {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: role[lang],
    url: new URL(paths[lang], site.url).href,
    sameAs: [site.linkedin, site.github],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade de Brasília" },
    worksFor: { "@type": "Organization", name: "V2Tec Soluções" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Brasília",
      addressCountry: "BR",
    },
  };

  return (
    <>
      <a
        href="#content"
        className="fixed top-2 left-2 z-50 -translate-y-20 bg-moon px-4 py-3 text-night focus:translate-y-0"
      >
        {ui.skip[lang]}
      </a>
      <Header lang={lang} />
      <main id="content">
        <Hero lang={lang} />
        <About lang={lang} />
        <Experience lang={lang} />
        <Projects lang={lang} />
        <Stack lang={lang} />
        <Contact lang={lang} />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
    </>
  );
};

export default Portfolio;
