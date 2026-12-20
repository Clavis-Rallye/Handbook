---
title: Statistiken und Export
---

# Statistiken und Export

Die Seite **Statistiken** im Menü wertet Läufe aus. Spielleitung und Verwaltung öffnen sie. Der Umschalter **Ansicht** wählt zwischen **Zeitraum**, **Einzelner Lauf** und **Vergleich**. Die Seite öffnet mit **Zeitraum**.

## Einzelner Lauf

Wähle unter **Lauf auswählen** einen Lauf. Zu Beginn ist der neueste Lauf gewählt. Die Seite zeigt:

- Kennzahlen: **Teams**, **Teilnehmende** mit Registrierten und Gästen, **Einreichungen**, den Anteil **Bewertet** und die **Bearbeitungsdauer (Median)** mit der Zahl der gemessenen Teams, der kürzesten und der längsten Dauer
- **Stationen-Trichter**: wie viele Teams jede Station versucht haben und wie viele bewertet sind
- **Punkteverteilung** der Teams
- **Einreichungen im Zeitverlauf**, in Abschnitten von 15 Minuten ab dem Start des Laufs
- **Bearbeitungsdauer je Team**. Die Tabelle dazu nennt je Team **Beginn**, **Letzte Antwort**, **Bearbeitungsdauer**, **Längster Abstand**, **Punkte** und **Aufgaben beantwortet**.
- **Zeit bis zur Antwort je Aufgabe (Median)**
- **Aufgaben-Statistik**: je Aufgabe **Typ**, **Einreichungen**, **Bewertet**, **Ø Punkte**, **Max. Punkte**, **Zeit bis zur Antwort (Median)** und **Mittlere Hälfte**. **Max. Punkte** sind die Punkte, die eine Antwort höchstens bekommen kann.
- **Feedback**: die durchschnittliche Bewertung von 5 und die Zahl der Rückmeldungen. Der Bereich erscheint erst, wenn es eine Rückmeldung gibt.

Jedes Diagramm hat eine Datentabelle, die du einblendest. Sie zeigt dieselben Werte als Zahlen.

## So misst die App die Zeit

| Wert | Wie er entsteht |
|---|---|
| **Bearbeitungsdauer** eines Teams | Vom Start des Laufs bis zur letzten Antwort des Teams. Ein Team, das später beitritt, beginnt mit seinem Beitritt. Pausen zählen mit, denn die App speichert keine Pausenzeiten. |
| **Zeit bis zur Antwort** bei einer Aufgabe | Von der vorigen Antwort des Teams bis zu dieser Antwort. Sie enthält den Weg zur Station. |
| **Längster Abstand** | Die längste Zeit zwischen zwei Antworten des Teams, die aufeinander folgen |
| **Median** | Der mittlere Wert: Die Hälfte der Teams war schneller. |
| **Mittlere Hälfte** | Die Zeiten, zwischen denen die mittleren 50 % der Teams liegen |

Ein Lauf, der nicht gestartet wurde, hat keine Bearbeitungsdauer. Die Seite zeigt dieselbe Erklärung unter **So wird die Bearbeitungsdauer gemessen**.

## Zeitraum

Wähle **Von** und **Bis** und unter **Gruppierung** Tag, Woche oder Monat. Zu Beginn reicht der Zeitraum von vor 30 Tagen bis heute, nach Tag gruppiert.

Die Ansicht zählt nur Läufe, die gestartet wurden. Ein Lauf zählt an dem Tag, an dem er endete. Ein Lauf ohne Ende zählt am Tag seines Starts. Ein Lauf, der nur eingerichtet oder geplant ist, zählt nirgends mit.

Oben stehen die Summen des Zeitraums: **Läufe**, **Teilnehmende**, **Einreichungen**, **Bewertet**, **Ø Punkte je Team** mit dem Anteil der möglichen Punkte und **Bearbeitungsdauer (Median)** mit der Zahl der gemessenen Teams.

