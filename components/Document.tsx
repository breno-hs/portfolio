import { Host_Grotesk } from "next/font/google";
import { htmlLang, type Lang } from "@/lib/i18n";
import "@/app/globals.css";

const host = Host_Grotesk({
  variable: "--font-host",
  subsets: ["latin"],
  display: "swap",
});

/** Casca comum aos dois idiomas; cada um é um layout raiz, com seu próprio `lang`. */
const Document = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
  <html
    lang={htmlLang[lang]}
    className={host.variable}
    data-scroll-behavior="smooth"
  >
    <body className="antialiased">{children}</body>
  </html>
);

export default Document;
