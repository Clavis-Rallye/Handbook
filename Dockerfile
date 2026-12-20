# Handbook container — VitePress build served by nginx.
#
# Two surfaces exist deliberately:
#   * GitHub Pages  → base '/Handbook/'  (fallback + preview, built by .github/workflows/deploy.yml)
#   * docs.clavis-rallye.de → base '/'  (canonical, this image)
# The base path is the ONLY difference; VitePress reads it from $BASE.

# ── Build ────────────────────────────────────────────────────────────────────
FROM node:22-alpine AS build

# VitePress reads each page's last-commit date for the "Zuletzt aktualisiert"
# footer — without git in the image the build dies with `spawn git ENOENT`.
RUN apk add --no-cache git

WORKDIR /src

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Served from the domain root here — not from the /Handbook/ subpath GitHub Pages uses.
ENV BASE=/
RUN npm run docs:build

# ── Serve ────────────────────────────────────────────────────────────────────
# The stage has a name because the CI build takes it out of the cache (no-cache-filters in
# docker-publish.yml). A cached `apk upgrade` layer keeps the old packages and shows no error.
FROM nginx:alpine AS runtime
# apk upgrade: the base image lags behind Alpine's security fixes, and the central image scan
# reports every fixable package of a running image (brotli-libs, curl and more).
RUN apk upgrade --no-cache

COPY --from=build /src/docs/.vitepress/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:80/ || exit 1
