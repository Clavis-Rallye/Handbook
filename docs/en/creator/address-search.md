---
title: Search the address of a station
---

# Search the address of a station

Every station has a place. The **Address** field in the form of a station searches the place and sets the pin on the map.

## Without address search

If the installation has neither a place index nor an outside search service, the form shows no search field. Instead it says: "This installation has no address search. Place the pin on the map." Set the position directly on the map.

## Suggestions while you type

With a place index, a list of suggestions appears below the field from two characters. The search finds the beginning of a word and tolerates typing errors.

- Pick a suggestion with the mouse, or with the arrow keys and Enter.
- **Enter** without a picked suggestion searches for the whole text. This helps for an address with a house number.

Suggestions while you type are available when the operator of the installation has set up a place index. Without an index, a configured Photon service can supply suggestions from three characters. If only a search without suggestions is available, the hint below the field says: enter a name or a street with house number, then press Enter or tap the magnifier.

## The list of matches

Every match shows its short address and, in a second line, its kind, for example stop, sight, public authority, street or address. The list shows at most eight matches.

Matches from the region of the installation come first. Matches from other places follow under the heading **Matches from other places**. This heading also appears when the list contains matches from the region at the same time. You must pick a match from another place yourself, even if it is the only match.

## What a match sets

A picked match sets two things:

1. The **Address** field gets a short address: the name of the place, street and house number, and the town. The postcode stands only next to a house number. Examples: "Stadtpark, Musterstadt" and "Rathaus, Rathausplatz 2, 12345 Musterstadt".
2. The pin jumps to the position on the map.

If the position is not exact, drag the pin or click on the map. You can change the text of the address afterwards.

## No position, no save

A station with an address needs a position on the map. Without it the station does not save. The field does not turn red while you type. The hint appears when you leave the field and the map: pick a suggestion, or press Enter and pick a match, or place the pin.

## No match

If the search finds nothing, enter street and house number, or place the pin on the map by hand.

## Where the data comes from

The addresses come from OpenStreetMap. Your search goes to the server of your installation, not from your browser to an outside service. The operator decides if the server also asks an outside search service, see [Set up the address search](../deployment/address-search). The line below the list of matches names the source.
