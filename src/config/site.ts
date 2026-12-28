/**
 * Informations de l'entreprise.
 *
 * ⚠️ DONNÉES PROVISOIRES — tout ce qui est marqué « PROVISOIRE » est un exemple réaliste
 * pour la présentation du site. À remplacer par les vraies informations AVANT la mise en ligne
 * (en particulier le numéro WhatsApp : tous les boutons « consultation » l'utilisent).
 */
// Numéro WhatsApp de l'agence, format international (utilisé partout sur le site)
const WHATSAPP_NUMBER = "+39 338 412 2215";

// Position du bureau : la carte, l'itinéraire et les données Google l'utilisent
const OFFICE_GEO = { lat: 34.736650, lng: 10.755375 };

export const siteConfig = {
  name: "BL Consulting",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.blconsulting.example",
  /** SITE_NOINDEX=true (au build) : site caché des moteurs de recherche tant que les données sont provisoires */
  noindex: process.env.SITE_NOINDEX === "true",

  /** Numéro WhatsApp de l'agence, tel qu'affiché sur le site (seul numéro de contact) */
  phone: WHATSAPP_NUMBER,
  /** Même numéro, chiffres uniquement (pour les liens wa.me) */
  whatsapp: WHATSAPP_NUMBER.replace(/\D/g, ""),
  email: "blconsulting.tunisie@gmail.com", // provisoire : passer à contact@blconsulting.site quand la boîte OVH sera créée

  // PROVISOIRE : adresse écrite du bureau (la position sur la carte, elle, est la vraie)
  address: {
    street: "Avenue des martyrs, immeuble Palmarium 1, Bloc A, 4ème étage",
    city: "Sfax",
    country: "Tunisie",
    countryCode: "TN",
  },

  /** Position du bureau (coordonnées GPS) */
  geo: OFFICE_GEO,
  /** Carte de la section Bureau : épingle sur la position ci-dessus */
  mapEmbedUrl: `https://www.google.com/maps?q=${OFFICE_GEO.lat},${OFFICE_GEO.lng}&z=17&output=embed`,
  /** Lien qui ouvre Google Maps sur la position ci-dessus (badge « Bureau à Sfax » de l'accueil) */
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${OFFICE_GEO.lat},${OFFICE_GEO.lng}`,
  /** Bouton « Itinéraire » : GPS vers la position ci-dessus */
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${OFFICE_GEO.lat},${OFFICE_GEO.lng}`,

  /**
   * Photos du bureau (fichiers à déposer dans public/images/bureau/).
   * Exemple : ["/images/bureau/facade.jpg", "/images/bureau/accueil.jpg", "/images/bureau/salle.jpg"]
   * Tant que la liste est vide, la section « Notre bureau » s'affiche sans galerie.
   */
  officePhotos: [] as string[],

  /**
   * Chiffres clés (PROVISOIRES). Mettre `null` pour masquer un chiffre ;
   * si tous sont `null`, la bande de chiffres disparaît.
   */
  stats: {
    students: "+100",
    admissionRate: "100 %",
    visaRate: "81 %",
    partnerUniversities: null,
    yearsExperience: "3",
  } as Record<StatKey, string | null>,

  /** Réseaux sociaux (boutons flottants en bas à droite, données Google). Pseudo commun : @blconsulting.tn */
  social: {
    instagram: "https://www.instagram.com/blconsulting.tn",
    facebook: "https://www.facebook.com/blconsulting.tn",
  },
  socialHandle: "@blconsulting.tn",
};

export type StatKey = "students" | "admissionRate" | "visaRate" | "partnerUniversities" | "yearsExperience";

/** Adresse sur une ligne : « rue, ville, pays » */
export function formatAddress() {
  const { street, city, country } = siteConfig.address;
  return [street, city, country].filter(Boolean).join(", ");
}

/** Chiffres clés renseignés (les valeurs nulles sont ignorées) */
export function filledStats() {
  return (Object.entries(siteConfig.stats) as [StatKey, string | null][])
    .filter((entry): entry is [StatKey, string] => Boolean(entry[1]));
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
