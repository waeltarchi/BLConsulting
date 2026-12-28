import { Link } from "@/i18n/navigation";

type Props = {
  /** Version blanche, pour les fonds bleu marine */
  light?: boolean;
  /** Affiche la mention "Educational Consultancy" */
  tagline?: boolean;
};

/** Logo horizontal : « BL | Consulting » (version site web de la charte) */
export default function Logo({ light = false, tagline = true }: Props) {
  const main = light ? "text-white" : "text-navy";
  const sub = light ? "text-white/70" : "text-grey";

  return (
    <Link href="/" className="flex items-center gap-3" aria-label="BL Consulting — Accueil">
      <span className={`text-[1.75rem] font-extrabold leading-none tracking-tight ${main}`}>BL</span>
      <span className="h-8 w-[3px] rounded-full bg-gold" aria-hidden="true" />
      <span className="leading-tight">
        <span className={`block text-lg font-bold tracking-tight ${main}`}>Consulting</span>
        {tagline && (
          <span className={`block text-[0.625rem] font-medium uppercase tracking-[0.14em] ${sub}`}>
            Educational Consultancy
          </span>
        )}
      </span>
    </Link>
  );
}

/** Icône carrée : « BL » souligné d'or sur fond bleu marine */
export function LogoMark({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      className={`inline-flex flex-col items-center justify-center rounded-xl bg-navy text-white ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="font-extrabold leading-none tracking-tight" style={{ fontSize: size * 0.4 }}>BL</span>
      <span className="mt-1 rounded-full bg-gold" style={{ width: size * 0.36, height: Math.max(2, size * 0.055) }} />
    </span>
  );
}
