---
title: Set up the address search
---

# Set up the address search

The form of a station searches addresses through the API of the installation, never directly from the browser. Two parts answer, in this order: the place index of the installation and an outside search service.

## The place index

The place index holds the named places, the streets and the house addresses of one region from OpenStreetMap. It is in the database of the installation. It finds the beginning of a word and tolerates typing errors, so it answers while a creator types.

The index is empty until you import a region.

### Import a region

```bash
docker exec clavis-api python -m app.cli geo import --bbox <south,west,north,east>
docker exec clavis-api python -m app.cli geo status
```

`--bbox` names the region as four numbers in degrees: south, west, north, east. An example for a city with its surroundings: `48.22,10.72,48.48,11.03`.

| Rule | Value |
|---|---|
| Size of the region | At most one square degree: a city with its surroundings, not a state |
| Source | The Overpass API at `overpass-api.de`, once per import |
| Effect | The import replaces the whole index in one step |
| On an error | The index stays as it was. The command ends with exit code 2 and names the reason |
| Visible in the application | Within a minute, without a restart |

`geo status` prints the number of rows in the index.

Repeat the import a few times a year. So map changes arrive in the index.

### Without access to the internet

A server without access to the internet imports from a file. Save the answer of the Overpass API on another machine as JSON and pass it:

```bash
docker exec clavis-api python -m app.cli geo import --file /path/to/answer.json
```

`--overpass-url` names another Overpass service than the default.

### Space needed

A large city with its neighbour towns gives about 115,000 rows and 50 MB in the database. The import needs about 350 MB of memory for this and takes less than a minute.

## The outside search service

The outside service answers what the index does not hold. For a search sent with Enter or the magnifier, the server asks it when the index returns fewer than eight matches and an outside service is configured. Without an imported index, a Photon service can also supply suggestions while typing, from three characters. Nominatim is never asked for these.

| Variable | Default | Meaning |
|---|---|---|
| `GEOCODER_UPSTREAM` | `none` | The service: `nominatim`, `photon` or `none` |
| `GEOCODER_UPSTREAM_URL` | empty | The address of a service of your own. Empty means the public service |
| `GEOCODER_CONTACT` | empty | Email address or URL of the operator. The public services ask for it in the User-Agent |

| Value | What happens | Who sees the search text |
|---|---|---|
| `nominatim` | The public Nominatim service or one of your own. The public service forbids suggestions while typing, so the application never asks it for them | The operator of the service, with the address of your server |
| `photon` | A Photon service, public or your own. It also answers while a creator types when no index is imported | The operator of the service, with the address of your server |
| `none` | No request leaves the server. The search needs an imported index | Nobody |

The outside service sees the server and the search text. It never sees the browser of the person who searches.

:::warning Public services are no operating resource
The public services allow fair use only and block senders that ask too much. For suggestions while typing, the imported index is the right way, not the public Photon service.
:::

## When there are suggestions while typing

| Index | `GEOCODER_UPSTREAM` | Behaviour of the field |
|---|---|---|
| imported | any | Suggestions from two characters, Enter searches for the whole text |
| empty | `photon` | Suggestions from three characters from the Photon service |
| empty | `nominatim` | No suggestions. The search starts with Enter or the magnifier |
| empty | `none` | No search field. The notice says: "This installation has no address search. Place the pin on the map." |

## The map

The map loads its tiles in the browser from the service in `MAP_TILE_URL`, by default `https://tile.openstreetmap.de/{z}/{x}/{y}.png`. Choose the service in the [map settings](production) and name it in the privacy policy of the installation.

When a station is created, the map starts at the centre of the installation. You set this centre with `GEOCODER_MAP_CENTRE`, as latitude and longitude with a comma, for example `52.5200,13.4050`. Without a value, the application takes the densest spot of the place index. If there is no index either, the map starts at a built-in point.

## For creators

The page [Search the address of a station](../creator/address-search) explains how to use the field.
