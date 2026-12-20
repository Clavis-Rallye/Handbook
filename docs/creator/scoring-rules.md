---
title: Bewertungsregeln
---

# Bewertungsregeln

Jede Aufgabe hat einen Abschnitt **Bewertung**. Welche Felder dort erscheinen, hängt vom **Aufgabentyp** ab.

## Maximale Punkte

**Maximale Punkte** legt fest, wie viele Punkte eine Aufgabe höchstens bringt. Der Wert ist mindestens 1. Bewertet die Spielleitung von Hand, wählt sie einen Wert von 0 bis zu diesem Maximum. Die automatische Bewertung gibt die volle Punktzahl oder 0 Punkte, nichts dazwischen.

Das Feld gibt es bei jedem Aufgabentyp.

## Lösung / Referenzantwort

Beim Anlegen oder Bearbeiten einer Aufgabe schreibst du die erwartete Antwort in **Lösung / Referenzantwort (optional)** unter dem Abschnitt **Bewertung**. Du kannst das Feld leer lassen. Es nutzt denselben Editor wie die anderen langen Texte, siehe [Texte formatieren](formatting). Es hat nur eine Sprache. Es fasst bis zu 10000 Zeichen samt Formatierung. Die Spielleitung sieht es beim Bewerten als **Referenzantwort** bei den Antworten der Teams.

**Teilnehmende sehen dieses Feld nie.** Es eignet sich für die Musterlösung und für einen Maßstab, zum Beispiel:

```
3 Punkte: vollständige Antwort mit Begründung
2 Punkte: richtige Antwort ohne Begründung
1 Punkt:  teilweise richtige Antwort
0 Punkte: falsch oder keine Antwort
```

Das Feld gibt es bei jedem Aufgabentyp. Es bewertet nichts selbst. Es hilft dem Menschen, der bewertet.

## Automatische Bewertung

::: warning Nur zwei Aufgabentypen bewertet die App selbst
**Quiz** und **QR-Code**. Bei Text, Foto, Video und Audio erscheint das Kästchen **Automatisch bewerten** nicht. Die App kann eine freie Antwort nicht selbst beurteilen, deshalb bewertet hier immer die Spielleitung.

Eine **Lösung / Referenzantwort** ändert daran nichts. Die App zeigt sie der Spielleitung, vergleicht sie aber nicht mit der Antwort.
:::

### Quiz

Ist **Automatisch bewerten** an, wählst du zusätzlich die **Richtige Antwort** aus den Antwortoptionen. Wählt ein Team genau diese Option, bekommt es die volle Punktzahl, sonst 0 Punkte. Die App bewertet im Moment der Abgabe.

Die Antwortoptionen müssen zuerst angelegt sein. Ohne Optionen sagt das Feld „Füge zuerst Antwortoptionen hinzu.“

### QR-Code

Ist **Automatisch bewerten** an, trägst du den **Erwarteten QR-Wert** ein. Die App vergleicht den gescannten Wert Zeichen für Zeichen mit diesem Wert. Stimmt er genau, gibt es die volle Punktzahl, sonst 0 Punkte.

::: tip Den Wert vom echten Code nehmen, nicht abtippen
Scanne den Code, der später vor Ort hängt, einmal selbst und übernimm den gelesenen Wert genau. Schon ein Schrägstrich am Ende, eine andere Groß- und Kleinschreibung oder eine andere Ziffer bringt 0 Punkte. Hängen an einem Ort mehrere ähnliche Codes, prüfe, welchen die Teams erreichen.
:::

Schaltest du **Automatisch bewerten** wieder aus, bewertet die Spielleitung die Aufgabe von Hand. Die App verwirft dabei die richtige Antwort oder den erwarteten QR-Wert.

## Den Aufgabentyp ändern

Änderst du den Typ einer bestehenden Aufgabe, fragt die App vorher nach. Das Fenster **Aufgabentyp ändern** nennt die Einstellungen der Bewertung, die der neue Typ nicht kennt. Beispiele sind **Antwortoptionen**, **Richtige Antwort**, **Erwarteter QR-Wert** und **Automatisch bewerten**. **Typ ändern** verwirft sie.

Bereits gestartete Läufe behalten ihre Kopie der Aufgabe mit dem alten Typ.

## Was die Spielleitung beim Bewerten sieht

Die Antwort des Teams, den Text der Aufgabe, die maximale Punktzahl und die **Referenzantwort**, wenn eine hinterlegt ist. Dazu kommt das Feld **Interne Bewertungsnotiz**. Diese Notiz sieht nur die Spielleitung, die Teams sehen sie nie.

Automatisch bewertete Antworten stehen schon mit ihrem Ergebnis in der Liste. Die Spielleitung nimmt eine solche Bewertung bei Bedarf zurück und bewertet von Hand neu.

Ablauf und Rechte: [Einreichungen bewerten](../coordinator/scoring).
