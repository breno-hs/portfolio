"use client";

import { useEffect, useRef, useState } from "react";
import { navItems, site, ui } from "@/data/site";
import { htmlLang, other, paths, type Lang } from "@/lib/i18n";

const linkClass =
  "py-3 text-3xl font-medium tracking-tight transition-colors hover:text-sky aria-[current]:text-sky md:px-3 md:py-2 md:text-base md:tracking-normal";

const Header = ({ lang }: { lang: Lang }) => {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const next = other[lang];

  // Marca no menu a seção que cruza o meio da tela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          const link = `#${target.id}`;
          if (isIntersecting) setActive(link);
          else setActive((current) => (current === link ? "" : current));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { link } of navItems) {
      const section = document.querySelector(link);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-night">
      <div className="flex h-(--header) items-center justify-between px-(--gutter)">
        <a
          href="#content"
          className="-ml-2 px-2 py-2 text-lg font-semibold tracking-tight"
        >
          {site.name}
        </a>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-3 min-h-11 px-3 font-medium md:hidden"
        >
          {open ? ui.close[lang] : ui.menu[lang]}
        </button>

        <nav
          id="menu"
          aria-label={ui.sections[lang]}
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-y border-moon/20 bg-night px-(--gutter) pt-2 pb-6 md:static md:-mr-3 md:flex md:flex-row md:gap-1 md:border-0 md:p-0`}
        >
          {navItems.map(({ name, link }) => (
            <a
              key={link}
              href={link}
              onClick={() => setOpen(false)}
              aria-current={active === link ? "location" : undefined}
              className={linkClass}
            >
              {name[lang]}
            </a>
          ))}
          {/* Troca de idioma sem perder a seção em que a pessoa está. */}
          <a
            href={`${paths[next]}${active}`}
            hrefLang={htmlLang[next]}
            lang={htmlLang[next]}
            className={`${linkClass} text-ipe md:ml-3`}
          >
            {ui.switchTo[lang]}
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
