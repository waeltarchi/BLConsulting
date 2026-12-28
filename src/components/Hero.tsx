import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight, CalendarCheck, Check, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { siteConfig, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppButton";
import heroImage from "../../public/images/hero-laurea.jpg";

export default function Hero() {
  const t = useTranslations("hero");
  const wa = useTranslations("whatsapp");
  const items = t.raw("cardItems") as string[];

  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {/* Photo : plein écran sur mobile, moitié droite sur ordinateur */}
      <div className="absolute inset-0 -z-10 lg:left-[40%]">
        <Image
          src={heroImage}
          alt={t("imageAlt")}
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 1024px) 60vw, 100vw"
          quality={60} // photo sous un voile bleu : une compression plus forte ne se voit pas
          className="object-cover object-[55%_30%]"
        />
        {/* Voile bleu marine : opaque sur mobile, dégradé vers la gauche sur ordinateur */}
        <div className="absolute inset-0 bg-navy/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy lg:via-navy/40 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 hidden h-32 bg-gradient-to-t from-navy/70 to-transparent lg:block" />
      </div>
      {/* Motif à points sur la partie texte */}
      <div className="navy-pattern absolute inset-y-0 left-0 -z-20 w-full lg:w-[40%]" />

      <div className="container-page relative grid min-h-[38rem] items-center py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-fade-up">
          <p className="flex items-center gap-3 text-sm font-bold tracking-wide text-white/90">
            <span className="gold-rule" aria-hidden="true" /> {t("badge")}
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-[3.25rem]">
            {t.rich("title", { hl: (chunks) => <span className="text-gold">{chunks}</span> })}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{t("subtitle")}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={{ pathname: "/contact", hash: "formulaire" }}
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-gold px-6 py-4 text-lg font-bold text-navy shadow-lg shadow-black/25 transition hover:-translate-y-0.5 hover:bg-gold-dark"
            >
              <CalendarCheck size={20} /> {t("ctaPrimary")}
            </Link>
            <a
              href={whatsappLink(wa("consultationMessage"))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/30 bg-navy/30 px-6 py-4 font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/10"
            >
              <WhatsAppIcon className="h-5 w-5" /> {t("ctaWhatsapp")}
            </a>
          </div>

          <ul className="mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 text-sm font-medium text-white/85 sm:grid-cols-3">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-navy">
                  <Check size={12} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Badge flottant sur la photo (ordinateur) : présence physique à Sfax */}
        <div className="hidden self-end justify-self-end lg:block">
          <a
            href={siteConfig.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group animate-fade-up flex items-center gap-4 rounded-xl bg-white/95 px-5 py-4 text-navy shadow-2xl shadow-black/30 ring-gold backdrop-blur transition hover:bg-white hover:ring-2 focus-visible:ring-2 [animation-delay:300ms]"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-navy text-gold">
              <MapPin size={24} />
            </span>
            <span>
              <span className="block text-lg font-extrabold leading-tight">{t("officeBadge")}</span>
              <span className="mt-0.5 block text-sm text-grey">{t("officeBadgeSub")}</span>
              <span className="mt-1 flex items-center gap-1 text-sm font-bold text-navy group-hover:underline">
                {t("officeBadgeLink")}
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
