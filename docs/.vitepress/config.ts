import { defineConfig } from 'vitepress'

// Eine Quelle fuer zwei Ziele: kanonisch docs.clavis-rallye.de (BASE=/) und
// die GitHub-Pages-Ausweichseite (Default /Handbook/). Alles im `head`, was auf
// eine eigene Datei zeigt, muss hierueber laufen — sonst stimmt der Pfad auf
// genau einem der beiden Ziele nicht.
const BASE = process.env.BASE ?? '/Handbook/'

// The funding notice of the footer, as the DIWA guideline (06/2025) asks for
// it on every page: the official image "Kofinanziert von der Europäischen
// Union", the logo of the City of Augsburg and the short statement of section
// 5.1.2 with the short link augsburg.de/diwa. Each logo comes twice, one for
// the light and one for the dark theme, and style.css shows one of them. The
// EU flag is taller than the city logo, because the emblem must have "at
// least the same size, measured in height or width, as the biggest of the
// other logos" (Regulation (EU) 2021/1060, Annex IX).
// The program name never stands in the statement beside the emblem, so
// DIWA 4.0 appears only in the short text. The image paths run through BASE,
// see above. The wording of the short statement is prescribed, so it stays
// German on the English pages too, marked lang="de". The subproject name is
// the full name the city's own page uses, chosen on 2026-12-07.
const DIWA_STATEMENT =
  'Das Projekt „Gleichberechtigte Teilhabe von Anfang an – gut informiert ankommen“ ist Teil von DIWA 4.0. Das EU-geförderte Projekt DIWA 4.0 unter der Leitung des Büros für gesellschaftliche Integration der Stadt Augsburg setzt sich aktiv für die gleichberechtigte Teilhabe Neuzugewanderter und ein respektvolles Miteinander ein. Mehr Informationen:'

const FUNDING_TEXT = {
  de: {
    euAlt: 'Kofinanziert von der Europäischen Union',
    cityAlt: 'Stadt Augsburg',
    lead: 'Clavis entstand im Auftrag der Stadt Augsburg.'
  },
  en: {
    euAlt: 'Kofinanziert von der Europäischen Union (co-funded by the European Union)',
    cityAlt: 'City of Augsburg',
    lead: 'Clavis was built on behalf of the City of Augsburg.'
  }
} as const

// The imprint and the privacy notice of the handbook are those of the website, whose privacy notice
// covers the handbook too. A German public site must link both from every page (section 5 DDG,
// Article 13 GDPR). The addresses are the website's routes.
// The handbook carries the same licence as the application, the Clavis Public Licence. The third link
// shows its text in the language of the page.
const LEGAL_LINKS = {
  de: [
    ['Impressum', 'https://clavis-rallye.de/impressum/'],
    ['Datenschutz', 'https://clavis-rallye.de/datenschutz/'],
    ['Lizenz', 'https://github.com/Clavis-Rallye/Clavis/blob/main/LICENSE.de']
  ],
  en: [
    ['Legal notice', 'https://clavis-rallye.de/en/imprint/'],
    ['Privacy', 'https://clavis-rallye.de/en/privacy/'],
    ['Licence', 'https://github.com/Clavis-Rallye/Clavis/blob/main/LICENSE']
  ]
} as const

function legalLinks(lang: 'de' | 'en'): string {
  return (
    '<span class="legal-links">' +
    LEGAL_LINKS[lang].map(([text, href]) => `<a href="${href}">${text}</a>`).join(' · ') +
    '</span>'
  )
}

