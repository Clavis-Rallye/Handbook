---
title: System requirements
---

# System requirements

## Software on the server

| Component | Version |
|-----------|---------|
| Docker | 24.0 or newer |
| Docker Compose | 2.20 or newer as a plugin, not `docker-compose` v1 |
| curl | any, the deploy script checks the health with it |
| Git | 2.x, for the configuration from the repository |

Check the versions:

```bash
docker --version
docker compose version
```

## Services next to the application

The production Compose file `deployment/docker-compose.prod.yml` starts the API, the web interface and a one-shot migration service. The application needs three more services:

| Service | Purpose | Note |
|---------|---------|------|
| **PostgreSQL** | All data | The standalone stack uses PostgreSQL 18. |
| **S3 object store** | Photos, videos, audio and images in texts | The operations guide describes Garage. |
| **Reverse proxy with TLS** | The one public address, HTTPS | It forwards `/api` to the API and everything else to the web interface, see [Production](production#tls-and-reverse-proxy). |

If you do not provide these services yourself, use `deployment/standalone/docker-compose.yml`. It includes PostgreSQL, Garage and Caddy with automatic HTTPS. `deployment/standalone/init-env.sh` generates the configuration with fresh secrets. The root Compose file is for local tests.

For invitations and password reset links, the application also needs a **mail server** with SMTP.

## Hardware

| Resource | Minimum for the standalone server |
|----------|-----------------------------------|
| vCPU | 2 |
| RAM | 4 GB |
| Disk | 20 GB, plus space for photos and videos |

The file `deployment/docker-compose.prod.yml` limits the API to 1 CPU and 768 MB of memory and the web interface to 0.5 CPU and 128 MB. The database and the object store need the rest. The photos and videos of the teams fill the disk faster than the database.

## Operating system

A current Linux with Docker, for example Ubuntu LTS or Debian.

## Network

**Incoming:** Only the ports 80 and 443 of the reverse proxy are reachable from outside. The database and the object store stay internal.

For standalone, DNS must point the domain at the server. Caddy needs ports 80 and 443 to obtain and renew the certificate. The local stack at the repository root publishes only HTTP port 80. It is not suitable for public operation.

**Outgoing**, the server needs:

- the registries of the container and base images for startup and builds,
- the mail server,
- an outside address search service, if the operator chose one, see [Set up the address search](address-search).

The server also needs the Overpass API to import the place index. `GEOCODER_OVERPASS_URL` is empty by default and then uses `https://overpass-api.de/api/interpreter`.

Browsers load the map images directly from the configured tile server. `MAP_TILE_URL` is empty by default. This selects `https://tile.openstreetmap.de/{z}/{x}/{y}.png` from FOSSGIS e.V. in Germany. `MAP_TILE_ATTRIBUTION` is empty by default and derives the attribution from the host. See [Address search and maps](production#address-search-and-maps) for the settings and your obligations.

**A domain or subdomain** that points to the server.

## Optional

- **Uptime Kuma** or another monitoring on a separate server, see [Monitoring](monitoring).
