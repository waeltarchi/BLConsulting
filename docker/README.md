# Docker — BL Consulting

Une seule configuration pour le local et la production : le site Next.js (`web`) derrière **Caddy** (`caddy`), qui gère les ports 80/443 et le HTTPS automatique.

```
Visiteur ──▶ caddy (80/443, HTTPS) ──▶ web (Next.js, port 3000 interne)
```

| Fichier | Rôle |
|---|---|
| `Dockerfile` | Recette de l'image du site (dépendances → build → image légère, utilisateur non-root, healthcheck) |
| `docker-compose.yml` | Lance `web` + `caddy`, redémarrage automatique, logs limités |
| `Caddyfile` | Transmet les visiteurs au site, compression, HTTPS si un domaine est défini |
| `.env.example` | Modèle des réglages → à copier en `.env` (jamais commité) |
| `install-docker.sh` | Installe Docker sur Ubuntu (WSL ou serveur) |

## Lancer

Toutes les commandes se lancent **depuis la racine du dépôt** (`bl-consulting/`).

```bash
cp docker/.env.example docker/.env        # une seule fois, puis compléter
docker compose -f docker/docker-compose.yml up -d --build
```

- En local : http://localhost (si le port 80 est pris : `HTTP_PORT=8080` dans `docker/.env` → http://localhost:8080)
- Pour coder au quotidien, préférer `npm run dev` (rechargement instantané) ; Docker sert à vérifier avant la mise en ligne.

Commandes utiles :

```bash
docker compose -f docker/docker-compose.yml ps        # état
docker compose -f docker/docker-compose.yml logs -f   # journaux
docker compose -f docker/docker-compose.yml down      # arrêter
```

## Réglages (`docker/.env`)

| Variable | Rôle |
|---|---|
| `DOMAIN` | `:80` = HTTP sur l'IP (test, sans domaine). `blconsulting.tn, www.blconsulting.tn` = HTTPS automatique |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique du site (SEO, sitemap, partage) |
| `SITE_NOINDEX` | `true` = site visible par tous mais **caché de Google**. `false` = référencé. Aucune redirection dans les deux cas |
| `SMTP_USER`, `SMTP_PASS` | Compte qui **envoie** les e-mails du formulaire (Gmail + mot de passe d'application) |
| `CONTACT_TO` | Adresses qui **reçoivent** les demandes (virgules ; vide = `SMTP_USER`) |

`NEXT_PUBLIC_SITE_URL` et `SITE_NOINDEX` sont pris en compte **au build** : après modification, relancer avec `--build`.

## Mise en ligne sur un serveur (VPS Ubuntu)

1. Installer Docker : `bash docker/install-docker.sh`, puis se reconnecter en SSH.
2. Ouvrir uniquement les ports 22, 80 et 443 (`ufw`).
3. `git clone` du dépôt, puis `cp docker/.env.example docker/.env` et compléter.
4. Domaine : enregistrements DNS `A` (`@` et `www`) vers l'IP du serveur, puis `DOMAIN=...` dans `docker/.env`.
5. `docker compose -f docker/docker-compose.yml up -d --build`

Mise à jour du site :

```bash
git pull
docker compose -f docker/docker-compose.yml up -d --build
```
