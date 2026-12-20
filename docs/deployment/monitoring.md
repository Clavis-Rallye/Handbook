---
title: Monitoring & Logs
---

# Monitoring & Logs

## Health-Endpoint

```
GET /api/health
```

Gibt einen JSON-Status zurück:

```json
{
  "status": "ok",
  "database": "connected",
  "storage": "connected"
}
```

Sind Datenbank und Object Storage erreichbar, antwortet der Endpoint mit HTTP 200. Fällt eine Komponente aus, wird `status` zu `degraded`, das betroffene Feld nennt die Ursache (z. B. `error: …` oder `bucket_missing`) und der Endpoint antwortet mit HTTP 503 — externe Monitore sollten deshalb den HTTP-Status prüfen.

Nutze diesen Endpoint für externe Monitoring-Systeme (z. B. Uptime Kuma).

## Log-Streams

Clavis schreibt vier Log-Dateien:

| Stream | Pfad | Inhalt |
|--------|------|--------|
| `audit.log` | `/var/log/clavis/audit.log` | Sicherheitsrelevante Ereignisse (HMAC-Kette) |
| `application.log` | `/var/log/clavis/application.log` | Anwendungs-Logs |
| `error.log` | `/var/log/clavis/error.log` | Fehler und Exceptions |
| `access.log` | `/var/log/clavis/access.log` | HTTP-Requests |

Die Pfade gelten im API-Container. Die Logs liegen im Docker-Volume `clavis-logs` und rotieren täglich.

## Aufbewahrungsfristen

Setze die Fristen in `deployment/.env`. Die Anwendung und das Bereinigungsskript `deployment/scripts/log-cleanup.sh` lesen dieselben Variablen:

| Stream | Variable | Standard |
|--------|----------|----------|
| Audit-Logs | `AUDIT_LOG_RETENTION_DAYS` | 365 Tage |
| App-Logs | `APP_LOG_RETENTION_DAYS` | 90 Tage |
| Error-Logs | `ERROR_LOG_RETENTION_DAYS` | 90 Tage |
| Access-Logs | `ACCESS_LOG_RETENTION_DAYS` | 90 Tage |

Die Anwendung rotiert die Dateien täglich um Mitternacht UTC. Sie nutzt den Wert je Stream als Anzahl aufbewahrter Tagesdateien. Beim Rotieren löscht sie die ältesten ungepackten Dateien über dieser Anzahl. Ein Tag ohne Eintrag erzeugt keine Datei. Bei wenig Aktivität können Dateien deshalb älter als die Frist werden.

## Log-Bereinigung

Das Skript `deployment/scripts/log-cleanup.sh` löscht rotierte Dateien nach ihrem Alter, auch gepackte Dateien. Es liest die Fristen aus der Tabelle. Zum Packen mit gzip liest es `AUDIT_LOG_COMPRESS_AFTER_DAYS` (Standard 7 Tage) für Audit-Dateien und `LOG_COMPRESS_AFTER_DAYS` (Standard 3 Tage) für Anwendungs-, Fehler- und Zugriffsdateien.

Für alle sechs Werte liest das Skript zuerst seine Umgebung, dann die Datei `ENV_FILE`, dann gilt der Standard. Ohne `ENV_FILE` liest es `deployment/.env` neben dem Ordner `scripts/`. Ohne `LOG_DIR` sucht es die Logs in `/var/log/clavis`.

Installiere auf dem Server einen täglichen Cron-Job. Das Skript läuft auf dem Host. Setze `LOG_DIR` deshalb auf den Ordner des Volumes auf dem Host. Für eine Installation unter `/opt/clavis` trägst du mit `crontab -e` ein:

```bash
0 4 * * * LOG_DIR="$(docker volume inspect clavis-logs --format '{{ .Mountpoint }}')" ENV_FILE=/opt/clavis/deployment/.env /opt/clavis/deployment/scripts/log-cleanup.sh >> /var/log/clavis-log-cleanup.log 2>&1
```

Passe die Installationspfade an. Der Cron-Job braucht Zugriff auf Docker und Schreibrechte für die Log-Dateien und `/var/log/clavis-log-cleanup.log`. Ohne diesen Job rotiert die Anwendung weiter, bereinigt aber nicht verlässlich nach Alter.

## Externer Monitoring-Dienst

Empfehlung: **Uptime Kuma** auf einem separaten Server, der den Health-Endpoint alle 60 Sekunden abfragt und Alarm-Benachrichtigungen (z. B. Telegram) sendet.
