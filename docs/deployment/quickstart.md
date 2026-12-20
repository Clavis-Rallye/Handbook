---
title: Schnellstart (lokal)
---

# Schnellstart (lokal)

Diese Anleitung startet Clavis auf deinem eigenen Rechner, zum Ausprobieren, für Entwicklung und Tests. Ein Skript erledigt alle Schritte in einem Aufruf. Das ist ein Probeaufbau und keine Serverinstallation. Für einen eigenen Server siehe [Produktionsbetrieb](production).

## Voraussetzungen

- Git
- Docker mit Compose 2.20 oder neuer, unter Windows und macOS Docker Desktop
- curl
- etwa 4 GB Arbeitsspeicher für Docker

Unter Windows läuft das Skript in WSL 2 oder Git Bash.

## Mit dem Skript starten

```bash
git clone https://github.com/Clavis-Rallye/Clavis.git
cd Clavis
./scripts/quickstart.sh
```

Der erste Lauf baut die Images und dauert einige Minuten. Das Skript arbeitet in dieser Reihenfolge:

1. **Prüfen.** Es prüft, ob `docker`, `docker compose` und `curl` vorhanden sind. Fehlt eines, bricht es mit einer Meldung ab.
2. **Einstellungen schreiben.** Gibt es noch keine `.env`, kopiert es `.env.example` nach `.env` und setzt `JWT_SECRET_KEY` und `HMAC_AUDIT_KEY` auf zwei frisch erzeugte Schlüssel. Eine vorhandene `.env` lässt es unverändert.
3. **Bauen und starten.** Es baut die Images mit `docker compose build`. Gibt es einen Stack eines früheren Laufs, entfernt es dessen Container und Netze mit `docker compose down --remove-orphans` und behält die Daten-Volumes. Dann ruft es `docker compose up -d --wait` auf. Der Aufruf wartet, bis alle Services healthy sind.
4. **Zustand prüfen.** Es fragt `/api/health` ab und erwartet den Status 200.
5. **Betreiberkonto anlegen.** Es legt im API-Container das Betreiberkonto `operator@example.org` an, mit einem zufälligen Passwort.
6. **Erste Organisation anlegen.** Über `POST /api/auth/register` legt es die Organisation „Demo“ mit dem Slug `demo` an, zusammen mit ihrer Verwaltung `admin@example.org` und einem zufälligen Passwort. So registriert sich nur die erste Organisation einer Installation.
7. **Demo-Inhalt laden.** Es lädt die Beispiel-Rallye in die Organisation, siehe [Der Demo-Inhalt](#der-demo-inhalt).
8. **Anmeldungen ausgeben.** Es schreibt die Adresse und beide Anmeldungen in die Datei `.quickstart-accounts` und gibt sie aus.

Die Schritte 5 bis 7 laufen nur, solange die Datei `.quickstart-accounts` fehlt. Du kannst das Skript jederzeit erneut aufrufen: Es baut und startet den Stack neu, behält seine Daten und gibt die Anmeldungen wieder aus.

### Was das Skript am Ende ausgibt

```text
Clavis is running at http://localhost

Organization "Demo", with the demo rallye:
  sign in at  http://localhost/login
  e-mail      admin@example.org
  password    Clavis-…-2

Operator console, above all organizations:
  sign in at  http://localhost/instance/login
  e-mail      operator@example.org
  password    Clavis-…-1

Both accounts set up an authenticator app at the first sign-in.

Stop:            docker compose stop
Remove all data: docker compose down -v && rm .env .quickstart-accounts
```

Die Passwörter erzeugt das Skript bei jedem neuen Aufbau neu. Die Datei `.quickstart-accounts` enthält sie im Klartext und ist nur für dein Benutzerkonto lesbar. Sie und `.env` gehören nicht in Git.

### Variablen und ein anderer Port

Das Skript liest eine Variable:

| Variable | Standard | Wirkung |
|----------|----------|---------|
| `CLAVIS_HTTP_PORT` | nicht gesetzt, der Stack nutzt Port 80 | Port, unter dem der Stack auf deinem Rechner antwortet |

Ist Port 80 belegt, starte mit einem anderen Port:

```bash
CLAVIS_HTTP_PORT=8080 ./scripts/quickstart.sh
```

Der Stack antwortet dann unter `http://localhost:8080`. Der erste Lauf schreibt den Port in die `.env`. Spätere Aufrufe des Skripts und von `docker compose` lesen ihn von dort. Gibt es die `.env` schon, trägt das Skript den Port nicht ein. Setze dann `CLAVIS_HTTP_PORT` selbst in der `.env`.

Alle anderen Einstellungen übernimmt das Skript aus `.env.example`. `SMTP_HOST` ist dort leer. Ohne Mailserver schreibt die Anwendung Nachrichten ins Log, statt sie zu senden. `MAP_TILE_URL` und `MAP_TILE_ATTRIBUTION` sind ebenfalls leer. Damit gelten die FOSSGIS-Kacheln und die automatisch abgeleitete Quellenzeile, siehe [Adresssuche und Karten](production#adresssuche-und-karten).

## Die erste Anmeldung

Beide Konten richten bei der ersten Anmeldung eine Authenticator-App ein. Halte dafür eine solche App auf deinem Telefon bereit.

### Verwaltung der Organisation

1. Öffne `http://localhost/login` und melde dich mit E-Mail und Passwort der Verwaltung an.
2. Statt der Anwendung erscheint die Seite **Zwei-Faktor-Authentifizierung aktivieren**. Die Sitzung ist bis zum Abschluss dieser Einrichtung eingeschränkt. Der Rest der Anwendung ist erst danach verfügbar.
3. Scanne den QR-Code mit deiner Authenticator-App oder trage den angezeigten Geheimcode von Hand ein.
4. Gib den Code der App im Feld **6-stelliger Verifizierungscode** ein und wähle **Verifizieren und aktivieren**.
5. Die Seite zeigt die **Wiederherstellungscodes**. Jeder Code gilt einmal, falls du dein Gerät verlierst. Bewahre sie auf, setze den Haken bei **Ich habe meine Wiederherstellungscodes gespeichert** und wähle **Fertig**.

Danach bist du vollständig angemeldet. Jede weitere Anmeldung fragt nach dem Code der App.

### Betreiberkonsole

Die Betreiberkonsole hat eine eigene Anmeldung und eine eigene Einrichtung.

1. Öffne `http://localhost/instance/login`, die Seite **Betreiber-Anmeldung**.
2. Gib E-Mail-Adresse und Passwort des Betreiberkontos ein. Lass das Feld **TOTP-Code** bei der ersten Anmeldung leer.
3. Unter **Zwei-Faktor-Schutz einrichten** scannst du den QR-Code mit der Authenticator-App.
4. Gib den sechsstelligen Code ein und wähle **Code bestätigen**.

Ab dann ist die Anmeldung als Betreiber nur noch mit Code möglich.

## Der Demo-Inhalt

Das Skript lädt den Demo-Inhalt mit diesem Befehl:

```bash
docker compose exec -T api python -m app.cli demo-content load --org-slug demo --enable-languages
```

Der Befehl legt in der Organisation eine veröffentlichte Rallye an: „Clavis-Demo: Augsburger Altstadt“. Sie hat drei Stationen (Rathausplatz, Perlachturm, Fuggerei) und sieben Aufgaben: zwei vom Typ Foto, eine vom Typ Text, drei vom Typ Quiz und eine vom Typ QR-Code. Die Aufgabe mit dem QR-Code erwartet einen Code mit dem Text `CLAVIS-DEMO-ZIEL`.

Alle Texte liegen in Deutsch und Englisch vor. Der Schalter `--enable-languages` fügt der Organisation die Sprachen des Demo-Inhalts hinzu, die ihr fehlen. Eine neue Organisation hat nur Deutsch. Nach dem Laden hat sie Deutsch und Englisch.

### Das Proxy-Netz

Der Stack gibt seinem Proxy-Netz zwei feste Subnetze: `172.16.239.0/24` und das private IPv6-Subnetz `fd00:172:16:239::/64`. Hält `docker compose up` mit der Meldung „invalid pool request: Pool overlaps with other one on this address space“ an, belegt ein anderes Netz auf deinem Rechner schon eines davon. Dann wählst du mit `CLAVIS_FRONTEND_SUBNET` oder `CLAVIS_FRONTEND_SUBNET_V6` in der `.env` ein anderes.

## Auf eine neue Version aktualisieren

Führe im Root des Repositorys aus:

```bash
git pull
./scripts/quickstart.sh
```

Das Skript baut die neuen Images, während der alte Stack noch läuft. Dann entfernt es die Container und die Netze des alten Stacks, nie die Volumes, und startet den neuen Stack. Es behält `.env`, `.quickstart-accounts` und die Daten.

## Stoppen und alle Daten entfernen

Stoppen:

```bash
docker compose stop
```

Die Daten bleiben in den Docker-Volumes erhalten. Ein neuer Aufruf des Skripts startet den Stack wieder.

Alle Daten entfernen:

```bash
docker compose down -v && rm .env .quickstart-accounts
```

Der Befehl löscht die Container, die Volumes mit Datenbank und Dateien, die Einstellungen und die Datei mit den Anmeldungen. Der nächste Aufruf des Skripts beginnt von vorn.

## Der Weg von Hand

Dieselben Schritte ohne Skript, nach dem Klonen im Root:

```bash
cp .env.example .env
```

Öffne `.env` und ersetze die Platzhalter von `JWT_SECRET_KEY` und `HMAC_AUDIT_KEY`. Erzeuge beide Schlüssel neu, jeden mit `openssl rand -hex 32`.

Die Vorlage im Root gilt für den lokalen Stack. `deployment/.env.example` beschreibt dagegen das Layout mit vorhandenen Server-Services. Für einen eigenen Server nutze `deployment/standalone/`, siehe [Produktionsbetrieb](production).

```bash
docker compose up -d --build --wait
curl http://localhost/api/health
```

Die Zustandsprüfung antwortet mit `{"status":"ok","database":"connected","storage":"connected"}`.

| Service | URL |
|--------|-----|
| Anwendung | http://localhost |
| Betreiberkonsole | http://localhost/instance/login |
| API-Beschreibung (OpenAPI) | http://localhost/api/openapi.json |
| Zustandsprüfung | http://localhost/api/health |

Die Betreiberkonsole braucht ein eigenes Betreiberkonto. Lege es im API-Container an:

```bash
docker compose exec api python -m app.cli instance-admin create --email <adresse>
```

Der Befehl fragt nach dem Passwort. Ist die Variable `INSTANCE_ADMIN_PASSWORD` im Container gesetzt, nimmt er das Passwort von dort. Das Passwort muss die Passwortregeln erfüllen: die Mindestlänge aus `PASSWORD_MIN_LENGTH` (Standard 8) und so viele der vier Merkmale Großbuchstabe, Kleinbuchstabe, Ziffer und Sonderzeichen, wie `PASSWORD_CRITERIA_COUNT` verlangt (Standard 3).

Eine frische Installation hat keine Organisation. Solange das so ist, legt die Seite `http://localhost/register/organization` die erste Organisation mit ihrer Verwaltung an. Dieser Weg braucht keinen Mailserver. Danach folgt die Einrichtung des zweiten Faktors wie oben.

Die Beispiel-Rallye lädst du mit dem Slug deiner Organisation:

```bash
docker compose exec api python -m app.cli demo-content load --org-slug <slug> --enable-languages
```

Mehr zu diesem Befehl steht unter [Produktion](production#demo-inhalt).

## Lizenz von Clavis

Clavis steht unter der Clavis Public Licence 1.0. Das ist der Text der EUPL 1.2 mit einem Verkaufsverbot und einem festen Hinweis auf die Herkunft. Du darfst Clavis für jeden Zweck nutzen und ändern, aber nicht verkaufen. Gibst du eine geänderte Version weiter oder betreibst du sie für andere, musst du ihren Quellcode unter derselben Lizenz veröffentlichen. Jede Installation muss den Hinweis auf die Herkunft zeigen. Verbindlich ist der Text in [LICENSE.de](https://github.com/Clavis-Rallye/Clavis/blob/main/LICENSE.de).

## Lizenzhinweise der eingebundenen Software

Die Lizenzhinweise werden beim Bau mitgeliefert. Bewahre sie auf, wenn du das Frontend oder die Images weitergibst:

- **Frontend-Bundle:** `third-party-licenses.txt` neben den gebauten Dateien, erreichbar unter `/third-party-licenses.txt`. Im Frontend-Container liegt sie unter `/usr/share/nginx/html/third-party-licenses.txt`. Sie enthält die Hinweise der eingebundenen Pakete und der Flaggenschrift.
- **API-Image:** `/app/THIRD_PARTY_LICENSES.txt`. Die Datei enthält Namen, Versionen und Lizenzhinweise der installierten Python-Pakete.
