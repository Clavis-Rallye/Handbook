---
title: Updates einspielen
---

# Updates einspielen

Ein Update installiert ein neues Release aus seinem Code. Das Projekt veröffentlicht keine Container-Images, also baust du die Images aus dem Release-Tag, das du auscheckst. Die API migriert die Datenbank selbst, wenn sie startet.

Lies zuerst die Release Notes der neuen Version. Sie stehen auf der [Release-Seite](https://github.com/Clavis-Rallye/Clavis/releases) des Repositorys, und das Handbuch hat unter **Releases** eine Seite je Version. Dort steht jeder Schritt, den ein Release über die Schritte dieser Seite hinaus braucht.

## Standalone-Server

In `deployment/standalone`:

```bash
./backup.sh
git fetch --tags
git checkout <das neue Release-Tag>
docker compose build
docker compose down --remove-orphans
docker compose up -d --wait
```

| Schritt | Was passiert |
|---------|--------------|
| `./backup.sh` | Das Backup von Datenbank, Object Storage und Logs, siehe [Datenbank](database#standalone-server) |
| `git fetch --tags`, `git checkout` | Der Code des neuen Releases |
| `docker compose build` | Baut die neuen Images. Die alte Version läuft währenddessen weiter |
| `docker compose down --remove-orphans` | Entfernt die Container und die Netze, auch den Container eines Service, den das neue Release nicht mehr hat |
| `docker compose up -d --wait` | Legt die Container und Netze des neuen Releases an und wartet, bis jeder Service healthy ist. Die API migriert die Datenbank bei ihrem Start |

Die Reihenfolge mit `down` ist nötig. `up` allein bindet ein geändertes Netz nicht richtig ein. Compose 2.33 hält dann mit „network ... not found“ an. Compose 5.7 endet ohne Fehler, aber Caddy antwortet mit 502.

:::danger Nie `down -v`
`down` trägt nie `-v`. Mit `-v` löscht Docker die Volumes mit der Datenbank, den gespeicherten Fotos, Videos und Tonaufnahmen und den Logs.
:::

Die Seite ist von `down` bis zum Ende von `up` weg: 54 Sekunden auf einem Testrechner, für ein Release ohne Datenbankmigration. Eine Migration braucht ihre eigene Zeit dazu.

## Shared Services

In dieser Aufteilung stellt der Host PostgreSQL, den Object Storage und den Reverse Proxy. Die Befehle laufen im Root des Repositorys, dann in `deployment/`.

1. Sichere Datenbank und Object Storage mit den Werkzeugen deines Hosts, siehe [Datenbank](database#shared-services).
2. Baue die Images des neuen Releases. Ihr Tag ist das Release ohne das `v`:

   ```bash
   export CLAVIS_RELEASE=v0.9.1   # das neue Release
   git fetch --tags
   git checkout "$CLAVIS_RELEASE"
   docker build -t ghcr.io/clavis-rallye/clavis-api:"${CLAVIS_RELEASE#v}" src/backend
   docker build -t ghcr.io/clavis-rallye/clavis-frontend:"${CLAVIS_RELEASE#v}" src/frontend
   ```

3. Setze `IMAGE_TAG` in `deployment/.env` auf das Release ohne das `v`, zum Beispiel `IMAGE_TAG=0.9.1`.
4. Starte die neue Version:

   ```bash
   cd deployment
   docker compose -f docker-compose.prod.yml --env-file .env up -d --wait
   ```

   Der einmalige Service `migrate` führt zuerst die Datenbankmigrationen aus. Die API startet erst, wenn er ohne Fehler geendet hat.

## Nach dem Update prüfen

```bash
curl -s https://<deine-domain>/api/health
# erwartet: {"status":"ok","database":"connected","storage":"connected"}
```

Prüfe dann im Browser: Die Startseite lädt, die Anmeldung funktioniert, und ein bestehender Lauf ist unverändert.

## Der Weg zurück

Ob der Weg zurück das Backup braucht, hängt an den Datenbankmigrationen zwischen den beiden Versionen. Die Release Notes sagen, ob eine Version die Datenbank migriert.

- **Keine Migration zwischen den beiden Versionen.** Installiere das frühere Release mit denselben Schritten wie oben. Auf dem Standalone-Server checkst du das frühere Tag aus. Bei Shared Services setzt du das frühere `IMAGE_TAG`. Seine Images bleiben auf dem Host, bis du sie entfernst.
- **Eine Migration zwischen den beiden Versionen.** Das frühere Release allein ist kein Weg zurück. Sein Image antwortet auf der migrierten Datenbank mit „Can't locate revision“. Stelle das Backup von vor dem Update wieder her, siehe [Datenbank](database#restore), und installiere das frühere Release mit seiner eigenen Stack-Datei.

:::warning Datenverlust
Ein Restore verwirft alles, was nach dem Backup entstand: Antworten, Punkte und Chatnachrichten. Prüfe während einer laufenden Veranstaltung zuerst, ob sich das Problem nach vorn beheben lässt.
:::

## Backups

Das Update legt selbst kein Backup an. Nimm es als ersten Schritt, wie oben. Wie du Backups automatisierst und wiederherstellst: [Datenbank](database).
