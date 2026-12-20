---
title: The run page
---

# The run page

The run page is your view during a run. You open it under **Runs** with **Open**. It updates on its own.

## The key figures

| Tile | Content |
|---|---|
| **Teams** | The number of teams in the run |
| **Since start** | The time since the start, from the first second |
| **Help requests** | The number of teams that request help now |
| **Submissions** | All answers, with the number of unscored ones. **Open submissions** leads to [Scoring](scoring). |

A blue hourglass counts how many answers wait for scoring.

## The teams

Each row shows a team with its members, its finished stations and challenges, and its points. The rows follow the run without a reload.

Before the first team joins, the page shows the join code, see [Share the join code](join-code). After the end, the **Results** card stands at the top, above the join code, the teams and the notices.

## Help requests

When a team requests help, three things happen:

1. A message names the team: "… is requesting help".
2. The row of the team is highlighted, and a hint on the request stands above the team name. This stays after a reload.
3. The chat of the team opens for you, with the earlier messages.

You read the chat of a team only after a help request. **End assistance** closes the chat again, until the team requests help again.

## Manage a team

Every team row names up to three members and counts the rest as "+ 2" and so on. A new member shows at once.

Every team row has a manage button. It carries the name of the team, for example "Manage City Foxes", and opens the members.

- **Add member** shows the team code and a QR code.
- The move button on a member shows the other teams with their free places. The person sees the new team at once.
- The remove button takes the person out of the team. The app asks first.

:::warning Removing a guest
A removed guest cannot join the run again from the same browser. Another device or a private window counts as a new guest. A person with an account can join the run again.
:::

### Removing a whole team

**Remove team** in the dialog of the members of a team takes the whole team out of the run. The app asks twice. First it asks a plain question. If you confirm, a second confirmation follows with the numbers of the server, for example: "This step dissolves the team City Foxes. Members: 3, answers: 4. The team leaves the ranking." Only when you confirm the second one does the app remove the team. Until then everything stays as it is. Guests of the team cannot join the run again from the same browser.

![The plain question: really remove the team City Foxes?](./img/remove-team-1-question-en.png)

*Step 1: the plain question.*

![The second confirmation with the numbers of the server for the team City Foxes.](./img/remove-team-2-numbers-en.png)

*Step 2: the second confirmation with the numbers.*

A team is dissolved as soon as you remove or move its last member. Then too the app asks twice, first plainly and then with the second confirmation in the same words as above. This holds in every state of the run and for **Remove team** too. If the run has ended, the second confirmation adds: "The run has ended. The final ranking changes." If a result link is live, it adds: "The result is published. The public result changes at once." More on this is in [Scoreboard and results](scoreboard). Here too the app removes nothing before the second confirmation. It does not restore a dissolved team.

The open dialog also shows a member who joins while you keep it open.

## Notices

The **Notices** section sends messages to the teams and shows the past ones, see [Send notices](feed-composer).

## After the end

After the end the run page shows the grading status, the card for the result and the feedback of the participants. See [Scoreboard and results](scoreboard) and [Feedback Review](feedback-review).
