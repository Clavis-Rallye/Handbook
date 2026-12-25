---
title: Protokolle
---

# Protokolle

Das Protokoll hält fest, wer wann was getan hat: Anmeldungen, Rollenwechsel, Änderungen an Inhalten und Konten, Bewertungen und Löschungen. Du findest es unter **Verwaltung → Protokolle**. Nur die Verwaltung sieht es.

## Die vier Kategorien

| Kategorie | Inhalt |
|-----------|--------|
| **Audit** | Sicherheitsrelevante Ereignisse: Anmeldungen, Kontosperren, Rollenwechsel, Anlegen, Ändern und Löschen von Inhalten und Konten, Bewertungen. **Diese Kategorie brauchst du für Nachweise und für Auskünfte nach der DSGVO.** |
| **Anwendung** | Abläufe der Anwendung, zum Beispiel der Statuswechsel eines Laufs |
| **Fehler** | Fehler der Anwendung. Sie sind für den Betrieb wichtig. |
| **Zugriff** | Aufrufe der Anwendung auf HTTP-Ebene |

Jede Zeile zeigt **Zeitstempel**, **Kategorie**, **Ereignis**, **Akteur**, **Ziel** und **Anfrage-ID**.

Die Spalte **Ereignis** nennt das Ereignis in Worten, zum Beispiel „Rolle geändert“, und darunter seinen technischen Namen. Die Spalte **Ziel** nennt die Art und den Anfang der Kennung, zum Beispiel „station · 01a1f112…“.

## Filtern und suchen

| Filter | Wirkung |
|--------|---------|
| **Suche** | Sucht in Ereignis, Akteur und Ziel, auch in den Worten des Ereignisses. „Bereinig“ findet zum Beispiel das Bereinigen der Medien. Wirkt sofort. |
| **Kategorie** | Zeigt eine der vier Kategorien. Wirkt sofort. |
| **Von** und **Bis** | Grenzen den Zeitraum ein. **Anwenden** lädt den Zeitraum, **Zurücksetzen** leert ihn. |

Findet die Suche nichts, steht dort „Kein Eintrag passt zur Suche oder zum Filter.“

Die Ansicht lädt die neuesten 200 Einträge des Zeitraums. Suche und Kategorie filtern diese 200 Einträge. Für ältere Einträge grenzt du den Zeitraum mit **Von** und **Bis** ein.

Der Schalter **Auto-Aktualisierung** lädt die Ansicht alle 10 Sekunden neu. **Details anzeigen** klappt bei einem Eintrag die geänderten Felder und den **Integritätshash** auf.

## Export

**Als CSV exportieren** lädt eine CSV-Datei mit den neuesten 50 Einträgen des Zeitraums aus allen vier Kategorien. Suche und Kategorie wirken auf den Export nicht.

:::warning Der Export enthält höchstens 50 Einträge
Für eine vollständige Auskunft grenzt du den Zeitraum mit **Von** und **Bis** so ein, dass er höchstens 50 Einträge hat. Exportiere mehrere Zeiträume nacheinander.
:::

## Fälschungssicherheit

Jeder Eintrag der Kategorie Audit trägt einen Prüfwert (HMAC). In den Prüfwert geht der Prüfwert des vorherigen Eintrags ein. So entsteht eine Kette. Ändert jemand einen Eintrag oder löscht ihn, passen die Prüfwerte aller folgenden Einträge nicht mehr.

Den Prüfwert eines Eintrags zeigt **Details anzeigen**. Die ganze Kette prüft der Betreiber der Installation auf dem Server:

```bash
docker exec clavis-api python -m app.tools.verify_audit_log /var/log/clavis
```

Der Befehl endet mit dem Code 0, wenn die Kette stimmt, und mit 1, wenn sie gebrochen ist. Der Code 3 heißt: Die Kette stimmt, aber alte Dateien fehlen, und die Aufbewahrungsfrist erklärt das nicht.

## Aufbewahrung

Auf dem Server bleiben Audit-Einträge 365 Tage, die anderen Kategorien 90 Tage. Das Löschen übernimmt ein tägliches Skript des Betreibers, siehe [Löschfristen und Backups](../deployment/retention).

Dasselbe Skript packt ältere Log-Dateien. Die Ansicht liest nur ungepackte Dateien. Sie reicht deshalb bei Audit etwa 7 Tage zurück und bei den anderen Kategorien etwa 3 Tage. Ältere Einträge gibt der Betreiber aus den Dateien auf dem Server heraus.

:::info Gelöschte Konten bleiben im Protokoll
Ein Eintrag enthält den Anzeigenamen, bei Konten die E-Mail-Adresse, die Rolle und die IP-Adresse aus der Zeit des Eintrags. Löscht die Verwaltung ein Konto, bleiben diese Einträge stehen, bis ihre Frist abläuft. Das ist gewollt: Sicherheitsrelevante Vorgänge bleiben auch nach einer Löschung nachvollziehbar.
:::
