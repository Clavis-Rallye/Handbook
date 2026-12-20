#!/usr/bin/env python3
"""Prüft die Regel der Release Notes: Sie sagen nur, was die Anwendung kann.

Nichts über Auftrag, Geld, Personen oder interne Vorgangsnummern.

Zwei Stufen:

  FEHLER   eindeutig, bricht den Lauf
  HINWEIS  mehrdeutig, will von einem Menschen angesehen werden, bricht nichts

Aufruf:
    python3 scripts/check-public-register.py docs/releases docs/en/releases

Eine `.md` wird als Ganzes geprüft. Eine `.json` wird als Roadmap gelesen, dabei
sind Einträge mit `"kind": "milestone"` ausgenommen.
"""

from __future__ import annotations

import json
import pathlib
import re
import sys

# ── Eindeutig verboten ──────────────────────────────────────────────────────
#
# Jeder Eintrag ist ein Regex, gesucht wird ohne Rücksicht auf Groß- und
# Kleinschreibung. Die Begründung steht daneben, damit eine spätere Änderung
# weiss, wogegen sie verstösst.
FEHLER: list[tuple[str, str]] = [
    # Vertrag und Auftrag
    (r"\bauftraggeber\b", "Auftraggeber gehört nicht in eine Funktionsliste"),
    (r"\bauftragnehmer\b", "dito"),
    (r"\bbeauftragt\w*\b", "sagt etwas über die Auftragslage"),
    (r"\bwerkvertrag\w*\b", "Vertragslage"),
    (r"\bvertraglich\w*\b", "Vertragslage"),
    (r"\bangebot\w*\b", "Angebotslage"),
    (r"position\s+\d", "Angebotspositionen sind intern"),
    (r"\babnahme\b|\babgenommen\b", "Abnahme ist Vertragslage"),
    (r"\bgewährleistung\b|\bgewaehrleistung\b", "Vertragslage"),
    (r"\bfolgeantrag\b", "Finanzierungslage"),
    # Geld
    (r"\bhonorar\w*\b|\brechnung\w*\b|\bstundensatz\b", "Geld gehört nicht hierher"),
    (r"\d\s*(€|eur\b)", "Preise gehören nicht hierher"),
    # Auftraggeber namentlich
    (r"stadt\s+augsburg", "nennt den Auftraggeber"),
    (r"büro für gesellschaftliche integration", "nennt den Auftraggeber"),
    (r"\bdiwa\b", "Programmname gehört auf die Förderseite"),
    (r"\bamif\b", "Fördermittel gehören auf die Förderseite"),
    # Interne Vorgänge
    (r"#\d+", "Vorgangsnummern sind intern"),
    (r"\bspec\s*\d+\b|\bspezifikation\s*\d+\b", "Spec-Nummern sind intern"),
    (r"\bmeilenstein\b|\bmilestone\b", "Meilensteine sind intern"),
    (r"\bpull request\b|\bpull-request\b", "intern"),
    (r"\btestlauf\b", "interner Termin"),
    (r"\bops_journal\b", "intern"),
    # Englisch
    (r"\bthe client\b|\bour client\b", "names the client"),
    (r"\bcontractual\b|\bthe contract\b", "contract matters"),
    (r"\bformal acceptance\b", "contract matters"),
    (r"\bwarranty period\b", "contract matters"),
    (r"\binvoice\w*\b", "money"),
]

# ── Mehrdeutig, nur Hinweis ─────────────────────────────────────────────────
#
# Diese Wörter haben eine harmlose und eine heikle Lesart. Der Lauf bricht nicht,
# aber ein Mensch soll draufschauen.
HINWEIS: list[tuple[str, str]] = [
    (r"\baugsburg\b", "ohne 'Stadt' meist Demo-Inhalt, trotzdem ansehen"),
    (r"\bvertrag\w*\b", "kann Auftragsverarbeitungsvertrag meinen, dann in Ordnung"),
    (r"\bkunde\w*\b|\bkundin\w*\b", "Clavis hat Organisationen, keine Kunden"),
    (r"\bförderung\b|\bgefördert\b|\bfunding\b|\bfunded\b", "gehört auf die Förderseite"),
]

