---
title: Legal texts
---

# Legal texts

Clavis has three legal texts: **Imprint**, **Privacy Policy** and **Accessibility**. Everybody reaches them without a sign-in, through the **Legal** links on the sign-in page and in the **More** menu of the participants.

Beside the legal texts, the app shows the **Licences** link. It opens `/third-party-licenses.txt` with the licence notices for the software used.

## Which text appears

For each of the three texts the application checks three levels, in this order:

1. **The text of your organization.** You write it under **Administration → Settings → Legal**.
2. **The text of the installation.** The operator writes it in the [operator console](../operator/console). It applies to every organization without a text of its own.
3. **A neutral text.** If both are missing, the page shows the notice "The operator has not yet published the final text." and below it a general text without an address.

A person without a sign-in sees the text of the organization that the join link belongs to. If the installation has only one organization, its text applies everywhere.

:::warning Level 3 is no legal text
The neutral text names no provider and no contact. An organization that holds runs with real participants needs its own texts or the texts of the installation.
:::

## Write a text

1. Open **Administration → Settings** and the **Legal** tab.
2. Write the text into the field. The editor knows headings, emphasis, lists, quotes, links, dividers and tables, see [Formatting text](../creator/formatting). A text holds at most 50,000 characters, formatting included.
3. Click **Save**. Only the texts that you changed are sent. The others stay as they are stored.

An empty field falls back to the text of the installation.

## The templates

Each field has the button **Insert template**. It fills the field with a German draft. If the field already holds text, the application asks first. Nothing is saved until you click **Save**.

The templates exist in German only, also when you use the interface in English.

When inserted, the privacy policy fills in the values the app knows:

| Value | What the template inserts |
|---|---|
| Retention periods | The periods from your organization's [Retention](retention) tab. In the operator console, the periods of the installation apply. |
| Technical logs | The longest period of the application, error and access logs. |
| Security log | The period for the security log. |
| Backups | The period the operator has stated and saved in the [operator console](../operator/console#backups). The default stays a placeholder while it is not confirmed. |
| Map service | The paragraph for FOSSGIS for `tile.openstreetmap.de` or for the OpenStreetMap Foundation for `tile.openstreetmap.org`. For other or unknown providers, their name, location and details of a transfer to a third country stay open. |
| Address search | The paragraph for Nominatim or Photon if the installation uses that service. If it uses no external search service, the text says so. If the search services are unknown, a placeholder remains. |

If a value is missing, the template inserts a placeholder in square brackets. Examples are `[90 TAGE]`, `[365 TAGE]`, `[DAUER DER TECHNISCHEN PROTOKOLLE]` and `[DAUER DES SICHERHEITSPROTOKOLLS]`. If the backup period is also missing, it inserts `[DAUER, NACH DER EINE SICHERUNG ÜBERSCHRIEBEN ODER GELÖSCHT WIRD]`. The editor reports these placeholders as open.

The inserted text is saved as ordinary text. If you later change a period, the map service or the address search, it stays unchanged. Adjust it yourself and save it again.

Everything you must fill in stands in square brackets and in capital letters, for example `[NAME DER ORGANISATION]`. There are three kinds of placeholders:

| Kind | Example | What you do |
|---|---|---|
| A fact | `[STRASSE UND HAUSNUMMER]` | Replace the placeholder with the fact. |
| A condition | `[NUR WENN VORHANDEN]` | If it applies, fill in the line and delete the placeholder. If it does not apply, delete the line. |
| A choice | `[RECHTSGRUNDLAGE. WÄHLE, WAS ZU DEINER ORGANISATION PASST, UND STREICHE DEN REST:]` | Keep the paragraph that fits and delete the others. |

As long as a placeholder is in the text, the page shows a warning and lists the open placeholders. The warning tells the text in the editor apart from the saved text. If a placeholder is in the saved text, the visitors see it too.

:::warning A draft, not legal advice
The templates are drafts without legal review. Have the finished texts checked by the office that is responsible for this in your organization.
:::

## What you must fill in

### Imprint

| Section | Facts |
|---|---|
| Provider | Name of the organization, legal form, address, authorized representative |
| Contact | Phone number and email address |
| Register and tax | Register, register court, register number and VAT ID, only if they exist |
| Supervisory authority | Only if the activity needs an official permit |
| Responsible for the content | First name, name and address |
| Technical operation | Name and address of the operator, only if a service provider runs the installation |

### Privacy policy

| Section | Facts |
|---|---|
| Who is responsible | Name, address, phone number and email address of the organization |
| Data protection officer | Office and contact, only if the organization appointed one |
| Legal basis | A choice: public body, association or company, and consent where you ask for it |
| Who sees your data | Hosting provider, email provider, technical operator, place of the data centre |
| How long we store the data | Check the periods inserted automatically and fill in open placeholders. |
| Your rights | The responsible supervisory authority |
| Children and young people | The rule of your organization for minors |
| Which data the app processes | Only if the installation ran before version 0.9.0: the sentence on older videos and sound recordings |
| Maps from OpenStreetMap | Check the inserted details of the map service and address search. For the map server `tile.openstreetmap.org`, the safeguard for the transfer to the USA stays open. In that case, check whether Fastly is certified under the EU-U.S. Data Privacy Framework. For other map providers, fill in the open details. |
| Photos, videos and sound recordings | If and for what the organization uses recordings further |
| Date | The date |

Compare open periods with the [Retention](retention) tab. Ask the operator of the installation for the actual retention of the backups and for the sign-out after inactivity.

### Accessibility

| Section | Facts |
|---|---|
| Introduction | Name of the organization, address of the installation, legal basis |
| Content that is not accessible | Your own assessment of the content, for example if every image has an alternative text |
| Preparation of this statement | Date of preparation and of the last check, and your own check if there is one |
| Feedback and contact | Responsible office, address, email address, phone number and the answer period |
| Enforcement procedure | Name and web address of the enforcement or arbitration body, only for public bodies |

Your organization writes the content of a rallye itself. So the accessibility statement also assesses this content, not only the application.