function fundingFooter(lang: 'de' | 'en'): string {
  const t = FUNDING_TEXT[lang]
  const img = (file: string, cls: string, alt: string, w: number, h: number) =>
    `<img class="${cls}" src="${BASE}img/${file}" alt="${alt}" width="${w}" height="${h}">`
  return (
    '<span class="funding-logos">' +
    img('eu-kofinanziert-pos.svg', 'funding-eu funding-light', t.euAlt, 1004, 220) +
    img('eu-kofinanziert-neg.svg', 'funding-eu funding-dark', t.euAlt, 1004, 220) +
    img('stadt-augsburg-schwarz.svg', 'funding-city funding-light', t.cityAlt, 1381, 325) +
    img('stadt-augsburg-weiss.svg', 'funding-city funding-dark', t.cityAlt, 1381, 326) +
    '</span>' +
    `<span class="funding-text">${t.lead} <span lang="de">${DIWA_STATEMENT} <a href="https://augsburg.de/diwa">augsburg.de/diwa</a></span></span>`
  )
}

export default defineConfig({
  // ============================================================
  // Site identity
  // ============================================================
  title: 'Clavis Handbuch',
  description: 'Das Handbuch zu Clavis, der Anwendung für Stadtrallyes.',
  base: BASE,
  cleanUrls: true,
  lastUpdated: true,

  // Kein Schalter fuer hell und dunkel. Mit dem Schalter schreibt VitePress beim
  // ersten Besuch `vitepress-theme-appearance` in den localStorage, und die
  // Datenschutzerklaerung sagt, dass das Handbuch nichts auf dem Geraet speichert.
  // 'force-auto' folgt der Einstellung des Systems und liest und schreibt nichts.
  appearance: 'force-auto',

  // Umami — cookielose Reichweitenmessung.
  // localhost URLs in deployment guides are illustrative, not navigable — exclude from dead-link scan
  ignoreDeadLinks: [/^https?:\/\/localhost/],

  // ============================================================
  // Head — Schriften (self-hosted) + favicon
  // ============================================================
  //
  // Die Pfade laufen ueber BASE, weil dieselbe Quelle zwei Ziele bedient:
  // die kanonische Seite (BASE=/) und die GitHub-Pages-Ausweichseite
  // (BASE=/Handbook/). Fest verdrahtete `/Handbook/…`-Pfade standen hier bis
  // 2026-08-09 und lieferten auf docs.clavis-rallye.de einen 404 — das
  // Favicon fehlte dort schlicht.
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${BASE}favicon.svg` }],
    ['link', { rel: 'icon', type: 'image/x-icon', href: `${BASE}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: `${BASE}apple-touch-icon.png` }],

    // Noto Sans + Roboto Mono liegen in docs/public/fonts/ und werden vom
    // eigenen Server ausgeliefert. KEIN Google-Fonts-CDN: von dort geladen,
    // ginge jede Besucher-IP an Google — dieselbe Regel wie im Website-Repo,
    // von dort stammen auch die Noto-Sans-Dateien. Bis 2026-08-09 war genau
    // das hier der Fall und widersprach der Zusicherung nebenan.
    // Erneuern: siehe scripts/fetch-fonts.py
    ['link', { rel: 'stylesheet', href: `${BASE}fonts.css` }],

    // Umami — cookielose Reichweitenmessung.
    // Der Pfad ist ABSICHTLICH relativ (`/s.js`, nicht die volle URL der
    // Analyse-Instanz): nginx.conf proxyt /s.js und /api/send serverseitig
    // weiter, sodass der Browser dafuer ausschliesslich docs.clavis-rallye.de
    // kontaktiert — dieselbe Zusicherung wie im Website-Repo.
    // Auf der GitHub-Pages-Ausweichseite laeuft der Proxy nicht, dort laedt das
    // Skript schlicht nicht; gemessen wird die kanonische Seite.
    //
    // ⚠️ Dieses Array ist der EINZIGE `head`-Schluessel. Ein zweiter weiter oben
    // im Objekt wird von diesem still ueberschrieben (Objektliteral, letzter
    // Schluessel gewinnt) — der Build bleibt gruen und der Eintrag fehlt
    // trotzdem. Genau das ist am 2026-08-09 passiert. Neue Eintraege hier
    // anhaengen, nicht anderswo.
    [
      'script',
      {
        defer: '',
        src: '/s.js',
        'data-website-id': '55690450-dd30-4a9b-a66c-a4a4d5aa8eea',
        'data-do-not-track': 'true'
      }
    ]
  ],

  // ============================================================
  // Locales — German default + English mirror with fallback
  // ============================================================
  locales: {
    root: {
      label: 'Deutsch',
      lang: 'de',
      link: '/'
      // themeConfig filled in below at the top-level so it applies to both locales by default;
      // per-locale overrides go here later (sidebar group labels in DE/EN).
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      description: 'The handbook of Clavis, the application for city rallyes.',
      themeConfig: {
        footer: {
          message: fundingFooter('en') + legalLinks('en'),
          copyright: 'Copyright 2025-2026 Aaron Kokal and the Clavis contributors'
        }
      }
    }
  },

  // ============================================================
  // Theme config — chrome, sidebar, search
  // ============================================================
  themeConfig: {
    logo: {
      light: '/logo.svg',
      dark: '/logo-dark.svg',
      alt: 'Clavis'
    },
    siteTitle: 'Clavis Handbuch',

    // Search — VitePress' built-in local index
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Suchen', buttonAriaLabel: 'Handbuch durchsuchen' },
              modal: {
                noResultsText: 'Keine Treffer für',
                resetButtonTitle: 'Suche zurücksetzen',
                footer: {
                  selectText: 'auswählen',
                  navigateText: 'navigieren',
                  closeText: 'schließen'
                }
              }
            }
          },
          en: {
            translations: {
              button: { buttonText: 'Search', buttonAriaLabel: 'Search the handbook' },
              modal: {
                noResultsText: 'No results for',
                resetButtonTitle: 'Reset search',
                footer: { selectText: 'to select', navigateText: 'to navigate', closeText: 'to close' }
              }
            }
          }
        }
      }
    },

    // Sidebar — role-based grouping per locale
    sidebar: {
      '/': sidebarDE(),
      '/en/': sidebarEN()
    },

    // Footer
    footer: {
      // The funding notice first, see fundingFooter(), then the copyright holder.
      message: fundingFooter('de') + legalLinks('de'),
      copyright: 'Copyright 2025-2026 Aaron Kokal and the Clavis contributors'
    },

    // Last-updated label + locale-aware date formatting
    lastUpdated: {
      text: 'Zuletzt aktualisiert',
      formatOptions: { dateStyle: 'medium' }
    }
  }
})

