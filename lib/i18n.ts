export type Lang = "pt" | "en";

/** Todo texto visível existe nos dois idiomas, lado a lado. */
export type Text = Record<Lang, string>;

export const paths: Text = { pt: "/", en: "/en" };
export const htmlLang: Text = { pt: "pt-BR", en: "en" };
export const other: Record<Lang, Lang> = { pt: "en", en: "pt" };
