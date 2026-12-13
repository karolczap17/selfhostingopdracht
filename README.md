# Selfhostingopdracht – DevOps

## Over het project

Voor deze opdracht heb ik een self-hosted omgeving opgezet op mijn eigen pc met Arch Linux. De omgeving bestaat uit 10 Docker-containers die beheerd worden via Docker Compose.

Traefik wordt gebruikt als reverse proxy, Authelia voor authenticatie en Tailscale Funnel om de diensten publiek bereikbaar te maken via HTTPS.

## Publieke toegang

De omgeving is bereikbaar via:

https://oa.tailf7c354.ts.net/

Op deze startpagina staan links naar alle diensten en documentatie over de setup.

De gebruikersnamen en wachtwoorden voor de docenten worden afzonderlijk bij de inzending meegegeven. Deze staan om veiligheidsredenen niet in de publieke repository.

## Benodigdheden

- Linux
- Docker 
- Docker Compose
- Tailscale
- Git
- Bash

De start- en stopscripts zijn bedoeld voor mijn Linux-omgeving met systemd. Bij gebruik van een ander systeem moeten deze eventueel aangepast worden.

## Installatie

### 1. Repository ophalen

```bash
git clone https://github.com/karolczap17/selfhostingopdracht.git
cd selfhostingopdracht
```

Bij gebruik van de ingediende ZIP moet deze enkel uitgepakt worden.

Alle onderstaande commando's worden uitgevoerd vanuit de hoofdmap van het project, tenzij anders vermeld.

### 2. Docker-netwerk

Maak het externe Docker-netwerk aan indien dit nog niet bestaat:

```bash
docker network create proxy
```

De andere Docker-netwerken worden beheerd via Docker Compose.

### 3. Omgevingsvariabelen en secrets

Gevoelige gegevens worden niet opgenomen in versiebeheer. De nodige omgevingsvariabelen moeten vóór het opstarten ingesteld worden aan de hand van de meegeleverde voorbeeldbestanden.

#### MySQL en takenapplicatie

De volgende variabelen moeten ingesteld worden voor de database:

- `MYSQL_DATABASE`
- `MYSQL_USER`
- `MYSQL_PASSWORD`
- `MYSQL_ROOT_PASSWORD`

De backend gebruikt de volgende omgevingsvariabelen:

- `DB_HOST`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`

De databasegegevens van de backend moeten overeenkomen met die van MySQL.

Het voorbeeldbestand bevindt zich in `taken/.env.example`.

Kopieer dit bestand naar een `.env`-bestand:

```bash
cp taken/.env.example taken/.env
```

Pas vervolgens de waarden in `taken/.env` aan naar de gewenste databasegegevens.

#### Authelia

Voor Authelia moet het bestand `authelia/.env` aangemaakt worden met de volgende variabelen:

```env
AUTHELIA_SESSION_SECRET=
AUTHELIA_STORAGE_ENCRYPTION_KEY=
```

Vul beide variabelen in met eigen, willekeurig gegenereerde secrets.

De configuratie van Authelia bevindt zich in `authelia/config/configuration.yml`.

De gebruikers moeten ingesteld worden in `authelia/config/users_database.yml`. Wachtwoorden worden hierin als hashes opgeslagen, niet als gewone tekst.

Het `.env`-bestand en het gebruikersbestand met persoonlijke gegevens worden om veiligheidsredenen niet opgenomen in versiebeheer.

### 4. Tailscale configureren

Tailscale moet geïnstalleerd en gekoppeld worden aan een eigen Tailscale-account.

```bash
sudo systemctl start tailscaled
sudo tailscale up
```

Tailscale Funnel moet toegestaan zijn binnen de configuratie van het Tailscale-account.

Bij gebruik van een andere domeinnaam moeten de verwijzingen naar mijn huidige domeinnaam aangepast worden in de configuratie van Traefik, Authelia, FreshRSS en de documentatiepagina.

De bestanden waarin de huidige domeinnaam voorkomt, kunnen gevonden worden met:

```bash
git grep -n 'oa.tailf7c354.ts.net'
```

### 5. Eerste configuratie van de diensten

Bij een nieuwe installatie zonder bestaande persistente data moeten de volgende zaken manueel ingesteld worden nadat de containers opgestart zijn:

- **Komga:** administrator, leesaccount en bibliotheek aanmaken. Eigen stripbestanden toevoegen.
- **FreshRSS:** initiële configuratie uitvoeren, gebruikers instellen en RSS-feeds toevoegen.
- **Uptime Kuma:** initiële configuratie uitvoeren en monitors voor de diensten toevoegen.

De persoonlijke data van mijn installatie wordt niet meegeleverd in de repository.

## Project opstarten en afsluiten

### Automatisch opstarten

```bash
bash start.sh
```

### Manueel opstarten

Start de nodige systeemdiensten indien deze nog niet actief zijn:

```bash
sudo systemctl start docker
sudo systemctl start tailscaled
```

Start de Docker-containers:

```bash
docker compose up -d
```

Activeer Tailscale Funnel:

```bash
sudo tailscale funnel --bg 80
sudo tailscale funnel --bg --https=8443 8081
sudo tailscale funnel --bg --https=10000 8082
```

Controleer de status:

```bash
docker compose ps
sudo tailscale funnel status
```

### Automatisch afsluiten

```bash
bash stop.sh
```

### Manueel afsluiten

```bash
sudo tailscale funnel reset
docker compose down
sudo systemctl stop tailscaled
```

Gebruik `docker compose down -v` niet bij een normale afsluiting, aangezien hierdoor Docker-volumes en opgeslagen gegevens verwijderd kunnen worden.

## Backups

Een backup kan manueel uitgevoerd worden via:

```bash
bash backup.sh
```

De backups worden lokaal opgeslagen buiten de repository. Mijn backupstrategie bestaat uit wekelijkse of tweewekelijkse backups en backups vóór grote wijzigingen.

Bij gebruik op een andere pc moeten de specifieke paden in het backupscript eventueel aangepast worden.

Meer informatie over de backupstrategie, welke gegevens opgenomen worden en het terugzetten van backups staat in de documentatie.

## Documentatie

Meer informatie over de volgende onderdelen staat op de statische documentatiepagina:

- Gebruikte diensten en hun functie
- Architectuur en Docker-netwerken
- Reverse proxy en publieke bereikbaarheid
- Authenticatie en beveiliging
- Eigen takenapplicatie
- Backupstrategie
- Monitoring
- Automatisering en GitHub Actions
- Beheer van de omgeving

De documentatie is bereikbaar via:

https://oa.tailf7c354.ts.net/

De bronbestanden bevinden zich in de map [`docs/`](./docs/) en kunnen ook offline geraadpleegd worden.

## Versiebeheer

De broncode, configuratiebestanden en scripts worden bijgehouden via Git en GitHub.

Repository: https://github.com/karolczap17/selfhostingopdracht

GitHub Actions wordt gebruikt voor automatische CI-validatie van het project. De workflow voert geen automatische deployment naar mijn pc uit.
