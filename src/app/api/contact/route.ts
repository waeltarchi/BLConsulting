import { NextResponse } from "next/server";
import fr from "../../../../messages/fr.json";
import { ACADEMIC_YEARS, AGE_MAX, AGE_MIN, EMAIL_RE, MAX_DIPLOMAS, PHONE_RE, TARGET_CODES, TEACHING_CODES, emptyDiploma, invalidDiplomaFields, type AcademicYear, type Diploma, type LevelCode, type TargetCode, type TeachingCode } from "@/config/form";
import { mailConfig, mailEnabled } from "@/config/notifications";
import { routing, type Locale } from "@/i18n/routing";
import { getTransporter, htmlTable } from "@/lib/mailer";
import { buildConfirmationEmail } from "@/lib/emails/confirmation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/config/site";

// Les e-mails reçus par l'équipe sont toujours rédigés en français
const LEVEL_LABELS = fr.contact.form.levelOptions as Record<LevelCode, string>;

type Payload = Partial<Record<
  "lastName" | "firstName" | "age" | "email" | "phone" | "city" | "academicYear" | "target" | "teaching" | "preferredCity" | "field" | "message" | "locale" | "website",
  string
>> & { diplomas?: unknown };

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Robot détecté (champ invisible rempli) : on fait semblant que tout va bien
  if (body.website) return NextResponse.json({ ok: true });

  // Au plus 5 demandes par IP toutes les 10 minutes
  if (!rateLimit(clientIp(req))) {
    return NextResponse.json({ ok: false, error: "too_many_requests" }, { status: 429 });
  }

  const clean = (v?: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  // Un diplôme ou plusieurs (5 au maximum) ; on ne garde que les champs attendus
  const diplomas: Diploma[] = (Array.isArray(body.diplomas) ? body.diplomas : []).slice(0, MAX_DIPLOMAS).map((raw) => {
    const src = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
    const out = emptyDiploma();
    for (const key of Object.keys(out) as (keyof Diploma)[]) out[key] = clean(src[key]);
    return out;
  });
  const d = {
    lastName: clean(body.lastName),
    firstName: clean(body.firstName),
    age: Number(clean(body.age, 3)),
    email: clean(body.email),
    phone: clean(body.phone, 40),
    city: clean(body.city, 100),
    diplomas,
    academicYear: clean(body.academicYear, 9) as AcademicYear,
    target: clean(body.target, 40) as TargetCode,
    teaching: clean(body.teaching, 40) as TeachingCode,
    preferredCity: clean(body.preferredCity, 100),
    field: clean(body.field),
    message: clean(body.message, 5000),
  };
  const locale: Locale = (routing.locales as readonly string[]).includes(clean(body.locale, 5))
    ? (clean(body.locale, 5) as Locale)
    : routing.defaultLocale;

  const invalid: string[] = [];
  if (!d.lastName) invalid.push("lastName");
  if (!d.firstName) invalid.push("firstName");
  if (!Number.isInteger(d.age) || d.age < AGE_MIN || d.age > AGE_MAX) invalid.push("age");
  if (!EMAIL_RE.test(d.email)) invalid.push("email");
  if (!PHONE_RE.test(d.phone)) invalid.push("phone");
  if (!d.city) invalid.push("city");
  if (d.diplomas.length === 0) invalid.push("diplomas");
  d.diplomas.forEach((dip, i) => invalidDiplomaFields(dip).forEach((key) => invalid.push(`diplomas.${i}.${key}`)));
  if (!ACADEMIC_YEARS.includes(d.academicYear)) invalid.push("academicYear");
  if (!TARGET_CODES.includes(d.target)) invalid.push("target");
  if (!TEACHING_CODES.includes(d.teaching)) invalid.push("teaching");
  if (!d.field) invalid.push("field");
  if (invalid.length) {
    return NextResponse.json({ ok: false, error: "validation", fields: invalid }, { status: 422 });
  }

  const levelOf = (dip: Diploma) =>
    dip.level === "other" ? `${LEVEL_LABELS.other} : ${dip.levelOther}` : LEVEL_LABELS[dip.level as LevelCode];
  const levelLabel = d.diplomas.map(levelOf).join(" + ");
  const summary: [string, string][] = [
    ["Nom", d.lastName],
    ["Prénom", d.firstName],
    ["Âge", String(d.age)],
    ["E-mail", d.email],
    ["WhatsApp", d.phone],
    ["Ville", d.city],
    ...d.diplomas.map((dip, i): [string, string] => [
      d.diplomas.length > 1 ? `Diplôme ${i + 1}` : "Diplôme",
      [
        levelOf(dip),
        `Établissement : ${dip.school}`,
        `Filière : ${dip.schoolField}`,
        `${dip.level.endsWith("_current") ? "Année d'obtention prévue" : "Année d'obtention"} : ${dip.gradYear}`,
      ].join("\n"),
    ]),
    ["Année académique", d.academicYear],
    ["Niveau du diplôme visé", fr.contact.form.targetOptions[d.target]],
    ["Filière souhaitée", d.field],
    ["Langue d'enseignement préférée", fr.contact.form.teachingOptions[d.teaching]],
    ["Ville préférée", d.preferredCity || "—"],
    ["Langue du site", locale.toUpperCase()],
    ["Note ou question", d.message || "—"],
  ];

  if (!mailEnabled()) {
    console.log("[contact] Nouvelle demande (SMTP non configuré, e-mail non envoyé) :", Object.fromEntries(summary));
    return NextResponse.json({ ok: true, delivered: false });
  }

  const mailer = getTransporter();
  const sender = mailConfig.smtp.user;

  // 1. E-mail à la société (obligatoire : en cas d'échec, l'étudiant voit un message d'erreur)
  try {
    await mailer.sendMail({
      from: { name: mailConfig.fromName, address: sender },
      to: mailConfig.recipients,
      replyTo: { name: `${d.firstName} ${d.lastName}`, address: d.email },
      subject: `Nouvelle demande — ${d.firstName} ${d.lastName} (${levelLabel}, ${d.field})`,
      text: summary.map(([k, v]) => `${k} : ${v}`).join("\n"),
      html: `<div style="font-family:Inter,Arial,sans-serif"><h2 style="color:#10284A;border-bottom:3px solid #EAAE35;padding-bottom:8px">Nouvelle demande de contact</h2>${htmlTable(summary)}</div>`,
    });
  } catch (err) {
    console.error("[contact] Échec de l'envoi à la société :", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  // 2. Confirmation à l'étudiant, dans sa langue (facultatif : un échec ne bloque pas la demande)
  let confirmed = false;
  try {
    const email = buildConfirmationEmail(locale, d);
    await mailer.sendMail({
      from: { name: siteConfig.name, address: sender },
      to: { name: `${d.firstName} ${d.lastName}`, address: d.email },
      // Si l'étudiant répond, sa réponse arrive chez l'équipe
      replyTo: mailConfig.recipients,
      subject: email.subject,
      text: email.text,
      html: email.html,
    });
    confirmed = true;
  } catch (err) {
    console.error("[contact] Échec de la confirmation à l'étudiant :", err instanceof Error ? err.message : err);
  }

  return NextResponse.json({ ok: true, delivered: true, confirmed });
}
