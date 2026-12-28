import Image from "next/image";
import { useTranslations } from "next-intl";
import { CalendarCheck, Clock, MapPin, Navigation } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatAddress, siteConfig, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppButton";
import SectionHeading from "./SectionHeading";

/** Section « Notre bureau à Sfax » : rassure les familles sur l'existence physique de l'agence */
export default function Office() {
  const t = useTranslations("office");
  const info = useTranslations("contact.info");
  const wa = useTranslations("whatsapp");
  const photos = siteConfig.officePhotos;

  const rows = [
    { icon: MapPin, label: t("address"), value: formatAddress() },
    { icon: Clock, label: t("hours"), value: info("hoursValue") },
    { icon: WhatsAppIcon, label: t("phone"), value: siteConfig.phone, href: whatsappLink() },
  ];

  return (
    <section id="bureau" className="bg-white py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        {photos.length > 0 && (
          <div className={`mb-8 grid gap-4 ${photos.length === 1 ? "" : photos.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
            {photos.slice(0, 3).map((src, i) => (
              <div key={src} className={`relative overflow-hidden rounded-xl ring-1 ring-line ${photos.length === 1 ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
                <Image
                  src={src}
                  alt={`${t("photoAlt")} (${i + 1})`}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        )}

        <div className="grid overflow-hidden rounded-2xl ring-1 ring-line lg:grid-cols-[1fr_1.4fr]">
          <div className="relative bg-navy p-8 text-white sm:p-10">
            <span className="absolute inset-x-0 top-0 h-1 bg-gold" aria-hidden="true" />
            <p className="text-2xl font-extrabold">BL Consulting</p>
            <p className="mt-1 text-sm uppercase tracking-[0.14em] text-white/60">
              {siteConfig.address.city}, {siteConfig.address.country}
            </p>
            <ul className="mt-8 space-y-5">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10 text-gold">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block text-sm text-white/60">{label}</span>
                    {href ? (
                      <a href={href} className="font-semibold hover:underline">{value}</a>
                    ) : (
                      <span className="font-semibold">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3">
              <a
                href={whatsappLink(wa("message"))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 font-semibold text-white transition hover:brightness-95"
              >
                <WhatsAppIcon className="h-5 w-5" /> {wa("label")}
              </a>
              <a
                href={siteConfig.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 font-bold text-navy transition hover:bg-gold-dark"
              >
                <Navigation size={18} /> {t("directions")}
              </a>
              <Link
                href={{ pathname: "/contact", hash: "formulaire" }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 font-semibold transition hover:border-white hover:bg-white/10"
              >
                <CalendarCheck size={18} /> {t("book")}
              </Link>
            </div>
          </div>
          <iframe
            src={siteConfig.mapEmbedUrl}
            title={`${t("title")} — Google Maps`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full border-0 lg:h-full lg:min-h-[26rem]"
          />
        </div>
      </div>
    </section>
  );
}
