---
title: Start, pause, end
---

# Start, pause, end

## States

A run has five states:

| State | Joining | Answers | Meaning |
|-------|:-------:|:-------:|---------|
| **Configured** | No | No | The run is created and has no start time. |
| **Scheduled** | No | No | The run has a start time. |
| **Active** | Yes | Yes | The run is in progress. |
| **Paused** | No | No | The run is on hold. The progress stays. |
| **Ended** | No | No | The run is complete. |

## Actions on the run page

| Button | Effect |
|--------|--------|
| **Schedule** | Sets a **Start time**. The run changes to Scheduled. |
| **Start** | Starts the run. It changes to Active. |
| **Pause** | Puts the run on hold. |
| **Resume** | Continues a paused run. |
| **End** | Ends the run for good. The app asks first. |

## The automatic start

A scheduled run starts on its own at its start time when the switch of the organization is on. The run page then shows "Starts automatically" with date and time. When the switch is off, it shows "Planned" with the addition "Manual start".

If the automatic start fails, the run page names the reason. The most frequent reason is a rallye without stations.

## What the participants notice

| Action | For the participants |
|---|---|
| Start | The message "The run has started!" appears. Stations, challenges and team chat open. |
| Pause | The message "The run has been paused." appears. Sending, changing and chatting stop. |
| Resume | Everything continues as before the pause. |
| End | The message "The run is over. Thanks for playing!" appears. The team chat closes, and the feedback form and the leaderboard are ready. |

## The run page after the end

If an ended run has no feedback yet, its run page shows no grade. It says that no feedback has arrived yet.

## Important

- An ended run does not start again. Create a new run for a repeat.
- At the start the run freezes the content of the rallye. A later change to the rallye does not change the active run.
- You continue to score after the end. You publish the result only when every answer is scored, see [Scoreboard and results](scoreboard).
