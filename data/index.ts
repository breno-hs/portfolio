import type { Text } from "@/lib/i18n";
import type { YearMonth } from "@/lib/time";

export const about: {
  statement: Text;
  facts: { label: Text; value: Text; detail: Text }[];
} = {
  statement: {
    pt: "Gosto de entender sistemas de ponta a ponta. Construo interfaces acessíveis, serviços de backend, bancos de dados e as integrações que ligam tudo isso, hoje em soluções para órgãos públicos.",
    en: "I like to understand systems end to end. I build accessible interfaces, backend services, databases and the integrations that tie them together, today in solutions for public institutions.",
  },
  facts: [
    {
      label: { pt: "Hoje", en: "Today" },
      value: { pt: "V2Tec Soluções", en: "V2Tec Soluções" },
      detail: {
        pt: "Projetos para a NOVACAP e o MPF",
        en: "Projects for NOVACAP and MPF",
      },
    },
    {
      label: { pt: "Formação", en: "Education" },
      value: { pt: "Engenharia de Software", en: "Software Engineering" },
      detail: {
        pt: "Universidade de Brasília, 2025",
        en: "University of Brasília, 2025",
      },
    },
    {
      label: { pt: "Base", en: "Based in" },
      value: { pt: "Brasília, DF", en: "Brasília, Brazil" },
      detail: { pt: "Em modelo híbrido", en: "Working hybrid" },
    },
  ],
};

export type Workstream = {
  /** Cliente atendido, quando o cargo tem mais de um. */
  client?: Text;
  text?: Text;
  highlights?: { title: Text; text: Text }[];
};

export type Job = {
  id: string;
  company: string;
  /** Nome curto, para a barra da linha do tempo. */
  short: string;
  role: Text;
  start: YearMonth;
  /** null = cargo atual. */
  end: YearMonth | null;
  context: Text;
  summary: Text;
  streams: Workstream[];
  tools: string[];
};

