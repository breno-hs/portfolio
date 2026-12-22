import type { Lang } from "./i18n";

/** [ano, mês], com mês de 1 a 12. */
export type YearMonth = [year: number, month: number];

const MONTHS: Record<Lang, string[]> = {
  pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

const WORDS = {
  pt: { now: "hoje", and: "e", year: ["ano", "anos"], month: ["mês", "meses"] },
  en: { now: "present", and: "and", year: ["year", "years"], month: ["month", "months"] },
};

export const monthIndex = ([year, month]: YearMonth) => year * 12 + month - 1;

const formatMonth = ([year, month]: YearMonth, lang: Lang) =>
  `${MONTHS[lang][month - 1]} ${year}`;

export const formatPeriod = (start: YearMonth, end: YearMonth | null, lang: Lang) =>
  `${formatMonth(start, lang)} – ${end ? formatMonth(end, lang) : WORDS[lang].now}`;

/** Conta o mês inicial e o final, como o LinkedIn. */
export function formatDuration(start: YearMonth, end: YearMonth, lang: Lang) {
  const { and, year, month } = WORDS[lang];
  const total = monthIndex(end) - monthIndex(start) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} ${year[years === 1 ? 0 : 1]}`);
  if (months) parts.push(`${months} ${month[months === 1 ? 0 : 1]}`);
  return parts.join(` ${and} `);
}

export function currentMonth(): YearMonth {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1];
}
