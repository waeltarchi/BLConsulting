#!/usr/bin/env bash
# Installe Docker Engine + Docker Compose sur Ubuntu (WSL ou serveur VPS), depuis le dépôt officiel Docker.
# Usage :  bash docker/install-docker.sh     (le mot de passe sudo sera demandé)
set -euo pipefail

echo "==> Suppression d'éventuels anciens paquets Docker"
for pkg in docker.io docker-doc docker-compose docker-compose-v2 podman-docker containerd runc; do
  sudo apt-get remove -y "$pkg" >/dev/null 2>&1 || true
done

echo "==> Ajout du dépôt officiel Docker"
sudo apt-get update
sudo apt-get install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

. /etc/os-release
CODENAME="${UBUNTU_CODENAME:-$VERSION_CODENAME}"
# Si la version d'Ubuntu est trop récente pour le dépôt Docker, on utilise la dernière LTS supportée
if ! curl -fsSL "https://download.docker.com/linux/ubuntu/dists/${CODENAME}/Release" >/dev/null 2>&1; then
  echo "   (dépôt Docker indisponible pour '${CODENAME}', utilisation de 'noble')"
  CODENAME=noble
fi

echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu ${CODENAME} stable" \
  | sudo tee /etc/apt/sources.list.d/docker.list >/dev/null

echo "==> Installation de Docker Engine, Buildx et Compose"
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

echo "==> Démarrage du service (systemd)"
sudo systemctl enable --now docker

echo "==> Autoriser $USER à utiliser Docker sans sudo"
sudo usermod -aG docker "$USER"

echo
sudo docker --version
sudo docker compose version
echo
echo "Terminé. Déconnectez-vous puis reconnectez-vous (WSL : « wsl --shutdown » ; serveur : nouvelle session SSH),"
echo "puis testez :  docker run --rm hello-world"