export const jobs: Job[] = [
  {
    id: "v2tec",
    company: "V2Tec Soluções",
    short: "V2Tec",
    role: { pt: "Desenvolvedor de Software", en: "Software Developer" },
    start: [2025, 10],
    end: null,
    context: {
      pt: "Tempo integral, híbrido em Brasília",
      en: "Full-time, hybrid in Brasília",
    },
    summary: {
      pt: "Desenvolvo e evoluo soluções web para órgãos públicos, do frontend ao banco de dados. Atendo a NOVACAP e, mais recentemente, também o Ministério Público Federal.",
      en: "I build and evolve web solutions for public institutions, from the frontend to the database. I work with NOVACAP and, more recently, also with the Federal Prosecution Service.",
    },
    streams: [
      {
        client: { pt: "NOVACAP", en: "NOVACAP, public works in Brasília" },
        text: {
          pt: "Novas funcionalidades, integrações entre sistemas e manutenção do frontend e do backend.",
          en: "New features, system integrations and maintenance of both frontend and backend.",
        },
        highlights: [
          {
            title: { pt: "Interfaces", en: "Interfaces" },
            text: {
              pt: "Componentes responsivos e reutilizáveis em Next.js, React, TypeScript e Material UI, com abordagem mobile first.",
              en: "Responsive, reusable components in Next.js, React, TypeScript and Material UI, built mobile first.",
            },
          },
          {
            title: { pt: "Formulários e dados", en: "Forms and data" },
            text: {
              pt: "Formulários complexos com React Hook Form, Formik e Yup, e estado assíncrono com TanStack Query.",
              en: "Complex forms with React Hook Form, Formik and Yup, and async state with TanStack Query.",
            },
          },
          {
            title: { pt: "APIs e integrações", en: "APIs and integrations" },
            text: {
              pt: "APIs REST em Python e FastAPI, com princípios SOLID, e serviços internos que conectam sistemas.",
              en: "REST APIs in Python and FastAPI, following SOLID principles, and internal services that connect systems.",
            },
          },
          {
            title: { pt: "Banco de dados", en: "Database" },
            text: {
              pt: "Schemas, migrações e regras de negócio em PostgreSQL.",
              en: "Schemas, migrations and business rules in PostgreSQL.",
            },
          },
          {
            title: { pt: "Acessibilidade", en: "Accessibility" },
            text: {
              pt: "Navegação por teclado, gestão de foco, semântica e contraste segundo as diretrizes WCAG.",
              en: "Keyboard navigation, focus management, semantics and contrast following WCAG guidelines.",
            },
          },
          {
            title: { pt: "Portais", en: "Portals" },
            text: {
              pt: "Portais em Plone (Volto), com customização do frontend e integração com o backend.",
              en: "Portals in Plone (Volto), with frontend customization and backend integration.",
            },
          },
        ],
      },
      {
        client: {
          pt: "Ministério Público Federal (MPF)",
          en: "Federal Prosecution Service (MPF)",
        },
        text: {
          pt: "Atuo na migração do Portal da Transparência para uma versão atual do Plone, com Python e PostgreSQL. O projeto está em andamento.",
          en: "I’m working on the migration of the transparency portal to a current version of Plone, with Python and PostgreSQL. The project is in progress.",
        },
      },
    ],
    tools: ["Docker", "CI/CD", "Azure DevOps", "Git"],
  },
  {
    id: "antaq",
    company: "ANTAQ",
    short: "ANTAQ",
    role: { pt: "Estagiário de Desenvolvimento", en: "Software Development Intern" },
    start: [2023, 9],
    end: [2025, 8],
    context: {
      pt: "Agência Nacional de Transportes Aquaviários, remoto",
      en: "Brazil’s National Waterway Transport Agency, remote",
    },
    summary: {
      pt: "Desenvolvi e mantive sistemas internos, automatizei processos e participei da evolução das aplicações web usadas pela agência.",
      en: "I built and maintained internal systems, automated processes and helped evolve the web applications used by the agency.",
    },
    streams: [
      {
        highlights: [
          {
            title: { pt: "Cadastro de nomenclaturas", en: "Naming registry" },
            text: {
              pt: "Sistema completo em Next.js, TypeScript, Prisma e PostgreSQL, com perfis de acesso, busca, filtros e regras contra duplicidade.",
              en: "A complete system in Next.js, TypeScript, Prisma and PostgreSQL, with access roles, search, filters and rules against duplicates.",
            },
          },
          {
            title: { pt: "Gerador de XML", en: "XML generator" },
            text: {
              pt: "Automação em Excel e VBA que gera, no padrão exigido, os arquivos com informações de atracação enviados à agência.",
              en: "Excel and VBA automation that produces, in the required format, the ship berthing files sent to the agency.",
            },
          },
          {
            title: {
              pt: "Pesquisa de Equidade de Gênero 2024",
              en: "2024 Gender Equity Survey",
            },
            text: {
              pt: "Formulário institucional do Figma ao PHP, e apoio ao painel de resultados em Qlik Sense.",
              en: "Institutional form taken from Figma to PHP, plus support on the results dashboard in Qlik Sense.",
            },
          },
          {
            title: { pt: "Documentação de sistema", en: "System documentation" },
            text: {
              pt: "Modelagem de dados, casos de uso e propostas de melhoria com protótipos para um dos principais sistemas da agência.",
              en: "Data modeling, use cases and prototyped improvement proposals for one of the agency’s main systems.",
            },
          },
          {
            title: { pt: "Estatístico Aquaviário", en: "Waterway statistics portal" },
            text: {
              pt: "Manutenção e melhorias no portal, em HTML, CSS e JavaScript.",
              en: "Maintenance and improvements in HTML, CSS and JavaScript.",
            },
          },
        ],
      },
    ],
    tools: ["React", "Node.js", "Material UI", "Figma", "MkDocs"],
  },
];

export type Milestone = {
  id: string;
  company: Text;
  short: string;
  role: Text;
  start: YearMonth;
  end: YearMonth;
  text: Text;
};

