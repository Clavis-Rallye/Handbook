---
title: Zwei-Faktor-Anmeldung
---

# Zwei-Faktor-Anmeldung (2FA)

Mit 2FA fragt die Anmeldung nach dem Passwort und zusätzlich nach einem Code aus einer Authenticator-App. Der Code wechselt alle 30 Sekunden. Wer nur das Passwort kennt, kommt nicht in das Konto.

**Für die Verwaltung ist 2FA Pflicht.** Bis ein Konto der Verwaltung 2FA eingerichtet hat, führt jede Anmeldung zur Einrichtung. Der Rest der App bleibt bis dahin gesperrt. Für alle anderen Rollen ist 2FA freiwillig.

## Einrichten

1. Öffne **Konto** in der Navigation. Die Seite **Profil** öffnet sich.
2. Tippe im Abschnitt **Zwei-Faktor-Authentifizierung** auf **2FA aktivieren**.
3. Scanne den QR-Code mit einer Authenticator-App. Ohne Kamera trägst du den Geheimcode unter dem QR-Code von Hand ein. Geeignet ist jede App für zeitbasierte Codes (TOTP), zum Beispiel Aegis, FreeOTP, Google Authenticator, Microsoft Authenticator oder ein Passwort-Manager.
4. Gib den sechsstelligen Code aus der App ein und tippe auf **Verifizieren und aktivieren**.
5. Sichere die Wiederherstellungscodes, setze den Haken bei **Ich habe meine Wiederherstellungscodes gespeichert** und tippe auf **Fertig**.

Ab jetzt fragt die Anmeldung nach Passwort und Code.

## Wiederherstellungscodes

Die Einrichtung zeigt acht Wiederherstellungscodes mit je acht Zeichen. Jeder Code gilt genau einmal. Mit einem Code meldest du dich an, wenn das Telefon fehlt oder die App neu installiert ist.

:::danger Codes sofort sichern
Die App zeigt die Codes nur dieses eine Mal. Speichere sie sofort an einem sicheren Ort, zum Beispiel in einem Passwort-Manager oder ausgedruckt in einem Schrank mit Schloss.
:::

## Anmelden mit 2FA

1. Gib E-Mail-Adresse und Passwort ein.
2. Gib den aktuellen sechsstelligen Code aus der App ein und tippe auf **Verifizieren**.

Ohne Telefon tippst du auf **Stattdessen Wiederherstellungscode verwenden** und gibst einen der Codes ein.

Ein falscher Code sperrt das Konto nicht. Du kannst es sofort noch einmal versuchen. Die Sperre nach mehreren Fehlversuchen gilt nur für das Passwort.

## 2FA ausschalten

Auf der Seite **Profil** schaltet **2FA deaktivieren** den zweiten Faktor aus. Die App fragt dafür nach dem Passwort. Dabei verfallen der Geheimcode und alle Wiederherstellungscodes. Bei einem Konto der Verwaltung verlangt die nächste Anmeldung sofort eine neue Einrichtung.

## Wenn der zweite Faktor verloren ist

| Lage | Was hilft |
|------|-----------|
| Telefon weg, **Wiederherstellungscodes vorhanden** | Melde dich mit einem Wiederherstellungscode an. Schalte danach im Profil 2FA aus und richte es mit dem neuen Telefon wieder ein. |
| Telefon weg, **keine Codes mehr** | Die Person kommt nicht mehr in ihr Konto. Niemand setzt den zweiten Faktor einer anderen Person zurück. Der Weg ist ein neues Konto, siehe unten. |

Erneuerst du deinen eigenen zweiten Faktor, bleibt deine eigene Sitzung bestehen.

Ein neues Konto für dieselbe Adresse entsteht so:

1. Eine Person mit der Rolle Verwaltung öffnet die Seite **Personen** und tippt bei der Person auf **Löschen**.
2. Im Dialog setzt sie den Haken bei **Sofort endgültig anonymisieren (DSGVO Art. 17, nicht widerrufbar)** und bestätigt.
3. Danach lädt sie die Person mit derselben E-Mail-Adresse neu ein.

Der Haken ist nötig. Ein Konto, das mit den 30 Tagen Frist gelöscht ist, behält seine Adresse. Eine neue Einladung an diese Adresse wird dann abgelehnt. Die endgültige Anonymisierung lässt sich nicht rückgängig machen.

Ist die Person, die den Zugang verloren hat, die letzte Verwaltung der Organisation, ersetzt der Betreiber die Verwaltung in der Betreiberkonsole, siehe [Betreiberkonsole](../operator/console#die-verwaltung-ubernehmen).

:::tip Zwei Konten für die Verwaltung
Richte von Anfang an zwei Konten mit der Rolle Verwaltung ein, jedes mit einer eigenen Authenticator-App. Fällt ein Konto aus, arbeitet das andere weiter.
:::
