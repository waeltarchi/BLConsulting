"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, Expand, Languages, X } from "lucide-react";

export type Visa = {
  src: string;
  info: { diplome?: string; filiere?: string; langue?: string } | null;
};

/** Logo BL Consulting dans un cadre rond (bleu marine, « BL » souligné d'or) */
function LogoFrame({ size = 64 }: { size?: number }) {
  return (
    <span
      className="flex shrink-0 flex-col items-center justify-center rounded-full bg-navy text-white shadow-lg ring-4 ring-white outline outline-2 outline-gold"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="font-extrabold leading-none tracking-tight" style={{ fontSize: size * 0.34 }}>BL</span>
      <span className="mt-1 rounded-full bg-gold" style={{ width: size * 0.32, height: Math.max(2, size * 0.05) }} />
    </span>
  );
}

/** Grille des visas : photo encadrée, logo BL Consulting, diplôme, filière et langue */
export default function VisaGallery({ visas }: { visas: Visa[] }) {
  const t = useTranslations("testimonials");
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const move = useCallback(
    (step: number) => setOpen((i) => (i === null ? i : (i + step + visas.length) % visas.length)),
    [visas.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, move]);

  const label = (v: Visa) => [v.info?.diplome, v.info?.filiere].filter(Boolean).join(" – ");
  const alt = (v: Visa, i: number) => (label(v) ? `${t("alt")} : ${label(v)}` : `${t("alt")} (${i + 1})`);

  return (
    <>
      <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {visas.map((v, i) => (
          <li key={v.src}>
            <figure className="group flex h-full flex-col rounded-2xl bg-white p-3 shadow-sm ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10 hover:ring-gold/60">
              {/* Photo du visa dans un cadre */}
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="relative block aspect-[3/2] w-full overflow-hidden rounded-xl bg-navy-light ring-1 ring-navy/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label={`${t("open")} — ${alt(v, i)}`}
              >
                <Image
                  src={v.src}
                  alt={alt(v, i)}
                  fill
                  sizes="(min-width: 1152px) 330px, (min-width: 1024px) calc(33vw - 50px), (min-width: 640px) calc(50vw - 50px), calc(100vw - 56px)"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy opacity-0 shadow transition group-hover:opacity-100">
                  <Expand size={16} />
                </span>
                {v.info?.diplome && (
                  <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-navy shadow">
                    {v.info.diplome}
                  </span>
                )}
              </button>

              {/* Logo BL Consulting, à cheval entre la photo et le texte */}
              <div className="relative -mt-8 flex justify-center">
                <LogoFrame />
              </div>

              {v.info && (
                <figcaption className="flex flex-1 flex-col items-center px-3 pb-3 pt-3 text-center">
                  {v.info.filiere && <span className="text-base font-bold leading-snug text-navy">{v.info.filiere}</span>}
                  {v.info.langue && (
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-navy-light px-3 py-1 text-xs font-medium text-navy">
                      <Languages size={13} aria-hidden="true" />
                      {t("language", { lang: v.info.langue })}
                    </span>
                  )}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-xs text-grey">{t("note")}</p>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt(visas[open], open)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-white">
              <Image src={visas[open].src} alt={alt(visas[open], open)} fill sizes="(min-width: 1024px) 896px, 100vw" className="object-contain" priority />
            </div>
            <div className="mt-4 flex items-center justify-center gap-4 text-left">
              <LogoFrame size={52} />
              <div className="text-sm">
                {label(visas[open]) && <span className="block font-bold text-white">{label(visas[open])}</span>}
                {visas[open].info?.langue && <span className="block text-xs text-white/70">{t("language", { lang: visas[open].info.langue })}</span>}
              </div>
            </div>
            <p className="mt-2 text-center text-xs text-white/50">
              {open + 1} / {visas.length}
            </p>
            <button type="button" onClick={close} aria-label={t("close")} className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-full bg-gold text-navy shadow-lg">
              <X size={20} />
            </button>
            <button type="button" onClick={() => move(-1)} aria-label={t("prev")} className="absolute left-2 top-1/3 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-navy shadow-lg hover:bg-white sm:-left-14">
              <ChevronLeft size={24} />
            </button>
            <button type="button" onClick={() => move(1)} aria-label={t("next")} className="absolute right-2 top-1/3 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-navy shadow-lg hover:bg-white sm:-right-14">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
