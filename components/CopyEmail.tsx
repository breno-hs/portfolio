"use client";

import { useEffect, useState } from "react";
import { site, ui } from "@/data/site";
import type { Lang } from "@/lib/i18n";

const CopyEmail = ({ lang, className }: { lang: Lang; className?: string }) => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">
        {status === "idle" && ui.copyEmail[lang]}
        {status === "copied" && ui.emailCopied[lang]}
        {status === "failed" && site.email}
      </span>
    </button>
  );
};

export default CopyEmail;
