## Selfhosting Opdracht

# Vereisten

[ ] Self-hosten: De infrastructuur wordt zelf beheerd.

[ ] Publieke bereikbaarheid: Bereikbaar vanaf het publieke internet via HTTPS (bijv. via een VPS of Tailscale/Headscale).

[ ] Reverse proxy: Leidt verkeer naar minstens 5 publieke diensten via een subdomein of pad.

[ ] Minstens één van deze diensten is een statische pagina met een toelichting van je setup.

[ ] Backupstrategie: Een degelijke strategie om je data veilig te stellen.

[ ] Authenticatie: Beveiligde toegang tot je diensten.

[ ] Eigen applicatie: Minstens 1 zelfgebouwde applicatie.

[ ] Database-integratie: Minstens 1 applicatie die gebruikmaakt van een database (let op: de database zelf is geen publieke dienst, en de database voor authenticatie telt niet mee).

[ ] Goede hygiëne: Nette configuratie, beveiliging en onderhoud.

[ ] Overtuigende keuze: Geen willekeurige extra services, maar diensten die je daadwerkelijk zelf gebruikt.

[ ] Automatisering: Maximale automatisering van de deployment.

[ ] Versiebeheer: Volledige opvolging van de configuratie en code in versiebeheer (Git).

[ ] Verdediging: In staat zijn om vragen over aanpassingen en keuzes te beantwoorden.

# Eigen Ideeën & Stack

Reverse Proxy: Traefik

Eigen applicatie: Takenbeheer-app

Functionaliteit: Taken opslaan in een database (voldoet meteen aan de database-vereiste).

Publieke diensten (doel: min. 5):

Statische documentatiepagina (toelichting setup)

Eigen takenbeheer-applicatie

Komga (media/strips server)
http://localhost:25600/dashboard

Nog te bepalen dienst 4

Nog te bepalen dienst 5