// ============================================================
// Sidebar definitions
// ============================================================
function sidebarDE() {
  return [
    { text: 'Teilnehmende', collapsed: false, items: [
      { text: 'Einem Lauf beitreten', link: '/participant/joining' },
      { text: 'Stationen', link: '/participant/stations' },
      { text: 'Aufgaben', link: '/participant/challenges' },
      { text: 'Chat', link: '/participant/chat' },
      { text: 'Mitteilungen', link: '/participant/feed' },
      { text: 'Rangliste', link: '/participant/scoreboard' },
      { text: 'Feedback', link: '/participant/feedback' },
      { text: 'Fehlerbehebung', link: '/participant/troubleshooting' }
    ]},
    { text: 'Spielleitung', collapsed: false, items: [
      { text: 'Lauf erstellen', link: '/coordinator/runs' },
      { text: 'Beitrittscode', link: '/coordinator/join-code' },
      { text: 'Die Laufseite', link: '/coordinator/monitoring' },
      { text: 'Starten, pausieren, beenden', link: '/coordinator/lifecycle' },
      { text: 'Mitteilungen senden', link: '/coordinator/feed-composer' },
      { text: 'Bewertung', link: '/coordinator/scoring' },
      { text: 'Rangliste und Ergebnis', link: '/coordinator/scoreboard' },
      { text: 'Statistiken und Export', link: '/coordinator/analytics' },
      { text: 'Feedback-Auswertung', link: '/coordinator/feedback-review' }
    ]},
    { text: 'Erstellung', collapsed: false, items: [
      { text: 'Rallyes', link: '/creator/rallyes' },
      { text: 'Stationen', link: '/creator/stations' },
      { text: 'Adresse suchen', link: '/creator/address-search' },
      { text: 'Bibliotheken durchsuchen', link: '/creator/library' },
      { text: 'Aufgaben', link: '/creator/challenges' },
      { text: 'Texte formatieren und Bilder', link: '/creator/formatting' },
      { text: 'Bewertungsregeln', link: '/creator/scoring-rules' },
      { text: 'Mehrsprachigkeit', link: '/creator/multilingual' },
      { text: 'Lebenszyklus', link: '/creator/lifecycle' }
    ]},
    { text: 'Verwaltung', collapsed: false, items: [
      { text: 'Organisation', link: '/admin/organization' },
      { text: 'Rechtstexte', link: '/admin/legal' },
      { text: 'Löschfristen', link: '/admin/retention' },
      { text: 'Fotos und Medien', link: '/admin/media' },
      { text: 'Personen', link: '/admin/users' },
      { text: 'Rollen', link: '/admin/roles' },
      { text: '2FA', link: '/admin/2fa' },
      { text: 'Protokolle', link: '/admin/audit-log' }
    ]},
    { text: 'Betreiber', collapsed: false, items: [
      { text: 'Betreiberkonsole', link: '/operator/console' }
    ]},
    { text: 'Installation & Betrieb', collapsed: false, items: [
      { text: 'Anforderungen', link: '/deployment/requirements' },
      { text: 'Schnellstart', link: '/deployment/quickstart' },
      { text: 'Produktion', link: '/deployment/production' },
      { text: 'Verschlüsselung', link: '/deployment/encryption' },
      { text: 'Datenbank und Backup', link: '/deployment/database' },
      { text: 'Löschfristen und Backups', link: '/deployment/retention' },
      { text: 'Adresssuche einrichten', link: '/deployment/address-search' },
      { text: 'Monitoring', link: '/deployment/monitoring' },
      { text: 'Updates', link: '/deployment/updating' },
      { text: 'Umzug auf Standalone', link: '/deployment/move' }
    ]},
    { text: 'Referenz', collapsed: false, items: [
      { text: 'Zeichen der Antworten', link: '/answer-states' },
      { text: 'API-Referenz', link: '/api-reference' },
      { text: 'Barrierefreiheit', link: '/barrierefreiheit' }
    ]},
    { text: 'Versionen', collapsed: false, items: [
      { text: '0.10.3', link: '/releases/0.10.3' },
      { text: '0.10.2', link: '/releases/0.10.2' },
      { text: '0.10.1', link: '/releases/0.10.1' },
      { text: '0.10.0', link: '/releases/0.10.0' },
      { text: '0.9.7', link: '/releases/0.9.7' },
      { text: '0.9.6', link: '/releases/0.9.6' },
      { text: '0.9.5', link: '/releases/0.9.5' },
      { text: '0.9.4', link: '/releases/0.9.4' },
      { text: '0.9.3', link: '/releases/0.9.3' },
      { text: '0.9.2', link: '/releases/0.9.2' },
      { text: '0.9.1', link: '/releases/0.9.1' },
      { text: '0.9.0', link: '/releases/0.9.0' }
    ]}
  ]
}

