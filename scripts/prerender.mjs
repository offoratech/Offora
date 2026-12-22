// Runs after `vite build`. Writes one HTML file per route with its real text,
// title and search tags, plus 404.html and sitemap.xml. In the browser the app
// still starts exactly as before and takes over from this HTML.
import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const dist = path.resolve('dist')
const ssrDir = path.resolve('node_modules/.offora-prerender')

await build({
  logLevel: 'warn',
  ssr: { noExternal: true },
  build: { ssr: 'src/entry-server.jsx', outDir: ssrDir, emptyOutDir: true, copyPublicDir: false },
})

const app = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const swap = (html, find, value) => {
  if (!find.test(html)) throw new Error(`index.html no longer contains ${find}`)
  return html.replace(find, () => value)
}

function pageHtml(route, { title, description }, indexable) {
  const url = app.canonicalFor(route)
  const tags = indexable
    ? [
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="Offora Tech" />`,
        `<meta property="og:locale" content="en_IN" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:title" content="${esc(title)}" />`,
        `<meta property="og:description" content="${esc(description)}" />`,
        `<meta property="og:image" content="${app.OG_IMAGE}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="Offora Tech: We build it. We market it. Same team." />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<script type="application/ld+json">${JSON.stringify(app.structuredData(route)).replace(/</g, '\\u003c')}</script>`,
      ]
    : [`<meta name="robots" content="noindex" />`]

  // The browser re-creates every video, so don't let this copy start downloads.
  const body = app
    .render(route)
    .replace(/<video\b[^>]*>/g, (tag) => tag.replace(/\s(src|autoplay|preload)="[^"]*"/gi, '').replace('<video', '<video preload="none"'))

  let html = swap(template, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
  html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`)
  html = swap(html, /<\/head>/, `  ${tags.join('\n    ')}\n  </head>`)
  return swap(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`)
}

for (const [route, page] of Object.entries(app.pages)) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`
  await writeFile(path.join(dist, file), pageHtml(route, page, true))
}
await writeFile(path.join(dist, '404.html'), pageHtml('/404', app.notFound, false))

const urls = Object.keys(app.pages).map((r) => `  <url><loc>${app.canonicalFor(r)}</loc></url>`)
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)

await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${urls.length} pages, 404.html and sitemap.xml`)
