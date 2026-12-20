---
title: Betreiberkonsole
---

# Betreiberkonsole

Eine Installation von Clavis kann mehrere Organisationen beherbergen. Jede Organisation hat eigene Konten, Inhalte und Läufe und sieht nichts von den anderen. Wer die Installation betreibt, verwaltet die Organisationen in der **Betreiberkonsole** unter `/instance`.

## Zwei getrennte Welten

Die Konsole ist von den Organisationen getrennt:

- Ein Betreiberkonto ist kein Konto einer Organisation. Es hat eine eigene Anmeldung und eine eigene Sitzung.
- Ein Konto einer Organisation öffnet die Konsole nicht. Die Seite meldet dann **Kein Betreiber-Zugriff** und führt zur üblichen Anmeldung.
- Kein Menü verbindet die beiden Welten.
- Betreiber sehen Zahlen und Daten der Organisationen, aber keine Inhalte, keine Antworten und keine Personen. Die eine Ausnahme steht unter [Die Verwaltung übernehmen](#die-verwaltung-ubernehmen).

Die Konsole hat vier Bereiche: **Organisationen**, **Rechtstexte**, **Protokoll** und **Konto**.

## Anmeldung mit zwei Faktoren

Die Konsole hat keine Registrierung. Das erste Betreiberkonto legt die Person mit Zugriff auf den Server an, siehe [Produktion](../deployment/production#betreiberkonten). Danach:

1. Öffne `/instance/login` und trag **E-Mail-Adresse** und **Passwort** ein. Das Feld **TOTP-Code** bleibt beim ersten Mal leer.
2. Die Konsole zeigt einmalig einen QR-Code. Scanne ihn mit einer Authenticator-App. Ohne Kamera kopierst du die **Einrichtungsadresse** unter dem QR-Code mit **Einrichtungsadresse kopieren** in die App.
3. Trag den sechsstelligen Code aus der App ein und klicke auf **Code bestätigen**.

Ab jetzt braucht jede Anmeldung Passwort und Code. Der QR-Code erscheint nur bei der ersten Anmeldung. Ist die Authenticator-App verloren, setzt ein Serverbefehl den zweiten Faktor zurück.

Nach zu vielen Anmeldeversuchen wartet die Anmeldung etwa eine Minute.

Ist deine Sitzung abgelaufen, sagt die Anmeldeseite: „Deine Sitzung ist abgelaufen. Bitte melde dich neu an.“

## Organisationen

Die Liste zeigt je Organisation:

| Spalte | Inhalt |
|---|---|
| **Organisation**, **Kurzname**, **Sprachen**, **Erstellt am** | Die Stammdaten |
| **Personen**, **Rallyes**, **Läufe** | Zahlen, keine Namen |
| **Verwaltungskonten**, **Offene Einladungen (Verwaltung)** | Wie viele Konten der Verwaltung sich anmelden können und wie viele Einladungen offen sind. Ein deaktiviertes oder gelöschtes Konto zählt nicht. |
| **Aktive Läufe**, **Letzte Aktivität** | Ob die Organisation gerade spielt. **Letzte Aktivität** ist der Zeitpunkt der letzten Antwort oder des letzten Laufstarts in der Organisation. |
| **Status** | **Aktiv**, **Archiviert** oder das Datum einer geplanten Löschung |

Der Schalter **Archivierte anzeigen** blendet archivierte Organisationen ein.

![Die Liste der Organisationen mit dem Schalter Archivierte anzeigen.](./img/operator-organizations-de.png)

### Neue Organisation

**Neue Organisation** fragt vier Angaben ab:

| Feld | Regel |
|---|---|
| **Name der Organisation** | Pflicht |
| **Kurzname** | Kleine Buchstaben, Ziffern und Bindestriche. Er erscheint in den Adressen und lässt sich später nicht ändern. Ein vergebener Kurzname wird abgelehnt. |
| **Inhalts-Sprachen** | Deutsch und Englisch stehen zur Wahl. Die erste Sprache ist die Sprache der Einladungs-E-Mail. |
| **E-Mail-Adresse der ersten Verwaltung** | Diese Person bekommt die Einladung. |

**Organisation anlegen** legt die Organisation an und schickt die Einladung. Die eingeladene Person setzt ihr Passwort selbst und richtet danach ihre Zwei-Faktor-Anmeldung ein.

Eine Adresse, die schon zu einem Konto gehört oder schon eine offene Einladung hat, lehnt die Konsole mit einer klaren Meldung ab.

### Bearbeiten

**Bearbeiten** ändert den Namen und die Inhalts-Sprachen. Der Kurzname ist gesperrt.

### Verwaltung einladen

**Verwaltung einladen** schickt einer weiteren Person eine Einladung mit Verwaltungsrechten, zum Beispiel wenn die bisherige Verwaltung gegangen ist. Ohne weitere Auswahl bleiben alle bisherigen Konten aktiv.

### Die Verwaltung übernehmen

Kann keine bisherige Verwaltung mehr handeln, ersetzt die Einladung gewählte Konten. Der Dialog hat dafür die Auswahl **Übernimmt die Verwaltung von**.

1. Der Dialog zeigt die Verwaltungskonten der Organisation. Das ist die einzige Stelle, an der die Konsole Personen zeigt. Das Protokoll verzeichnet jeden Aufruf als „Verwaltung eingesehen“.
2. Wähle die Konten, die die Einladung ersetzt, und sende die Einladung.
3. Sobald die Einladung angenommen ist, sind die gewählten Konten deaktiviert. Sie sind nicht gelöscht, und ihre offenen Sitzungen enden.

Die neue Verwaltung erreicht alles, was die frühere hinterlassen hat. Sie liest in der Liste der Personen, welche Konten die Übernahme deaktiviert hat. Das Protokoll der Konsole und das der Organisation verzeichnen die Übernahme.

Eine Einladung mit Übernahme steht nicht unter den offenen Einladungen der Organisation. Die bisherige Verwaltung kann sie weder sehen noch zurückziehen.

### Archivieren und wiederherstellen

**Archivieren** friert eine Organisation ein:

- Ihre Mitglieder melden sich nicht mehr an, und offene Sitzungen enden.
- Niemand tritt ihren Läufen bei.
- Ihre öffentlichen Ergebnis-Links sind nicht mehr abrufbar.
- Die Daten bleiben.

Laufen gerade Läufe, nennt der Dialog ihre Zahl. Das Archivieren sperrt Spielleitung und Teilnehmende sofort aus, beendet die Läufe aber nicht.

**Wiederherstellen** hebt das Archivieren auf. Anmeldung, Sitzungen und öffentliche Läufe kehren zurück.

### Löschen

Nur eine archivierte Organisation lässt sich löschen.

1. Klicke auf **Löschen**.
2. Trag den Kurznamen der Organisation zur Bestätigung ein.
3. Klicke auf **Löschung planen**.

Die Löschung wartet 30 Tage. Die Liste zeigt bis dahin das Datum. Die Zeile bietet in dieser Zeit kein **Löschen** an. **Löschung abbrechen und wiederherstellen** bricht sie ab und stellt die Organisation wieder her. Nach 30 Tagen sind Rallyes, Läufe, Konten und Medien endgültig gelöscht.

## Rechtstexte der Installation

Der Bereich **Rechtstexte** hält **Impressum**, **Datenschutz** und **Barrierefreiheit** für die ganze Installation. Sie gelten für jede Organisation, die keinen eigenen Text hinterlegt hat, und überall dort, wo keine Organisation im Spiel ist, zum Beispiel auf der Anmeldeseite.

**Vorlage einfügen** füllt ein Feld mit einem deutschen Entwurf. Die Datenschutzerklärung übernimmt bekannte Fristen sowie Angaben zum Kartendienst und zur Adresssuche. Was du noch ergänzen musst, steht in eckigen Klammern. Die Seite warnt, solange ein Platzhalter im Text steht. Gespeichert wird erst mit **Speichern**. Spätere Änderungen an Einstellungen ändern den eingefügten Text nicht. Wie die Platzhalter zu lesen sind, steht unter [Rechtstexte](../admin/legal#die-vorlagen).

:::warning Gleich nach der Installation
Ohne Text der Installation und ohne Text der Organisation zeigen die drei Seiten nur einen Hinweis und einen neutralen Text ohne Anschrift. Schreibe die Texte der Installation, bevor die erste Organisation spielt.
:::

### Datensicherungen

Über den Rechtstexten steht das Feld **Aufbewahrung der Datensicherungen (Tage)**. Trag ein, wie viele Tage ein Backup Daten noch enthalten kann, die die App schon gelöscht hat. Das ist das Alter des ältesten Backups, das dein Backup-Job wirklich behält.

Die Vorlage der Datenschutzerklärung und der Reiter **Löschfristen** jeder Organisation nennen diesen Wert. Ohne Angabe gilt `BACKUP_ROTATION_DAYS` mit dem Standard 30 Tage. Die Vorlage schreibt diesen noch nicht bestätigten Wert als offenen Platzhalter. Die Zahl im Feld ist deine Angabe, sobald du auf **Speichern** klickst, auch wenn sie dem Standard gleicht. Ein leeres Feld gibt keine Angabe ab. Speichere eine geänderte Dauer, bevor du die Vorlage einfügst. Bereits eingefügte Texte passt du selbst an. Die App ändert kein Backup, siehe [Löschfristen und Backups](../deployment/retention#die-dauer-der-backups).

## Demo-Inhalt

Ein Serverbefehl füllt eine Organisation mit einer fertigen Beispiel-Rallye. Du legst die Organisation vorher in der Konsole an, mit Deutsch und Englisch als Inhalts-Sprachen. Der Befehl steht unter [Produktion](../deployment/production#demo-inhalt).

## Protokoll

Das **Protokoll** listet jede Betreiberaktion mit **Zeitpunkt**, **Ereignis**, **Betreiber** und **Ziel**. Der Zeitpunkt nennt auch die Sekunden. Das Ziel ist eine Organisation, eine Adresse oder leer. Der Filter **Ereignis** zeigt nur eine Art.

| Gruppe | Ereignisse |
|---|---|
| Anmeldung | Anmeldung, Anmeldung fehlgeschlagen, Passwort geändert |
| Organisationen | angelegt, geändert, archiviert, wiederhergestellt, Löschung geplant, Löschung abgebrochen, gelöscht |
| Verwaltung | Verwaltung eingeladen, Verwaltung eingesehen, Verwaltung übernommen |
| Rechtstexte | Rechtstexte geändert |
| Betreiberkonten | angelegt, gesperrt, entsperrt, Zwei-Faktor-Code zurückgesetzt, Passwort gesetzt |

Die Ereignisse der Betreiberkonten kommen von den Serverbefehlen. In der Spalte **Betreiber** steht dann „Server-Befehl“. Inhalte oder Personen der Organisationen stehen nicht im Protokoll.

## Konto

Der Bereich **Konto** ändert das eigene Passwort.

- Das aktuelle Passwort ist nötig.
- Das neue Passwort hat mindestens 8 Zeichen und drei der vier Arten: Großbuchstaben, Kleinbuchstaben, Ziffern, Sonderzeichen.
- Es darf weder dem aktuellen noch dem letzten Passwort entsprechen.

Ein Passwortwechsel beendet alle anderen Sitzungen des Kontos. Die Sitzung, in der du das Passwort änderst, bleibt angemeldet. Ein verlorenes Passwort setzt die Person mit Zugriff auf den Server zurück, siehe [Produktion](../deployment/production#betreiberkonten).
