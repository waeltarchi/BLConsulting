import Image from "next/image";
import { useTranslations } from "next-intl";
import ContactForm from "./ContactForm";
import SectionHeading from "./SectionHeading";
import backgroundImage from "../../public/images/hero-laurea.jpg";

/** Formulaire centré, sur un fond bleu marine avec photo */
export default function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="navy-pattern relative isolate overflow-hidden py-20 sm:py-24">
      {/* Photo de fond : à gauche du formulaire sur ordinateur, voilée derrière lui sur mobile.
          Hauteur fixe, pour ne pas bouger quand le formulaire change de section */}
      <div className="absolute left-0 top-0 -z-10 h-[46rem] w-full lg:w-[45%]" aria-hidden="true">
        <Image
          src={backgroundImage}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 45vw, 100vw"
          quality={60} // photo de fond sous un dégradé : une compression plus forte ne se voit pas
          className="object-cover object-[54%_30%] lg:object-[90%_30%]"
        />
        <div className="absolute inset-0 bg-navy/80 lg:bg-navy/20" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-transparent via-navy/60 to-navy lg:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/30 via-transparent to-navy" />
      </div>
      {/* Cercles or : rappel discret de la marque */}
      <div className="pointer-events-none absolute -right-28 top-16 -z-10 h-80 w-80 rounded-full border-[3px] border-gold/20" aria-hidden="true" />
      <div className="pointer-events-none absolute right-24 bottom-24 -z-10 hidden h-40 w-40 rounded-full border-[3px] border-gold/20 lg:block" aria-hidden="true" />

      <div className="container-page">
        {showHeading && <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} light />}
        <div className="mx-auto max-w-3xl rounded-xl border-t-4 border-gold shadow-2xl shadow-black/40">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
