/**
 * Envoi des e-mails du formulaire de contact.
 *
 * Les valeurs viennent de docker/.env (en local avec `npm run dev` : .env.local) :
 *   SMTP_USER   compte EXPÉDITEUR (ex. un Gmail)           — secret : jamais dans le code
 *   SMTP_PASS   mot de passe d'application de ce compte   — secret : jamais dans le code
 *   CONTACT_TO  adresses qui REÇOIVENT les demandes, séparées par des virgules
 *               (vide = l'adresse de l'expéditeur reçoit les demandes)
 */

function list(value?: string) {
  return (value ?? "").split(",").map((s) => s.trim()).filter(Boolean);
}

export const mailConfig = {
  smtp: {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    user: process.env.SMTP_USER ?? "",
    // Google affiche le mot de passe d'application avec des espaces : on les retire
    pass: (process.env.SMTP_PASS ?? "").replace(/\s+/g, ""),
  },
  /** Nom affiché comme expéditeur dans la boîte de réception */
  fromName: process.env.CONTACT_FROM_NAME || "Site BL Consulting",
  /** Adresses de la société qui reçoivent chaque demande */
  recipients: list(process.env.CONTACT_TO).length
    ? list(process.env.CONTACT_TO)
    : list(process.env.SMTP_USER),
};

export const mailEnabled = () => Boolean(mailConfig.smtp.user && mailConfig.smtp.pass && mailConfig.recipients.length);