Unter **Metriken** wählst du, was das Diagramm **Kennzahlen pro Zeitraum** zeigt: **Läufe**, **Teilnehmende**, **Gäste**, **Registriert**, **Teams**, **Einreichungen**, **Bewertet** und **Unbewertet**. Zu Beginn sind alle außer **Teams**, **Gäste** und **Registriert** gewählt.

Darunter stehen:

- **Punkte je Team im Verlauf**. Die Tabelle dazu nennt auch **Erreicht**: die vergebenen Punkte geteilt durch die Höchstpunkte der bewerteten Antworten.
- **Bearbeitungsdauer im Verlauf (Median)**
- **Aufgaben im Zeitraum**: je Aufgabe Antworten, Punkte und die Zeit bis zur Antwort. Eine Aufgabe aus derselben Bibliothek steht über alle Läufe in einer Zeile.
- **Teams im Zeitraum**: je Team Lauf, Platz, Punkte, beantwortete Aufgaben und Bearbeitungsdauer. Die Liste ist nach Punkten geordnet und zeigt zuerst zehn Teams. **Alle … Teams anzeigen** zeigt den Rest.

## Vergleich

Wähle unter **Läufe für den Vergleich** zwei bis sechs Läufe. Zu Beginn sind die zwei neuesten Läufe gewählt, die schon gestartet wurden. Das gilt, wenn es mindestens zwei gestartete Läufe gibt. Sonst sind die zwei neuesten Läufe gewählt, ob gestartet oder nicht. Die Seite stellt sie nebeneinander:

- **Läufe im Vergleich**: eine Tabelle mit den Kennzahlen je Lauf, darunter Teams, Teilnehmende, Antworten, **Beantwortet**, **Teams mit allen Aufgaben**, **Erreichbare Punkte je Team**, Punkte und Bearbeitungsdauer
- **Beteiligung**, **Ø Punkte je Team** und **Bearbeitungsdauer (Median)** als Diagramme
- **Teams mit Antwort je Station**, als Anteil der Teams in Prozent
- **Aufgaben im Vergleich**: je Aufgabe und Lauf, wie viele Teams geantwortet haben, die Ø Punkte und der Median der Zeit bis zur Antwort

Stationen und Aufgaben stehen nur dort nebeneinander, wo sie aus derselben Bibliothek stammen. Haben die Läufe nicht dieselben Inhalte, sagt die Seite das. Wo ein Lauf eine Station oder Aufgabe nicht hat, steht **nicht im Lauf**.

## Exportieren

| Format | Einzelner Lauf | Zeitraum | Vergleich | Inhalt |
|---|---|---|---|---|
| CSV | **Teams als CSV exportieren**, **Aufgaben als CSV exportieren**, **Bearbeitungsdauer als CSV exportieren**, **Zeit je Aufgabe als CSV exportieren** | **CSV exportieren**, **Punkte als CSV exportieren**, **Aufgaben als CSV exportieren**, **Teams als CSV exportieren** | **Läufe als CSV exportieren**, **Stationen als CSV exportieren**, **Aufgaben als CSV exportieren** | Die Tabellen für eine Tabellenkalkulation |
| JSON | **JSON** | **JSON exportieren** | **JSON** | Alle Werte der Ansicht in einer Datei, für die Weiterverarbeitung |
| PDF | **Als PDF speichern** | **Als PDF speichern** | **Als PDF speichern** | Ein Druckbericht mit dem Datum der Erstellung |
| Bild | Der Bild-Knopf an jedem Diagramm | Der Bild-Knopf an jedem Diagramm | Der Bild-Knopf an jedem Diagramm | Das Diagramm als PNG-Datei |

### Was in den CSV-Dateien steht

Jede CSV-Datei hat eine Zeile je Team, je Aufgabe, je Station, je Lauf oder je Abschnitt des Zeitraums. Keine Datei hat eine Zeile je Person.

