---
title: Monitoring & Logs
---

# Monitoring & Logs

## Health endpoint

```
GET /api/health
```

Returns a JSON status:

```json
{
  "status": "ok",
  "database": "connected",
  "storage": "connected"
}
```

When database and object storage are reachable the endpoint responds with HTTP 200. If a component fails, `status` becomes `degraded`, the affected field names the cause (e.g. `error: …` or `bucket_missing`) and the endpoint responds with HTTP 503 — external monitors should therefore check the HTTP status.

Use this endpoint with external monitoring systems (e.g., Uptime Kuma).

## Log streams

Clavis writes four log files:

| Stream | Path | Content |
|--------|------|---------|
| `audit.log` | `/var/log/clavis/audit.log` | Security-relevant events (HMAC chain) |
| `application.log` | `/var/log/clavis/application.log` | Application logs |
| `error.log` | `/var/log/clavis/error.log` | Errors and exceptions |
| `access.log` | `/var/log/clavis/access.log` | HTTP requests |

The paths are valid in the API container. The logs are in the Docker volume `clavis-logs` and rotate daily.

## Retention periods

Set the periods in `deployment/.env`. The application and the cleanup script `deployment/scripts/log-cleanup.sh` read the same variables:

| Stream | Variable | Default |
|--------|----------|---------|
| Audit logs | `AUDIT_LOG_RETENTION_DAYS` | 365 days |
| App logs | `APP_LOG_RETENTION_DAYS` | 90 days |
| Error logs | `ERROR_LOG_RETENTION_DAYS` | 90 days |
| Access logs | `ACCESS_LOG_RETENTION_DAYS` | 90 days |

The application rotates the files daily at midnight UTC. It uses the value per stream as the number of daily files to keep. On rotation it deletes the oldest uncompressed files beyond that count. A day without an entry creates no file. With little activity, files can therefore grow older than the period.

## Log cleanup

The script `deployment/scripts/log-cleanup.sh` deletes rotated files by age, including compressed files. It reads the periods from the table. For gzip compression it reads `AUDIT_LOG_COMPRESS_AFTER_DAYS` (default 7 days) for audit files and `LOG_COMPRESS_AFTER_DAYS` (default 3 days) for application, error and access files.

For all six values the script reads its environment first, then the file `ENV_FILE`, then uses the default. Without `ENV_FILE` it reads `deployment/.env` beside the `scripts/` directory. Without `LOG_DIR` it looks for logs in `/var/log/clavis`.

Install a daily cron job on the server. The script runs on the host. Set `LOG_DIR` to the volume's directory on the host. For an installation under `/opt/clavis`, add this with `crontab -e`:

```bash
0 4 * * * LOG_DIR="$(docker volume inspect clavis-logs --format '{{ .Mountpoint }}')" ENV_FILE=/opt/clavis/deployment/.env /opt/clavis/deployment/scripts/log-cleanup.sh >> /var/log/clavis-log-cleanup.log 2>&1
```

Adjust the installation paths. The cron job needs access to Docker and write permissions for the log files and `/var/log/clavis-log-cleanup.log`. Without this job the application still rotates files, but does not reliably clean them up by age.

## External monitoring

Recommendation: **Uptime Kuma** on a separate server, polling the health endpoint every 60 seconds and sending alert notifications (e.g., Telegram).
