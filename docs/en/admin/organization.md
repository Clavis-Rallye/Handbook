---
title: Organization
---

# Organization

As an **Org Admin** you manage your organization's settings. All content, runs and user
accounts belong to exactly one organization — what you set here applies to everyone in it.

You find the settings in the menu under **Administration → Settings**. The page has five tabs:
**General**, **Legal**, **Retention**, **Media** and **Email**.

## "General" tab

| Field | Meaning |
|-------|---------|
| **Name** | The organization's display name. It appears in the application header. Required. |
| **Slug (read-only)** | The short name used in URLs and interfaces (e.g. `musterstadt`). **Not editable**. It is fixed at creation and stays permanent so existing links and access remain valid. |
| **Content languages** | The languages in which multilingual content can be maintained (titles, descriptions, task texts). |

| **Start runs automatically at their planned time** | On: a scheduled run starts on its own at its start time. Off: the start time is only a plan, and the coordinator starts the run by hand. |

Changes take effect only when you click **Save**. The button stays inactive until you
change something.

### Understanding content languages

Content languages decide **which language tabs creators see on a piece of content** — not
the display language of the interface.

- **German is always enabled** and cannot be removed.
- If you add English, for example, rallyes, stations and challenges gain an "English" tab
  where creators can enter the text.
- Pick from the list or type any ISO language code (e.g. `uk` for Ukrainian, `ar` for Arabic).
- Participants choose their language when they join. If a text is missing in their language,
  the German text is shown — so there is never a gap.

:::tip Order matters
Set the content languages **before** creators start. If a language is added later, existing
content is empty in that language and has to be filled in.
:::

## "Legal" tab

Here you store the **Imprint**, the **Privacy Policy** and the **Accessibility** text of your organization. Everybody
can reach the three texts, also without a sign-in. The page [Legal texts](legal) says what belongs in each text and what you must fill in.

- The fields have the editor for formatted text, see [Formatting text](../creator/formatting).
  A save sends only the texts that you changed.
- **An empty field falls back to the text of the installation.** If the operator stored no
  text either, the page shows a notice and a neutral text without an address.
- **Insert template** fills a field with a German sample text. The sample text holds
  placeholders in square brackets, for example `[NAME DER ORGANISATION]`. If the field
  already holds text, the application asks first. Nothing is saved until you click **Save**.
- As long as a placeholder is in the text, the page shows a warning and lists the open
  placeholders.
- For production use, replace the texts with the reviewed texts of your organization.

:::warning Your responsibility
The imprint, the privacy policy and the accessibility statement are legally binding statements by your organization. The shipped
templates are a draft without legal review, not legal advice.
:::

## "Retention" tab

Three periods decide when the application deletes data of ended runs. You change them per organization. See [Retention](retention).

## "Media" tab

The tab counts the stored photos, videos and audio files of the participants and deletes each kind in one step. See [Photos and media](media).

## "Email" tab

Clavis sends invitations, password links and security notices through a mail server
configured when the installation was set up. This tab shows whether sending is configured,
and lets you verify it.

- **Active** — with the sender address your users will see. Replies to those mails reach a
  real mailbox, not a black hole.
- **Not configured** — invitations can be created but will not be delivered. Contact
  whoever operates your installation.

### Sending a test message

Enter an address you can read yourself and click **Send test message**.

:::tip Test once before every event
Email problems are invisible from the outside: a wrong mail-server password looks exactly
like "nobody has been invited yet". The test message is the only way to tell the difference
**before** it gets in your way.
:::

If the message does not arrive, check the spam folder first. If the mail server rejects it,
Clavis shows the exact error — pass that on when you ask your IT contact.

## What else belongs to setup

| Step | Where |
|------|-------|
| Create accounts and assign roles | [Users](users) · [Roles](roles) |
| Store the legal texts | [Legal texts](legal) |
| Check the retention periods | [Retention](retention) |
| Understand two-factor authentication (mandatory for admins) | [2FA](2fa) |
| Trace who did what | [Audit log](audit-log) |
