import { useTranslations } from "next-intl";
import { Mail, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatAddress, siteConfig, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppButton";
import Logo from "./Logo";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-gold bg-navy-dark text-white/75">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{t("tagline")}</p>
          <p className="mt-4 text-sm font-semibold text-gold">{siteConfig.socialHandle}</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-white">{t("links")}</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-white">{nav("home")}</Link></li>
            <li><Link href="/services" className="hover:text-white">{nav("services")}</Link></li>
            <li><Link href="/contact" className="hover:text-white">{nav("contact")}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-white">{t("contact")}</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2.5"><WhatsAppIcon size={16} className="text-gold" /> <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">{siteConfig.phone}</a></li>
            <li className="flex items-center gap-2.5"><Mail size={16} className="text-gold" /> <a href={`mailto:${siteConfig.email}`} className="hover:text-white">{siteConfig.email}</a></li>
            <li className="flex items-start gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" /> {formatAddress()}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {year} {siteConfig.name}. {t("rights")}
      </div>
    </footer>
  );
}
