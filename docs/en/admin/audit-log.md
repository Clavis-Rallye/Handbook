---
title: Logs
---

# Logs

The log records who did what and when: sign-ins, role changes, changes to content and accounts, scores and deletions. You find it under **Administration → Logs**. Only admins see it.

## The four categories

| Category | Content |
|----------|---------|
| **Audit** | Security-relevant events: sign-ins, account locks, role changes, creating, changing and deleting content and accounts, scores. **You need this category for evidence and for GDPR information requests.** |
| **Application** | Processes of the application, for example the state change of a run |
| **Error** | Errors of the application. They matter for operations. |
| **Access** | Requests to the application at the HTTP level |

Each row shows **Timestamp**, **Category**, **Event**, **Actor**, **Target** and **Request ID**.

The **Event** column names the event in words, for example "Role changed", with its technical name below. The **Target** column names the kind and the start of the ID, for example "station · 01a1f112…".

## Filter and search

| Filter | Effect |
|--------|--------|
| **Search** | Searches event, actor and target, also the words of the event. "Purge" finds the media purge, for example. Takes effect at once. |
| **Category** | Shows one of the four categories. Takes effect at once. |
| **From** and **To** | Limit the period. **Apply** loads the period, **Reset** clears it. |

If the search finds nothing, the view says "No entry matches the search or the filter."

The view loads the newest 200 entries of the period. Search and category filter these 200 entries. For older entries, limit the period with **From** and **To**.

The **Auto-refresh** switch reloads the view every 10 seconds. **Show details** opens the changed fields and the **Integrity hash** of an entry.

## Export

**Export as CSV** downloads a CSV file with the newest 50 entries of the period from all four categories. Search and category do not apply to the export.

:::warning The export holds at most 50 entries
For a complete information request, limit the period with **From** and **To** so that it holds at most 50 entries. Export several periods one after the other.
:::

## Tamper evidence

Each entry of the audit category carries a checksum (HMAC). The checksum of the previous entry goes into it. This makes a chain. If somebody changes or deletes an entry, the checksums of all later entries no longer match.

**Show details** shows the checksum of an entry. The operator of the installation checks the whole chain on the server:

```bash
docker exec clavis-api python -m app.tools.verify_audit_log /var/log/clavis
```

The command ends with code 0 when the chain is intact and with 1 when it is broken. Code 3 means: the chain is intact, but old files are missing, and the retention period does not explain it.

## Retention

On the server, audit entries stay for 365 days and the other categories for 90 days. A daily script of the operator deletes them, see [Retention and backups](../deployment/retention).

The same script compresses older log files. The view reads only uncompressed files. It therefore reaches back about 7 days for audit and about 3 days for the other categories. The operator gets older entries from the files on the server.

:::info Deleted accounts stay in the log
An entry holds the display name, for accounts the email address, the role and the IP address from the time of the entry. When an admin deletes an account, these entries stay until their period ends. This is on purpose: security-relevant events stay traceable after a deletion.
:::
