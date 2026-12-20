---
title: Database
---

# Database

Clavis stores all data in **PostgreSQL**. Changes to the data model arrive as **migrations**. The application brings them along.

## Migrations

Migrations run automatically at every deploy, see [Updates](updating). If a migration fails, the deploy stops and the running version stays unchanged.

Check by hand which state the database has:

```bash
docker exec clavis-api alembic current
```

Apply by hand, normally not needed:

```bash
docker exec clavis-api alembic upgrade head
```

:::warning Do not take migrations back
Alembic can run migrations backwards with `downgrade`. Do not do this in production. It can discard data for good. The safe way back is the restore of a backup, see below.
:::

## Backup

### Standalone server

On the standalone server, `./backup.sh` in the folder `deployment/standalone` takes the backup. The script writes three files with the same time stamp into `backups/`:

| File | Content |
|---|---|
| `clavis-db-<timestamp>.dump` | The database, taken with `pg_dump` while the application runs |
| `clavis-objects-<timestamp>.tar.gz` | The object store with photos, videos, audio and images. Garage stops for the seconds of the copy |
| `clavis-logs-<timestamp>.tar.gz` | The log files of the API with the audit log |

The script deletes backups older than `BACKUP_KEEP_DAYS` days, by default 30. Set `BACKUP_ROTATION_DAYS` in the `.env` to the same number. You choose another target than `backups/` with `BACKUP_DIR`.

While the object store is copied, uploads fail. So let the script run at night, daily with cron:

```bash
# crontab -e
15 3 * * * /opt/clavis/deployment/standalone/backup.sh >> /var/log/clavis-backup.log 2>&1
```

Adjust the path to the place of your installation.

### Shared services

With shared services, you back up the database and the object store with the tools of your host. Back up before every update.

:::danger Backups belong off the server
The backups are on the same machine as the database. If the disk fails or the server is compromised, they are gone too. Copy them regularly to another system. This is a task of the operator and not part of the shipped scripts.
:::

## Backups and retention periods

The application deletes data after its retention periods. An older backup still holds this data until the backup itself is deleted. So keep three things together:

- how long your backups are really kept, also the copies on other systems,
- the setting `BACKUP_ROTATION_DAYS`, which tells the application this duration,
- the duration that the privacy policy names.

See [Retention and backups](retention).

## Restore

On the standalone server, follow the section "Backup and restore" of the file `deployment/README.md` of the version you run. The release and the `.env` must be those of the backup. The guide restores the object store and the database dump and then starts the stack again. On a new server you clone the repository, check out the same version and put the saved `.env` into `deployment/standalone`.

With shared services, you restore the database dump and the object store with the tools of your host. Keep the API stopped while you restore.

:::warning Everything is overwritten
The restore replaces the complete data with the state of the dump. Everything created afterwards is lost. So save the current state first, in case the restore fails.
:::

## Do not forget the uploaded files

Photos and other uploads are not in the database. They are in the object store (on the standalone server Garage). A full backup holds both: the database dump and the data of the object store. If only the database is restored, answers point to images that no longer exist.
