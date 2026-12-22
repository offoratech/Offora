import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { canonicalFor, getPage, isKnownPage } from '../../data/seo.js'

function upsert(selector, tag, attrs) {
  const el = document.head.querySelector(selector) ?? document.head.appendChild(document.createElement(tag))
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
}

/** Keeps the tab title and search tags right as visitors move between pages. */
export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const { title, description } = getPage(pathname)
    document.title = title
    upsert('meta[name="description"]', 'meta', { name: 'description', content: description })

    if (isKnownPage(pathname)) {
      upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: canonicalFor(pathname) })
      document.head.querySelector('meta[name="robots"]')?.remove()
    } else {
      upsert('meta[name="robots"]', 'meta', { name: 'robots', content: 'noindex' })
      document.head.querySelector('link[rel="canonical"]')?.remove()
    }
  }, [pathname])

  return null
}
