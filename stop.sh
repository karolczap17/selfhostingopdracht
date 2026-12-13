#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "Tailscale Funnel stoppen..."
sudo tailscale funnel reset

echo "Docker-services stoppen..."
docker compose down

echo "Tailscale stoppen..."
sudo systemctl stop tailscaled

echo "Alle projectservices zijn gestopt!"
