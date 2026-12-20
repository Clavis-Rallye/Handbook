---
title: Retention
---

# Retention

The application deletes data of ended runs on its own. A daily deletion job applies the periods. You see and change them under **Administration → Settings → Retention**.

## The four periods

| Period | Default | What happens after the period |
|---|---|---|
| **Guest access to ended runs** | 90 days | Until then guests reach their result, the leaderboard and the feedback form. Afterwards the application deletes the guest accounts. The team rosters then show "Deleted member". The number of members stays. |
| **Chat & media** | 90 days | The application deletes the chat messages and the uploaded media of the run. |
| **Team names & member names** | 365 days | The application replaces the team names with "Team 1", "Team 2" and so on. Every remaining name in the team rosters becomes "Deleted member". Points and results stay. |
| **Answer text & comments** | 365 days | The application deletes the content of text and quiz answers, scanned codes, the grading notes and the comments in the feedback. The answers themselves, the points and the ratings in the feedback stay as numbers. |

Numbers such as teams, answers and points stay for the statistics.

Each period starts when the run ends.

## Change a period

1. Enter the new number in the field **Period (days)**.
2. Click **Save**.

The allowed range stands below the field. The operator of the installation sets the lower limit. It equals the time during which a backup still holds deleted data. The upper limit is 3650 days.

Next to each period you see where its value comes from:

- **Instance default**: the value applies to every organization without a period of its own.
- **Custom**: your organization has its own value.

**Reset to defaults** removes your own value.

## Backups

Below the periods, the tab says how long a backup of the installation still holds deleted data. The operator of the installation sets this value. If the operator has not stated one yet, the tab names the value that the app assumes. Then ask the operator before you name the value in your privacy policy.

## What is not on this tab

| Data | Rule |
|---|---|
| Deleted accounts | Restorable for 30 days, then anonymized, see [Users](users) |
| Logs | The operator sets the periods, see [Audit Log](audit-log) |
| Media before the period ends | The **Media** tab deletes them at once, see [Photos and media](media) |
| Public result link | It expires after the period of the installation, 90 days by default |

## Periods and the privacy policy

The template for the privacy policy takes these periods and the backup period when you insert it. If you change a period later, change the text too, see [Legal texts](legal).
