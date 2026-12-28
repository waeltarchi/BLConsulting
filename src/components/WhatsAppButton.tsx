import { useTranslations } from "next-intl";
import { siteConfig, whatsappLink } from "@/config/site";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";

export function WhatsAppIcon({ size, className = size ? "" : "h-6 w-6" }: { className?: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.98 1-3.63-.24-.37a9.8 9.8 0 0 1-1.5-5.22c0-5.42 4.42-9.84 9.85-9.84a9.8 9.8 0 0 1 6.96 2.89 9.8 9.8 0 0 1 2.88 6.96c0 5.43-4.42 9.84-9.84 9.84m8.38-18.21A11.77 11.77 0 0 0 12.05.12C5.52.12.2 5.43.2 11.97c0 2.09.55 4.13 1.59 5.93L.1 24l6.27-1.64a11.8 11.8 0 0 0 5.67 1.44h.01c6.53 0 11.85-5.31 11.85-11.85 0-3.17-1.23-6.14-3.47-8.38" />
    </svg>
  );
}

/** Boutons flottants en bas à droite : Instagram et Facebook au-dessus de WhatsApp */
export default function WhatsAppButton() {
  const t = useTranslations("whatsapp");
  const social = useTranslations("social");
  const small = "grid h-12 w-12 place-items-center rounded-full text-white shadow-lg transition hover:scale-105";
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-3">
      <a
        href={siteConfig.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social("instagram")}
        title={social("instagram")}
        className={`${small} bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]`}
      >
        <InstagramIcon size={22} />
      </a>
      <a
        href={siteConfig.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social("facebook")}
        title={social("facebook")}
        className={`${small} bg-[#1877F2]`}
      >
        <FacebookIcon size={24} />
      </a>
      <a
        href={whatsappLink(t("message"))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("label")}
        title={t("label")}
        className={`${small} bg-[#25D366]`}
      >
        <WhatsAppIcon size={24} />
      </a>
    </div>
  );
}