- **Teams als CSV exportieren** im einzelnen Lauf: je Team die Mitglieder, die Gäste, die Punkte, die beantworteten und die bewerteten Aufgaben
- **Aufgaben als CSV exportieren** im einzelnen Lauf: je Aufgabe die Station, den Typ, die Einreichungen, die bewerteten Einreichungen und die Punkte im Schnitt
- **Bearbeitungsdauer als CSV exportieren**: je Team die Punkte, Beginn, letzte Antwort, Bearbeitungsdauer und längsten Abstand
- **Zeit je Aufgabe als CSV exportieren**: je Aufgabe die Punkte und die Zeit bis zur Antwort mit Median, Vierteln, kürzester und längster
- **CSV exportieren** und **Punkte als CSV exportieren** im Zeitraum: je Abschnitt die Metriken oder die Punkte und die Bearbeitungsdauer
- **Aufgaben als CSV exportieren** und **Teams als CSV exportieren** im Zeitraum: je Aufgabe oder je Team über den ganzen Zeitraum, ein Team mit Lauf und Datum
- **Läufe als CSV exportieren** im Vergleich: je Lauf die Kennzahlen. **Stationen als CSV exportieren** und **Aufgaben als CSV exportieren** haben eine Zeile je Lauf und Station oder Aufgabe.

### Als PDF speichern

**Als PDF speichern** öffnet den Druckdialog des Browsers. Wähle dort „Als PDF speichern“ als Drucker.

Der Bericht beginnt mit dem Namen der Organisation, einem Titel und der Zeile **Erstellt am** mit Datum und Uhrzeit. Der Titel nennt den Lauf mit seinem Datum, den Zeitraum oder die verglichenen Läufe. Bei einem Zeitraum nennt der Titel auch die Gruppierung, zum Beispiel „Zeitraum: 01.11.2026 bis 22.11.2026, je Woche“. Die Gruppierung steht als je Tag, je Woche oder je Monat da. Unter jedem Diagramm druckt der Bericht seine Datentabelle. Ein Diagramm mit mehreren Reihen druckt jede Reihe mit einem eigenen Muster, so liest es sich auch schwarz-weiß. Knöpfe und Auswahlfelder druckt der Bericht nicht.

## Zahlen und Daten

- Jede Achse mit Werten trägt einen Titel, zum Beispiel **Anzahl**, **Punkte**, **Einreichungen** oder **Teams**.
- Eine Achse, die zählt, beginnt bei 0 und zeigt ganze Zahlen. Ohne Werte reicht sie von 0 bis 1.
- Durchschnitte und Daten stehen im Format der Oberfläche, auf Deutsch zum Beispiel „10,0“ und „19.10.2026“.
- Eine deutsche CSV-Datei trennt die Spalten mit Semikolon. Sie schreibt Dezimalzahlen mit Komma und Tage als 05.01.2026. Eine englische trennt mit Komma und schreibt das ISO-Datum.
- Die CSV-Datei hat die Sprache der Oberfläche. Zeiten stehen darin in Minuten mit einer Nachkommastelle.

## Was die Auswertung nicht enthält

Die Auswertung zählt. Sie enthält keine Namen von Personen und keine Antworten. Die einzelnen Antworten liest du in der [Bewertung](scoring).

Ein Team, das aus dem Lauf entfernt wurde, zählt nicht mit. Seine Mitglieder, Antworten, Punkte und Zeiten fehlen in den Kennzahlen, Diagrammen, Tabellen und Exporten. Nur **Einreichungen im Zeitverlauf** zählt alle Antworten des Laufs, auch die eines entfernten Teams.

Ein gelöschter Lauf fehlt ganz. Er steht nicht in der Auswahl und zählt weder im Zeitraum noch im Vergleich.

Das **Feedback** gehört zu keinem Team. Es zählt alle Rückmeldungen zum Lauf.
