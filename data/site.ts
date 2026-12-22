import type { Text } from "@/lib/i18n";

export const site = {
  name: "Breno Souza",
  url: "https://brenohs-portfolio.vercel.app",
  email: "dev.brenohs@gmail.com",
  linkedin: "https://www.linkedin.com/in/brenohs/",
  github: "https://github.com/breno-hs",
};

export const role: Text = {
  pt: "Engenheiro de Software",
  en: "Software Engineer",
};

export const description: Text = {
  pt: "Engenheiro de software full stack em Brasília. Interfaces em React e Next.js, APIs em Python e FastAPI, bancos em PostgreSQL.",
  en: "Full stack software engineer in Brasília, Brazil. Interfaces in React and Next.js, APIs in Python and FastAPI, databases in PostgreSQL.",
};

export const navItems: { name: Text; link: string }[] = [
  { name: { pt: "Trajetória", en: "Experience" }, link: "#experience" },
  { name: { pt: "Projetos", en: "Projects" }, link: "#projects" },
  { name: { pt: "Competências", en: "Skills" }, link: "#skills" },
  { name: { pt: "Contato", en: "Contact" }, link: "#contact" },
];

/** Textos de interface: títulos de seção, botões e rótulos. */
export const ui = {
  skip: { pt: "Pular para o conteúdo", en: "Skip to content" },
  sections: { pt: "Seções", en: "Sections" },
  menu: { pt: "Menu", en: "Menu" },
  close: { pt: "Fechar", en: "Close" },
  /** Nome do outro idioma, escrito nele mesmo. */
  switchTo: { pt: "English", en: "Português" },
  intro: { pt: "Apresentação", en: "Introduction" },
  about: { pt: "Sobre", en: "About" },
  seeProjects: { pt: "Ver projetos", en: "See projects" },
  copyEmail: { pt: "Copiar e-mail", en: "Copy email" },
  emailCopied: { pt: "E-mail copiado", en: "Email copied" },
  recompose: { pt: "Recompor o mural", en: "Rearrange the mural" },
  composition: { pt: "Composição atual", en: "Current arrangement" },
  newTab: { pt: "abre em nova aba", en: "opens in a new tab" },
  experience: { pt: "Trajetória", en: "Experience" },
  work: { pt: "Trabalho", en: "Work" },
  sideWork: { pt: "Outros projetos", en: "Other projects" },
  education: { pt: "Formação", en: "Education" },
  alsoUsed: { pt: "Também no dia a dia", en: "Also part of the job" },
  projects: { pt: "Projetos", en: "Projects" },
  projectsIntro: {
    pt: "Projetos pessoais e de estudo, todos com código aberto no",
    en: "Personal and study projects, all open source on",
  },
  openSite: { pt: "Abrir o site", en: "Open the site" },
  seeCode: { pt: "Ver o código", en: "See the code" },
  site: { pt: "Site", en: "Site" },
  code: { pt: "Código", en: "Code" },
  moreOnGithub: { pt: "Também no GitHub", en: "Also on GitHub" },
  skills: { pt: "Competências", en: "Skills" },
  contact: { pt: "Vamos conversar", en: "Let’s talk" },
  contactText: {
    pt: "Escreva sobre uma vaga, um projeto ou uma dúvida técnica.",
    en: "Write to me about a role, a project or a technical question.",
  },
  muralNote: {
    pt: "O mural é desenhado em código a partir de uma única peça, inspirado nos painéis modulares de Athos Bulcão em Brasília.",
    en: "The mural is drawn in code from a single tile, inspired by Athos Bulcão’s modular panels in Brasília.",
  },
} satisfies Record<string, Text>;

export const hero: { title: Record<"pt" | "en", string[]>; text: Text } = {
  title: {
    pt: ["Engenharia de", "software, da interface", "ao banco de dados"],
    en: ["Software", "engineering, from", "interface to database"],
  },
  text: {
    pt: "Sou Breno Souza, engenheiro de software em Brasília. Na V2Tec, desenvolvo sistemas web para a NOVACAP e trabalho na migração do Portal da Transparência do MPF.",
    en: "I’m Breno Souza, a software engineer in Brasília, Brazil. At V2Tec, I build web systems for NOVACAP and work on migrating the transparency portal of the Federal Prosecution Service.",
  },
};
