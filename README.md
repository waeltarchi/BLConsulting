<<<<<<< HEAD
# BL Consulting — Site vitrine

Site vitrine bilingue (Français / Anglais) de **BL Consulting**, une société spécialisée dans l'étude et le montage des dossiers des étudiants qui veulent étudier dans les universités italiennes.

Stack : Next.js 15 (App Router), TypeScript, Tailwind CSS v4 et next-intl.

## Démarrer

Prérequis : Node.js 22.12 ou plus récent (Node 24 LTS conseillé).

```bash
npm install
cp .env.example .env.local   # optionnel : configurer l'envoi des e-mails
npm run dev                  # http://localhost:3000  (redirige vers /fr)
```

## Pages

| URL | Contenu |
|---|---|
| `/fr`, `/en` | Accueil : hero, services, à propos, visas obtenus, universités, pourquoi nous, bureau, formulaire |
| `/fr/services` | Détail des services |
| `/fr/contact` | Formulaire en 4 sections, bureau et carte |

## Personnaliser

- **Coordonnées** (téléphone, WhatsApp, e-mail, adresse, carte, réseaux sociaux) : `src/config/site.ts`
- **Tous les textes** : `messages/fr.json` et `messages/en.json`
- **Couleurs et polices** : `src/app/globals.css` (bloc `@theme`)
- **Témoignages et chiffres clés** : des exemples à remplacer dans les fichiers `messages/*.json` (`testimonials`, `why.stats`)

## Formulaire de contact

Le formulaire envoie ses données à `/api/contact`, qui les transmet par e-mail (SMTP, via `nodemailer`). Renseignez `SMTP_USER`, `SMTP_PASS` (mot de passe d'application Gmail) et éventuellement `CONTACT_TO` dans `.env.local` (dev) ou `docker/.env` (Docker) — voir `src/config/notifications.ts`. Sans ces valeurs, les demandes s'affichent seulement dans la console du serveur.

## Mise en ligne

Le plus simple : pousser le projet sur GitHub, puis l'importer sur [Vercel](https://vercel.com), ajouter les variables d'environnement, et le site est en ligne.
=======
# BL-Consulting
BL Consulting — Étudier en Italie, votre dossier entre de bonnes mains
>>>>>>> 48429eb2a43a4f8d02d276b93a034ed0699b9be7
