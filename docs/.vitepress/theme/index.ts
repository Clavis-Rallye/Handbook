import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { withBase } from 'vitepress'
import './style.css'

// The two accessibility pages have different file names per locale
// (barrierefreiheit.md / en/accessibility.md), so the language switch, which
// only swaps the locale prefix, lands on /en/barrierefreiheit and
// /accessibility. Neither exists. Map each onto the page that does.
// Keys and values are site-relative paths, without base and without .html.
// nginx.conf holds the same two pairs for direct requests.
const ACCESSIBILITY_ROUTES: Record<string, string> = {
  '/en/barrierefreiheit': '/en/accessibility',
  '/accessibility': '/barrierefreiheit'
}

export default {
  extends: DefaultTheme,
  enhanceApp({ router }) {
    router.onBeforeRouteChange = (to) => {
      const url = new URL(to, 'http://a.b')
      const base = withBase('/')
      let path = url.pathname
      if (!path.startsWith(base)) return
      path = '/' + path.slice(base.length)
      const hasHtml = path.endsWith('.html')
      if (hasHtml) path = path.slice(0, -'.html'.length)
      const target = ACCESSIBILITY_ROUTES[path]
      if (!target) return
      router.go(
        base.replace(/\/$/, '') + target + (hasHtml ? '.html' : '') + url.search + url.hash
      )
      return false
    }
  }
} satisfies Theme
