import { createTranslator } from "next-intl";
import fr from "../../../messages/fr.json";
import en from "../../../messages/en.json";
import { type Locale } from "@/i18n/routing";
import { formatAddress, siteConfig, whatsappLink } from "@/config/site";
import { type AcademicYear, type Diploma, type LevelCode, type TargetCode, type TeachingCode } from "@/config/form";
import { escapeHtml, htmlTable } from "@/lib/mailer";

const MESSAGES = { fr, en } as const;

export type ConfirmationData = {
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  phone: string;
  city: string;
  diplomas: Diploma[];
  academicYear: AcademicYear;
  target: TargetCode;
  teaching: TeachingCode;
  preferredCity: string;
  field: string;
  message: string;
};

/** E-mail de confirmation envoyé à l'étudiant, dans la langue du site qu'il a utilisée */
export function buildConfirmationEmail(locale: Locale, d: ConfirmationData) {
  const messages = MESSAGES[locale];
  const t = createTranslator({ locale, messages, namespace: "emails.confirmation" });
  const f = createTranslator({ locale, messages, namespace: "contact.form" });
  const wa = createTranslator({ locale, messages, namespace: "whatsapp" });

  const levelOf = (dip: Diploma) =>
    dip.level === "other" ? `${f("levelOptions.other")} : ${dip.levelOther}` : f(`levelOptions.${dip.level as LevelCode}`);

  const recap: [string, string][] = [
    [f("lastName"), d.lastName],
    [f("firstName"), d.firstName],
    [f("age"), String(d.age)],
    [f("email"), d.email],
    [f("phone"), d.phone],
    [f("city"), d.city],
    ...d.diplomas.map((dip, i): [string, string] => [
      d.diplomas.length > 1 ? f("diploma", { n: i + 1 }) : f("diplomaSingle"),
      [
        levelOf(dip),
        dip.school,
        dip.schoolField,
        `${f(dip.level.endsWith("_current") ? "gradYearExpected" : "gradYear")} : ${dip.gradYear}`,
      ].join("\n"),
    ]),
    [f("academicYear"), d.academicYear],
    [f("target"), f(`targetOptions.${d.target}`)],
    [f("field"), d.field],
    [f("teaching"), f(`teachingOptions.${d.teaching}`)],
    ...(d.preferredCity ? [[f("preferredCity"), d.preferredCity] as [string, string]] : []),
    ...(d.message ? [[f("message"), d.message] as [string, string]] : []),
  ];

  const greeting = t("greeting", { firstName: d.firstName });
  const waUrl = whatsappLink(wa("message"));
  const address = formatAddress();

  const text = [
    greeting,
    "",
    t("intro"),
    t("next"),
    "",
    `${t("recapTitle")} :`,
    ...recap.map(([k, v]) => `- ${k} : ${v}`),
    "",
    `${t("whatsapp")} : ${waUrl}`,
    `${t("office")} : ${address} · ${siteConfig.phone}`,
    "",
    t("signature"),
    "",
    "—",
    t("footer"),
  ].join("\n");

  const p = (s: string) => `<p style="margin:0 0 14px;line-height:1.6">${escapeHtml(s).replace(/\n/g, "<br>")}</p>`;

  const html = `<!doctype html><html lang="${locale}"><body style="margin:0;background:#F3F4F6">
<span style="display:none;max-height:0;overflow:hidden">${escapeHtml(t("preheader"))}</span>
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F3F4F6;padding:24px 12px"><tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:12px;overflow:hidden;font-family:Inter,Arial,sans-serif;color:#10284A">
  <tr><td style="background:#10284A;padding:24px 32px">
    <span style="font-size:22px;font-weight:800;color:#FFFFFF">BL</span>
    <span style="font-size:22px;color:#EAAE35;padding:0 8px">|</span>
    <span style="font-size:18px;font-weight:600;color:#FFFFFF">Consulting</span>
  </td></tr>
  <tr><td style="height:4px;background:#EAAE35"></td></tr>
  <tr><td style="padding:32px 32px 8px;font-size:15px">
    ${p(greeting)}${p(t("intro"))}${p(t("next"))}
  </td></tr>
  <tr><td style="padding:8px 32px 8px">
    <div style="background:#F8FAFC;border:1px solid #E5E7EB;border-radius:10px;padding:18px 20px;font-size:14px">
      <div style="font-weight:800;margin-bottom:10px">${escapeHtml(t("recapTitle"))}</div>
      ${htmlTable(recap)}
    </div>
  </td></tr>
  <tr><td style="padding:24px 32px 8px">
    <a href="${escapeHtml(waUrl)}" style="display:inline-block;background:#EAAE35;color:#10284A;font-weight:700;text-decoration:none;padding:12px 20px;border-radius:8px;font-size:15px">${escapeHtml(t("whatsapp"))}</a>
  </td></tr>
  <tr><td style="padding:16px 32px 8px;font-size:14px;color:#6B7280">
    <b style="color:#10284A">${escapeHtml(t("office"))}</b><br>${escapeHtml(address)}<br>${escapeHtml(siteConfig.phone)}
  </td></tr>
  <tr><td style="padding:16px 32px 32px;font-size:15px">${p(t("signature"))}</td></tr>
  <tr><td style="padding:16px 32px;background:#F8FAFC;border-top:1px solid #E5E7EB;font-size:12px;color:#6B7280;line-height:1.5">${escapeHtml(t("footer"))}</td></tr>
</table>
</td></tr></table></body></html>`;

  return { subject: t("subject"), text, html };
}
