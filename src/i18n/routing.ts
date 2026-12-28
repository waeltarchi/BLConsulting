import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
});

export type Locale = (typeof routing.locales)[number];

/** Libellés affichés dans le sélecteur de langue + locale Open Graph */
export const localeInfo: Record<Locale, { label: string; short: string; og: string }> = {
  fr: { label: "Français", short: "FR", og: "fr_FR" },
  en: { label: "English", short: "EN", og: "en_GB" },
};

/** Liens hreflang pour un chemin donné ("" = accueil, "/services"…) */
export function languageAlternates(path = "") {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
    "x-default": `/${routing.defaultLocale}${path}`,
  };
}
