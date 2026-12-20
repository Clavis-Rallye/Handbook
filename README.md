# Clavis handbook

This is the handbook of [Clavis](https://github.com/Clavis-Rallye/Clavis), the software for city rallies. It
explains how to take part in a rally, create one, lead one, and install and operate Clavis. The
handbook is in German, with an English mirror.

**Read it at [docs.clavis-rallye.de](https://docs.clavis-rallye.de).** A preview of the same pages is at
[clavis-rallye.github.io/Handbook](https://clavis-rallye.github.io/Handbook/).

## Where things are

| Path | Contents |
|---|---|
| `docs/` | The German pages. Everything in this folder is published |
| `docs/en/` | The English pages, at the same relative paths |
| `docs/releases/`, `docs/en/releases/` | One page per version of Clavis |
| `docs/.vitepress/` | The configuration and the theme of [VitePress](https://vitepress.dev/) |
| `docs/public/` | Logos, icons and fonts |
| `scripts/check-public-register.py` | Checks that the release pages speak only about the application |
| `scripts/fetch-fonts.py` | Fetches the font files. Run it by hand, the files are in the repository |

## Work on the handbook

```sh
npm ci
npm run docs:dev      # local server
npm run docs:build    # static output in docs/.vitepress/dist/
```

A push to `main` publishes the preview and builds the container image of the site. Questions, mistakes and
wishes go into the [issues of Clavis](https://github.com/Clavis-Rallye/Clavis/issues). See
[CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Copyright 2025-2026 Aaron Kokal and the Clavis contributors. See [AUTHORS.md](AUTHORS.md).

The handbook has the same licence as the application, the Clavis Public Licence 1.0. The full text is in
[LICENSE](LICENSE), in German in [LICENSE.de](LICENSE.de), and only that text counts. Every copy must
include [NOTICE.md](NOTICE.md).

The licence does not cover:

- the logos of the European Union and of the City of Augsburg in `docs/public/img/`. They belong to their
  owners.
- the fonts Noto Sans and Roboto Mono in `docs/public/fonts/`. They are under the SIL Open Font License
  1.1, see [`docs/public/fonts/OFL.txt`](docs/public/fonts/OFL.txt).

## Funding

The idea for Clavis came from the City of Augsburg. Clavis was developed on behalf of the City of
Augsburg, Büro für gesellschaftliche Integration (Office for Social Integration) at the Bildungs-,
Begegnungs- und Beratungshaus Kresslesmühle, in the DIWA 4.0 programme. The programme is co-funded
by the European Union through the Asylum, Migration and Integration Fund (AMIF).
