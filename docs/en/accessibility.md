# Accessibility Statement

This accessibility statement applies to the **Stadtrallye (Clavis)** web
application in its reference installation at `app.clavis-rallye.de`. Operators
of other installations adopt this statement and add their own details
(see [Note for operators](#note-for-operators)).

The legal basis depends on the operator. For bodies of the federation it is the
German Disability Equality Act (BGG) and the Barrier-Free Information
Technology Ordinance (BITV 2.0). For bodies of a state and for municipalities it
is the law and the ordinance of that state. Both implement Directive (EU)
2016/2102. The standard is EN 301 549 with WCAG 2.1 at level AA.

## Conformance status

This web application is **partially compliant** with the requirements. The
reasons are in the section "Non-accessible content".

## Non-accessible content

These contents are not accessible or only partly accessible:

- **Map view of the stations.** The map can only be used to a limited degree
  with a keyboard and a screen reader. The list view shows the same stations and
  is the default view.
- **Scanning QR codes.** Scanning with the camera is not possible for everybody.
  You can enter the code by hand instead.
- **Tasks with a photo, a video or a sound recording.** Some tasks ask for a
  recording. Not everybody can make every kind of recording. In a team, another
  person can make the recording.
- **Content of the rallyes.** The operator of the installation enters the texts,
  images and tasks of the stations. The operator adds their own assessment here,
  for example whether all images have an alternative text and whether the texts
  exist in Easy Language.
- **Screen readers on Windows, macOS, iOS and Android.** The project made the
  first practice test with the screen reader Orca on Linux. The project made
  three passes with NVDA on Windows:
  - On 1 October 2026 the sign-in and the join as far as the team name.
  - On 8 October 2026 sign-in, join, station list, two station pages, a quiz, a
    text answer and the messages.
  - On 20 November 2026 only with Tab and Enter, for the participants the
    sign-in, the station list, one station, a text answer and the countdown in
    the header. For the coordinators, also only with Tab and Enter, the list of
    runs, the page of one run, the form for a message and the page
    "Submissions".

  The project did not check the other pages for the coordinators and the pages
  for creation and administration with NVDA. The project has not yet tested the
  app with VoiceOver and TalkBack.
- **Easy Language and sign language.** The app offers no explanations in Easy
  Language and no videos in German Sign Language.

## Preparation of this statement

This statement was prepared on 11 July 2026 and last checked on 21 November
2026. It is based on a self-assessment.
At the last full check the project checked the software like this:

- automatic check of all pages with axe-core at 1280, 390 and 320 pixels width,
- a walk through the main paths with the keyboard only,
- a check of the colour contrasts against the thresholds of WCAG 2.1 at level
  AA,
- a check at 390 and 320 pixels width whether a page is wider than the window.

On 11 July 2026 the project walked through taking part, from joining to sending
an answer, with the screen reader Orca.

With each change of the software, the automatic check with axe-core runs for
single building blocks of the app, for example the navigation, the language
choice, input fields, buttons and the welcome page. A short walk through the
main paths in a browser comes on top, with axe-core not running. The project
checks all pages only at the full check.

## Feedback and contact

Have you found a barrier or do you need content in another form? Then contact
the operator of your installation. For the reference installation, use the
contact channels named there.

## Enforcement procedure

If you get no answer or no satisfactory answer to your message or request about
accessibility within six weeks, you can turn to the enforcement or conciliation
body responsible for the operator. For public bodies of the Free State of
Bavaria this is the **enforcement and monitoring body for barrier-free
information technology** at the Bavarian State Office for Digitisation,
Broadband and Surveying.

## Note for operators

This application is multi-tenant and self-hostable. If you run your own
installation, publish this statement under your domain and add: (1) your
contact details for accessibility feedback, (2) the enforcement body
responsible for you, (3) the date of your most recent review. Name the legal
basis that holds for you.

The application shows its own **Accessibility** page. You write its text in the
operator console or in the settings of the organization. The application ships
this text as a template. You insert it into the field with the button **Insert
template**. The template has placeholders in square brackets that you fill in.
More about this is under [Legal texts](admin/legal).