export const freelance: Milestone[] = [
  {
    id: "talento",
    company: { pt: "Talento Veículos", en: "Talento Veículos" },
    short: "Talento",
    role: { pt: "Desenvolvedor freelancer", en: "Freelance developer" },
    start: [2024, 9],
    end: [2024, 12],
    text: {
      pt: "Frontend do site em HTML, CSS e JavaScript a partir dos protótipos em Figma, com animações. A versão responsiva foi projetada e construída por mim.",
      en: "Website frontend in HTML, CSS and JavaScript from Figma prototypes, with animations. I designed and built the responsive version.",
    },
  },
  {
    id: "orcestra",
    company: { pt: "Orc’estra", en: "Orc’estra" },
    short: "Orc’estra",
    role: { pt: "Equipe de Projetos", en: "Projects team" },
    start: [2022, 2],
    end: [2022, 12],
    text: {
      pt: "Empresa júnior de gamificação. Vivenciei o ciclo completo de um projeto: requisitos, testes, Scrum e Kanban.",
      en: "Student-run gamification company. I went through the full project cycle: requirements, testing, Scrum and Kanban.",
    },
  },
];

export const education: Milestone[] = [
  {
    id: "unb",
    company: { pt: "Universidade de Brasília", en: "University of Brasília" },
    short: "UnB",
    role: {
      pt: "Bacharelado em Engenharia de Software",
      en: "Bachelor’s degree in Software Engineering",
    },
    start: [2020, 7],
    end: [2025, 6],
    text: {
      pt: "Graduação concluída em 2025, em paralelo com o estágio na ANTAQ e os primeiros projetos.",
      en: "Graduated in 2025, while interning at ANTAQ and working on my first projects.",
    },
  },
];

export type Project = {
  id: string;
  title: string;
  description: Text;
  image: string;
  alt: Text;
  tools: string[];
  code: string;
  demo?: string;
  tone: "dusk" | "cobalt" | "slate" | "night";
};

export const projects: Project[] = [
  {
    id: "yc-directory",
    title: "YC Directory",
    description: {
      pt: "Diretório de startups em que qualquer pessoa publica sua ideia, busca outras e acompanha as visualizações. Login com GitHub e conteúdo no Sanity.",
      en: "A startup directory where anyone can publish an idea, search for others and follow the views. GitHub login, with content in Sanity.",
    },
    image: "/projects/yc-directory.webp",
    alt: {
      pt: "Página inicial do YC Directory, com o título “Pitch your startup” e um campo de busca sobre fundo rosa",
      en: "YC Directory home page, with the title “Pitch your startup” and a search field on a pink background",
    },
    tools: ["Next.js", "TypeScript", "Sanity", "NextAuth", "Tailwind CSS"],
    code: "https://github.com/breno-hs/yc_directory",
    demo: "https://yc-directory-beige.vercel.app/",
    tone: "dusk",
  },
  {
    id: "devevent",
    title: "DevEvent",
    description: {
      pt: "Hub de hackathons, meetups e conferências para desenvolvedores, com páginas de evento, reserva de vaga e API própria.",
      en: "A hub of hackathons, meetups and conferences for developers, with event pages, bookings and its own API.",
    },
    image: "/projects/devevent.webp",
    alt: {
      pt: "Página inicial do DevEvent, com o título “The hub for every dev event you can’t miss” sobre fundo verde-escuro",
      en: "DevEvent home page, with the title “The hub for every dev event you can’t miss” on a dark green background",
    },
    tools: ["Next.js", "TypeScript", "MongoDB", "Cloudinary", "PostHog"],
    code: "https://github.com/breno-hs/DevEvent",
    demo: "https://dev-event-plum.vercel.app",
    tone: "cobalt",
  },
  {
    id: "bikcraft",
    title: "Bikcraft",
    description: {
      pt: "Site de uma loja de bicicletas elétricas sob medida, com catálogo, seguros e orçamento. Construído sem framework.",
      en: "Website for a custom electric bike shop, with catalog, insurance and quotes. Built without a framework.",
    },
    image: "/projects/bikcraft.webp",
    alt: {
      pt: "Página inicial da Bikcraft, com o título “Bicicletas feitas sob medida” ao lado da foto de uma bicicleta preta",
      en: "Bikcraft home page, with the title “Bicicletas feitas sob medida” next to a photo of a black bicycle",
    },
    tools: ["HTML", "CSS", "JavaScript"],
    code: "https://github.com/breno-hs/bikcraft",
    demo: "https://breno-hs.github.io/bikcraft/",
    tone: "slate",
  },
  {
    id: "dogs",
    title: "Dogs",
    description: {
      pt: "Rede social para cachorros: cadastro, feed de fotos, comentários e estatísticas de acesso para cada tutor.",
      en: "A social network for dogs: sign-up, photo feed, comments and view statistics for each owner.",
    },
    image: "/projects/dogs.webp",
    alt: {
      pt: "Tela de login do Dogs, com a foto de um pug usando gorro amarelo",
      en: "Dogs login screen, with a photo of a pug wearing a yellow beanie",
    },
    tools: ["Next.js", "TypeScript", "CSS Modules", "Victory"],
    code: "https://github.com/breno-hs/dogsNext",
    tone: "night",
  },
];

