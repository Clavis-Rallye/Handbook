---
title: Löschfristen und Backups
---

# Löschfristen und Backups

Die Anwendung löscht personenbezogene Daten von selbst. Der Betreiber setzt die Standardwerte der Installation. Die Verwaltung einer Organisation kann vier Fristen für sich ändern.

## Der tägliche Löschlauf

Die API startet beim Hochfahren einen Löschlauf, der einmal am Tag arbeitet. Er braucht keinen Cron-Job. Er wendet die Fristen an, die an diesem Tag gelten.

## Die Fristen und ihre Variablen

| Was | Variable | Standard | Organisation kann ändern |
|---|---|---|:---:|
| Gast-Zugang zu beendeten Läufen, danach Löschung der Gastkonten | `LK_A_DAYS` | 90 Tage nach dem Ende des Laufs | ja |
| Chat-Nachrichten und hochgeladene Medien | `LK_B_DAYS` | 90 Tage nach dem Ende des Laufs | ja |
| Teamnamen und Namen der Mitglieder | `LK_C_DAYS` | 365 Tage nach dem Ende des Laufs | ja |
| Antworttexte, gescannte Codes, Notizen zur Bewertung und Kommentare der Rückmeldungen | `LK_H_DAYS` | 365 Tage nach dem Ende des Laufs | ja |
| Verlassene Läufe | `ABANDONED_RUN_DAYS` | 60 Tage ohne Aktivität | nein |
| Öffentlicher Ergebnis-Link | `RESULT_LINK_DAYS` | 90 Tage nach dem Veröffentlichen | nein |
| Gelöschte Konten bis zur Anonymisierung | fest | 30 Tage | nein |
| Audit-Log | `AUDIT_LOG_RETENTION_DAYS` | 365 Tage | nein |
| Anwendungs-Log | `APP_LOG_RETENTION_DAYS` | 90 Tage | nein |
| Fehler-Log | `ERROR_LOG_RETENTION_DAYS` | 90 Tage | nein |
| Access-Log | `ACCESS_LOG_RETENTION_DAYS` | 90 Tage | nein |

Ein Wert gilt in dieser Reihenfolge: zuerst der eigene Wert der Organisation, dann die Variable der Installation, dann der Standard.

Ein **verlassener Lauf** ist ein Lauf, der nie beendet wurde und lange ohne Aktivität ist. Die Anwendung behandelt seine Gastkonten nach `ABANDONED_RUN_DAYS` wie die eines beendeten Laufs.

Die mitgelieferte Compose-Datei reicht alle diese Variablen an den API-Container durch. Ein leerer Wert, zum Beispiel `LK_A_DAYS=`, heißt: der eingebaute Standard gilt.

## Die Dauer der Backups

Wie viele Tage ein Backup gelöschte Daten noch enthält, gibst du in der [Betreiberkonsole](../operator/console#datensicherungen) an. Die Vorlage der Datenschutzerklärung und der Reiter **Löschfristen** der Organisationen nennen diesen Wert. Ohne Angabe gilt `BACKUP_ROTATION_DAYS`, im Standard 30 Tage, passend zum Skript `backup.sh` des Standalone-Servers und seiner Einstellung `BACKUP_KEEP_DAYS`.

`BACKUP_ROTATION_DAYS` ist außerdem die untere Grenze für die vier Fristen, die eine Organisation ändert. Der Wert in der Konsole verschiebt diese Grenze nicht. Keine Organisation kann eine Frist kürzer setzen. Der Grund: Daten, die die Anwendung schon gelöscht hat, wären sonst aus einem Backup noch länger herstellbar, als die Frist verspricht.

:::warning Die Variable ändert kein Backup
Der Wert in der Konsole und `BACKUP_ROTATION_DAYS` beschreiben deinen Backup-Job, sie steuern ihn nicht. Das Skript `backup.sh` des Standalone-Servers löscht Backups nach `BACKUP_KEEP_DAYS` Tagen, im Standard 30, unabhängig von beiden. Bewahrst du Backups an anderer Stelle länger auf, trag diese Dauer in der Konsole ein.
:::

## Was der Löschlauf nicht löscht

Der Löschlauf löscht in der Datenbank und im Object Storage. Er löscht nichts in Backups. Ein Restore aus einem Backup bringt Daten zurück, die die Anwendung danach gelöscht hat.

## Logs bereinigen

Die Anwendung rotiert die Log-Dateien täglich um Mitternacht UTC. Die vier Variablen aus der Tabelle legen je Stream fest, wie viele Tagesdateien sie aufbewahrt. Beim Rotieren löscht sie die ältesten ungepackten Dateien über dieser Anzahl. Ein Tag ohne Eintrag erzeugt keine Datei. Bei wenig Aktivität können Dateien deshalb älter als die Frist werden.

Das Skript `deployment/scripts/log-cleanup.sh` liest dieselben vier Variablen und löscht rotierte Dateien nach ihrem Alter, auch gepackte Dateien. Es packt Audit-Dateien nach `AUDIT_LOG_COMPRESS_AFTER_DAYS` (Standard 7 Tage). Für Anwendungs-, Fehler- und Zugriffsdateien gilt `LOG_COMPRESS_AFTER_DAYS` (Standard 3 Tage).

Für alle sechs Werte liest das Skript zuerst seine Umgebung, dann `deployment/.env`, dann gilt der Standard. Mit `ENV_FILE` wählst du eine andere Einstellungsdatei. Mit `LOG_DIR` wählst du den Log-Ordner, im Standard `/var/log/clavis`.

Installiere das Skript als täglichen Cron-Job auf dem Server. Setze `LOG_DIR` auf den Ordner des Docker-Volumes auf dem Host. Den vollständigen Job findest du unter [Monitoring](monitoring#log-bereinigung). Die tägliche Löschung in der Datenbank ersetzt diesen Job nicht.

Die Ansicht **Protokolle** der Verwaltung liest auch gepackte Dateien. Das Packen verkürzt ihren verfügbaren Zeitraum nicht.

## Was die Organisation sieht

Die Verwaltung einer Organisation sieht die drei Fristen unter **Einstellungen → Löschfristen**, mit dem erlaubten Bereich und der Quelle des Werts. Ihre Seite steht unter [Löschfristen](../admin/retention).
