import nodemailer, { type Transporter } from "nodemailer";
import { mailConfig } from "@/config/notifications";

let transporter: Transporter | null = null;

/** Connexion SMTP (créée une seule fois puis réutilisée) */
export function getTransporter() {
  if (!transporter) {
    const { host, port, user, pass } = mailConfig.smtp;
    transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
  }
  return transporter;
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Tableau HTML « libellé / valeur » aux couleurs de la charte */
export function htmlTable(rows: [string, string][]) {
  const tr = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#6B7280;vertical-align:top;white-space:nowrap"><b>${escapeHtml(k)}</b></td>` +
        `<td style="padding:6px 0;color:#10284A">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");
  return `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">${tr}</table>`;
}