function sidebarEN() {
  return [
    { text: 'Participants', collapsed: false, items: [
      { text: 'Joining a Run', link: '/en/participant/joining' },
      { text: 'Stations', link: '/en/participant/stations' },
      { text: 'Challenges', link: '/en/participant/challenges' },
      { text: 'Chat', link: '/en/participant/chat' },
      { text: 'Notices', link: '/en/participant/feed' },
      { text: 'Leaderboard', link: '/en/participant/scoreboard' },
      { text: 'Feedback', link: '/en/participant/feedback' },
      { text: 'Troubleshooting', link: '/en/participant/troubleshooting' }
    ]},
    { text: 'Coordinators', collapsed: false, items: [
      { text: 'Create a run', link: '/en/coordinator/runs' },
      { text: 'Join code', link: '/en/coordinator/join-code' },
      { text: 'The run page', link: '/en/coordinator/monitoring' },
      { text: 'Start, pause, end', link: '/en/coordinator/lifecycle' },
      { text: 'Send notices', link: '/en/coordinator/feed-composer' },
      { text: 'Scoring', link: '/en/coordinator/scoring' },
      { text: 'Scoreboard and results', link: '/en/coordinator/scoreboard' },
      { text: 'Statistics and export', link: '/en/coordinator/analytics' },
      { text: 'Feedback Review', link: '/en/coordinator/feedback-review' }
    ]},
    { text: 'Creators', collapsed: false, items: [
      { text: 'Rallyes', link: '/en/creator/rallyes' },
      { text: 'Stations', link: '/en/creator/stations' },
      { text: 'Address search', link: '/en/creator/address-search' },
      { text: 'Search the libraries', link: '/en/creator/library' },
      { text: 'Challenges', link: '/en/creator/challenges' },
      { text: 'Formatting and images', link: '/en/creator/formatting' },
      { text: 'Scoring Rules', link: '/en/creator/scoring-rules' },
      { text: 'Multilingual', link: '/en/creator/multilingual' },
      { text: 'Lifecycle', link: '/en/creator/lifecycle' }
    ]},
    { text: 'Administrators', collapsed: false, items: [
      { text: 'Organization', link: '/en/admin/organization' },
      { text: 'Legal texts', link: '/en/admin/legal' },
      { text: 'Retention', link: '/en/admin/retention' },
      { text: 'Photos and media', link: '/en/admin/media' },
      { text: 'Users', link: '/en/admin/users' },
      { text: 'Roles', link: '/en/admin/roles' },
      { text: '2FA', link: '/en/admin/2fa' },
      { text: 'Logs', link: '/en/admin/audit-log' }
    ]},
    { text: 'Operators', collapsed: false, items: [
      { text: 'Operator console', link: '/en/operator/console' }
    ]},
    { text: 'Deployment & Operations', collapsed: false, items: [
      { text: 'Requirements', link: '/en/deployment/requirements' },
      { text: 'Quickstart', link: '/en/deployment/quickstart' },
      { text: 'Production', link: '/en/deployment/production' },
      { text: 'Encryption at rest', link: '/en/deployment/encryption' },
      { text: 'Database and backups', link: '/en/deployment/database' },
      { text: 'Retention and backups', link: '/en/deployment/retention' },
      { text: 'Set up the address search', link: '/en/deployment/address-search' },
      { text: 'Monitoring', link: '/en/deployment/monitoring' },
      { text: 'Updates', link: '/en/deployment/updating' },
      { text: 'Move to standalone', link: '/en/deployment/move' }
    ]},
    { text: 'Reference', collapsed: false, items: [
      { text: 'Answer state signs', link: '/en/answer-states' },
      { text: 'API Reference', link: '/en/api-reference' },
      { text: 'Accessibility', link: '/en/accessibility' }
    ]},
    { text: 'Releases', collapsed: false, items: [
      { text: '0.10.3', link: '/en/releases/0.10.3' },
      { text: '0.10.2', link: '/en/releases/0.10.2' },
      { text: '0.10.1', link: '/en/releases/0.10.1' },
      { text: '0.10.0', link: '/en/releases/0.10.0' },
      { text: '0.9.7', link: '/en/releases/0.9.7' },
      { text: '0.9.6', link: '/en/releases/0.9.6' },
      { text: '0.9.5', link: '/en/releases/0.9.5' },
      { text: '0.9.4', link: '/en/releases/0.9.4' },
      { text: '0.9.3', link: '/en/releases/0.9.3' },
      { text: '0.9.2', link: '/en/releases/0.9.2' },
      { text: '0.9.1', link: '/en/releases/0.9.1' },
      { text: '0.9.0', link: '/en/releases/0.9.0' }
    ]}
  ]
}
