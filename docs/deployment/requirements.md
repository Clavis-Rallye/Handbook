---
title: Systemanforderungen
---

# Systemanforderungen

## Software auf dem Server

| Komponente | Version |
|------------|---------|
| Docker | 24.0 oder neuer |
| Docker Compose | 2.20 oder neuer als Plugin, nicht `docker-compose` v1 |
| curl | beliebig, das Deploy-Skript prüft damit den Zustand |
| Git | 2.x, für die Konfiguration aus dem Repository |

Prüfe die Versionen:

```bash
docker --version
docker compose version
```

## Services neben der Anwendung

Die Produktions-Compose-Datei `deployment/docker-compose.prod.yml` startet die API, die Weboberfläche und einen einmaligen Migrations-Service. Drei Services braucht die Anwendung zusätzlich:

| Service | Wofür | Hinweis |
|--------|-------|---------|
| **PostgreSQL** | Alle Daten | Der Standalone-Stack nutzt PostgreSQL 18. |
| **S3 Object Storage** | Fotos, Videos, Audio und Bilder in Texten | Die Betriebsanleitung beschreibt Garage. |
| **Reverse Proxy mit TLS** | Die eine öffentliche Adresse, HTTPS | Er leitet `/api` an die API und alles andere an die Weboberfläche, siehe [Produktionsbetrieb](production#tls-und-reverse-proxy). |

Wenn du diese Services nicht selbst stellst, nutze `deployment/standalone/docker-compose.yml`. Sie bringt PostgreSQL, Garage und Caddy mit automatischem HTTPS mit. `deployment/standalone/init-env.sh` erzeugt die Konfiguration mit neuen Secrets. Die Datei im Root dient lokalen Tests.

Für Einladungen und Links zum Zurücksetzen von Passwörtern braucht die Anwendung außerdem einen **Mailserver** mit SMTP.

## Hardware

| Ressource | Minimum für den Standalone-Server |
|-----------|----------------------------------|
| vCPU | 2 |
| RAM | 4 GB |
| Platte | 20 GB, zusätzlich Platz für Fotos und Videos |

Die Datei `deployment/docker-compose.prod.yml` begrenzt die API auf 1 CPU und 768 MB RAM und die Weboberfläche auf 0,5 CPU und 128 MB. Den Rest brauchen Datenbank und Object Storage. Fotos und Videos der Teams füllen die Platte schneller als die Datenbank.

## Betriebssystem

Ein aktuelles Linux mit Docker, zum Beispiel Ubuntu LTS oder Debian.

## Netzwerk

**Eingehend:** Nur die Ports 80 und 443 des Reverse Proxy sind von außen erreichbar. Datenbank und Object Storage bleiben intern.

Für Standalone muss die Domain per DNS auf den Server zeigen. Caddy braucht die Ports 80 und 443, um das Zertifikat zu holen und zu erneuern. Der lokale Stack im Root öffnet nur HTTP-Port 80. Er eignet sich nicht für den öffentlichen Betrieb.

**Ausgehend** braucht der Server:

- die Registries der Container- und Basis-Images für Start und Bau,
- den Mailserver,
- einen äußeren Suchdienst für Adressen, wenn der Betreiber einen gewählt hat, siehe [Adresssuche einrichten](address-search).

Für den Import des Ortsverzeichnisses braucht der Server außerdem die Overpass-API. `GEOCODER_OVERPASS_URL` ist standardmäßig leer und nutzt dann `https://overpass-api.de/api/interpreter`.

Die Browser laden die Kartenbilder direkt vom eingestellten Kachelserver. `MAP_TILE_URL` ist standardmäßig leer. Damit gilt `https://tile.openstreetmap.de/{z}/{x}/{y}.png` von FOSSGIS e.V. in Deutschland. `MAP_TILE_ATTRIBUTION` ist standardmäßig leer und leitet die Quellenzeile aus dem Host ab. Die Einstellungen und deine Pflichten stehen unter [Adresssuche und Karten](production#adresssuche-und-karten).

**Eine Domain oder Subdomain**, die auf den Server zeigt.

## Optional

- **Uptime Kuma** oder ein anderes Monitoring auf einem eigenen Server, siehe [Monitoring](monitoring).
