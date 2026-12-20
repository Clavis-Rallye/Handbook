#!/usr/bin/env python3
"""Schriften lokal beschaffen und docs/public/fonts.css erzeugen.

Laeuft von Hand, NICHT im Build — die Dateien sind eingecheckt. Danach laedt
kein Besucher mehr etwas von Google, und genau das ist der Zweck: ein Font vom
CDN sendet jede Besucher-IP an Google und macht die Datenschutzerklaerung
unwahr.

Noto Sans kommt aus einem Ordner mit den Dateien der Website. Roboto Mono kommt einmalig von Google, Subsets latin +
latin-ext.

Aufruf:
  python3 scripts/fetch-fonts.py docs/public/fonts docs/public/fonts.css \
      ../Website/public/fonts.css ../Website/public/fonts
"""
import re, sys, urllib.request, pathlib

OUT = pathlib.Path(sys.argv[1])           # docs/public/fonts
CSS_OUT = pathlib.Path(sys.argv[2])       # docs/public/fonts.css
NOTO_CSS = pathlib.Path(sys.argv[3])      # Website/public/fonts.css
NOTO_DIR = pathlib.Path(sys.argv[4])      # Website/public/fonts

UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/140.0 Safari/537.36")

req = urllib.request.Request(
    "https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;500&display=swap",
    headers={"User-Agent": UA})
css = urllib.request.urlopen(req, timeout=30).read().decode()

OUT.mkdir(parents=True, exist_ok=True)

# Google kommentiert jeden Block mit dem Subset-Namen: /* latin */
blocks = re.split(r"(?=/\*\s*[a-z-]+\s*\*/)", css)
kept = []
for b in blocks:
    m = re.match(r"/\*\s*([a-z-]+)\s*\*/", b.strip())
    if not m or m.group(1) not in ("latin", "latin-ext"):
        continue
    subset = m.group(1)
    url = re.search(r"url\((https://[^)]+\.woff2)\)", b)
    if not url:
        continue
    name = f"roboto-mono-{subset}.woff2"
    data = urllib.request.urlopen(
        urllib.request.Request(url.group(1), headers={"User-Agent": UA}), timeout=30).read()
    (OUT / name).write_bytes(data)
    print(f"  {name}: {len(data):,} Bytes")
    kept.append(b.replace(url.group(1), f"/fonts/{name}").strip())

noto = NOTO_CSS.read_text()
copied = 0
for f in NOTO_DIR.glob("*.woff2"):
    (OUT / f.name).write_bytes(f.read_bytes())
    copied += 1
print(f"  Noto Sans: {copied} Dateien uebernommen")

header = """/* Schriften self-hosted — kein Google-Fonts-CDN.
   Ein Font vom CDN sendet jede Besucher-IP an Google und macht die
   Datenschutzerklaerung unwahr. Dieselbe Entscheidung wie im Website-Repo,
   von dort stammen auch die Noto-Sans-Dateien.
   Roboto Mono ist eine Variable Font: eine Datei je Subset deckt 400 und 500 ab.
   Neu erzeugen: scripts/fetch-fonts.py */

"""
CSS_OUT.write_text(header + noto.split("*/", 1)[1].lstrip() + "\n\n" + "\n\n".join(kept) + "\n")
print(f"  {CSS_OUT}: geschrieben")
