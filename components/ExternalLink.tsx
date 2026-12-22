import { ui } from "@/data/site";
import type { Lang } from "@/lib/i18n";

type Props = Omit<React.ComponentProps<"a">, "target" | "rel" | "lang"> & {
  lang: Lang;
};

/** Link para outro site: abre em nova aba e avisa quem usa leitor de tela. */
const ExternalLink = ({ lang, children, ...props }: Props) => (
  <a {...props} target="_blank" rel="noreferrer">
    {children}
    <span className="sr-only"> ({ui.newTab[lang]})</span>
  </a>
);

export default ExternalLink;
