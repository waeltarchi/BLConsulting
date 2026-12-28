/** Valeurs envoyées par le formulaire de contact (les libellés sont dans messages/*.json) */
export const LEVEL_CODES = [
  "bac_current",
  "licence_current",
  "master_current",
  "bac_done",
  "licence_done",
  "master_done",
  "other",
] as const;

/** Années académiques proposées (la première est choisie par défaut) : à mettre à jour chaque année */
export const ACADEMIC_YEARS = ["2027-2028", "2028-2029", "2029-2030"] as const;
export type AcademicYear = (typeof ACADEMIC_YEARS)[number];
export const TARGET_CODES = ["bachelor", "master"] as const;
export const TEACHING_CODES = ["italian", "english", "unsure"] as const;
export type TargetCode = (typeof TARGET_CODES)[number];
export type TeachingCode = (typeof TEACHING_CODES)[number];

export type LevelCode = (typeof LEVEL_CODES)[number];

/** Un diplôme saisi dans le formulaire (l'étudiant peut en ajouter plusieurs) */
export type Diploma = { level: string; levelOther: string; school: string; schoolField: string; gradYear: string };
export const MAX_DIPLOMAS = 5;
export const emptyDiploma = (): Diploma => ({ level: "", levelOther: "", school: "", schoolField: "", gradYear: "" });

/** Champs manquants ou incorrects d'un diplôme (même règle dans le formulaire et sur le serveur) */
export function invalidDiplomaFields(d: Diploma): (keyof Diploma)[] {
  const bad: (keyof Diploma)[] = [];
  if (!(LEVEL_CODES as readonly string[]).includes(d.level)) bad.push("level");
  if (d.level === "other" && !d.levelOther.trim()) bad.push("levelOther");
  if (!d.school.trim()) bad.push("school");
  if (!d.schoolField.trim()) bad.push("schoolField");
  if (!isValidYear(d.gradYear.trim())) bad.push("gradYear");
  return bad;
}

export const AGE_MIN = 15;
export const AGE_MAX = 70;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Année d'obtention du diplôme : 4 chiffres, future acceptée pour un diplôme en cours */
export const YEAR_MIN = 1980;
export function isValidYear(v: string) {
  const year = Number(v);
  return /^\d{4}$/.test(v) && year >= YEAR_MIN && year <= new Date().getFullYear() + 8;
}
/** Numéro WhatsApp : 8 à 15 chiffres, avec éventuellement +, espaces, points, tirets ou parenthèses */
export const PHONE_RE = /^\+?[\d\s().-]{8,20}$/;
