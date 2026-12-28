import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // Génère un serveur autonome minimal (utilisé par l'image Docker)
  output: "standalone",
  images: {
    // AVIF (plus léger) quand le navigateur le gère, sinon WebP
    formats: ["image/avif", "image/webp"],
    // Les images optimisées restent en cache 30 jours sur le serveur
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default withNextIntl(nextConfig);
