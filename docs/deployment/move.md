---
title: Umzug auf einen Standalone-Server
---

# Umzug auf einen Standalone-Server

Eine Installation mit Shared Services kann mit allen Daten auf einen Standalone-Server umziehen. Vier Dinge ziehen um: die Datenbank, der Object Storage, das Audit-Log und zwei Schlüssel aus der `.env`. Beide Seiten laufen auf demselben Release. Aktualisiere erst nach dem Umzug, nicht währenddessen.

## Zwei Schlüssel ziehen mit

Übernimm `JWT_SECRET_KEY` und `HMAC_AUDIT_KEY` aus der alten `.env` in die neue. Alle anderen Secrets der neuen `.env` bleiben, wie `init-env.sh` sie geschrieben hat. Das Datenbank-Passwort und die Schlüssel des Object Storage gehören zum neuen Stack.

| Schlüssel | Was an ihm hängt | Mit einem anderen Schlüssel |
|---|---|---|
| `JWT_SECRET_KEY` | Die Sitzungen und die Adresse jedes veröffentlichten Ergebnis-Links. Die Datenbank speichert nur einen Hash dieser Adresse | Die alte Adresse eines Links öffnet weiter. Die App zeigt aber eine neue Adresse für denselben Link, und die antwortet mit „nicht gefunden“. Alle müssen sich neu anmelden |
| `HMAC_AUDIT_KEY` | Die Hash-Kette des Audit-Logs. Die API setzt die Kette des umgezogenen Logs fort | Die alten und die neuen Einträge bilden keine Kette mehr |

## Die Schritte

1. **Den Standalone-Server installieren**, wie unter [Produktion](production) und in `deployment/README.md` beschrieben, mit dem Release der alten Installation. Lege kein Betreiberkonto und keine Organisation an. Der Import ersetzt die ganze Datenbank. Damit bis zum Ende niemand die Seite erreicht, trage `CLAVIS_HTTP_PORT=127.0.0.1:80` und `CLAVIS_HTTPS_PORT=127.0.0.1:443` in die `.env` ein.
2. **Die zwei Schlüssel übernehmen**, siehe oben.
3. **Die alte Installation anhalten**, damit sich während des Umzugs keine Daten ändern. Auf dem alten Host in `deployment/`:

   ```bash
   docker compose -f docker-compose.prod.yml --env-file .env stop api frontend
   ```

4. **Die Datenbank umziehen.** Schreibe auf dem alten Host einen Dump der Datenbank aus `DATABASE_URL` mit `pg_dump -Fc`. Kopiere ihn auf den neuen Server als `deployment/standalone/clavis.dump`. Der neue Stack läuft mit PostgreSQL 18 und liest einen Dump von PostgreSQL 18 oder älter. Auf dem neuen Server in `deployment/standalone`:

   ```bash
   docker compose stop api
   docker compose exec -T db psql -U clavis -d clavis -c 'DROP SCHEMA public CASCADE; CREATE SCHEMA public;'
   docker compose exec -T db pg_restore -U clavis -d clavis --no-owner --no-privileges < clavis.dump
   ```

   Beim ersten Start hat die API die Tabellen einer leeren Datenbank angelegt. `DROP SCHEMA` entfernt sie, damit der Dump in ein leeres Schema geht. `--no-owner --no-privileges` gibt jede Tabelle dem Benutzer `clavis` des neuen Stacks, egal wem sie auf dem alten Host gehörte.

5. **Den Object Storage umziehen.** Kopiere den Bucket des alten Speichers in einen Ordner `objects/`, zum Beispiel mit `rclone sync <remote des alten Speichers>:<bucket> objects`. Kopiere den Ordner auf den neuen Server nach `deployment/standalone`. Lade ihn dort in den Bucket `clavis` des neuen Stacks:

   ```bash
   set -a; . ./.env; set +a
   docker run --rm --network clavis_backend -v "$PWD/objects:/objects:ro" -e RCLONE_CONFIG=/dev/null \
     -e RCLONE_CONFIG_NEW_TYPE=s3 -e RCLONE_CONFIG_NEW_PROVIDER=Other \
     -e RCLONE_CONFIG_NEW_ENDPOINT=http://garage:3900 -e RCLONE_CONFIG_NEW_REGION=us-east-1 \
     -e RCLONE_CONFIG_NEW_FORCE_PATH_STYLE=true \
     -e RCLONE_CONFIG_NEW_ACCESS_KEY_ID="$S3_ACCESS_KEY" -e RCLONE_CONFIG_NEW_SECRET_ACCESS_KEY="$S3_SECRET_KEY" \
     rclone/rclone:1.75.1 sync /objects new:clavis
   ```

   Führe denselben Befehl mit `check` statt `sync` aus. Er muss 0 Unterschiede melden.

6. **Das Audit-Log umziehen.** Die API hält das Audit-Log `AUDIT_LOG_RETENTION_DAYS` Tage, im Standard 365. Es bleibt auf dem alten Host, wenn du es nicht mitnimmst. Auf dem alten Host:

   ```bash
   docker run --rm --volumes-from clavis-api -v "$PWD:/backup" alpine:3 \
     tar czf /backup/clavis-logs.tar.gz -C / var/log/clavis
   ```

   Kopiere `clavis-logs.tar.gz` auf den neuen Server nach `deployment/standalone`. Ersetze dort die Logs der leeren Installation:

   ```bash
   docker compose rm -sf api
   docker volume rm clavis_api_logs
   docker compose create api
   docker run --rm --volumes-from "$(docker compose ps -aq api)" -v "$PWD:/backup:ro" alpine:3 \
     tar xzf /backup/clavis-logs.tar.gz -C /
   ```

7. **Starten und prüfen.** Starte mit `docker compose up -d --wait`. Der Health-Check antwortet mit `{"status":"ok","database":"connected","storage":"connected"}`. Vergleiche die Zeilenzahlen der Tabellen auf beiden Seiten. Nimm dann die zwei Port-Zeilen aus der `.env`, richte den DNS-Eintrag auf den neuen Server und starte `docker compose up -d` noch einmal. Melde dich mit einem Konto der alten Installation an und öffne eine Foto-Antwort aus einem früheren Lauf.
8. **Die alten Daten löschen.** Wenn der neue Server läuft, lösche die Kopien des Umzugs: den Dump, den Ordner `objects/` und das Log-Archiv. Lösche dann die Datenbank, den Bucket und die Logs auf dem alten Host. Behalte die Backups des alten Hosts nur so lange, wie deine Löschfristen es erlauben.

:::tip Verschlüsselung gleich mit einrichten
Ein Umzug auf einen frischen Host ist der richtige Moment für ein verschlüsseltes Volume. Richte es vor Schritt 1 ein, siehe [Verschlüsselung im Ruhezustand](encryption).
:::
