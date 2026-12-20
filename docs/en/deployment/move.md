---
title: Move to a standalone server
---

# Move to a standalone server

An installation with shared services can move to a standalone server with all its data. Four things move: the database, the Object Storage, the audit log and two keys of `.env`. Both sides run the same release. Update after the move, not during it.

## Two keys move along

Copy `JWT_SECRET_KEY` and `HMAC_AUDIT_KEY` from the old `.env` into the new one. Every other secret of the new `.env` stays as `init-env.sh` wrote it. The database password and the keys of the Object Storage belong to the new stack.

| Key | What depends on it | With another key |
|---|---|---|
| `JWT_SECRET_KEY` | The sessions and the address of each published result link. The database stores only a hash of that address | The old address of a link still opens. But the app shows a new address for the same link, and that address answers "not found". Every user has to sign in again |
| `HMAC_AUDIT_KEY` | The hash chain of the audit log. The API continues the chain of the moved log | The old entries and the new ones no longer form one chain |

## The steps

1. **Install the standalone server** as described under [Production](production) and in `deployment/README.md`, with the release of the old installation. Do not create an operator account or an organization. The import replaces the whole database. To keep visitors away until the end, add `CLAVIS_HTTP_PORT=127.0.0.1:80` and `CLAVIS_HTTPS_PORT=127.0.0.1:443` to `.env`.
2. **Carry the two keys**, see above.
3. **Stop the old installation**, so that no data changes during the move. On the old host, in `deployment/`:

   ```bash
   docker compose -f docker-compose.prod.yml --env-file .env stop api frontend
   ```

4. **Move the database.** On the old host, write a dump of the database of `DATABASE_URL` with `pg_dump -Fc`. Copy it to the new server as `deployment/standalone/clavis.dump`. The new stack runs PostgreSQL 18, which restores a dump of PostgreSQL 18 or older. On the new server, in `deployment/standalone`:

   ```bash
   docker compose stop api
   docker compose exec -T db psql -U clavis -d clavis -c 'DROP SCHEMA public CASCADE; CREATE SCHEMA public;'
   docker compose exec -T db pg_restore -U clavis -d clavis --no-owner --no-privileges < clavis.dump
   ```

   At its first start the API made the tables of an empty database. `DROP SCHEMA` removes them, so the dump goes into an empty schema. `--no-owner --no-privileges` gives every table to the user `clavis` of the new stack, whatever user owned it on the old host.

5. **Move the Object Storage.** Copy the bucket of the old store into a folder `objects/`, for example with `rclone sync <remote of the old store>:<bucket> objects`. Copy the folder to the new server, into `deployment/standalone`. Then load it into the bucket `clavis` of the new stack:

   ```bash
   set -a; . ./.env; set +a
   docker run --rm --network clavis_backend -v "$PWD/objects:/objects:ro" -e RCLONE_CONFIG=/dev/null \
     -e RCLONE_CONFIG_NEW_TYPE=s3 -e RCLONE_CONFIG_NEW_PROVIDER=Other \
     -e RCLONE_CONFIG_NEW_ENDPOINT=http://garage:3900 -e RCLONE_CONFIG_NEW_REGION=us-east-1 \
     -e RCLONE_CONFIG_NEW_FORCE_PATH_STYLE=true \
     -e RCLONE_CONFIG_NEW_ACCESS_KEY_ID="$S3_ACCESS_KEY" -e RCLONE_CONFIG_NEW_SECRET_ACCESS_KEY="$S3_SECRET_KEY" \
     rclone/rclone:1.75.1 sync /objects new:clavis
   ```

   Run the same command with `check` in place of `sync`. It must report 0 differences.

6. **Move the audit log.** The API keeps the audit log for `AUDIT_LOG_RETENTION_DAYS`, by default 365 days. It stays on the old host unless you move it. On the old host:

   ```bash
   docker run --rm --volumes-from clavis-api -v "$PWD:/backup" alpine:3 \
     tar czf /backup/clavis-logs.tar.gz -C / var/log/clavis
   ```

   Copy `clavis-logs.tar.gz` to the new server, into `deployment/standalone`. There, replace the logs of the empty install with it:

   ```bash
   docker compose rm -sf api
   docker volume rm clavis_api_logs
   docker compose create api
   docker run --rm --volumes-from "$(docker compose ps -aq api)" -v "$PWD:/backup:ro" alpine:3 \
     tar xzf /backup/clavis-logs.tar.gz -C /
   ```

7. **Start and check.** Run `docker compose up -d --wait`. The health check answers `{"status":"ok","database":"connected","storage":"connected"}`. Compare the row counts of the tables on both sides. Then remove the two port lines from `.env`, point the DNS record at the new server and run `docker compose up -d` again. Sign in with an account of the old installation, and open a photo answer of an earlier run.
8. **Delete the old data.** When the new server works, delete the copies of the move: the dump, the folder `objects/` and the log archive. Then delete the database, the bucket and the logs on the old host. Keep the backups of the old host only as long as your deletion periods allow.

:::tip Set up the encryption at the same time
A move to a fresh host is the right moment for an encrypted volume. Set it up before step 1, see [Encryption at rest](encryption).
:::
