---
title: Datenbank
---

# Datenbank

Clavis speichert alle Daten in **PostgreSQL**. Änderungen am Datenmodell werden über
**Migrationen** eingespielt; die Anwendung bringt sie selbst mit.

## Migrationen

Migrationen laufen bei jedem Deploy automatisch (siehe [Updates](updating)). Schlägt eine
Migration fehl, bricht das Deploy ab und die laufende Version bleibt unverändert.

Manuell prüfen, auf welchem Stand die Datenbank ist:

```bash
docker exec clavis-api alembic current
```

Manuell nachziehen (normalerweise nicht nötig):

```bash
docker exec clavis-api alembic upgrade head
```

:::warning Migrationen nicht zurücknehmen
Alembic kann Migrationen theoretisch rückwärts ausführen (`downgrade`). Tu das im
Produktivbetrieb **nicht** — es kann Daten unwiederbringlich verwerfen. Der sichere Weg
zurück ist das Wiederherstellen eines Backups (siehe unten).
:::

## Backup

### Standalone-Server

Auf dem Standalone-Server sichert `./backup.sh` im Ordner `deployment/standalone`. Das Skript legt drei Dateien mit demselben Zeitstempel in `backups/` ab:

| Datei | Inhalt |
|---|---|
| `clavis-db-<zeitstempel>.dump` | Die Datenbank, erstellt mit `pg_dump` bei laufender Anwendung |
| `clavis-objects-<zeitstempel>.tar.gz` | Der Object Storage mit Fotos, Videos, Audio und Bildern. Garage hält für die Sekunden der Kopie an |
| `clavis-logs-<zeitstempel>.tar.gz` | Die Logdateien der API mit dem Audit-Log |

Das Skript löscht Backups, die älter sind als `BACKUP_KEEP_DAYS` Tage, im Standard 30. Setze `BACKUP_ROTATION_DAYS` in der `.env` auf dieselbe Zahl. Ein anderes Ziel als `backups/` wählst du mit `BACKUP_DIR`.

Während der Kopie des Object Storage schlagen Uploads fehl. Lass das Skript deshalb nachts laufen, täglich per Cron:

```bash
# crontab -e
15 3 * * * /opt/clavis/deployment/standalone/backup.sh >> /var/log/clavis-backup.log 2>&1
```

Passe den Pfad an den Ort deiner Installation an.

### Shared Services

Bei Shared Services sicherst du die Datenbank und den Object Storage mit den Werkzeugen deines Hosts. Sichere vor jedem Update.

:::danger Backups gehören vom Server herunter
Die Backups liegen **auf demselben Rechner** wie die Datenbank. Fällt die Festplatte
aus oder wird der Server kompromittiert, sind sie mit weg. Kopiere sie regelmäßig auf ein
anderes System (z. B. per `rsync`/`restic` auf einen Backup-Storage). Das ist eine
Betreiber-Aufgabe und **nicht** Teil der ausgelieferten Skripte.
:::

## Backups und Löschfristen

Die Anwendung löscht Daten nach ihren Löschfristen. Ein älteres Backup enthält diese Daten noch, bis es selbst gelöscht ist. Halte deshalb drei Dinge zusammen:

- wie lange deine Backups wirklich aufbewahrt werden, auch die Kopien auf anderen Systemen,
- die Einstellung `BACKUP_ROTATION_DAYS`, die diese Dauer der Anwendung nennt,
- die Dauer, die in der Datenschutzerklärung steht.

Mehr dazu unter [Löschfristen und Backups](retention).

## Restore

Auf dem Standalone-Server folgst du der Anleitung im Abschnitt „Backup and restore“ der Datei `deployment/README.md` der Version, die du betreibst. Release und `.env` müssen die des Backups sein. Die Anleitung spielt den Object Storage und den Datenbank-Dump zurück und startet den Stack danach neu. Auf einem neuen Server klonst du das Repository, checkst dieselbe Version aus und legst die gesicherte `.env` in `deployment/standalone` ab.

Bei Shared Services spielst du den Dump der Datenbank und den Object Storage mit den Werkzeugen deines Hosts zurück. Halte die API an, solange du zurückspielst.

:::warning Alles überschreiben
Der Restore ersetzt den **kompletten** Datenbestand durch den Stand des Dumps.
Alles, was danach entstanden ist, geht verloren. Sichere deshalb vorher den jetzigen Zustand, falls der Restore schiefgeht.
:::

## Hochgeladene Dateien nicht vergessen

Fotos und andere Uploads liegen **nicht** in der Datenbank, sondern im Object Storage
(auf dem Standalone-Server Garage). Ein vollständiges Backup umfasst **beides**:
Datenbank-Dump **und** die Daten des Object Storage. Werden nur die Datenbank zurückgespielt, verweisen
Einreichungen auf Bilder, die es nicht mehr gibt.
