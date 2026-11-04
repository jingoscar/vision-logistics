/*
 * Central SEO configuration.
 *
 * `SITE` holds site-wide defaults; `PAGES` maps exact pathnames to their
 * <title> and meta description. `getSeoForPath()` resolves the right values
 * for the current route (falling back to the site defaults) and is consumed by
 * the <RouteSeo /> component.
 */

import { EXTRA_SERVICES } from './services'

export const SITE = {
  name: 'Vision Total Logistics',
  url: 'https://visiongroup.com.my',
  defaultTitle: 'Vision Total Logistics | Sea Freight, Air Freight & Warehousing',
  description:
    'Vision Total Logistics is your reliable end-to-end logistics partner in Malaysia — sea freight (LCL & FCL), air freight, and warehousing connecting West to East Malaysia.',
  // Social share image. Replace with a dedicated 1200×630 image when available.
  image: '/visionTotalLogo.png',
}

// Per-route SEO. Keys must be exact pathnames.
export const PAGES = {
  '/': {
    title: SITE.defaultTitle,
    description: SITE.description,
  },
  '/about': {
    title: 'About Us | Vision Total Logistics',
    description:
      'Learn about Vision Total Logistics — a Malaysian total logistics provider delivering dependable sea freight, air freight and warehousing across West and East Malaysia.',
  },
  '/services': {
    title: 'Logistics Services | Vision Total Logistics',
    description:
      'Explore Vision Total Logistics services: sea freight (LCL & FCL), air freight, and warehousing & distribution tailored for shipments between West and East Malaysia.',
  },
  '/services/sea-freight': {
    title: 'Sea Freight (LCL & FCL) | Vision Total Logistics',
    description:
      'Reliable LCL and FCL sea freight consolidation from Port Klang to Sabah & Sarawak — weekly sailings for dry, ambient, frozen and chilled cargo with Vision Total Logistics.',
  },
  '/services/air-freight': {
    title: 'Air Freight | Vision Total Logistics',
    description:
      'Fast, dependable air freight services with Vision Total Logistics — ideal for time-sensitive and high-value cargo shipped across and beyond Malaysia.',
  },
  '/services/warehousing': {
    title: 'Warehousing & Distribution | Vision Total Logistics',
    description:
      'Secure warehousing, storage and distribution in Klang, Selangor — ambient and temperature-controlled space with inventory handling by Vision Total Logistics.',
  },
  ...Object.fromEntries(
    EXTRA_SERVICES.map((s) => [
      `/services/${s.slug}`,
      { title: `${s.name} | Vision Total Logistics`, description: s.summary },
    ]),
  ),
  '/sailing-schedule': {
    title: 'Sailing Schedule | Vision Total Logistics',
    description:
      'Download the latest Vision Total Logistics sailing schedules — LCL & FCL dry, ambient, frozen and chilled services from Port Klang to East Malaysia.',
  },
  '/lead-time': {
    title: 'Lead Time | Vision Total Logistics',
    description:
      'Check estimated transit and lead times for sea and air freight shipments between West and East Malaysia with Vision Total Logistics.',
  },
  '/notices': {
    title: 'Notices & Announcements | Vision Total Logistics',
    description:
      'Stay updated with the latest Vision Total Logistics announcements — sailing schedule changes, rate updates, holiday notices and service advisories.',
  },
  '/contact': {
    title: 'Contact Us | Vision Total Logistics',
    description:
      'Get in touch with Vision Total Logistics for quotes and shipment enquiries. Reach our customer service, operations and sales teams by phone, email or WhatsApp.',
  },
  '/careers': {
    title: "Careers | We're Hiring | Vision Total Logistics",
    description:
      'Join Vision Total Logistics. View current job openings at our logistics team in Klang, Selangor.',
  },
}

// Paths (and their sub-paths) that must never be indexed by search engines.
const NOINDEX_PREFIXES = ['/admin', '/mockups', '/home-mockups']

function isNoindex(pathname) {
  return NOINDEX_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'))
}

export function getSeoForPath(pathname) {
  const page = PAGES[pathname]
  return {
    title: page?.title || (isNoindex(pathname) ? SITE.defaultTitle : 'Page Not Found | Vision Total Logistics'),
    description: page?.description || SITE.description,
    canonical: SITE.url + (pathname === '/' ? '' : pathname),
    image: SITE.url + SITE.image,
    noindex: isNoindex(pathname) || !page,
  }
}
