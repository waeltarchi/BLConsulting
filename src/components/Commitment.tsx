import { useTranslations } from "next-intl";
import { ArrowRight, Check, ShieldCheck, Route, X } from "lucide-react";
import { Link } from "@/i18n/navigation";

/** Section « À propos » : présentation de l'agence, puis « Pourquoi nous choisir » (deux engagements) */
export default function Commitment() {
  const t = useTranslations("commitment");
  const others = t.raw("fullSupport.others") as string[];
  const us = t.raw("fullSupport.us") as string[];

  return (
    <section id="a-propos" className="navy-pattern py-20 sm:py-24">
      <div className="container-page">
        <p className="mb-6 flex items-center justify-center gap-3 text-sm font-bold tracking-wide text-white">
          <span className="gold-rule" aria-hidden="true" />
          {t("eyebrow")}
        </p>
        <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-white/80">{t("text")}</p>
        <div className="mb-14 mt-6 text-center">
          <Link
            href={{ pathname: "/", hash: "temoignages" }}
            className="inline-flex items-center gap-2 font-bold text-gold underline-offset-4 transition hover:underline"
          >
            {t("testimonialsLink")}
            <ArrowRight size={18} />
          </Link>
        </div>

        <h3 className="mb-8 flex items-center justify-center gap-3 text-center text-2xl font-extrabold text-white">
          <span className="gold-rule" aria-hidden="true" />
          {t("whyTitle")}
          <span className="gold-rule" aria-hidden="true" />
        </h3>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Argument 1 : on s'occupe de tout, jusqu'au bout */}
          <article className="rounded-2xl bg-white p-7 sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-white">
              <Route size={22} />
            </span>
            <h3 className="mt-5 text-xl font-extrabold text-navy">{t("fullSupport.title")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-grey">{t("fullSupport.desc")}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-surface p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-grey">{t("fullSupport.othersTitle")}</p>
                <ul className="mt-3 space-y-2">
                  {others.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-body">
                      <X size={16} className="mt-0.5 shrink-0 text-red-500" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-navy-light p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-navy">{t("fullSupport.usTitle")}</p>
                <ul className="mt-3 space-y-2">
                  {us.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-navy">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-gold">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* Argument 2 : admission garantie ou remboursement */}
          <article className="relative overflow-hidden rounded-2xl border-2 border-gold bg-white p-7 sm:p-8">
            <span className="absolute right-0 top-0 rounded-bl-xl bg-gold px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-navy">
              {t("guarantee.badge")}
            </span>
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-gold text-navy">
              <ShieldCheck size={24} />
            </span>
            <h3 className="mt-5 text-xl font-extrabold text-navy">{t("guarantee.title")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-grey">{t("guarantee.desc")}</p>
            <p className="mt-6 rounded-xl bg-navy p-5 text-center text-lg font-extrabold text-white sm:text-xl">
              {t("guarantee.highlight")}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
