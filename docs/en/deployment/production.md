---
title: Production Deployment
---

# Production Deployment

## Production Compose file

For a server of your own, use `deployment/standalone/`. This stack includes PostgreSQL, Garage and Caddy with automatic HTTPS. From the repository [`Clavis-Rallye/Clavis`](https://github.com/Clavis-Rallye/Clavis), start it like this:

```bash
git clone https://github.com/Clavis-Rallye/Clavis.git /opt/clavis
cd /opt/clavis
git checkout v0.9.1
cd deployment/standalone
./init-env.sh rallye.example.org
docker compose up -d --build --wait
```

The domain must point to the server. `init-env.sh` creates `.env` from `deployment/standalone/.env.example`, with the domain and six fresh secrets. Keep a copy apart from the server.

`deployment/docker-compose.prod.yml` uses existing database, storage and proxy services instead. It starts the API, the frontend and a one-shot migration service. The migration service exits after success. The following commands and defaults refer to this layout.

The production configuration differs from development by:
- No source volume mounts (built from images)
- `restart: unless-stopped` for the API and frontend
- Resource limits (CPU, memory)
- No direct port access to the database or the object store

## Secrets in `deployment/.env`

All settings and secrets are in the file `deployment/.env`. It is a copy of `deployment/.env.example`, and `.gitignore` excludes it from the repository. Replace the placeholders for the database, storage and keys. Enter the public address and host name of your installation.

The project publishes no container images. Build them from the checked-out release, as `deployment/README.md` describes:

```bash
git checkout v0.9.1
docker build -t ghcr.io/clavis-rallye/clavis-api:0.9.1 src/backend
docker build -t ghcr.io/clavis-rallye/clavis-frontend:0.9.1 src/frontend
cd deployment
cp .env.example .env
# fill in .env, with IMAGE_TAG=0.9.1 and values from your password manager
docker compose -f docker-compose.prod.yml --env-file .env up -d --wait
```

Compose reads `.env` directly. How to update to a new release is under [Updates](updating). There is no encrypted secrets file in the repository and no decryption step. Keep the values in a password manager, not in Git. Generate `JWT_SECRET_KEY` and `HMAC_AUDIT_KEY` fresh for every installation, for example with `openssl rand -base64 48`.

## TLS and reverse proxy

The application stack publishes no host ports and terminates no TLS. A reverse proxy in front of it serves the one public address (e.g. `app.clavis-rallye.de`) over HTTPS and routes by path:

| Path | Target |
|------|--------|
| `/api/*` (including the WebSocket upgrade) | `clavis-api:8000` |
| everything else | `clavis-web:80` |

The application is built for a **single origin**: API and frontend share one domain, the API under the `/api` path. Any reverse proxy with TLS works, for example Nginx Proxy Manager, Caddy or Traefik. In the standalone layout, `deployment/standalone/Caddyfile` provides this routing to the `api` and `frontend` services. Caddy obtains and renews the certificate automatically. The root `docker-compose.yml` is for local tests over HTTP.

## Settings and their defaults

The application reads its settings from environment variables at startup. If a required variable is missing or a value is invalid, the API does not start, and the error message names the variable.

The tables list the values from `deployment/.env.example` and the production Compose file. `IMAGE_TAG` selects the images for Compose. The map settings go to the API and frontend. Optional mail settings may be missing. The API then starts and logs messages instead of sending them.

### Required

| Variable | Meaning |
|----------|---------|
| `IMAGE_TAG` | Version of the container images. No Compose default, the example sets `0.9.1`. See [Updates](updating) |
| `DATABASE_URL` | Connection URL of the PostgreSQL database with the password |
| `S3_ACCESS_KEY`, `S3_SECRET_KEY` | Credentials of the object store |
| `JWT_SECRET_KEY` | Key for the sessions, at least 32 characters, random |
| `HMAC_AUDIT_KEY` | Key for the chain of the audit log, at least 32 characters, random |
| `CORS_ORIGINS` | The public address of the installation, for example `https://rallye.example.org` |
| `WEBAUTHN_RP_ID` | The host name of the installation, for example `rallye.example.org` |
| `WEBAUTHN_ORIGIN` | The public address with `https://` |

### General

| Variable | Default | Meaning |
|----------|---------|---------|
| `ENVIRONMENT` | `production` | `production` switches on JSON logs and the `Secure` flag of the cookies |
| `BRAND_NAME` | `Clavis` | Product name in the header, the window title and emails, one for the whole installation |
| `PUBLIC_BASE_URL` | empty | The public address for links in emails and for the result link. Empty means that the value of `WEBAUTHN_ORIGIN` applies. |
| `WEBAUTHN_RP_NAME` | `Clavis` | The name that the authenticator app shows next to the code |
| `FORWARDED_ALLOW_IPS` | The network of the bundled proxy. Standalone server: both subnets of the `web` network, `CLAVIS_WEB_SUBNET` (by default `172.16.238.0/24`) and `CLAVIS_WEB_SUBNET_V6` (by default `fd00:172:16:238::/64`). Shared services: `172.18.0.0/16`, the `proxy_network` | Addresses of the proxy in front of the API. The API takes the client address from the `X-Forwarded-For` header only for a request from one of these addresses. It walks the header from the right and takes the first address that is not a trusted proxy. The limits per address key on that address. Never set `*`: then the API takes the first entry of the header, which the client writes itself. |
| `CLAVIS_WEB_SUBNET` | `172.16.238.0/24` | Standalone server only. The subnet of the `web` network. If `docker compose up` stops with "invalid pool request: Pool overlaps with other one on this address space", another network on the host holds this subnet. Then you choose another one here. `FORWARDED_ALLOW_IPS` follows it by default. |
| `CLAVIS_WEB_SUBNET_V6` | `fd00:172:16:238::/64` | Standalone server only. The IPv6 subnet of the `web` network. If `docker compose up` stops with "invalid pool request: Pool overlaps with other one on this address space", another network on the host holds this subnet. Then you choose another one here. `FORWARDED_ALLOW_IPS` follows it by default. |

#### The client address behind a proxy

What you need to set depends on the layout:

- **Standalone server with the bundled Caddy:** You need to set nothing. With Docker Engine 27 or later, an IPv6 visitor keeps its own address. On an older Docker, or with ip6tables off, IPv6 visitors share one address for the limits per address. The stack starts in every case.
- **Standalone server behind a reverse proxy of your own on the same host** (`CLAVIS_TRUSTED_PROXIES=private_ranges`): Your proxy appends the client's address to `X-Forwarded-For` or replaces the header. It never passes the client's header through alone. A forged entry to the left of the appended address is ignored.
- **A proxy on another machine:** Add its address to `FORWARDED_ALLOW_IPS`, after the default `172.16.238.0/24,fd00:172:16:238::/64`. Without it, every client counts as the proxy.
- **Shared services:** Your proxy replaces the header with the address of the client it sees. In nginx that is `proxy_set_header X-Forwarded-For $remote_addr;`. If your proxy is not in `172.18.0.0/16`, name its address in `FORWARDED_ALLOW_IPS`.

### Object store

| Variable | Default | Meaning |
|----------|---------|---------|
| `S3_BUCKET` | `clavis` | Bucket for uploads. The API creates it at startup if it is missing. |
| `S3_ENDPOINT` | `clavis-garage:3900` | Host and port of the S3 service |
| `S3_SECURE` | `false` | TLS to the store. `false` fits the internal HTTP endpoint of Garage. |
| `S3_REGION` | `us-east-1` | The region for which the store signs requests. It must match the setting of the store. |

You can change the storage address and TLS in `.env`. The application speaks S3. The operations guide describes Garage as the store.

### Sign-in and sessions

| Variable | Default | Meaning |
|----------|---------|---------|
| `SESSION_TIMEOUT_MINUTES` | `60` | Sign-out after this many minutes without activity |
| `PASSWORD_MIN_LENGTH` | `8` | Minimum length of a password |
| `PASSWORD_CRITERIA_COUNT` | `3` | How many of the four character kinds a password needs |
| `MAX_LOGIN_ATTEMPTS` | `5` | Failed attempts until an account is locked |
| `LOCKOUT_DURATION_MINUTES` | `15` | Duration of the lock |
| `INVITATION_EXPIRY_DAYS` | `7` | Validity of an invitation link |

The limits for sign-in attempts and for team codes and the record of a sign-out count per API process. The shipped compose files start one.

### Email

| Variable | Default | Meaning |
|----------|---------|---------|
| `SMTP_HOST` | empty | The mail server. Empty means that the application does not send and writes every message to the log. |
| `SMTP_PORT` | `465` | Port of the mail server |
| `SMTP_TLS_MODE` | `ssl` | `ssl` for port 465, `starttls` for port 587, `none` only for tests |
| `SMTP_USERNAME`, `SMTP_PASSWORD` | empty | Credentials of the mail server |
| `SMTP_TIMEOUT_SECONDS` | `20` | Wait time for one send attempt |
| `MAIL_FROM_ADDRESS` | empty | Sender address, an address of your domain. Empty means that the application does not send. |
| `MAIL_FROM_NAME` | `Clavis` | Sender name |
| `MAIL_REPLY_TO` | empty | Address for replies. **Set it to a mailbox that someone reads.** Empty means no Reply-To header, replies go to `MAIL_FROM_ADDRESS`. |

The application sends only when `SMTP_HOST` and `MAIL_FROM_ADDRESS` are set. Without a mail server it still starts. Invitations and password links then do not arrive. The administrator of an organization checks the delivery with a test message, see [Organization](../admin/organization).

### Address search and maps

| Variable | Default | Meaning |
|----------|---------|---------|
| `GEOCODER_UPSTREAM` | `none` | Outside search service: `none`, `nominatim` or `photon`. `none` asks only the imported place index. |
| `GEOCODER_UPSTREAM_URL` | empty | Address of the search service. Empty means its public instance. |
| `GEOCODER_CONTACT` | empty | Email address or URL of the operator for identification with public search services |
| `GEOCODER_MAP_CENTRE` | empty | Start point of the station form map as `lat,lng`. Empty means the middle of the imported place index, otherwise Augsburg. |
| `GEOCODER_OVERPASS_URL` | empty | Overpass API for the place import. Empty means `https://overpass-api.de/api/interpreter`. |
| `MAP_TILE_URL` | empty | Tile URL for both maps with `{z}`, `{x}` and `{y}`. Empty means `https://tile.openstreetmap.de/{z}/{x}/{y}.png`, FOSSGIS e.V. in Germany. |
| `MAP_TILE_ATTRIBUTION` | empty | Map attribution as HTML. Empty means derived from the tile URL's host. A supplied value replaces the entire attribution line. |

`MAP_TILE_URL` applies to the map in the station form and the participants' map view of the stations. Both load images directly in the browser. The API provides the URL and attribution through `/api/geocode/config`. If the browser cannot load the configuration, the maps request no tiles.

At startup, the frontend image derives the allowed map origin in its Content Security Policy from `MAP_TILE_URL`. It applies to images and connections (`img-src` and `connect-src`). A `{s}.` placeholder becomes the subdomain wildcard `*.`. Change the values in `.env` and recreate the API and frontend with the Compose command above. This needs no new frontend build.

**If you keep the default:** Keep the attribution to OpenStreetMap contributors, FOSSGIS e.V., CC BY-SA 2.0 and the link to report map errors. The maps link directly to “Legal notice”. Enter a contact address there that someone reads. Tiles are cached in the browser for up to seven days. Name FOSSGIS e.V. and the direct loading of map images in your privacy statement.

**If you set another server:** Check its terms of use and required attribution. For unknown hosts, the automatic line shows OpenStreetMap contributors and the host name. Supply the required credits with `MAP_TILE_ATTRIBUTION`. Also adapt the privacy statement to the actual provider and its data processing. A changed setting does not rewrite a legal text already saved. Address search is separate from map images, see [Set up the address search](address-search).

### Logs

| Variable | Default | Meaning |
|----------|---------|---------|
| `AUDIT_LOG_RETENTION_DAYS` | `365` | Retention of audit files in days |
| `APP_LOG_RETENTION_DAYS` | `90` | Retention of application files in days |
| `ERROR_LOG_RETENTION_DAYS` | `90` | Retention of error files in days |
| `ACCESS_LOG_RETENTION_DAYS` | `90` | Retention of access files in days |
| `AUDIT_LOG_COMPRESS_AFTER_DAYS` | `7` | Days before compressing rotated audit files, only for the cleanup script |
| `LOG_COMPRESS_AFTER_DAYS` | `3` | Days before compressing rotated application, error and access files, only for the cleanup script |

The script `deployment/scripts/log-cleanup.sh` reads these six values from its environment first, then from `deployment/.env`, then uses the default. It compresses rotated files and deletes them by age, including compressed files. Install a daily cron job on the server for this. The job and the path settings are in [Log cleanup](monitoring#log-cleanup).

The application alone rotates daily at midnight UTC. It uses the four retention values as the number of daily files per stream. On rotation it deletes the oldest uncompressed files beyond that count. A day without an entry creates no file. This does not replace cleanup by age.

### More settings

| Variable | Default | Meaning |
|----------|---------|---------|
| `LK_A_DAYS`, `LK_B_DAYS`, `LK_C_DAYS`, `LK_H_DAYS` | empty, effective: `90`, `90`, `365`, `365` | The retention periods of the installation, see [Retention and backups](retention) |
| `ABANDONED_RUN_DAYS` | `60` | When a run that was never ended counts as abandoned |
| `BACKUP_ROTATION_DAYS` | `30` | For how long a backup still holds deleted data, as long as the operator console names no value. Lower limit of the retention periods. |
| `RESULT_LINK_DAYS` | `90` | Validity of a public result link |
| `MAX_FILE_SIZE_MB` | `10` | Maximum size of an upload, except videos |
| `MAX_VIDEO_FILE_SIZE_MB` | `100` | Maximum size of a video |
| `ENFORCE_ORG_ADMIN_TOTP` | `true` | The administrator of an organization must set up two-factor sign-in |
| `ALLOW_UNLIMITED_ORG_REGISTRATIONS` | `false` | `false`: the open registration of an organization closes when one organization exists |
| `LOGIN_RATE_LIMIT` | `10/minute` | Sign-in attempts per address |
| `POOL_SIZE`, `POOL_MAX_OVERFLOW` | `10`, `20` | Connections to the database |

The legal texts of the installation are no environment variables. The operator writes them in the [operator console](../operator/console#legal-texts-of-the-installation).

## Licence of Clavis

Clavis is licensed under the Clavis Public Licence 1.0. That is the text of the EUPL 1.2 with a ban on sale and a fixed origin notice. You may use and change Clavis for every purpose, but you may not sell it. If you pass on a changed version or run it for others, you must publish its source code under the same licence. Every installation must show the origin notice. The text in [LICENSE](https://github.com/Clavis-Rallye/Clavis/blob/main/LICENSE) is binding.

## Licence notices of included software

The licence notices are included at build time. Keep them when you redistribute the frontend or images:

- **Frontend bundle:** `third-party-licenses.txt` beside the built files, available at `/third-party-licenses.txt`. In the frontend container it is at `/usr/share/nginx/html/third-party-licenses.txt`. It contains the notices for the bundled packages and the flag font.
- **API image:** `/app/THIRD_PARTY_LICENSES.txt`. The file contains names, versions and licence notices of the installed Python packages.

## The first organization

A fresh installation has no organization. There are two ways to the first one:

- **Operator console.** Create an operator account and create the organization there. This is the recommended way.
- **Open registration.** While no organization exists, the page `/register/organization` creates an organization with its first administrator.

When one organization exists, the open registration is closed. Every further organization is created in the operator console.

## Operator accounts

The [operator console](../operator/console) has no registration. Operator accounts are created and changed only with commands in the API container:

```bash
cd deployment
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin create --email <address>     # first account, prompts for the password
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin list                          # every account with its status
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin disable --email <address>     # blocks sign-in and ends the session
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin enable --email <address>
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin reset-totp --email <address>  # ends the open sessions, the next sign-in shows a new QR code
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli instance-admin set-password --email <address> # without the current password, ends every session of the account
```

The first sign-in at `/instance/login` shows the QR code for the authenticator app once. After that, every sign-in needs the password and the code. Each of these commands is then in the log of the console, with "Server command" as the operator.

## Demo content

An organization can be filled with a ready sample rallye: three stations, seven challenges of every type, in German and English. The organization is created in the operator console first, with both content languages.

```bash
docker compose -f docker-compose.prod.yml --env-file .env exec api \
  python -m app.cli demo-content load --org-slug <slug>
```

The command refuses with exit code 2 when the slug is missing, the organization is archived, or the sample rallye is already there. `--replace` reloads it and leaves existing runs untouched. The last challenge expects a QR code with the text `CLAVIS-DEMO-ZIEL`.
