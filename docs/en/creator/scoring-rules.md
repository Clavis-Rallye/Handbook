---
title: Scoring rules
---

# Scoring rules

Every challenge has a **Scoring** section. Which fields appear there depends on the **challenge type**.

## Maximum points

**Maximum points** sets how many points a challenge gives at most. The value is at least 1. When the coordinator scores by hand, the coordinator picks a value from 0 up to this maximum. Automatic scoring gives the full points or 0 points, nothing in between.

Every challenge type has this field.

## Solution / reference answer

When creating or editing a challenge, write the expected answer in **Solution / reference answer (optional)** below the **Scoring** section. You can leave the field empty. It uses the same editor as the other long texts, see [Formatting text](formatting). It has one language only. It holds up to 10000 characters including the formatting. The coordinator sees it as **Reference answer** with the teams' answers while scoring.

**Participants never see this field.** It suits a model answer and a scale, for example:

```
3 points: complete answer with a reason
2 points: correct answer without a reason
1 point:  partly correct answer
0 points: wrong or no answer
```

Every challenge type has this field. It does not score anything itself. It helps the person who scores.

## Automatic scoring

::: warning The app scores only two challenge types itself
**Quiz** and **QR code**. For text, photo, video and audio, the **Auto-approve** box does not appear. The app cannot judge a free answer, so the coordinator always scores these.

A **Solution / reference answer** does not change this. The app shows it to the coordinator but does not compare it with the answer.
:::

### Quiz

With **Auto-approve** on, you also choose the **Correct answer** from the answer options. If a team chooses exactly this option, it gets the full points, otherwise 0 points. The app scores at the moment of the submission.

The answer options must exist first. Without options the field says "Add at least one answer option first."

### QR code

With **Auto-approve** on, you enter the **Expected QR value**. The app compares the scanned value with it character by character. If it matches exactly, the team gets the full points, otherwise 0 points.

::: tip Take the value from the real code, do not type it
Scan the code that will hang on site once yourself, and copy the value it returns exactly. A trailing slash, a different case or one other digit already gives 0 points. If several similar codes hang in one place, check which one the teams reach.
:::

If you turn **Auto-approve** off again, the coordinator scores the challenge by hand. The app discards the correct answer or the expected QR value.

## Change the challenge type

When you change the type of an existing challenge, the app asks first. The **Change challenge type** window names the scoring settings that the new type does not know. Examples are **Answer options**, **Correct answer**, **Expected QR value** and **Auto-approve**. **Change type** discards them.

Runs that already started keep their copy of the challenge with the old type.

## What the coordinator sees when scoring

The answer of the team, the text of the challenge, the maximum points and the **Reference answer** if one is set. There is also the field **Internal grading note**. Only coordinators see this note, the teams never do.

Auto-scored answers are already in the list with their result. The coordinator takes such a score back when needed and scores again by hand.

Process and permissions: [Score submissions](../coordinator/scoring).
