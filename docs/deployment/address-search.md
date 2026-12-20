---
title: Adresssuche einrichten
---

# Adresssuche einrichten

Das Formular einer Station sucht Adressen über die API der Installation, nie direkt aus dem Browser. Zwei Teile antworten, in dieser Reihenfolge: das Ortsverzeichnis der Installation und ein äußerer Suchdienst.

## Das Ortsverzeichnis

Das Ortsverzeichnis hält die benannten Orte, die Straßen und die Hausadressen einer Region aus OpenStreetMap. Es liegt in der Datenbank der Installation. Es findet den Anfang eines Wortes und verzeiht Tippfehler, deshalb antwortet es schon beim Tippen.

Das Verzeichnis ist leer, bis du eine Region importierst.

### Eine Region importieren

```bash
docker exec clavis-api python -m app.cli geo import --bbox <süd,west,nord,ost>
docker exec clavis-api python -m app.cli geo status
```

`--bbox` nennt die Region als vier Zahlen in Grad: Süd, West, Nord, Ost. Ein Beispiel für eine Stadt mit Umland: `48.22,10.72,48.48,11.03`.

| Regel | Wert |
|---|---|
| Größe der Region | Höchstens ein Quadratgrad, also eine Stadt mit Umland und kein Bundesland |
| Quelle | Die Overpass-API unter `overpass-api.de`, einmal je Import |
| Wirkung | Der Import ersetzt das ganze Verzeichnis in einem Schritt |
| Bei einem Fehler | Das Verzeichnis bleibt, wie es war. Der Befehl endet mit Exit-Code 2 und nennt den Grund |
| Sichtbar in der Anwendung | Innerhalb einer Minute, ohne Neustart |

`geo status` gibt die Zahl der Zeilen im Verzeichnis aus.

Wiederhole den Import einige Male im Jahr. So kommen Änderungen der Karte in das Verzeichnis.

### Ohne Zugang zum Internet

Ein Server ohne Zugang zum Internet importiert aus einer Datei. Speichere die Antwort der Overpass-API auf einem anderen Rechner als JSON und übergib sie:

```bash
docker exec clavis-api python -m app.cli geo import --file /pfad/zur/antwort.json
```

`--overpass-url` nennt einen anderen Overpass-Dienst als den Standard.

### Platzbedarf

Eine Großstadt mit ihren Nachbarorten ergibt etwa 115.000 Zeilen und 50 MB in der Datenbank. Der Import braucht dafür etwa 350 MB Arbeitsspeicher und dauert unter einer Minute.

## Der äußere Suchdienst

Der äußere Dienst beantwortet, was das Verzeichnis nicht kennt. Bei einer Suche mit Enter oder der Lupe fragt der Server ihn, wenn das Verzeichnis weniger als acht Treffer liefert und ein äußerer Dienst eingerichtet ist. Ohne importiertes Verzeichnis kann ein Photon-Dienst auch Vorschläge beim Tippen liefern, ab drei Zeichen. Nominatim wird dafür nie gefragt.

| Variable | Standard | Bedeutung |
|---|---|---|
| `GEOCODER_UPSTREAM` | `none` | Der Dienst: `nominatim`, `photon` oder `none` |
| `GEOCODER_UPSTREAM_URL` | leer | Die Adresse eines eigenen Dienstes. Leer heißt: der öffentliche Dienst |
| `GEOCODER_CONTACT` | leer | E-Mail-Adresse oder URL des Betreibers. Die öffentlichen Dienste verlangen sie im User-Agent |

| Wert | Was geschieht | Wer den Suchtext sieht |
|---|---|---|
| `nominatim` | Der öffentliche Nominatim-Dienst oder ein eigener. Der öffentliche Dienst verbietet Vorschläge beim Tippen, deshalb fragt die Anwendung ihn dafür nie | Der Betreiber des Dienstes, mit der Adresse deines Servers |
| `photon` | Ein Photon-Dienst, öffentlich oder eigener. Er antwortet auch beim Tippen, wenn kein Verzeichnis importiert ist | Der Betreiber des Dienstes, mit der Adresse deines Servers |
| `none` | Keine Anfrage verlässt den Server. Die Suche braucht ein importiertes Verzeichnis | Niemand |

Der äußere Dienst sieht den Server und den Suchtext. Er sieht nie den Browser der Person, die sucht.

:::warning Öffentliche Dienste sind kein Betriebsmittel
Die öffentlichen Dienste erlauben nur eine maßvolle Nutzung und sperren Absender, die zu viel fragen. Für Vorschläge beim Tippen ist das importierte Verzeichnis der richtige Weg, nicht der öffentliche Photon-Dienst.
:::

## Wann es Vorschläge beim Tippen gibt

| Verzeichnis | `GEOCODER_UPSTREAM` | Verhalten des Feldes |
|---|---|---|
| importiert | beliebig | Vorschläge ab zwei Zeichen, Enter sucht nach dem ganzen Text |
| leer | `photon` | Vorschläge ab drei Zeichen vom Photon-Dienst |
| leer | `nominatim` | Keine Vorschläge. Die Suche startet mit Enter oder der Lupe |
| leer | `none` | Kein Suchfeld. Der Hinweis lautet: „Für diese Installation ist keine Adresssuche eingerichtet. Setze den Pin auf der Karte.“ |

## Die Karte

Die Karte lädt ihre Kacheln im Browser vom Dienst aus `MAP_TILE_URL`, standardmäßig `https://tile.openstreetmap.de/{z}/{x}/{y}.png`. Den Dienst legst du in den [Karteneinstellungen](production) fest und nennst ihn in der Datenschutzerklärung der Installation.

Beim Anlegen einer Station beginnt die Karte in der Mitte der Installation. Diese Mitte legst du mit `GEOCODER_MAP_CENTRE` fest, als Breite und Länge mit Komma, zum Beispiel `52.5200,13.4050`. Ohne Angabe nimmt die Anwendung die dichteste Stelle des Ortsverzeichnisses. Gibt es auch kein Verzeichnis, beginnt die Karte an einem eingebauten Punkt.

## Für die Erstellung

Wie das Feld sich bedienen lässt, steht unter [Adresse einer Station suchen](../creator/address-search).
