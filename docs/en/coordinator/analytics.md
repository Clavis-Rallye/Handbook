---
title: Statistics and export
---

# Statistics and export

The **Statistics** page in the menu evaluates runs. Coordinators and administrators can open it. The **View** switch chooses between **Date range**, **Single run** and **Comparison**. The page opens with **Date range**.

## Single run

Choose a run under **Select run**. At first the newest run is chosen. The page shows:

- Key figures: **Teams**, **Participants** with registered people and guests, **Submissions**, the share **Scored** and the **Working time (median)** with the number of teams measured, the shortest and the longest time
- **Station funnel**: how many teams attempted each station and how many are scored
- **Points distribution** of the teams
- **Submissions over time**, in steps of 15 minutes from the start of the run
- **Working time per team**. Its table gives per team the **Start**, **Last answer**, **Working time**, **Longest gap**, **Points** and **Tasks answered**.
- **Time to the answer per task (median)**
- **Challenge stats**: per challenge the **Type**, **Submissions**, **Scored**, **Avg. points**, **Max points**, **Time to the answer (median)** and **Middle half**. **Max points** are the most points an answer can get.
- **Feedback**: the average rating out of 5 and the number of responses. The section appears once there is a response.

Each chart has a data table that you can show. It gives the same values as numbers.

## How the app measures time

| Value | How it comes about |
|---|---|
| **Working time** of a team | From the start of the run to the last answer of the team. A team that joins later starts when it joins. Pauses count, because the app keeps no record of them. |
| **Time to the answer** for a task | From the previous answer of the team to this answer. It includes the way to the station. |
| **Longest gap** | The longest time between two answers of the team that follow each other |
| **Median** | The middle value: half of the teams were faster. |
| **Middle half** | The times between which the middle 50% of the teams lie |

A run that was not started has no working time. The page shows the same explanation under **How the working time is measured**.

## Date range

Choose **From** and **To**, and under **Group by** day, week or month. At first the range goes from 30 days ago to today, grouped by day.

The view counts only runs that started. A run counts on the day it ended. A run without an end counts on the day it started. A run that is only configured or planned counts nowhere.

At the top are the totals of the range: **Runs**, **Participants**, **Submissions**, **Scored**, **Average points per team** with the share of the possible points, and **Working time (median)** with the number of teams measured.

Under **Metrics** you choose what the chart **Metrics over time** shows: **Runs**, **Participants**, **Guests**, **Registered**, **Teams**, **Submissions**, **Scored** and **Unscored**. At first all are chosen except **Teams**, **Guests** and **Registered**.

Below that are:

- **Points per team over time**. Its table also gives **Reached**: the awarded points divided by the maximum points of the scored answers.
- **Working time over time (median)**
- **Tasks in the period**: per task the answers, the points and the time to the answer. A task from the same library stands in one row over all runs.
- **Teams in the period**: per team the run, the place, the points, the answered tasks and the working time. The list is ordered by points and shows ten teams at first. **Show all … teams** shows the rest.

## Comparison

Under **Runs to compare**, choose two to six runs. At first the two newest runs that have already started are chosen. This holds when at least two runs have started. Otherwise the two newest runs are chosen, started or not. The page puts them side by side:

- **Runs compared**: a table with the key figures per run, among them teams, participants, answers, **Answered**, **Teams with every task**, **Achievable points per team**, points and working time
- **Participation**, **Average points per team** and **Working time (median)** as charts
- **Teams with an answer per station**, as the share of the teams in percent
- **Tasks compared**: per task and run, how many teams answered, the average points and the median of the time to the answer

Stations and tasks stand side by side only where they come from the same library. If the runs do not have the same content, the page says so. Where a run does not have a station or task, it says **not in the run**.

## Export

| Format | Single run | Date range | Comparison | Content |
|---|---|---|---|---|
| CSV | **Export teams as CSV**, **Export challenges as CSV**, **Export working time as CSV**, **Export time per task as CSV** | **Export CSV**, **Export points as CSV**, **Export tasks as CSV**, **Export teams as CSV** | **Export runs as CSV**, **Export stations as CSV**, **Export tasks as CSV** | The tables for a spreadsheet |
| JSON | **JSON** | **Export JSON** | **JSON** | All values of the view in one file, for further processing |
| PDF | **Save as PDF** | **Save as PDF** | **Save as PDF** | A print report with the date it was made |
| Image | The image button on each chart | The image button on each chart | The image button on each chart | The chart as a PNG file |

### What the CSV files hold

Each CSV file has one row per team, per task, per station, per run or per step of the date range. No file has a row per person.

- **Export teams as CSV** in the single run: per team the members, the guests, the points, the answered and the scored tasks
- **Export challenges as CSV** in the single run: per task the station, the type, the submissions, the scored submissions and the average points
- **Export working time as CSV**: per team the points, start, last answer, working time and longest gap
- **Export time per task as CSV**: per task the points and the time to the answer with median, quartiles, shortest and longest
- **Export CSV** and **Export points as CSV** in the date range: per step the metrics, or the points and the working time
- **Export tasks as CSV** and **Export teams as CSV** in the date range: per task or per team over the whole range, a team with its run and date
- **Export runs as CSV** in the comparison: per run the key figures. **Export stations as CSV** and **Export tasks as CSV** have one row per run and station or task.

### Save as PDF

**Save as PDF** opens the print dialog of the browser. Choose "Save as PDF" as the printer there.

The report begins with the name of the organization, a title and the line **Generated on** with date and time. The title names the run with its date, the date range or the compared runs. For a date range the title also names the grouping, for example "Date range: 1 Nov 2026 to 22 Nov 2026, per week". The grouping reads per day, per week or per month. Under each chart the report prints its data table. A chart with several series prints each series with its own pattern, so it reads in black and white too. The report does not print buttons and choice fields.

## Numbers and dates

- Every value axis carries a title, for example **Count**, **Points**, **Submissions** or **Teams**.
- An axis that counts starts at 0 and shows whole numbers. Without values it goes from 0 to 1.
- Averages and dates follow the format of the interface, in German for example "10,0" and "19.10.2026".
- A German CSV file separates the columns with semicolons. It writes decimals with a comma and days as 05.01.2026. An English one separates with commas and writes the ISO date.
- The CSV file has the language of the interface. Times in it are minutes with one decimal.

## What the statistics do not contain

The statistics count. They contain no names of people and no answers. You read the single answers in [Scoring](scoring).

A team that was removed from the run does not count. Its members, answers, points and times are missing from the key figures, charts, tables and exports. Only **Submissions over time** counts all answers of the run, those of a removed team too.

A deleted run is missing entirely. It is not in the selection and counts neither in the date range nor in the comparison.

The **Feedback** belongs to no team. It counts all responses to the run.
