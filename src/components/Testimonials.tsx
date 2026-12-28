import fs from "node:fs";
import path from "node:path";
import { useLocale, useTranslations } from "next-intl";
import SectionHeading from "./SectionHeading";
import VisaGallery, { type Visa } from "./VisaGallery";

/**
 * Visas obtenus par nos étudiants.
 * Chaque visa = un dossier dans public/images/visa/ (01, 02…) contenant :
 *   - visa.jpg  : la photo (informations personnelles masquées)
 *   - info.json : diplôme, filière et langue d'enseignement, en FR et en EN
 * Pour ajouter un visa : créer le dossier suivant (11…) avec ces deux fichiers.
 */
const VISA_DIR = path.join(process.cwd(), "public", "images", "visa");

function loadVisas(locale: string): Visa[] {
  if (!fs.existsSync(VISA_DIR)) return [];
  return fs
    .readdirSync(VISA_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(VISA_DIR, d.name, "visa.jpg")))
    .map((d) => d.name)
    .sort()
    .map((name) => {
      let info: Visa["info"] = null;
      try {
        const all = JSON.parse(fs.readFileSync(path.join(VISA_DIR, name, "info.json"), "utf8"));
        info = all[locale] ?? all.fr ?? null;
      } catch {
        // Pas de fichier info.json (ou mal écrit) : la photo s'affiche sans texte
      }
      return { src: `/images/visa/${name}/visa.jpg`, info };
    });
}

export default function Testimonials() {
  const t = useTranslations("testimonials");
  const visas = loadVisas(useLocale());
  if (visas.length === 0) return null;

  return (
    <section id="temoignages" className="bg-surface py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <VisaGallery visas={visas} />
      </div>
    </section>
  );
}
