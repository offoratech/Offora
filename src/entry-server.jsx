// Build-time only: scripts/prerender.mjs uses this to turn each route into HTML.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppShell } from './App.jsx'

// oxlint-disable-next-line react/only-export-components
export * from './data/seo.js'

export function render(path) {
  const base = import.meta.env.BASE_URL
  return renderToString(
    <StaticRouter basename={base} location={base.replace(/\/$/, '') + path}>
      <AppShell />
    </StaticRouter>,
  )
}
