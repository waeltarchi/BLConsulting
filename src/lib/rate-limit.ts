/**
 * Limite simple en mémoire : au plus `max` requêtes par `windowMs` et par clé (adresse IP).
 * Empêche qu'un robot utilise le formulaire pour envoyer des centaines d'e-mails.
 * (Remis à zéro au redémarrage du serveur — suffisant pour un seul conteneur.)
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  // Nettoyage occasionnel pour ne pas garder les anciennes IP en mémoire
  if (hits.size > 1000) for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  return true;
}

/** IP du visiteur (Caddy la transmet dans X-Forwarded-For) */
export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}
