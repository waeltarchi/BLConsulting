import { useTranslations } from "next-intl";
import { GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";

type City = { name: string; unis: string };

export default function Universities() {
  const t = useTranslations("universities");
  const cities = t.raw("cities") as City[];

  return (
    <section id="universites" className="bg-surface py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c) => (
            <article key={c.name} className="group rounded-xl bg-white p-6 shadow-sm ring-1 ring-line transition hover:shadow-lg hover:shadow-navy/10">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-navy">{c.name}</h3>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-light text-navy transition group-hover:bg-navy group-hover:text-white">
                  <MapPin size={18} />
                </span>
              </div>
              <span className="gold-rule mt-3" aria-hidden="true" />
              <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-grey">
                <GraduationCap size={16} className="mt-0.5 shrink-0 text-navy" /> {c.unis}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-grey">{t("note")}</p>
      </div>
    </section>
  );
}
