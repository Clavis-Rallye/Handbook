---
title: Adresse einer Station suchen
---

# Adresse einer Station suchen

Jede Station hat einen Ort. Das Feld **Adresse** im Formular einer Station sucht ihn und setzt den Pin auf der Karte.

## Ohne Adresssuche

Hat die Installation weder ein Ortsverzeichnis noch einen äußeren Suchdienst, zeigt das Formular kein Suchfeld. Stattdessen steht dort: „Für diese Installation ist keine Adresssuche eingerichtet. Setze den Pin auf der Karte.“ Setze die Position dann direkt auf der Karte.

## Vorschläge beim Tippen

Mit einem Ortsverzeichnis erscheint ab zwei Zeichen unter dem Feld eine Liste mit Vorschlägen. Die Suche findet den Anfang eines Wortes und verzeiht Tippfehler.

- Wähle einen Vorschlag mit der Maus oder mit den Pfeiltasten und Enter.
- **Enter** ohne Auswahl sucht nach dem ganzen Text. Das hilft bei einer Adresse mit Hausnummer.

Vorschläge beim Tippen gibt es, wenn der Betreiber der Installation ein Ortsverzeichnis eingerichtet hat. Ohne Verzeichnis kann ein eingerichteter Photon-Dienst ab drei Zeichen Vorschläge liefern. Gibt es nur eine Suche ohne Vorschläge, sagt der Hinweis unter dem Feld: Name oder Straße mit Hausnummer eingeben, dann Enter drücken oder die Lupe antippen.

## Die Trefferliste

Jeder Treffer zeigt seine kurze Adresse und in einer zweiten Zeile seine Art, zum Beispiel Haltestelle, Sehenswürdigkeit, Behörde, Straße oder Adresse. Die Liste zeigt höchstens acht Treffer. So unterscheidest du den Rathausplatz von der Haltestelle Rathausplatz.

Treffer aus der Region der Installation stehen vorn. Treffer aus anderen Orten stehen dahinter unter der Überschrift **Treffer aus anderen Orten**. Diese Überschrift steht auch dann über ihnen, wenn die Liste zugleich Treffer aus der Region enthält. Einen Treffer aus einem anderen Ort musst du selbst wählen, auch wenn er der einzige Treffer ist.

## Was ein Treffer setzt

Ein gewählter Treffer setzt zwei Dinge:

1. Das Feld **Adresse** bekommt eine kurze Adresse: den Namen des Orts, Straße und Hausnummer und die Stadt. Die Postleitzahl steht nur bei einer Hausnummer. Beispiele: „Stadtpark, Musterstadt“ und „Rathaus, Rathausplatz 2, 12345 Musterstadt“.
2. Der Pin springt an die Position auf der Karte.

Stimmt die Position nicht genau, ziehe den Pin oder klicke auf die Karte. Den Text der Adresse kannst du danach frei ändern.

## Ohne Position kein Speichern

Eine Station mit Adresse braucht eine Position auf der Karte. Fehlt sie, speichert die Station nicht. Das Feld wird nicht rot, während du tippst. Der Hinweis erscheint, wenn du das Feld und die Karte verlässt: einen Vorschlag wählen, oder Enter drücken und einen Treffer wählen, oder den Pin setzen.

## Kein Treffer

Findet die Suche nichts, gib Straße und Hausnummer ein oder setze den Pin von Hand auf die Karte.

## Woher die Daten kommen

Die Adressen stammen aus OpenStreetMap. Deine Suche geht an den Server deiner Installation, nicht aus deinem Browser an einen fremden Dienst. Ob der Server zusätzlich einen äußeren Suchdienst fragt, legt der Betreiber fest, siehe [Adresssuche einrichten](../deployment/address-search). Die Zeile unter der Trefferliste nennt die Quelle.
