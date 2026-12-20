---
title: Applying Updates
---

# Applying Updates

An update installs a new release from its source. The project publishes no container images, so you build the images from the release tag you check out. The API migrates the database itself when it starts.

Read the release notes of the new version first. They are on the [releases page](https://github.com/Clavis-Rallye/Clavis/releases) of the repository, and the handbook has a page for each version under **Releases**. They name every step that a release needs beyond the steps on this page.

## Standalone server

In `deployment/standalone`:

```bash
./backup.sh
git fetch --tags
git checkout <the new release tag>
docker compose build
docker compose down --remove-orphans
docker compose up -d --wait
```

| Step | What happens |
|------|--------------|
| `./backup.sh` | The backup of the database, the object store and the logs, see [Database](database#standalone-server) |
| `git fetch --tags`, `git checkout` | The source of the new release |
| `docker compose build` | Builds the new images. The old version still serves meanwhile |
| `docker compose down --remove-orphans` | Removes the containers and the networks, and the container of a service that the new release dropped |
| `docker compose up -d --wait` | Creates the containers and networks of the new release and waits until every service is healthy. The API migrates the database at its start |

The order with `down` is required. `up` alone does not rejoin a changed network correctly. Compose 2.33 then stops with "network ... not found". Compose 5.7 exits without an error, but Caddy answers 502.

:::danger Never `down -v`
`down` never carries `-v`. With `-v`, Docker deletes the volumes with the database, the stored photos, videos and audio, and the logs.
:::

The site is away from `down` to the end of `up`: 54 seconds on a test machine, for a release without a database migration. A migration adds its own time.

## Shared services

In this layout, the host provides PostgreSQL, the object store and the reverse proxy. The commands run in the repository root, then in `deployment/`.

1. Back up the database and the object store with the tools of your host, see [Database](database#shared-services).
2. Build the images of the new release. Their tag is the release without the `v`:

   ```bash
   export CLAVIS_RELEASE=v0.9.1   # the new release
   git fetch --tags
   git checkout "$CLAVIS_RELEASE"
   docker build -t ghcr.io/clavis-rallye/clavis-api:"${CLAVIS_RELEASE#v}" src/backend
   docker build -t ghcr.io/clavis-rallye/clavis-frontend:"${CLAVIS_RELEASE#v}" src/frontend
   ```

3. Set `IMAGE_TAG` in `deployment/.env` to the release without the `v`, for example `IMAGE_TAG=0.9.1`.
4. Start the new version:

   ```bash
   cd deployment
   docker compose -f docker-compose.prod.yml --env-file .env up -d --wait
   ```

   The one-shot service `migrate` runs the database migrations first. The API starts only after it has ended without an error.

## Verify after the update

```bash
curl -s https://<your-domain>/api/health
# expected: {"status":"ok","database":"connected","storage":"connected"}
```

Then check in the browser: the start page loads, the sign-in works, and an existing run is unchanged.

## The way back

Whether the way back needs the backup depends on the database migrations between the two versions. The release notes say whether a version migrates the database.

- **No migration between the two versions.** Install the earlier release with the same steps as above. On the standalone server, check out the earlier tag. With shared services, set the earlier `IMAGE_TAG`. Its images stay on the host until you remove them.
- **A migration between the two versions.** The earlier release alone is no way back. Its image answers "Can't locate revision" on the migrated database. Restore the backup taken before the update, see [Database](database#restore), and install the earlier release with its own stack file.

:::warning Data loss
A restore discards everything that was created after the backup: answers, points and chat messages. During a running event, first check whether the problem can be fixed forward.
:::

## Backups

The update takes no backup by itself. Take it as the first step, as above. How to automate and restore backups: [Database](database).
