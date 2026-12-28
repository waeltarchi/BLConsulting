"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/services", label: t("services") },
    { href: { pathname: "/", hash: "a-propos" }, label: t("about") },
    { href: { pathname: "/", hash: "temoignages" }, label: t("testimonials") },
    { href: { pathname: "/", hash: "universites" }, label: t("universities") },
    { href: "/contact", label: t("contact") },
  ] as const;

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-[0_1px_0_0_var(--color-line),0_8px_24px_-12px_rgb(16_40_74/0.18)]" : "border-b border-line"
      }`}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="relative text-sm font-medium text-navy/80 transition hover:text-navy after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-gold after:transition-all hover:after:w-full"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href={{ pathname: "/contact", hash: "formulaire" }}
            className="hidden rounded-lg bg-gold px-4 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-dark sm:inline-block"
          >
            {t("cta")}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-navy lg:hidden"
            aria-label={t("menu")}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-white lg:hidden">
          <div className="container-page flex flex-col py-3">
            <Link href="/" onClick={() => setOpen(false)} className="rounded-md px-2 py-3 font-medium text-navy hover:bg-surface">
              {t("home")}
            </Link>
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 font-medium text-navy hover:bg-surface"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={{ pathname: "/contact", hash: "formulaire" }}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-gold px-4 py-3 text-center font-bold text-navy"
            >
              {t("cta")}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
