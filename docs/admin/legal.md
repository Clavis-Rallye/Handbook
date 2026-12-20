---
title: Rechtstexte
---

# Rechtstexte

Clavis hat drei Rechtstexte: **Impressum**, **Datenschutz** und **Barrierefreiheit**. Jede Person erreicht sie ohne Anmeldung, über die Links **Rechtliches** auf der Anmeldeseite und im Menü **Mehr** der Teilnehmenden.

Neben den Rechtstexten zeigt die App den Link **Lizenzen**. Er öffnet `/third-party-licenses.txt` mit den Lizenzhinweisen zur verwendeten Software.

## Welcher Text erscheint

Für jeden der drei Texte prüft die Anwendung drei Stufen, in dieser Reihenfolge:

1. **Der Text deiner Organisation.** Du schreibst ihn unter **Verwaltung → Einstellungen → Rechtliches**.
2. **Der Text der Installation.** Der Betreiber schreibt ihn in der [Betreiberkonsole](../operator/console). Er gilt für jede Organisation ohne eigenen Text.
3. **Ein neutraler Text.** Fehlen beide, zeigt die Seite den Hinweis „Der Betreiber hat den endgültigen Text noch nicht veröffentlicht.“ und darunter einen allgemeinen Text ohne Anschrift.

Eine Person ohne Anmeldung sieht den Text der Organisation, zu der ihr Beitritts-Link gehört. Hat die Installation nur eine Organisation, gilt deren Text überall.

:::warning Stufe 3 ist kein Rechtstext
Der neutrale Text nennt keinen Anbieter und keinen Kontakt. Eine Organisation, die Läufe mit echten Teilnehmenden durchführt, braucht eigene Texte oder die Texte der Installation.
:::

## Einen Text schreiben

1. Öffne **Verwaltung → Einstellungen** und den Reiter **Rechtliches**.
2. Schreibe den Text in das Feld. Der Editor kennt Überschriften, Hervorhebungen, Listen, Zitate, Links, Trennlinien und Tabellen, siehe [Texte formatieren](../creator/formatting). Ein Text hat höchstens 50.000 Zeichen, die Formatierung eingerechnet.
3. Klicke auf **Speichern**. Gesendet werden nur die Texte, die du geändert hast. Die anderen bleiben, wie sie gespeichert sind.

Ein leeres Feld fällt auf den Text der Installation zurück.

## Die Vorlagen

Jedes Feld hat den Knopf **Vorlage einfügen**. Er füllt das Feld mit einem deutschen Entwurf. Enthält das Feld schon Text, fragt die Anwendung vorher nach. Gespeichert wird erst mit **Speichern**.

Die Vorlagen gibt es nur auf Deutsch, auch wenn du die Oberfläche auf Englisch nutzt.

Beim Einfügen füllt die Datenschutzerklärung die Werte aus, die die App kennt:

