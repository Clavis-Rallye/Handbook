# Erklärung zur Barrierefreiheit

Diese Erklärung zur Barrierefreiheit gilt für die Webanwendung **Stadtrallye (Clavis)**
in der Referenzinstallation unter `app.clavis-rallye.de`. Betreiber weiterer
Installationen übernehmen diese Erklärung und ergänzen ihre eigenen Angaben
(siehe [Hinweis für Betreiber](#hinweis-für-betreiber)).

Die Rechtsgrundlage hängt vom Betreiber ab. Für Stellen des Bundes sind es das
Behindertengleichstellungsgesetz (BGG) und die
Barrierefreie-Informationstechnik-Verordnung (BITV 2.0). Für Stellen eines
Landes und für Kommunen sind es das Gesetz und die Verordnung des Landes. Diese
Vorschriften setzen die Richtlinie (EU) 2016/2102 um. Maßstab ist die Norm
EN 301 549 mit den WCAG 2.1 auf Stufe AA.

## Stand der Vereinbarkeit mit den Anforderungen

Diese Webanwendung ist mit den Anforderungen **teilweise vereinbar**. Die Gründe
stehen im Abschnitt „Nicht barrierefreie Inhalte“.

## Nicht barrierefreie Inhalte

Diese Inhalte sind nicht oder nur eingeschränkt barrierefrei:

- **Kartenansicht der Stationen.** Die Karte lässt sich mit Tastatur und
  Screenreader nur eingeschränkt bedienen. Die Listenansicht zeigt dieselben
  Stationen und ist die Standardansicht.
- **Scannen von QR-Codes.** Das Scannen mit der Kamera ist nicht für alle
  Menschen möglich. Du kannst den Code stattdessen von Hand eingeben.
- **Aufgaben mit Foto, Video oder Tonaufnahme.** Manche Aufgaben verlangen eine
  Aufnahme. Nicht alle Menschen können jede Art von Aufnahme machen. Im Team
  kann eine andere Person die Aufnahme übernehmen.
- **Inhalte der Rallyes.** Texte, Bilder und Aufgaben der Stationen stellt der
  Betreiber der Installation selbst ein. Er ergänzt hier seine eigene Bewertung,
  zum Beispiel ob alle Bilder einen Alternativtext haben und ob die Texte in
  einfacher Sprache vorliegen.
- **Screenreader unter Windows, macOS, iOS und Android.** Den ersten Praxistest
  hat das Projekt mit dem Screenreader Orca unter Linux gemacht. Mit NVDA unter
  Windows hat das Projekt drei Durchgänge gemacht:
  - Am 1. Oktober 2026 die Anmeldung und den Beitritt bis zum Teamnamen.
  - Am 8. Oktober 2026 Anmeldung, Beitritt, Stationsliste, zwei Stationsseiten,
    ein Quiz, eine Textantwort und die Mitteilungen.
  - Am 20. November 2026 nur mit Tab und Eingabetaste für die Teilnehmenden die
    Anmeldung, die Stationsliste, eine Station, eine Textantwort und den
    Countdown in der Kopfzeile. Für die Spielleitung ebenfalls nur mit Tab und
    Eingabetaste die Liste der Läufe, die Seite eines Laufs, das Formular für
    eine Mitteilung und die Seite „Einreichungen“.

  Die übrigen Seiten für die Spielleitung und die Seiten für Erstellung und
  Verwaltung hat das Projekt mit NVDA nicht geprüft. Mit VoiceOver und TalkBack
  hat das Projekt die App noch nicht getestet.
- **Leichte Sprache und Gebärdensprache.** Die App bietet keine Erklärungen in
  Leichter Sprache und keine Videos in Deutscher Gebärdensprache.

## Erstellung dieser Erklärung

Diese Erklärung wurde am 11. Juli 2026 erstellt und zuletzt am 21. November 2026
geprüft. Grundlage ist eine Selbstbewertung. Das Projekt hat die Software bei der letzten vollen Prüfung so
geprüft:

- automatische Prüfung aller Seiten mit axe-core bei 1280, 390 und 320 Pixel
  Breite,
- Durchgang der wichtigsten Wege nur mit der Tastatur,
- Prüfung der Farbkontraste gegen die Schwellen der WCAG 2.1 auf Stufe AA,
- Prüfung bei 390 und 320 Pixel Breite, ob eine Seite breiter ist als das
  Fenster.

Am 11. Juli 2026 hat das Projekt die Teilnahme von Beitritt bis zur Abgabe einer
Antwort mit dem Screenreader Orca durchlaufen.

Bei jeder Änderung der Software läuft die automatische Prüfung mit axe-core für
einzelne Bausteine der App, zum Beispiel die Navigation, die Sprachwahl,
Eingabefelder, Schaltflächen und die Willkommensseite. Dazu kommt ein kurzer
Durchlauf der wichtigsten Wege in einem Browser, bei dem axe-core nicht läuft.
Alle Seiten prüft das Projekt nur bei der vollen Prüfung.

## Feedback und Kontakt

Du hast eine Barriere gefunden oder brauchst einen Inhalt in einer anderen Form?
Dann melde dich beim Betreiber deiner Installation. Für die Referenzinstallation
nutze die Kontaktwege, die dort genannt sind.

## Durchsetzungsverfahren

Wenn du innerhalb von sechs Wochen keine oder keine zufriedenstellende Antwort
auf deine Mitteilung oder Anfrage zur Barrierefreiheit bekommst, kannst du dich
an die Durchsetzungs- oder Schlichtungsstelle wenden, die für den Betreiber
zuständig ist. Für öffentliche Stellen des Freistaats Bayern ist das die
**Durchsetzungs- und Überwachungsstelle für barrierefreie Informationstechnik**
beim Landesamt für Digitalisierung, Breitband und Vermessung.

## Hinweis für Betreiber

Diese Anwendung ist mandantenfähig und selbst hostbar. Wenn du eine eigene
Installation betreibst, veröffentliche diese Erklärung unter deiner Domain und
ergänze: (1) deine Kontaktdaten für Feedback zur Barrierefreiheit, (2) die für
dich zuständige Durchsetzungsstelle, (3) das Datum deiner letzten Überprüfung.
Nenne dabei die Rechtsgrundlage, die für dich gilt.

Die Anwendung zeigt eine eigene Seite **Barrierefreiheit**. Den Text dafür
schreibst du in der Betreiberkonsole oder in den Einstellungen der Organisation.
Die Anwendung liefert diesen Text als Vorlage mit. Du fügst sie mit dem Knopf
**Vorlage einfügen** in das Feld ein. Die Vorlage hat Platzhalter in eckigen
Klammern, die du ausfüllst. Mehr dazu steht unter [Rechtstexte](admin/legal).
