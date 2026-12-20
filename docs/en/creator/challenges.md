---
title: Challenges
---

# Challenges

Challenges are the individual tasks within a station. When creating one you pick
**one of six challenge types**. The type decides how participants answer and
whether the answer can be scored automatically.

## Overview

| Type | Participants answer with | Auto-scorable |
|---|---|---|
| **Text** | free text | no |
| **Quiz** | one of several answer options | **yes** |
| **QR code** | a scanned code | **yes** |
| **Photo** | an image, text or both | no |
| **Audio** | a voice recording or an audio file, text or both | no |
| **Video** | a video, text or both | no |

What "auto-scorable" means and how to set it up:
[Scoring Rules](scoring-rules.md).

## Text

Open text input, up to **5,000 characters** — a fixed limit, not something set
per challenge. Participants see their character count as they type.

Suitable for descriptions, observations, short pieces of writing. Scored by a
coordinator. Add a **Solution / reference answer (optional)** if it helps to make clear what
the task was after.

## Quiz

Selection of **one** answer option. Configure:

- **Answer options** — any number
- optionally **Auto-approve** plus the **correct answer**

::: warning Quiz challenges are not auto-scored by default
Only when you enable **Auto-approve** and select a correct answer. Without that,
a coordinator scores the quiz by hand as well.
:::

Multiple choice — several answers correct at once — is not supported.

## QR code

Participants scan a code with the camera. If the camera fails or the code will
not read, **they can type the value in by hand** — the challenge is never a dead
end.

Optionally configure **Auto-approve** plus the **expected QR value**. The
comparison is character for character; take the value from the real code rather
than typing it out ([Scoring Rules](scoring-rules.md#qr-code-scan)).

## Photo

Participants upload an image. They can send text of at most 5000 characters
instead or as well. Scored by a coordinator, who sees the image while scoring.

## Audio

Participants record a voice message or choose an audio file. They can send text
of at most 5000 characters instead or as well. Scored by a coordinator, who
listens to the recording while scoring.

## Video

Participants upload a video. They can send text of at most 5000 characters
instead or as well. Scored by a coordinator, who can play the video while scoring.

::: tip Videos are large
A video costs many times the storage of a photo and takes noticeably longer to
upload over mobile data. Use video challenges sparingly — at locations with good
reception, and towards the end rather than the start.
:::

## Challenges in older runs

Runs that already started may still show **Creative**. These challenges still
accept a photo, text or both. Former Creative challenges in the library are
now Photo challenges, including after restoring them from the archive.
Creative is no longer offered when creating a challenge or changing its type.

## On every type

- **Title** and **Instructions**, multilingual (DE + EN). Instructions can be formatted and carry images, see [Formatting text and inserting images](formatting.md)
- **Maximum points**
- **Solution / reference answer (optional)**. You write it when creating or editing a challenge, below **Scoring**. The coordinator sees it as **Reference answer** with the teams' answers while scoring. Participants never see it. See [Scoring rules](scoring-rules.md#solution-reference-answer).
- **Estimated duration (min)** (optional)

Multilingual content: [Multilingual Content](multilingual.md).

## Change the type of a challenge

In the editor of a challenge you change the **Challenge type**. A dialog first names the scoring settings that the new type discards, for example answer options or the expected QR value. Started runs keep their copy of the challenge.
