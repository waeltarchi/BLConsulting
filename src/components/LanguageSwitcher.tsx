"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, ChevronDown, Globe } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { localeInfo, routing, type Locale } from "@/i18n/routing";

/** Menu déroulant de choix de langue (FR / EN) */
export default function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Fermer au clic à l'extérieur ou avec la touche Échap
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("language")} : ${localeInfo[locale].label}`}
        className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-sm font-bold text-navy transition ${
          open ? "border-navy bg-white" : "border-line bg-surface hover:border-navy/30"
        }`}
      >
        <Globe size={16} className="text-navy/70" />
        {localeInfo[locale].short}
        <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t("language")}
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-line bg-white py-1.5 shadow-xl shadow-navy/15"
        >
          {routing.locales.map((l) => {
            const active = l === locale;
            return (
              <li key={l} role="option" aria-selected={active}>
                <Link
                  href={pathname}
                  locale={l}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 text-sm transition ${
                    active ? "bg-navy-light font-bold text-navy" : "text-body hover:bg-surface hover:text-navy"
                  }`}
                >
                  <span
                    className={`grid h-6 w-8 place-items-center rounded text-[0.65rem] font-extrabold ${
                      active ? "bg-navy text-white" : "bg-surface text-navy"
                    }`}
                  >
                    {localeInfo[l].short}
                  </span>
                  {localeInfo[l].label}
                  {active && <Check size={16} className="ml-auto text-navy" />}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
