---
title: Photos and media
---

# Photos and media

Participants upload files in photo, audio and video challenges. This page says what the application does with them and how you delete them.

## What happens at upload

**Photos.** The server re-encodes every photo and stores it without metadata. The location and the data about the device are then no longer in the file. The rotation of the image stays correct.

**Videos and voice recordings.** The server removes the extra data from the file. That is the place and time of the recording, the device model and the software. It does not change the picture or the sound.

The server refuses a file that it cannot read and stores nothing of it. The participants then see: "Clavis cannot read this file. Please record the video or the voice message again."

Videos and voice recordings uploaded before this update keep their extra data until the period **Chat & media** deletes them.

**Small variants.** For every photo two smaller versions are made: one for lists and one for viewing. So the scoring list loads fast, also with many photos.

**Size.** `MAX_FILE_SIZE_MB` limits files other than videos, by default to 10 MB. `MAX_VIDEO_FILE_SIZE_MB` limits videos, by default to 100 MB. The operator can change both values.

## Media and the public result

The public result page shows no media. It shows only team names, ranks and points.

## A replaced answer

When a team replaces its answer, the application deletes the old file. No old recording stays behind.

## Count and delete media

**Administration → Settings → Media** shows per kind how many files are stored: **photos**, **videos** and **audio files**.

Each kind has a purge button, for example **Purge photos**. It deletes all files of this kind in your organization, at once and irreversibly.

1. Click the button of the kind.
2. Read the dialog. It says what is deleted and what stays.
3. Enter the **Organisation slug**.
4. Click **Purge**.

| What is deleted | What stays |
|---|---|
| Every stored file of the kind, in all runs of the organization | The answers, the scores, the points and the leaderboards |

An affected answer then shows **Medium removed**, for the participants and in scoring.

:::warning Score first, then purge
After a purge the coordinator no longer sees the photo, the video or the recording. Purge a kind only when the runs are scored.
:::

## Deletion without your action

The period **Chat & media** deletes the media of a run on its own, by default 90 days after its end. The purge is for the case that your organization must delete sooner. See [Retention](retention).

## Images of the creators

Title images of stations and images in descriptions belong to the content of the rallye. The purge does not delete them.
