---
title: Rollen und Berechtigungen
---

# Rollen und Berechtigungen

## Die fünf Rollen

Jede Rolle kann alles, was die Rollen vor ihr können, und hat dazu eigene Rechte.

```
Gast → Teilnehmende → Spielleitung → Erstellung → Verwaltung
```

| Rolle | Wofür |
|-------|-------|
| **Gast** | Nimmt ohne Konto an einem Lauf teil. Die App legt den Gast beim Beitritt an. |
| **Teilnehmende** | Wie Gast, aber mit einem dauerhaften Konto. Das Konto gilt auf mehreren Geräten und für mehrere Läufe. |
| **Spielleitung** | Leitet Läufe: erstellen, starten, pausieren, beenden, bewerten, Mitteilungen senden, Statistiken lesen. |
| **Erstellung** | Pflegt die Inhalte: Rallyes, Stationen und Aufgaben. |
| **Verwaltung** | Verwaltet die Organisation: Personen und Rollen, Einstellungen, Rechtstexte, Löschfristen, Medien und Protokolle. |

## Wer darf was

| Aktion | Gast | Teiln. | Spiell. | Erst. | Verw. |
|--------|:----:|:------:|:-------:|:-----:|:-----:|
| An einem Lauf teilnehmen, Antworten senden | ✓ | ✓ | ✓ | ✓ | ✓ |
| Im **eigenen** Teamchat schreiben | ✓ | ✓ | ✓ | ✓ | ✓ |
| Den Teamchat eines **anderen** Teams lesen und darin schreiben | | | auf Anfrage¹ | auf Anfrage¹ | auf Anfrage¹ |
| Läufe erstellen, starten, pausieren, beenden | | | ✓ | ✓ | ✓ |
| Antworten bewerten, eine Bewertung zurücknehmen | | | ✓ | ✓ | ✓ |
| Mitteilungen senden | | | ✓ | ✓ | ✓ |
| Statistiken lesen und exportieren | | | ✓ | ✓ | ✓ |
| Rallyes, Stationen und Aufgaben erstellen, ändern und archivieren | | | | ✓ | ✓ |
| Archivierte Inhalte wiederherstellen | | | | | ✓ |
| Personen und Rollen verwalten | | | | | ✓ |
| Einstellungen, Rechtstexte, Löschfristen und Medien | | | | | ✓ |
| Protokolle lesen und exportieren | | | | | ✓ |

¹ **Teamchats sind privat.** Die Spielleitung liest einen Teamchat erst, wenn das Team über **Hilfe anfordern** darum bittet. Dann sieht sie auch den bisherigen Verlauf. Verlässt die Spielleitung den Chat, endet der Zugriff. Diese Regel gilt für jede Rolle ab Spielleitung, auch für die Verwaltung. Details: [Die Laufseite](../coordinator/monitoring) und [Team-Chat](../participant/chat).

## Rollen vergeben

Du vergibst eine Rolle unter **Verwaltung → Personen**, beim Einladen oder über **Bearbeiten**. Eine Änderung fragt vorher nach und wirkt sofort. Mehr dazu unter [Personen](users).

:::tip Sparsam vergeben
Vergib immer die niedrigste Rolle, die reicht. Wer nur Läufe leitet, braucht keine Erstellung. Wer nur Inhalte pflegt, braucht keine Verwaltung. Ein kompromittiertes Konto richtet dann weniger Schaden an.
:::

## Zwei-Faktor-Anmeldung für die Verwaltung

Ein Konto mit der Rolle Verwaltung muss die Zwei-Faktor-Anmeldung einrichten. Bis dahin führt die App bei jeder Anmeldung zur Einrichtung, und der Rest der App bleibt gesperrt. Für alle anderen Rollen ist der zweite Faktor freiwillig. Siehe [Zwei-Faktor-Anmeldung](2fa).
