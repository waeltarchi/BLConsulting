import { useTranslations } from "next-intl";
import {
  ArrowRight, BadgeCheck, BadgeEuro, Building2, Check, FileSearch, FileText,
  IdCard, Landmark, Languages, type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import SectionHeading from "./SectionHeading";

export const serviceIcons: LucideIcon[] = [
  FileSearch, Building2, FileText, Languages, BadgeCheck, BadgeEuro, Landmark, IdCard,
];

type Service = { title: string; desc: string; details: string[] };

export default function Services({ detailed = false }: { detailed?: boolean }) {
  const t = useTranslations("services");
  const items = t.raw("items") as Service[];

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="container-page">
        {!detailed && (
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        )}
        <div className={`grid gap-5 sm:grid-cols-2 ${detailed ? "" : "lg:grid-cols-4"}`}>
          {items.map((s, i) => {
            const Icon = serviceIcons[i] ?? Check;
            return (
              <article
                key={s.title}
                className="group relative overflow-hidden rounded-xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-navy/20 hover:shadow-xl hover:shadow-navy/10"
              >
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-white">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-grey">{s.desc}</p>
                {detailed && s.details.length > 0 && (
                  <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                    {s.details.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm text-body">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-navy">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
        {!detailed && (
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-navy px-6 py-3 font-bold text-navy transition hover:bg-navy hover:text-white"
            >
              {t("more")} <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
