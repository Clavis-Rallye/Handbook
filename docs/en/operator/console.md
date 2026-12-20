---
title: Operator console
---

# Operator console

One installation of Clavis can host several organizations. Each organization has its own accounts, content and runs, and sees nothing of the others. The person who operates the installation manages the organizations in the **operator console** at `/instance`.

## Two separate worlds

The console is separate from the organizations:

- An operator account is no account of an organization. It has its own sign-in and its own session.
- An account of an organization does not open the console. The page then says **No operator access** and leads to the usual sign-in.
- No menu links the two worlds.
- Operators see numbers and dates of the organizations, but no content, no answers and no people. The one exception is in [Take over the administration](#take-over-the-administration).

The console has four sections: **Organizations**, **Legal texts**, **Log** and **Account**.

## Sign-in with two factors

The console has no registration. The person with access to the server creates the first operator account, see [Production](../deployment/production#operator-accounts). Then:

1. Open `/instance/login` and enter **Email address** and **Password**. The **TOTP code** field stays empty the first time.
2. The console shows a QR code once. Scan it with an authenticator app. Without a camera, copy the **Setup address** below the QR code with **Copy the set-up address** into the app.
3. Enter the six-digit code from the app and click **Confirm code**.

From now on every sign-in needs the password and a code. The QR code appears only at the first sign-in. If the authenticator app is lost, a server command resets the second factor.

After too many sign-in attempts the sign-in waits for about a minute.

If your session has ended, the sign-in page says: "Your session has ended. Please sign in again."

## Organizations

The list shows for each organization:

| Column | Content |
|---|---|
| **Organization**, **Slug**, **Languages**, **Created** | The master data |
| **People**, **Rallyes**, **Runs** | Numbers, no names |
| **Admin accounts**, **Open admin invitations** | How many administration accounts can sign in and how many invitations are open. A deactivated or deleted account does not count. |
| **Active runs**, **Last activity** | If the organization plays now. **Last activity** is the time of the latest answer or of the latest run start in the organization. |
| **Status** | **Active**, **Archived** or the date of a scheduled deletion |

The switch **Show archived** shows archived organizations.

![The list of organizations with the switch Show archived.](./img/operator-organizations-en.png)

### New organization

**New organization** asks for four facts:

| Field | Rule |
|---|---|
| **Organization name** | Required |
| **Slug** | Lowercase letters, digits and hyphens. It appears in the addresses and cannot change later. A slug that is taken is refused. |
| **Content languages** | German and English are offered. The first language is the language of the invitation email. |
| **Email address of the first administrator** | This person gets the invitation. |

**Create organization** creates the organization and sends the invitation. The invited person sets the password and then sets up two-factor sign-in.

The console refuses an address that already belongs to an account or already has an open invitation, with a clear message.

### Edit

**Edit** changes the name and the content languages. The slug is locked.

### Invite administrator

**Invite administrator** sends one more person an invitation with administrator rights, for example when the earlier administrator left. Without a further choice all earlier accounts stay active.

### Take over the administration

If no earlier administrator can act, the invitation replaces chosen accounts. For this the dialog has the choice **Takes over from**.

1. The dialog shows the administrator accounts of the organization. This is the only place where the console shows people. The log records every view as "Admins viewed".
2. Choose the accounts that the invitation replaces, and send the invitation.
3. When the invitation is accepted, the chosen accounts are deactivated. They are not deleted, and their open sessions end.

The new administrator reaches everything that the earlier one left behind. The list of users shows which accounts the takeover deactivated. The log of the console and the log of the organization record the takeover.

An invitation with a takeover is not in the list of open invitations of the organization. The earlier administrator can neither see nor revoke it.

### Archive and restore

**Archive** freezes an organization:

- Its members cannot sign in, and open sessions end.
- Nobody can join its runs.
- Its public result links are no longer accessible.
- The data stays.

If runs are active, the dialog names their number. Archiving locks out coordinators and participants at once, but does not end the runs.

**Restore** reverses the archiving. Sign-in, sessions and public runs come back.

### Delete

Only an archived organization can be deleted.

1. Click **Delete**.
2. Enter the slug of the organization to confirm.
3. Click **Schedule deletion**.

The deletion waits 30 days. Until then the list shows the date. The row offers no **Delete** in this time. **Cancel deletion and restore** cancels it and restores the organization. After 30 days the rallyes, runs, accounts and media are deleted for good.

## Legal texts of the installation

The **Legal texts** section holds **Imprint**, **Privacy** and **Accessibility** for the whole installation. They apply to every organization that stored no text of its own, and wherever no organization is involved, for example on the sign-in page.

**Insert template** fills a field with a German draft. The privacy policy takes the known periods and details of the map service and address search. What you still need to fill in stands in square brackets. The page warns as long as a placeholder is in the text. Nothing is saved until you click **Save**. Later changes to settings do not change the inserted text. The page [Legal texts](../admin/legal#the-templates) explains how to read the placeholders.

:::warning Directly after the installation
Without a text of the installation and without a text of the organization, the three pages show only a notice and a neutral text without an address. Write the texts of the installation before the first organization plays.
:::

### Backups

Above the legal texts is the field **Backup retention (days)**. Enter for how many days a backup can still hold data that the app has already deleted. That is the age of the oldest backup your backup job really keeps.

The privacy template and the **Retention** tab of every organization name this value. Without a value, `BACKUP_ROTATION_DAYS` applies with a default of 30 days. The template writes this value as an open placeholder while it is not confirmed. The number in the field is your statement when you click **Save**, also when it equals the default. An empty field states nothing. Save a changed period before you insert the template. Adjust texts that you have already inserted yourself. The app changes no backup, see [Retention and backups](../deployment/retention#the-retention-of-the-backups).

## Demo content

A server command fills an organization with a ready sample rallye. Create the organization in the console first, with German and English as content languages. The command is in [Production](../deployment/production#demo-content).

## Log

The **Log** lists every operator action with **Time**, **Event**, **Operator** and **Target**. The time includes the seconds. The target is an organization, an address or empty. The **Event** filter shows only one kind.

| Group | Events |
|---|---|
| Sign-in | Sign-in, Sign-in failed, Password changed |
| Organizations | created, changed, archived, restored, Deletion scheduled, Deletion cancelled, deleted |
| Administration | Admin invited, Admins viewed, Admins taken over |
| Legal texts | Legal texts changed |
| Operator accounts | created, disabled, enabled, Two-factor code reset, Password set |

The events of the operator accounts come from the server commands. The **Operator** column then says "Server command". Content or people of the organizations are not in the log.

## Account

The **Account** section changes your own password.

- You need the current password.
- The new password has at least 8 characters and three of the four kinds: uppercase letters, lowercase letters, digits, special characters.
- It must not equal the current or the last password.

A password change ends all other sessions of the account. The session in which you change the password stays signed in. The person with access to the server resets a lost password, see [Production](../deployment/production#operator-accounts).
