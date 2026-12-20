---
title: Produktionsbetrieb
---

# Produktionsbetrieb

## Produktions-Compose-Datei

Für einen eigenen Server gibt es `deployment/standalone/`. Dieser Stack bringt PostgreSQL, Garage und Caddy mit automatischem HTTPS mit. Aus dem Repository [`Clavis-Rallye/Clavis`](https://github.com/Clavis-Rallye/Clavis) startest du ihn so:

```bash
git clone https://github.com/Clavis-Rallye/Clavis.git /opt/clavis
cd /opt/clavis
git checkout v0.9.1
cd deployment/standalone
./init-env.sh rallye.example.org
docker compose up -d --build --wait
```

Die Domain muss auf den Server zeigen. `init-env.sh` erzeugt `.env` aus `deployment/standalone/.env.example`, mit der Domain und sechs neuen Secrets. Bewahre eine Kopie getrennt vom Server auf.

`deployment/docker-compose.prod.yml` nutzt dagegen vorhandene Datenbank-, Storage- und Proxy-Services. Es startet API, Frontend und einen einmaligen Migrations-Service. Der Migrations-Service endet nach erfolgreicher Arbeit. Die folgenden Befehle und Standardwerte beziehen sich auf dieses Layout.

Die Produktionskonfiguration unterscheidet sich von der Entwicklungsumgebung durch:
- Keine Quell-Volume-Mounts (gebaut aus Images)
- `restart: unless-stopped` für API und Frontend
- Ressourcenlimits (CPU, RAM)
- Kein direkter Port-Zugriff auf Datenbank und Object Storage

## Secrets in `deployment/.env`

Alle Einstellungen und Secrets stehen in der Datei `deployment/.env`. Sie entsteht als Kopie von `deployment/.env.example` und ist per `.gitignore` vom Repository ausgeschlossen. Ersetze die Platzhalter für Datenbank, Storage und Schlüssel. Trage die öffentliche Adresse und den Hostnamen deiner Installation ein.

Das Projekt veröffentlicht keine Container-Images. Du baust sie aus dem ausgecheckten Release, wie `deployment/README.md` es beschreibt:

```bash
git checkout v0.9.1
docker build -t ghcr.io/clavis-rallye/clavis-api:0.9.1 src/backend
docker build -t ghcr.io/clavis-rallye/clavis-frontend:0.9.1 src/frontend
cd deployment
cp .env.example .env
# .env ausfüllen, mit IMAGE_TAG=0.9.1 und Werten aus deinem Passwort-Manager
docker compose -f docker-compose.prod.yml --env-file .env up -d --wait
```

Compose liest `.env` direkt. Wie du auf ein neues Release aktualisierst, steht unter [Updates](updating). Es gibt keine verschlüsselte Secrets-Datei im Repository und keinen Entschlüsselungsschritt. Die Werte gehören in einen Passwort-Manager, nicht in Git. `JWT_SECRET_KEY` und `HMAC_AUDIT_KEY` erzeugst du für jede Installation neu, zum Beispiel mit `openssl rand -base64 48`.

## TLS und Reverse Proxy

Der Anwendungs-Stack öffnet keine Host-Ports und terminiert kein TLS. Davor steht ein Reverse Proxy, der die eine öffentliche Adresse (z. B. `app.clavis-rallye.de`) per HTTPS bedient und nach Pfad weiterleitet:

| Pfad | Ziel |
|------|------|
| `/api/*` (inklusive WebSocket-Upgrade) | `clavis-api:8000` |
| alles andere | `clavis-web:80` |

Die Anwendung ist auf **eine Origin** ausgelegt: API und Frontend laufen unter derselben Domain, die API unter dem Pfad `/api`. Jeder Reverse Proxy mit TLS eignet sich, zum Beispiel Nginx Proxy Manager, Caddy oder Traefik. Im Standalone-Layout übernimmt `deployment/standalone/Caddyfile` diese Weiterleitung an die Services `api` und `frontend`. Caddy holt und erneuert das Zertifikat automatisch. Die Datei `docker-compose.yml` im Root dient lokalen Tests über HTTP.

## Einstellungen und ihre Standardwerte

Die Anwendung liest ihre Einstellungen beim Start aus Umgebungsvariablen. Fehlt eine Pflichtvariable oder ist ein Wert ungültig, startet die API nicht, und die Fehlermeldung nennt die Variable.

Die Tabellen nennen die Werte aus `deployment/.env.example` und der Produktions-Compose-Datei. `IMAGE_TAG` wählt die Images für Compose. Die Karteneinstellungen gehen an API und Frontend. Optionale Mail-Einstellungen dürfen fehlen. Dann startet die API und schreibt Nachrichten ins Log, statt sie zu senden.

### Pflicht

| Variable | Bedeutung |
|----------|-----------|
| `IMAGE_TAG` | Version der Container-Images. Kein Compose-Standard, die Vorlage setzt `0.9.1`. Siehe [Updates](updating) |
| `DATABASE_URL` | Verbindungs-URL der PostgreSQL-Datenbank mit Passwort |
| `S3_ACCESS_KEY`, `S3_SECRET_KEY` | Zugangsdaten des Object Storage |
| `JWT_SECRET_KEY` | Schlüssel für die Sitzungen, mindestens 32 Zeichen, zufällig |
| `HMAC_AUDIT_KEY` | Schlüssel für die Kette des Audit-Logs, mindestens 32 Zeichen, zufällig |
| `CORS_ORIGINS` | Die öffentliche Adresse der Installation, zum Beispiel `https://rallye.example.org` |
| `WEBAUTHN_RP_ID` | Der Hostname der Installation, zum Beispiel `rallye.example.org` |
| `WEBAUTHN_ORIGIN` | Die öffentliche Adresse mit `https://` |

### Allgemein

| Variable | Standard | Bedeutung |
|----------|----------|-----------|
| `ENVIRONMENT` | `production` | `production` schaltet JSON-Logs und das `Secure`-Merkmal der Cookies ein |
| `BRAND_NAME` | `Clavis` | Produktname in Kopfzeile, Fenstertitel und E-Mails, einer für die ganze Installation |
| `PUBLIC_BASE_URL` | leer | Die öffentliche Adresse für Links in E-Mails und für den Ergebnis-Link. Leer heißt: der Wert von `WEBAUTHN_ORIGIN` gilt. |
| `WEBAUTHN_RP_NAME` | `Clavis` | Der Name, den die Authenticator-App neben dem Code zeigt |
| `FORWARDED_ALLOW_IPS` | Das Netz des mitgelieferten Proxys. Standalone-Server: beide Subnetze des Netzes `web`, `CLAVIS_WEB_SUBNET` (standardmäßig `172.16.238.0/24`) und `CLAVIS_WEB_SUBNET_V6` (standardmäßig `fd00:172:16:238::/64`). Shared Services: `172.18.0.0/16`, das `proxy_network` | Adressen des Proxys vor der API. Die API nimmt die Client-Adresse nur bei einem Request von einer dieser Adressen aus dem Header `X-Forwarded-For`. Sie liest den Header von rechts und nimmt die erste Adresse, die kein vertrauter Proxy ist. Die Grenzen je Adresse gelten für diese Adresse. Setze nie `*`: Dann nimmt die API den ersten Eintrag des Headers, und den schreibt der Client selbst. |
| `CLAVIS_WEB_SUBNET` | `172.16.238.0/24` | Nur Standalone-Server. Das Subnetz des Netzes `web`. Bricht `docker compose up` mit „invalid pool request: Pool overlaps with other one on this address space“ ab, belegt ein anderes Netz des Hosts dieses Subnetz. Dann wählst du hier ein anderes. `FORWARDED_ALLOW_IPS` folgt ihm standardmäßig. |
| `CLAVIS_WEB_SUBNET_V6` | `fd00:172:16:238::/64` | Nur Standalone-Server. Das IPv6-Subnetz des Netzes `web`. Bricht `docker compose up` mit „invalid pool request: Pool overlaps with other one on this address space“ ab, belegt ein anderes Netz des Hosts dieses Subnetz. Dann wählst du hier ein anderes. `FORWARDED_ALLOW_IPS` folgt ihm standardmäßig. |

#### Die Client-Adresse hinter einem Proxy

Was du setzen musst, hängt vom Layout ab:

- **Standalone-Server mit dem mitgelieferten Caddy:** Du musst nichts setzen. Mit Docker Engine 27 oder neuer behält ein IPv6-Besucher seine eigene Adresse. Auf einem älteren Docker oder bei ausgeschaltetem ip6tables teilen sich IPv6-Besucher eine Adresse für die Grenzen je Adresse. Der Stack startet in jedem Fall.
- **Standalone-Server hinter einem eigenen Reverse Proxy auf demselben Host** (`CLAVIS_TRUSTED_PROXIES=private_ranges`): Dein Proxy hängt die Adresse des Clients an `X-Forwarded-For` an oder ersetzt den Header. Er reicht den Header des Clients nie allein durch. Ein gefälschter Eintrag links von der angehängten Adresse zählt nicht.
- **Ein Proxy auf einer anderen Maschine:** Trage seine Adresse in `FORWARDED_ALLOW_IPS` ein, nach dem Standard `172.16.238.0/24,fd00:172:16:238::/64`. Ohne sie gilt jeder Client als der Proxy.
- **Shared Services:** Dein Proxy ersetzt den Header durch die Adresse des Clients, die er sieht. In Nginx heißt das `proxy_set_header X-Forwarded-For $remote_addr;`. Liegt dein Proxy nicht in `172.18.0.0/16`, nenne in `FORWARDED_ALLOW_IPS` seine Adresse.

### Object Storage

| Variable | Standard | Bedeutung |
|----------|----------|-----------|
| `S3_BUCKET` | `clavis` | Bucket für Uploads. Die API legt ihn beim Start an, wenn er fehlt. |
| `S3_ENDPOINT` | `clavis-garage:3900` | Host und Port des S3-Service |
| `S3_SECURE` | `false` | TLS zum Storage. `false` passt zum internen HTTP-Endpoint von Garage. |
| `S3_REGION` | `us-east-1` | Die Region, für die der Storage Requests signiert. Sie muss der Einstellung des Storage entsprechen. |

Die Storage-Adresse und TLS lassen sich in `.env` ändern. Die Anwendung spricht S3. Die Betriebsanleitung beschreibt Garage als Storage.

### Anmeldung und Sitzungen

| Variable | Standard | Bedeutung |
|----------|----------|-----------|
| `SESSION_TIMEOUT_MINUTES` | `60` | Abmeldung nach so vielen Minuten ohne Aktivität |
| `PASSWORD_MIN_LENGTH` | `8` | Mindestlänge eines Passworts |
| `PASSWORD_CRITERIA_COUNT` | `3` | Wie viele der vier Zeichenarten ein Passwort braucht |
| `MAX_LOGIN_ATTEMPTS` | `5` | Fehlversuche bis zur Sperre eines Kontos |
| `LOCKOUT_DURATION_MINUTES` | `15` | Dauer der Sperre |
| `INVITATION_EXPIRY_DAYS` | `7` | Gültigkeit eines Einladungs-Links |

Die Grenzen für Anmeldeversuche und für Team-Codes und das Protokoll einer Abmeldung zählen je API-Prozess. Die mitgelieferten Compose-Dateien starten einen.

### E-Mail

| Variable | Standard | Bedeutung |
|----------|----------|-----------|
| `SMTP_HOST` | leer | Der Mailserver. Leer heißt: die Anwendung sendet nicht und schreibt jede Nachricht ins Log. |
| `SMTP_PORT` | `465` | Port des Mailservers |
| `SMTP_TLS_MODE` | `ssl` | `ssl` für Port 465, `starttls` für Port 587, `none` nur zum Testen |
| `SMTP_USERNAME`, `SMTP_PASSWORD` | leer | Zugangsdaten des Mailservers |
| `SMTP_TIMEOUT_SECONDS` | `20` | Wartezeit für einen Sendeversuch |
| `MAIL_FROM_ADDRESS` | leer | Absenderadresse, eine Adresse deiner Domain. Leer heißt: die Anwendung sendet nicht. |
| `MAIL_FROM_NAME` | `Clavis` | Absendername |
| `MAIL_REPLY_TO` | leer | Adresse für Antworten. **Setze sie auf ein Postfach, das jemand liest.** Leer heißt: kein Reply-To-Header, Antworten gehen an `MAIL_FROM_ADDRESS`. |

Die Anwendung sendet nur, wenn `SMTP_HOST` und `MAIL_FROM_ADDRESS` gesetzt sind. Ohne Mailserver startet sie trotzdem. Einladungen und Passwort-Links kommen dann nicht an. Die Verwaltung einer Organisation prüft den Versand mit einer Testnachricht, siehe [Organisation](../admin/organization).

### Adresssuche und Karten

| Variable | Standard | Bedeutung |
|----------|----------|-----------|
| `GEOCODER_UPSTREAM` | `none` | Äußerer Suchdienst: `none`, `nominatim` oder `photon`. `none` fragt nur das importierte Ortsverzeichnis. |
| `GEOCODER_UPSTREAM_URL` | leer | Adresse des Suchdienstes. Leer heißt: dessen öffentliche Instanz. |
| `GEOCODER_CONTACT` | leer | E-Mail-Adresse oder URL des Betreibers für die Kennung bei öffentlichen Suchdiensten |
| `GEOCODER_MAP_CENTRE` | leer | Startpunkt der Karte im Stationsformular als `lat,lng`. Leer heißt: Mitte des importierten Ortsverzeichnisses, sonst Augsburg. |
| `GEOCODER_OVERPASS_URL` | leer | Overpass-API für den Ortsimport. Leer heißt: `https://overpass-api.de/api/interpreter`. |
| `MAP_TILE_URL` | leer | Kachel-URL für beide Karten mit `{z}`, `{x}` und `{y}`. Leer heißt: `https://tile.openstreetmap.de/{z}/{x}/{y}.png`, FOSSGIS e.V. in Deutschland. |
| `MAP_TILE_ATTRIBUTION` | leer | Quellenzeile der Karten als HTML. Leer heißt: aus dem Host der Kachel-URL abgeleitet. Ein gesetzter Wert ersetzt die ganze Quellenzeile. |

`MAP_TILE_URL` gilt für die Karte im Stationsformular und die Kartenansicht der Stationen für Teilnehmende. Beide laden die Bilder direkt im Browser. Die API liefert URL und Quellenzeile über `/api/geocode/config`. Kann der Browser die Konfiguration nicht laden, fragen die Karten keinen Kachelserver an.

Das Frontend-Image leitet beim Start die erlaubte Karten-Origin seiner Content Security Policy aus `MAP_TILE_URL` ab. Sie gilt für Bilder und Verbindungen (`img-src` und `connect-src`). Ein Platzhalter `{s}.` wird dabei zum Subdomain-Platzhalter `*.`. Ändere die Werte in `.env` und erstelle API und Frontend mit dem Compose-Aufruf oben neu. Ein neuer Frontend-Build ist dafür nicht nötig.

**Wenn du den Standard behältst:** Lass die Quellenzeile mit OpenStreetMap-Mitwirkenden, FOSSGIS e.V., CC BY-SA 2.0 und dem Link „Fehler melden“ stehen. Die Karten verlinken direkt auf das Impressum. Trage dort eine erreichbare Kontaktadresse ein. Die Kacheln werden im Browser bis zu sieben Tage zwischengespeichert. Benenne FOSSGIS e.V. und den direkten Abruf der Kartenbilder in deiner Datenschutzerklärung.

**Wenn du einen anderen Server setzt:** Prüfe dessen Nutzungsbedingungen und die verlangten Quellenangaben. Für unbekannte Hosts zeigt die automatische Zeile OpenStreetMap-Mitwirkende und den Hostnamen. Ergänze die nötigen Angaben mit `MAP_TILE_ATTRIBUTION`. Passe auch die Datenschutzerklärung an den tatsächlichen Anbieter und dessen Datenverarbeitung an. Ein geänderter Wert schreibt einen bereits gespeicherten Rechtstext nicht um. Die Adresssuche ist getrennt von den Kartenbildern, siehe [Adresssuche einrichten](address-search).

### Logs

| Variable | Standard | Bedeutung |
|----------|----------|-----------|
| `AUDIT_LOG_RETENTION_DAYS` | `365` | Aufbewahrung der Audit-Dateien in Tagen |
| `APP_LOG_RETENTION_DAYS` | `90` | Aufbewahrung der Anwendungsdateien in Tagen |
| `ERROR_LOG_RETENTION_DAYS` | `90` | Aufbewahrung der Fehlerdateien in Tagen |
| `ACCESS_LOG_RETENTION_DAYS` | `90` | Aufbewahrung der Zugriffsdateien in Tagen |
| `AUDIT_LOG_COMPRESS_AFTER_DAYS` | `7` | Tage bis zum Packen rotierter Audit-Dateien, nur für das Bereinigungsskript |
| `LOG_COMPRESS_AFTER_DAYS` | `3` | Tage bis zum Packen rotierter Anwendungs-, Fehler- und Zugriffsdateien, nur für das Bereinigungsskript |

Das Skript `deployment/scripts/log-cleanup.sh` liest diese sechs Werte zuerst aus seiner Umgebung, dann aus `deployment/.env`, dann gilt der Standard. Es packt rotierte Dateien und löscht sie nach ihrem Alter, auch gepackte Dateien. Installiere dafür einen täglichen Cron-Job auf dem Server. Den Job und die Pfadeinstellungen findest du unter [Log-Bereinigung](monitoring#log-bereinigung).

Die Anwendung allein rotiert täglich um Mitternacht UTC. Sie nutzt die vier Aufbewahrungswerte als Anzahl der Tagesdateien je Stream. Beim Rotieren löscht sie die ältesten ungepackten Dateien über dieser Anzahl. Ein Tag ohne Eintrag erzeugt keine Datei. Das ersetzt keine Bereinigung nach Alter.

### Weitere Einstellungen

| Variable | Standard | Bedeutung |
|----------|----------|-----------|
| `LK_A_DAYS`, `LK_B_DAYS`, `LK_C_DAYS`, `LK_H_DAYS` | leer, wirksam: `90`, `90`, `365`, `365` | Die Löschfristen der Installation, siehe [Löschfristen und Backups](retention) |
| `ABANDONED_RUN_DAYS` | `60` | Ab wann ein nie beendeter Lauf als verlassen gilt |
| `BACKUP_ROTATION_DAYS` | `30` | Wie lange ein Backup gelöschte Daten noch enthält, solange die Betreiberkonsole keinen Wert nennt. Untere Grenze der Löschfristen. |
| `RESULT_LINK_DAYS` | `90` | Gültigkeit eines öffentlichen Ergebnis-Links |
| `MAX_FILE_SIZE_MB` | `10` | Höchstgröße eines Uploads, außer Videos |
| `MAX_VIDEO_FILE_SIZE_MB` | `100` | Höchstgröße eines Videos |
| `ENFORCE_ORG_ADMIN_TOTP` | `true` | Die Verwaltung einer Organisation muss die Zwei-Faktor-Anmeldung einrichten |
| `ALLOW_UNLIMITED_ORG_REGISTRATIONS` | `false` | `false`: die freie Registrierung einer Organisation schließt, sobald eine Organisation existiert |
| `LOGIN_RATE_LIMIT` | `10/minute` | Anmeldeversuche je Adresse |
| `POOL_SIZE`, `POOL_MAX_OVERFLOW` | `10`, `20` | Verbindungen zur Datenbank |

Die Rechtstexte der Installation sind keine Umgebungsvariablen. Der Betreiber schreibt sie in der [Betreiberkonsole](../operator/console#rechtstexte-der-installation).

## Lizenz von Clavis

Clavis steht unter der Clavis Public Licence 1.0. Das ist der Text der EUPL 1.2 mit einem Verkaufsverbot und einem festen Hinweis auf die Herkunft. Du darfst Clavis für jeden Zweck nutzen und ändern, aber nicht verkaufen. Gibst du eine geänderte Version weiter oder betreibst du sie für andere, musst du ihren Quellcode unter derselben Lizenz veröffentlichen. Jede Installation muss den Hinweis auf die Herkunft zeigen. Verbindlich ist der Text in [LICENSE.de](https://github.com/Clavis-Rallye/Clavis/blob/main/LICENSE.de).

## Lizenzhinweise der eingebundenen Software

Die Lizenzhinweise werden beim Bau mitgeliefert. Bewahre sie auf, wenn du das Frontend oder die Images weitergibst:

- **Frontend-Bundle:** `third-party-licenses.txt` neben den gebauten Dateien, erreichbar unter `/third-party-licenses.txt`. Im Frontend-Container liegt sie unter `/usr/share/nginx/html/third-party-licenses.txt`. Sie enthält die Hinweise der eingebundenen Pakete und der Flaggenschrift.
- **API-Image:** `/app/THIRD_PARTY_LICENSES.txt`. Die Datei enthält Namen, Versionen und Lizenzhinweise der installierten Python-Pakete.

## Die erste Organisation

Eine frische Installation hat keine Organisation. Es gibt zwei Wege zur ersten:

- **Betreiberkonsole.** Lege ein Betreiberkonto an und erstelle die Organisation dort. Das ist der empfohlene Weg.
- **Freie Registrierung.** Solange keine Organisation existiert, legt die Seite `/register/organization` eine Organisation mit ihrer ersten Verwaltung an.

Sobald eine Organisation existiert, ist die freie Registrierung geschlossen. Jede weitere Organisation entsteht in der Betreiberkonsole.

## Betreiberkonten

Die [Betreiberkonsole](../operator/console) hat keine Registrierung. Betreiberkonten entstehen und ändern sich nur mit Befehlen im API-Container:

```bash
cd deployment
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin create --email <adresse>     # erstes Konto, Passwort wird abgefragt
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin list                          # alle Konten mit Status
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin disable --email <adresse>     # sperrt die Anmeldung und beendet die Sitzung
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin enable --email <adresse>
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin reset-totp --email <adresse>  # beendet die offenen Sitzungen, nächste Anmeldung zeigt einen neuen QR-Code
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin set-password --email <adresse> # ohne aktuelles Passwort, beendet alle Sitzungen des Kontos
```

Die erste Anmeldung unter `/instance/login` zeigt einmalig den QR-Code für die Authenticator-App. Danach braucht jede Anmeldung Passwort und Code. Jeder dieser Befehle steht danach im Protokoll der Konsole, mit „Server-Befehl“ als Betreiber.

## Demo-Inhalt

Eine Organisation lässt sich mit einer fertigen Beispiel-Rallye füllen: drei Stationen, sieben Aufgaben aller Typen, in Deutsch und Englisch. Die Organisation entsteht vorher in der Betreiberkonsole, mit beiden Inhaltssprachen.

```bash
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli demo-content load --org-slug <slug>
```

Der Befehl verweigert mit Exit-Code 2, wenn der Slug fehlt, die Organisation archiviert ist oder die Beispiel-Rallye schon vorhanden ist. `--replace` lädt sie neu und lässt bestehende Läufe unberührt. Die letzte Aufgabe erwartet einen QR-Code mit dem Text `CLAVIS-DEMO-ZIEL`.
