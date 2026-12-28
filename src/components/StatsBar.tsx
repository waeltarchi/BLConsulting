import { useTranslations } from "next-intl";
import { filledStats } from "@/config/site";

/** Bande de chiffres clés sous le bandeau d'accueil — invisible tant qu'aucun chiffre n'est renseigné */
export default function StatsBar() {
  const t = useTranslations("stats");
  const stats = filledStats();
  if (stats.length === 0) return null;

  const cols = { 1: "sm:grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" }[stats.length] ?? "sm:grid-cols-4";

  return (
    <section aria-label={t("students")} className="border-t border-white/10 bg-navy-dark">
      <dl className={`container-page grid grid-cols-2 gap-y-6 py-8 ${cols}`}>
        {stats.map(([key, value]) => (
          <div key={key} className="flex flex-col-reverse items-center text-center sm:border-l sm:border-white/10 sm:first:border-l-0">
            <dt className="mt-1 text-sm text-white/70">{t(key)}</dt>
            <dd className="text-3xl font-extrabold text-gold sm:text-4xl">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
