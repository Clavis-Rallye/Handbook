---
title: Retention and backups
---

# Retention and backups

The application deletes personal data on its own. The operator sets the defaults of the installation. The administrator of an organization can change four periods for that organization.

## The daily deletion job

At startup the API starts a deletion job that works once a day. It needs no cron job. It applies the periods that are valid on that day.

## The periods and their variables

| What | Variable | Default | Organization can change |
|---|---|---|:---:|
| Guest access to ended runs, then deletion of the guest accounts | `LK_A_DAYS` | 90 days after the run ends | yes |
| Chat messages and uploaded media | `LK_B_DAYS` | 90 days after the run ends | yes |
| Team names and member names | `LK_C_DAYS` | 365 days after the run ends | yes |
| Answer texts, scanned codes, grading notes and feedback comments | `LK_H_DAYS` | 365 days after the run ends | yes |
| Abandoned runs | `ABANDONED_RUN_DAYS` | 60 days without activity | no |
| Public result link | `RESULT_LINK_DAYS` | 90 days after publishing | no |
| Deleted accounts until anonymization | fixed | 30 days | no |
| Audit log | `AUDIT_LOG_RETENTION_DAYS` | 365 days | no |
| Application log | `APP_LOG_RETENTION_DAYS` | 90 days | no |
| Error log | `ERROR_LOG_RETENTION_DAYS` | 90 days | no |
| Access log | `ACCESS_LOG_RETENTION_DAYS` | 90 days | no |

A value applies in this order: first the organization's own value, then the variable of the installation, then the default.

An **abandoned run** is a run that was never ended and has had no activity for a long time. After `ABANDONED_RUN_DAYS` the application treats its guest accounts like those of an ended run.

The shipped Compose file passes all these variables to the API container. An empty value, for example `LK_A_DAYS=`, means that the built-in default applies.

## The retention of the backups

You state in the [operator console](../operator/console#backups) for how many days a backup still holds deleted data. The privacy template and the **Retention** tab of the organizations name this value. Without a value, `BACKUP_ROTATION_DAYS` applies, by default 30 days, which fits the script `backup.sh` of the standalone server and its setting `BACKUP_KEEP_DAYS`.

`BACKUP_ROTATION_DAYS` is also the lower limit of the four periods that an organization changes. The value in the console does not move this limit. No organization can set a shorter period. The reason: data that the application already deleted could otherwise be restored from a backup for longer than the period promises.

:::warning The variable changes no backup
The value in the console and `BACKUP_ROTATION_DAYS` describe your backup job. They do not control it. The script `backup.sh` of the standalone server deletes backups after `BACKUP_KEEP_DAYS` days, by default 30, whatever they say. If you keep backups longer in another place, enter that duration in the console.
:::

## What the deletion job does not delete

The deletion job deletes in the database and in the object store. It deletes nothing in backups. A restore from a backup brings back data that the application deleted afterwards.

## Clean up logs

The application rotates the log files daily at midnight UTC. The four variables from the table set how many daily files it keeps per stream. On rotation it deletes the oldest uncompressed files beyond that count. A day without an entry creates no file. With little activity, files can therefore grow older than the period.

The script `deployment/scripts/log-cleanup.sh` reads the same four variables and deletes rotated files by age, including compressed files. It compresses audit files after `AUDIT_LOG_COMPRESS_AFTER_DAYS` (default 7 days). For application, error and access files, `LOG_COMPRESS_AFTER_DAYS` applies (default 3 days).

For all six values the script reads its environment first, then `deployment/.env`, then uses the default. With `ENV_FILE` you select another settings file. With `LOG_DIR` you select the log directory, by default `/var/log/clavis`.

Install the script as a daily cron job on the server. Set `LOG_DIR` to the Docker volume's directory on the host. The complete job is in [Monitoring](monitoring#log-cleanup). The daily deletion in the database does not replace this job.

The **Logs** view of the admins also reads compressed files. Compression does not shorten its available time range.

## What the organization sees

The administrator of an organization sees the three periods under **Settings → Retention**, with the allowed range and the source of the value. That page is [Retention](../admin/retention).