export const moreProjects: {
  title: string;
  description: Text;
  tools: string;
  code: string;
  demo?: string;
}[] = [
  {
    title: "Signalist",
    description: {
      pt: "Acompanhamento de ações com lista pessoal e e-mails de notícias resumidas por IA.",
      en: "Stock tracking with a personal watchlist and emails with AI-summarized news.",
    },
    tools: "Next.js, MongoDB, Better Auth, Inngest, Gemini",
    code: "https://github.com/breno-hs/stocks",
    demo: "https://stocks-zeta-kohl.vercel.app",
  },
  {
    title: "NLW Agents",
    description: {
      pt: "API de salas e perguntas com validação de ponta a ponta e banco preparado para busca vetorial.",
      en: "Rooms and questions API with end-to-end validation and a database ready for vector search.",
    },
    tools: "Node.js, Fastify, Drizzle, PostgreSQL, pgvector",
    code: "https://github.com/breno-hs/NLW-Agents-Back",
  },
  {
    title: "Animais Fantásticos",
    description: {
      pt: "Slides, modal, abas e animações de scroll escritos do zero, sem bibliotecas.",
      en: "Slides, modal, tabs and scroll animations written from scratch, with no libraries.",
    },
    tools: "HTML, CSS, JavaScript",
    code: "https://github.com/breno-hs/Animais_Fantasticos",
    demo: "https://breno-hs.github.io/Animais_Fantasticos/",
  },
];

export const layers: { title: Text; text: Text; tools: string[] }[] = [
  {
    title: { pt: "Interface", en: "Interface" },
    text: {
      pt: "Componentes reutilizáveis, mobile first e acessíveis segundo a WCAG.",
      en: "Reusable, mobile first components, accessible to WCAG guidelines.",
    },
    tools: [
      "React",
      "Next.js",
      "TypeScript",
      "Material UI",
      "Tailwind CSS",
      "TanStack Query",
      "React Hook Form",
      "Figma",
    ],
  },
  {
    title: { pt: "Serviços", en: "Services" },
    text: {
      pt: "APIs REST e integrações entre sistemas, com princípios SOLID.",
      en: "REST APIs and system integrations, following SOLID principles.",
    },
    tools: ["Python", "FastAPI", "Node.js", "Plone", "PHP"],
  },
  {
    title: { pt: "Dados", en: "Data" },
    text: {
      pt: "Modelagem, migrações e regras de negócio. Em IA, projetos com RAG.",
      en: "Modeling, migrations and business rules. In AI, projects with RAG.",
    },
    tools: ["PostgreSQL", "SQL", "Prisma", "RAG"],
  },
  {
    title: { pt: "Entrega", en: "Delivery" },
    text: {
      pt: "Ambientes em contêiner, pipelines e trabalho em times ágeis.",
      en: "Containerized environments, pipelines and work in agile teams.",
    },
    tools: ["Docker", "CI/CD", "Azure DevOps", "Git", "Scrum", "Kanban"],
  },
];
