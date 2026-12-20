---
title: Formatting text and inserting images
---

# Formatting text and inserting images

Every longer text of a rallye is written in the same editor: the rallye description, each station description, each challenge's instructions and its solution / reference answer, the heading of the tips popup and the organisation's legal texts. The editor shows the result right away, exactly as participants will see it.

## The toolbar

| Tool | Effect | Shortcut |
|---|---|---|
| Undo | takes back the last step | Ctrl + Z |
| Redo | brings back the step you took back | Ctrl + Y |
| Text style | chooses **Normal text**, **Heading** or **Subheading**. The button shows the style at the cursor. | |
| **Bold** | highlights a word or a sentence | Ctrl + B |
| *Italic* | a light emphasis, for example foreign terms | Ctrl + I |
| Underline | use sparingly, it looks like a link | Ctrl + U |
| Strikethrough | shows that something no longer holds | Ctrl + Shift + S |
| Numbered list | steps in a fixed order | |
| Bullet list | points of equal weight | |
| Quote | sets a paragraph apart as a quote | Ctrl + Shift + B |
| Add link | points to a web page. The link opens in a new tab. | |
| Insert image | places an image inside the text | |
| Divider | separates two sections with a line | |
| Insert table | inserts a table of three columns | |

Select the text first, then tap the tool. A second tap removes the formatting again.

When you select text, a small menu appears next to it with **Bold**, **Italic**, **Underline**, **Strikethrough** and **Add link**. On a computer it sits above the selected text. Where it would cover the toolbar there, it sits below. On a phone it always sits below.

In a long text the toolbar stays at the top of the window while you scroll. On a phone it takes two rows. The other tools are there under **More tools**.

With the keyboard, the Tab key stops in the toolbar only once. The arrow keys move between the tools. When an image is selected or the cursor is in a table, Alt + F10 moves into its menu. Escape leads back into the text.

## Links

For a link, select the text and tap **Add link**. Enter the **Address of the link** in the window. When the cursor is in a link, the tool is called **Remove link**.

| You type | It becomes |
|---|---|
| `https://example.org/page` | the link as it is |
| `example.org/page` | `https://example.org/page` |
| `name@example.org` | a link that opens an email to this address |

The window refuses other addresses, for example with spaces, without a dot or with `tel:`.

When you type an address like `example.org` straight into the text, followed by a space, it becomes a link with `https://` by itself.

## Inserting an image

1. Put the cursor where the image should go.
2. Tap **Insert image** and then **Choose image**. PNG, JPEG, WebP and GIF are accepted. The operator sets the maximum size. The default is 10 MB.
3. Describe the image in one sentence in the field **Image description (alt text)**. This description is required. It is read aloud to anyone who cannot see the image, and it is shown when the image does not load.
4. If you like, write a **Caption**. It is shown below the image, for everyone.
5. Tap **Insert**.

If the file is not a readable picture, the page refuses it. You read the reason: "This file is not a readable picture. Please choose another image." Nothing is inserted. Choose another file.

The image is stored in the storage of your organization. The app serves it only to persons who are signed in to your organization, guests of a run included. A link from outside does not show the image.

:::warning No image in the legal texts
Imprint, privacy and accessibility can be read without signing in. Only signed-in persons see an image in them. Everybody else sees only its description instead of the image.
:::

::: tip What makes a good image description
Say what the image shows and what it is for, not "image" or the file name. Example: "The town hall entrance with the red portal where the group starts."
:::

## Size and position of an image

A tap on the image opens the menu **Image**:

- **Size:** **Small**, **Medium**, **Large** and **Full width** are a quarter, a half, three quarters and the whole width of the text. **Original size** shows the image as large as it is, at most as wide as the text.
- **Position:** **Left**, **Centre** or **Right**.
- **Description and caption** opens a window where you change both texts, the size and the position.
- **Remove image** takes the image out of the text.

With a mouse or a pen you drag the handle of the image to make it larger or smaller. The size snaps to a quarter, a half, three quarters and the whole width. A phone has no handle, use the menu there.

## Tables

**Insert table** adds a table of three columns and three rows with a header row. The Tab key moves to the next cell. In the last cell it leaves the table and adds no row.

When the cursor is in a table, the menu **Table** appears: **Row above**, **Row below**, **Column left**, **Column right**, **Delete row**, **Delete column**, **Header row** and **Delete table**.

A table has at most three columns. So a table of short text also fits a phone. At three columns, **Column left** and **Column right** are switched off, and the menu shows "At most three columns".

## Pasting text from Word or web pages

The editor cleans pasted text before it takes it:

- Headings, lists, quotes, links, bold, italic, underline and strikethrough stay.
- Fonts, colours, highlights and every other format go.
- A link keeps its target.
- A table of up to three columns stays a table. A wider table becomes one paragraph per row, with the cells separated by " · " and the header row in bold.
- The editor leaves out images from other sources. A notice tells how many. You add images with **Insert image**.

## How long a text may be

A text holds at most 50,000 characters per language, formatting included. If it is longer, the field says "The text is too long", with the number of characters. The app then does not save it. The heading of the tips popup has its own limit of 2,000 characters, and the solution / reference answer one of 10,000.

## What participants see

Participants see the formatted text in the station view, on every challenge and in the tips popup. An image appears in the size and at the position you chose, with its caption. On a phone a small image is small accordingly. Quotes, dividers and tables appear as in the editor. If a table is still wider than the screen, it scrolls sideways inside its own area, and the page itself stays in place. Lists show a short plain excerpt without formatting.

## Multilingual texts

Each language has its own text with its own formatting and its own images. An image in the German version does not appear in the English one by itself. How the language tabs work is explained under [Multilingual](multilingual).

## Texts written before the editor

Texts saved as plain text before the editor existed stay unchanged and keep their line breaks. The app shows a web address in it that starts with `http://`, `https://` or `www.` as a link. As soon as you open and save such a text, it is converted into paragraphs.

An old legal text can hold a main heading, preformatted text or code. The editor opens the main heading as a heading, preformatted text as paragraphs and code as plain text. This form is stored only when you save the text.
