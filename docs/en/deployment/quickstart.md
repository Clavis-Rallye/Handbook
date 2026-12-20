---
title: Quick Start (local)
---

# Quick Start (local)

This guide starts Clavis on your own computer, to try it out, for development and testing. A script does all steps in one call. This is a trial setup and not a server installation. For a server of your own, see [Production](production).

## Prerequisites

- Git
- Docker with Compose 2.20 or later, Docker Desktop on Windows and macOS
- curl
- about 4 GB of memory for Docker

On Windows, the script runs in WSL 2 or Git Bash.

## Start with the script

```bash
git clone https://github.com/Clavis-Rallye/Clavis.git
cd Clavis
./scripts/quickstart.sh
```

The first run builds the images and takes several minutes. The script works in this order:

1. **Check.** It checks that `docker`, `docker compose` and `curl` are present. If one is missing, it stops with a message.
2. **Write the settings.** If there is no `.env` yet, it copies `.env.example` to `.env` and sets `JWT_SECRET_KEY` and `HMAC_AUDIT_KEY` to two freshly generated keys. It leaves an existing `.env` unchanged.
3. **Build and start.** It builds the images with `docker compose build`. If a stack of an earlier run exists, it removes its containers and networks with `docker compose down --remove-orphans` and keeps the data volumes. Then it calls `docker compose up -d --wait`, which waits until all services are healthy.
4. **Check the health.** It asks `/api/health` and expects the status 200.
5. **Create the operator account.** It creates the operator account `operator@example.org` in the API container, with a random password.
6. **Create the first organization.** Through `POST /api/auth/register` it creates the organization "Demo" with the slug `demo`, together with its administrator `admin@example.org` and a random password. Only the first organization of an installation registers itself this way.
7. **Load the demo content.** It loads the sample rallye into the organization, see [The demo content](#the-demo-content).
8. **Print the sign-ins.** It writes the address and both sign-ins to the file `.quickstart-accounts` and prints them.

Steps 5 to 7 run only while the file `.quickstart-accounts` is missing. You can run the script again at any time: it rebuilds and restarts the stack, keeps its data and prints the sign-ins again.

### What the script prints at its end

```text
Clavis is running at http://localhost

Organization "Demo", with the demo rallye:
  sign in at  http://localhost/login
  e-mail      admin@example.org
  password    Clavis-…-2

Operator console, above all organizations:
  sign in at  http://localhost/instance/login
  e-mail      operator@example.org
  password    Clavis-…-1

Both accounts set up an authenticator app at the first sign-in.

Stop:            docker compose stop
Remove all data: docker compose down -v && rm .env .quickstart-accounts
```

The script generates the passwords anew for every fresh setup. The file `.quickstart-accounts` holds them in plain text and is readable only by your user account. Do not commit it or `.env` to Git.

### Variables and another port

The script reads one variable:

| Variable | Default | Effect |
|----------|---------|--------|
| `CLAVIS_HTTP_PORT` | not set, the stack uses port 80 | Port on which the stack answers on your computer |

If port 80 is taken, start with another port:

```bash
CLAVIS_HTTP_PORT=8080 ./scripts/quickstart.sh
```

The stack then answers on `http://localhost:8080`. The first run writes the port into `.env`. Later calls of the script and of `docker compose` read it from there. If `.env` already exists, the script does not add the port. Then set `CLAVIS_HTTP_PORT` in `.env` yourself.

The script takes all other settings from `.env.example`. `SMTP_HOST` is empty there. Without a mail server, the application logs messages instead of sending them. `MAP_TILE_URL` and `MAP_TILE_ATTRIBUTION` are also empty. This selects the FOSSGIS tiles and the automatically derived attribution, see [Address search and maps](production#address-search-and-maps).

## The first sign-in

Both accounts set up an authenticator app at the first sign-in. Have such an app ready on your phone.

### Administrator of the organization

1. Open `http://localhost/login` and sign in with the email and password of the administrator.
2. Instead of the application, the page **Enable two-factor authentication** appears. The session is restricted until this set-up is finished. The rest of the application is available only after it.
3. Scan the QR code with your authenticator app, or enter the shown secret by hand.
4. Enter the code of the app in the field **6-digit verification code** and choose **Verify and enable**.
5. The page shows the **Recovery codes**. Each code can be used once if you lose your device. Keep them, tick **I have saved my recovery codes** and choose **Finish**.

After that you are fully signed in. Every later sign-in asks for the code of the app.

### Operator console

The operator console has its own sign-in and its own set-up.

1. Open `http://localhost/instance/login`, the page **Operator sign-in**.
2. Enter the email address and password of the operator account. Leave the field **TOTP code** empty on the first sign-in.
3. Under **Set up two-factor protection**, scan the QR code with the authenticator app.
4. Enter the six-digit code and choose **Confirm code**.

From then on, signing in as an operator requires the code.

## The demo content

The script loads the demo content with this command:

```bash
docker compose exec -T api python -m app.cli demo-content load --org-slug demo --enable-languages
```

The command creates one published rallye in the organization: "Clavis demo: Augsburg old town". It has three stations (Town hall square, Perlach Tower, Fuggerei) and seven challenges: two of the type Photo, one of the type Text, three of the type Quiz and one of the type QR code. The QR code challenge expects a code with the text `CLAVIS-DEMO-ZIEL`.

All texts exist in German and English. The flag `--enable-languages` adds the languages of the demo content that the organization lacks. A new organization has German only. After the load it has German and English.

### The proxy network

The stack gives its proxy network two fixed subnets: `172.16.239.0/24` and the private IPv6 subnet `fd00:172:16:239::/64`. If `docker compose up` stops with "invalid pool request: Pool overlaps with other one on this address space", another network on your computer holds one of them. Then set another one with `CLAVIS_FRONTEND_SUBNET` or `CLAVIS_FRONTEND_SUBNET_V6` in `.env`.

## Update to a new version

Run this in the repository root:

```bash
git pull
./scripts/quickstart.sh
```

The script builds the new images while the old stack still serves. Then it removes the containers and the networks of the old stack, never the volumes, and starts the new stack. It keeps `.env`, `.quickstart-accounts` and the data.

## Stop and remove all data

Stop:

```bash
docker compose stop
```

The data is preserved in the Docker volumes. A new call of the script starts the stack again.

Remove all data:

```bash
docker compose down -v && rm .env .quickstart-accounts
```

The command deletes the containers, the volumes with the database and the files, the settings and the file with the sign-ins. The next call of the script starts from scratch.

## The way by hand

The same steps without the script, after cloning, in the repository root:

```bash
cp .env.example .env
```

Open `.env` and replace the placeholders of `JWT_SECRET_KEY` and `HMAC_AUDIT_KEY`. Generate both keys fresh, each with `openssl rand -hex 32`.

The example at the repository root is for the local stack. `deployment/.env.example` describes the layout with existing server services instead. For a server of your own, use `deployment/standalone/`, see [Production](production).

```bash
docker compose up -d --build --wait
curl http://localhost/api/health
```

The health check answers `{"status":"ok","database":"connected","storage":"connected"}`.

| Service | URL |
|---------|-----|
| Application | http://localhost |
| Operator console | http://localhost/instance/login |
| API description (OpenAPI) | http://localhost/api/openapi.json |
| Health check | http://localhost/api/health |

The operator console needs its own operator account. Create it in the API container:

```bash
docker compose exec api python -m app.cli instance-admin create --email <address>
```

The command asks for the password. If the variable `INSTANCE_ADMIN_PASSWORD` is set in the container, it takes the password from there. The password must meet the password policy: the minimum length from `PASSWORD_MIN_LENGTH` (default 8) and as many of the four criteria uppercase letter, lowercase letter, digit and special character as `PASSWORD_CRITERIA_COUNT` requires (default 3).

A fresh installation has no organization. While this is so, the page `http://localhost/register/organization` creates the first organization with its administrator. This way needs no mail server. The set-up of the second factor follows as above.

Load the sample rallye with the slug of your organization:

```bash
docker compose exec api python -m app.cli demo-content load --org-slug <slug> --enable-languages
```

More on this command is under [Production](production#demo-content).

## Licence of Clavis

Clavis is licensed under the Clavis Public Licence 1.0. That is the text of the EUPL 1.2 with a ban on sale and a fixed origin notice. You may use and change Clavis for every purpose, but you may not sell it. If you pass on a changed version or run it for others, you must publish its source code under the same licence. Every installation must show the origin notice. The text in [LICENSE](https://github.com/Clavis-Rallye/Clavis/blob/main/LICENSE) is binding.

## Licence notices of included software

The licence notices are included at build time. Keep them when you redistribute the frontend or images:

- **Frontend bundle:** `third-party-licenses.txt` beside the built files, available at `/third-party-licenses.txt`. In the frontend container it is at `/usr/share/nginx/html/third-party-licenses.txt`. It contains the notices for the bundled packages and the flag font.
- **API image:** `/app/THIRD_PARTY_LICENSES.txt`. The file contains names, versions and licence notices of the installed Python packages.