| Wert | Was die Vorlage einsetzt |
|---|---|
| Löschfristen | Die Fristen aus dem Reiter [Löschfristen](retention) deiner Organisation. In der Betreiberkonsole gelten die Fristen der Installation. |
| Technische Protokolle | Die längste Frist von Anwendungs-, Fehler- und Zugriffsprotokoll. |
| Sicherheitsprotokoll | Die Frist für das Sicherheitsprotokoll. |
| Datensicherungen | Die Dauer, die der Betreiber in der [Betreiberkonsole](../operator/console#datensicherungen) angegeben und gespeichert hat. Der noch nicht bestätigte Standard bleibt ein Platzhalter. |
| Kartendienst | Den Absatz für FOSSGIS bei `tile.openstreetmap.de` oder für die OpenStreetMap Foundation bei `tile.openstreetmap.org`. Bei anderen oder unbekannten Anbietern bleiben deren Name, Sitz und Angaben zu einer Übermittlung in ein Drittland offen. |
| Adresssuche | Den Absatz für Nominatim oder Photon, wenn die Installation diesen Dienst nutzt. Nutzt sie keinen externen Suchdienst, sagt der Text das. Sind die Suchdienste unbekannt, bleibt ein Platzhalter. |

Fehlt ein Wert, setzt die Vorlage einen Platzhalter in eckigen Klammern ein. Beispiele sind `[90 TAGE]`, `[365 TAGE]`, `[DAUER DER TECHNISCHEN PROTOKOLLE]` und `[DAUER DES SICHERHEITSPROTOKOLLS]`. Fehlt auch der Wert für die Datensicherung, steht dort `[DAUER, NACH DER EINE SICHERUNG ÜBERSCHRIEBEN ODER GELÖSCHT WIRD]`. Der Editor meldet diese Platzhalter als offen.

Der eingefügte Text wird als gewöhnlicher Text gespeichert. Änderst du später eine Frist, den Kartendienst oder die Adresssuche, bleibt er unverändert. Passe ihn dann selbst an und speichere ihn erneut.

Alles, was du ausfüllen musst, steht in eckigen Klammern und in Großbuchstaben, zum Beispiel `[NAME DER ORGANISATION]`. Es gibt drei Arten von Platzhaltern:

| Art | Beispiel | Was du tust |
|---|---|---|
| Eine Angabe | `[STRASSE UND HAUSNUMMER]` | Ersetze den Platzhalter durch die Angabe. |
| Eine Bedingung | `[NUR WENN VORHANDEN]` | Trifft sie zu, fülle die Zeile aus und lösche den Platzhalter. Trifft sie nicht zu, lösche die Zeile. |
| Eine Auswahl | `[RECHTSGRUNDLAGE. WÄHLE, WAS ZU DEINER ORGANISATION PASST, UND STREICHE DEN REST:]` | Behalte den passenden Absatz und lösche die anderen. |

Solange ein Platzhalter im Text steht, zeigt die Seite eine Warnung und nennt die offenen Platzhalter. Die Warnung unterscheidet den Text im Editor vom gespeicherten Text. Steht ein Platzhalter im gespeicherten Text, sehen ihn auch die Besucher.

:::warning Ein Entwurf, keine Rechtsberatung
Die Vorlagen sind Entwürfe ohne rechtliche Prüfung. Lass die fertigen Texte von der Stelle prüfen, die in deiner Organisation dafür zuständig ist.
:::

## Was du ausfüllen musst

### Impressum

| Abschnitt | Angaben |
|---|---|
| Anbieter | Name der Organisation, Rechtsform, Anschrift, vertretungsberechtigte Person |
| Kontakt | Telefonnummer und E-Mail-Adresse |
| Register und Steuer | Register, Registergericht, Registernummer und Umsatzsteuer-ID, nur wenn vorhanden |
| Aufsichtsbehörde | Nur wenn die Tätigkeit eine behördliche Zulassung braucht |
| Verantwortlich für den Inhalt | Vorname, Name und Anschrift |
| Technischer Betrieb | Name und Anschrift des Betreibers, nur wenn ein Dienstleister die Installation betreibt |

### Datenschutz

| Abschnitt | Angaben |
|---|---|
| Wer ist verantwortlich | Name, Anschrift, Telefonnummer und E-Mail-Adresse der Organisation |
| Datenschutzbeauftragte Person | Stelle und Kontakt, nur wenn die Organisation eine benannt hat |
| Rechtsgrundlage | Eine Auswahl: öffentliche Stelle, Verein oder Unternehmen, und Einwilligung, wo du eine einholst |
| Wer deine Daten sieht | Hosting-Anbieter, E-Mail-Dienstleister, technischer Betreiber, Ort des Rechenzentrums |
| Wie lange wir die Daten speichern | Die automatisch eingesetzten Fristen prüfen und offene Platzhalter ergänzen. |
| Deine Rechte | Die zuständige Aufsichtsbehörde |
| Kinder und Jugendliche | Die Regelung deiner Organisation für Minderjährige |
| Welche Daten die App verarbeitet | Nur wenn die Installation schon vor Version 0.9.0 lief: der Satz zu älteren Videos und Tonaufnahmen |
| Karten von OpenStreetMap | Die eingesetzten Angaben zum Kartendienst und zur Adresssuche prüfen. Beim Kartenserver `tile.openstreetmap.org` bleibt die Garantie für die Übermittlung in die USA offen. Prüfe in diesem Fall, ob Fastly nach dem EU-U.S. Data Privacy Framework zertifiziert ist. Bei anderen Kartenanbietern ergänze die offenen Angaben. |
| Fotos, Videos und Tonaufnahmen | Ob und wofür die Organisation Aufnahmen weiter verwendet |
| Stand | Das Datum |

Vergleiche offene Fristen mit den Werten im Reiter [Löschfristen](retention). Die tatsächliche Dauer der Datensicherungen und die Abmeldung nach Inaktivität erfragst du beim Betreiber der Installation.

### Barrierefreiheit

| Abschnitt | Angaben |
|---|---|
| Einleitung | Name der Organisation, Adresse der Installation, Rechtsgrundlage |
| Nicht barrierefreie Inhalte | Eine eigene Bewertung der Inhalte, zum Beispiel ob jedes Bild einen Alternativtext hat |
| Erstellung dieser Erklärung | Datum der Erstellung und der letzten Prüfung, und eine eigene Prüfung, wenn es eine gibt |
| Feedback und Kontakt | Zuständige Stelle, Anschrift, E-Mail-Adresse, Telefonnummer und die Antwortfrist |
| Durchsetzungsverfahren | Name und Internetadresse der Durchsetzungsstelle oder Schlichtungsstelle, nur für öffentliche Stellen |

Die Inhalte einer Rallye schreibt deine Organisation selbst. Die Erklärung zur Barrierefreiheit bewertet deshalb auch diese Inhalte, nicht nur die Anwendung.
