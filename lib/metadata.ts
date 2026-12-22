import type { Metadata, Viewport } from "next";
import { description, role, site } from "@/data/site";
import { paths, type Lang } from "./i18n";

export function pageMetadata(lang: Lang): Metadata {
  const title = `${site.name}, ${role[lang]}`;
  return {
    metadataBase: new URL(site.url),
    title,
    description: description[lang],
    alternates: {
      canonical: paths[lang],
      languages: { "pt-BR": paths.pt, en: paths.en, "x-default": paths.pt },
    },
    openGraph: {
      title,
      description: description[lang],
      url: paths[lang],
      siteName: site.name,
      locale: lang === "pt" ? "pt_BR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: description[lang],
    },
  };
}

export const pageViewport: Viewport = { themeColor: "#090c18" };
