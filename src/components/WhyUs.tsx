import { useTranslations } from "next-intl";
import { Compass, Eye, HeartHandshake, UserCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";

const icons = [UserCheck, Compass, Eye, HeartHandshake];
type Item = { title: string; desc: string };

export default function WhyUs() {
  const t = useTranslations("why");
  const items = t.raw("items") as Item[];

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const Icon = icons[i];
            return (
              <div key={it.title} className="text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-navy-light text-navy">
                  <Icon size={26} />
                </span>
                <h3 className="mt-5 font-bold text-navy">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">{it.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
