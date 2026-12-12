#!/usr/bin/env bash
set -euo pipefail
umask 077

PROJECT="/home/zapdos/Documents/Dev/selfhostingopdracht"
BACKUP="/home/zapdos/Documents/Dev/selfhosting-bak"
DATE=$(date +%Y-%m-%d_%H-%M-%S)
DEST="$BACKUP/$DATE.partial"

mkdir -p "$DEST"
chmod 700 "$BACKUP"

# Download backup-image vooraf
docker pull ubuntu:24.04

# Services opnieuw starten, ook bij fouten
restart_services() {
    docker start taken-db
    docker start authelia freshrss komga uptime-kuma
    docker start taken-api
}

trap restart_services EXIT

# Services stoppen voor consistente backups
docker stop taken-api
docker stop taken-db authelia freshrss komga uptime-kuma

# Functie om persistente opslag te back-uppen
backup_container() {
    docker run --rm \
        --volumes-from "$1":ro \
        -v "$DEST":/bak \
        ubuntu:24.04 \
        tar -czf "/bak/$1.tar.gz" "${@:2}"
}

# MySQL
backup_container taken-db /var/lib/mysql

# Komga
backup_container komga /config

# FreshRSS
backup_container freshrss \
    /var/www/FreshRSS/data \
    /var/www/FreshRSS/extensions

# Uptime Kuma
backup_container uptime-kuma /app/data

# Authelia
backup_container authelia /config

# Services opnieuw starten
restart_services
trap - EXIT

# .env-bestanden back-uppen
docker run --rm \
    -v "$PROJECT":/project:ro \
    -v "$DEST":/bak \
    ubuntu:24.04 \
    bash -c '
        cd /project
        find . \
            \( -name .git -o -name node_modules -o -name .angular \) -prune \
            -o -type f -name ".env*" -print0 |
        tar --null -czf /bak/secrets.tar.gz -T -
    '

# Controleer of alle archieven leesbaar zijn
for file in "$DEST"/*.tar.gz; do
    tar -tzf "$file" > /dev/null
done

# Backup als voltooid markeren
mv "$DEST" "$BACKUP/$DATE"

echo "Backup succesvol voltooid!"
echo "Locatie: $BACKUP/$DATE"
