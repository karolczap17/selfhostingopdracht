#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "Docker en Tailscale starten..."
sudo systemctl start docker
sudo systemctl start tailscaled

echo "Docker-netwerk controleren..."
docker network inspect proxy >/dev/null 2>&1 || docker network create proxy

echo "Configuratie controleren..."
docker compose config --quiet

echo "Services bouwen en starten..."
docker compose up -d --build --wait

echo "Tailscale Funnel starten..."
sudo tailscale funnel --bg 80
sudo tailscale funnel --bg --https=8443 8081
sudo tailscale funnel --bg --https=10000 8082

echo "Deployment voltooid!"
docker compose ps
tailscale funnel status
