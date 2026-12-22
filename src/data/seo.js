import { team } from './team.js'
import { serviceGroups } from './services.js'
import { address, mapUrl } from './business.js'

export const SITE_URL = 'https://offoratech.com'
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`

const [prabu, mugilan] = team

/** Title and description for every route. Also drives the sitemap. */
export const pages = {
  '/': {
    title: 'Web Development & Digital Marketing in Karaikudi | Offora Tech',
    description:
      'Offora Tech is a two-founder studio in Karaikudi, Tamil Nadu. We build websites, apps and software, and run the social media, ads and video that bring customers.',
  },
  '/about': {
    title: 'About Us | Offora Tech, a Two-Founder Studio in Karaikudi',
    description:
      'Meet the two founders behind Offora Tech. One handles strategy and marketing, the other builds the software, so you always talk to someone who can decide.',
  },
  '/services': {
    title: 'Website, App & Digital Marketing Services | Offora Tech',
    description:
      'Website development, e-commerce, mobile apps, billing and inventory software, plus social media management, Meta ads, video shoots and branding from one team.',
  },
  '/gallery': {
    title: 'Our Work: Instagram Reels, Ads & Video Edits | Offora Tech',
    description:
      'Watch reels, promos and video edits by Offora Tech for restaurants, shops, studios and colleges, including Aasife Biriyani, Beetzo and Narpavi.',
  },
  '/contact': {
    title: 'Contact Offora Tech | Start Your Website or Marketing Project',
    description:
      'Call, email or visit Offora Tech in Karaikudi about your website, app or marketing project. Open Monday to Saturday, 9 AM to 7 PM IST.',
  },
  '/prabu': {
    title: `${prabu.name}, ${prabu.role} | Offora Tech`,
    description: `${prabu.name} is the ${prabu.role} of Offora Tech in Karaikudi, Tamil Nadu, handling strategy, client work and digital marketing.`,
  },
  '/mugilan': {
    title: `${mugilan.name}, ${mugilan.role} | Offora Tech`,
    description: `${mugilan.name} is the ${mugilan.role} of Offora Tech in Karaikudi, Tamil Nadu, building websites, apps and custom software.`,
  },
}

export const notFound = {
  title: 'Page Not Found | Offora Tech',
  description: 'This page doesn’t exist. Head back to the Offora Tech home page or get in touch.',
}

const normalise = (path) => (path === '/' ? path : path.replace(/\/+$/, ''))

export const getPage = (path) => pages[normalise(path)] ?? notFound
export const isKnownPage = (path) => normalise(path) in pages
export const canonicalFor = (path) => `${SITE_URL}${normalise(path)}`

const orgId = `${SITE_URL}/#organization`
const personPaths = { '/prabu': prabu, '/mugilan': mugilan }

const person = (path) => ({
  '@type': 'Person',
  '@id': `${SITE_URL}${path}#person`,
  name: personPaths[path].name,
  jobTitle: personPaths[path].role,
  email: personPaths[path].email,
  url: `${SITE_URL}${path}`,
  worksFor: { '@id': orgId },
})

/** schema.org data. Every fact here is also shown on the site itself. */
export function structuredData(path) {
  const graph = [
    {
      '@type': 'ProfessionalService',
      '@id': orgId,
      name: 'Offora Tech',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo-512.png`,
      image: OG_IMAGE,
      description: pages['/'].description,
      email: prabu.email,
      telephone: prabu.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: address.street,
        addressLocality: address.city,
        addressRegion: address.region,
        postalCode: address.postalCode,
        addressCountry: 'IN',
      },
      hasMap: mapUrl,
      openingHours: 'Mo-Sa 09:00-19:00',
      founder: Object.keys(personPaths).map(person),
      sameAs: [
        'https://www.instagram.com/offora_tech',
        'https://www.linkedin.com/company/offora-private-limited/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Offora Tech',
      url: `${SITE_URL}/`,
      publisher: { '@id': orgId },
    },
  ]

  if (path === '/services') {
    for (const group of serviceGroups) {
      for (const s of group.services) {
        graph.push({
          '@type': 'Service',
          name: s.title,
          description: s.description,
          category: group.label,
          provider: { '@id': orgId },
        })
      }
    }
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