ERLAUBTE_ART = "milestone"


def pruefe_text(text: str, herkunft: str) -> tuple[list[str], list[str]]:
    fehler: list[str] = []
    hinweise: list[str] = []
    zeilen = text.splitlines() or [text]

    for nr, zeile in enumerate(zeilen, 1):
        for muster, grund in FEHLER:
            if re.search(muster, zeile, re.IGNORECASE):
                treffer = re.search(muster, zeile, re.IGNORECASE).group(0)
                fehler.append(f"{herkunft}:{nr}  [{treffer}]  {grund}")
        for muster, grund in HINWEIS:
            if re.search(muster, zeile, re.IGNORECASE):
                treffer = re.search(muster, zeile, re.IGNORECASE).group(0)
                hinweise.append(f"{herkunft}:{nr}  [{treffer}]  {grund}")

    return fehler, hinweise


def sammle_dateien(ziele: list[str]) -> list[pathlib.Path]:
    dateien: list[pathlib.Path] = []
    for ziel in ziele:
        p = pathlib.Path(ziel)
        if p.is_dir():
            dateien.extend(sorted(p.rglob("*.md")))
            dateien.extend(sorted(p.rglob("*.json")))
        elif p.exists():
            dateien.append(p)
        else:
            # Nicht still uebergehen. Eine Pruefung, die nichts gefunden hat,
            # weil der Pfad falsch war, meldet sonst "sauber" und sagt nichts.
            raise SystemExit(f"Kein solcher Pfad: {ziel}")
    return dateien


def pruefe_roadmap(pfad: pathlib.Path) -> tuple[list[str], list[str]]:
    """Nur die sichtbaren Texte der Einträge, und nur die ohne Ausnahme-Art."""
    daten = json.loads(pfad.read_text(encoding="utf-8"))
    eintraege = daten if isinstance(daten, list) else daten.get("items", [])
    fehler: list[str] = []
    hinweise: list[str] = []

    for eintrag in eintraege:
        if eintrag.get("kind") == ERLAUBTE_ART:
            continue
        kennung = eintrag.get("id", "?")
        for sprache in ("de", "en"):
            block = eintrag.get(sprache) or {}
            for feld, wert in block.items():
                if not isinstance(wert, str):
                    continue
                f, h = pruefe_text(wert, f"{pfad}:{kennung}.{sprache}.{feld}")
                fehler.extend(f)
                hinweise.extend(h)

    return fehler, hinweise


def main(argv: list[str]) -> int:
    ziele = argv[1:]
    if not ziele:
        print(__doc__)
        return 2

    alle_fehler: list[str] = []
    alle_hinweise: list[str] = []

    dateien = sammle_dateien(ziele)
    if not dateien:
        raise SystemExit(f"Nichts zu pruefen unter: {', '.join(ziele)}")

    for datei in dateien:
        if datei.suffix == ".json":
            f, h = pruefe_roadmap(datei)
        else:
            f, h = pruefe_text(datei.read_text(encoding="utf-8"), str(datei))
        alle_fehler.extend(f)
        alle_hinweise.extend(h)

    if alle_hinweise:
        print("HINWEISE, bitte ansehen:")
        for zeile in alle_hinweise:
            print(f"  {zeile}")
        print()

    if alle_fehler:
        print("FEHLER, so darf das nicht veröffentlicht werden:")
        for zeile in alle_fehler:
            print(f"  {zeile}")
        print()
        print("Das öffentliche Register sagt, was die Anwendung kann, und sonst nichts.")
        return 1

    print("Sauber: die öffentlichen Register sprechen nur über die Anwendung.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
