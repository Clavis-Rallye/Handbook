---
title: Organisation
---

# Organisation

Als **Org-Admin** verwaltest du die Einstellungen deiner Organisation. Alle Inhalte,
Läufe und Nutzerkonten gehören immer genau einer Organisation — was du hier einstellst,
gilt für alle.

Du findest die Einstellungen im Menü unter **Verwaltung → Einstellungen**. Die Seite
hat fünf Reiter: **Allgemein**, **Rechtliches**, **Löschfristen**, **Medien** und **E-Mail**.

## Reiter „Allgemein"

| Feld | Bedeutung |
|------|-----------|
| **Name** | Der Anzeigename der Organisation. Er erscheint in der Kopfzeile der Anwendung. Pflichtfeld. |
| **Kurzname (unveränderlich)** | Der Kurzname in URLs und Schnittstellen (z. B. `musterstadt`). **Nicht änderbar**. Er wird beim Anlegen festgelegt und bleibt dauerhaft, damit bestehende Links und Zugänge gültig bleiben. |
| **Inhaltssprachen** | Die Sprachen, in denen mehrsprachige Inhalte gepflegt werden können (Titel, Beschreibungen, Aufgabentexte). |

| **Läufe zur geplanten Startzeit automatisch starten** | An: ein geplanter Lauf startet zu seiner Startzeit von selbst. Aus: die Startzeit ist nur ein Plan, und die Spielleitung startet den Lauf von Hand. |

Änderungen werden erst mit **Speichern** wirksam. Der Knopf ist inaktiv, solange du
nichts geändert hast.

### Inhaltssprachen verstehen

Die Inhaltssprachen bestimmen, **welche Sprachreiter Ersteller:innen an einem Inhalt
sehen** — nicht die Anzeigesprache der Oberfläche.

- **Deutsch ist immer aktiv** und lässt sich nicht abwählen.
- Fügst du z. B. Englisch hinzu, erscheint bei Rallyes, Stationen und Aufgaben ein
  zusätzlicher Reiter „Englisch"; Ersteller:innen können den Text dort hinterlegen.
- Du kannst aus der Liste wählen oder einen beliebigen ISO-Sprachcode eintippen
  (z. B. `uk` für Ukrainisch, `ar` für Arabisch).
- Teilnehmende wählen beim Beitritt ihre Sprache. Fehlt ein Text in ihrer Sprache,
  wird der deutsche Text angezeigt — es bleibt also nie eine Lücke.

:::tip Reihenfolge
Lege die Inhaltssprachen **fest, bevor** die Ersteller:innen loslegen. Wird eine Sprache
später ergänzt, sind vorhandene Inhalte in dieser Sprache zunächst leer und müssen
nachgetragen werden.
:::

## Reiter „Rechtliches"

Hier hinterlegst du **Impressum**, **Datenschutz** und **Barrierefreiheit** deiner Organisation. Die drei
Texte sind für alle erreichbar, auch ohne Anmeldung. Was in jeden Text gehört und was du ausfüllen musst, steht unter [Rechtstexte](legal).

- Die Felder haben den Editor für formatierten Text, siehe [Texte formatieren](../creator/formatting).
  Speichern sendet nur die Texte, die du geändert hast.
- **Ein leeres Feld fällt auf den Text der Installation zurück.** Hat auch der Betreiber keinen
  Text hinterlegt, zeigt die Seite einen Hinweis und einen neutralen Text ohne Anschrift.
- **Vorlage einfügen** füllt ein Feld mit einem deutschen Mustertext. Der Mustertext enthält
  Platzhalter in eckigen Klammern, zum Beispiel `[NAME DER ORGANISATION]`. Enthält das Feld
  schon Text, fragt die Anwendung vorher nach. Gespeichert wird erst mit **Speichern**.
- Solange ein Platzhalter im Text steht, zeigt die Seite eine Warnung und nennt die
  offenen Platzhalter.
- Für den Produktivbetrieb ersetzt du die Texte durch die geprüften Fassungen deiner
  Organisation.

:::warning Verantwortlichkeit
Impressum, Datenschutzerklärung und Erklärung zur Barrierefreiheit sind rechtlich verbindliche Angaben deiner Organisation.
Die mitgelieferten Vorlagen sind ein Entwurf ohne rechtliche Prüfung, keine Rechtsberatung.
:::

## Reiter „Löschfristen“

Drei Fristen legen fest, wann die Anwendung Daten beendeter Läufe löscht. Du änderst sie je Organisation. Die Einzelheiten stehen unter [Löschfristen](retention).

## Reiter „Medien“

Der Reiter zählt die gespeicherten Fotos, Videos und Audiodateien der Teilnehmenden und löscht jede Art gesammelt. Die Einzelheiten stehen unter [Fotos und Medien](media).

## Reiter „E-Mail“

Clavis verschickt Einladungen, Passwort-Links und Sicherheitshinweise über einen
Mailserver, der beim Aufsetzen der Installation hinterlegt wurde. Dieser Reiter zeigt,
ob der Versand eingerichtet ist, und lässt dich das prüfen.

- **Aktiv** — mit der Absenderadresse, unter der eure Nutzer:innen die Mails bekommen.
  Antworten auf diese Mails landen bei einem echten Postfach, nicht im Nichts.
- **Nicht eingerichtet** — Einladungen lassen sich zwar anlegen, werden aber nicht
  zugestellt. Wende dich an die IT-Betreuung eurer Installation.

### Testnachricht senden

Trag eine Adresse ein, die du selbst abrufen kannst, und klicke **Testnachricht senden**.

:::tip Vor jeder Veranstaltung einmal testen
E-Mail-Probleme sind von außen unsichtbar: Ein falsches Passwort am Mailserver sieht
genauso aus wie „es wurde noch niemand eingeladen“. Die Testnachricht ist die einzige
Möglichkeit, den Unterschied zu sehen, **bevor** sie im Weg steht.
:::

Kommt die Nachricht nicht an, prüfe zuerst den Spam-Ordner. Weist der Mailserver sie ab,
zeigt Clavis die genaue Fehlermeldung an — gib sie bei einer Rückfrage an eure IT-Betreuung
weiter.

## Was noch zur Einrichtung gehört

| Schritt | Wo |
|---------|-----|
| Personen einladen und Rollen vergeben | [Personen](users) · [Rollen](roles) |
| Rechtstexte hinterlegen | [Rechtstexte](legal) |
| Löschfristen prüfen | [Löschfristen](retention) |
| E-Mail-Zustellung prüfen | Reiter „E-Mail“ oben |
| Zwei-Faktor-Authentifizierung verstehen (für Admins verpflichtend) | [2FA](2fa) |
| Nachvollziehen, wer was getan hat | [Protokolle](audit-log) |
