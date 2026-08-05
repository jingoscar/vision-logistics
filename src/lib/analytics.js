/*
 * Analytics & advertising loader.
 *
 * All IDs come from Vite env vars and are OPTIONAL — anything left blank stays
 * dormant. Nothing is loaded until the visitor accepts the cookie banner
 * (see ConsentBanner / Analytics components).
 *
 *   VITE_GA_MEASUREMENT_ID   Google Analytics 4   (G-XXXXXXXXXX)
 *   VITE_GOOGLE_ADS_ID       Google Ads gtag      (AW-XXXXXXXXX)
 *   VITE_META_PIXEL_ID       Meta / Facebook Pixel (numeric ID)
 */

export const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || ''
export const ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID || ''
export const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID || ''

export const hasAnalytics = Boolean(GA_ID || ADS_ID || PIXEL_ID)

const CONSENT_KEY = 'vtl_cookie_consent'

export function getStoredConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY)
  } catch {
    return null
  }
}

export function storeConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value)
  } catch {
    /* localStorage unavailable — ignore */
  }
}

let gtagReady = false
let pixelReady = false

function loadGtag() {
  if (gtagReady) return
  const primary = GA_ID || ADS_ID
  if (!primary) return
  gtagReady = true

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${primary}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  window.gtag = gtag
  gtag('js', new Date())
  if (GA_ID) gtag('config', GA_ID, { send_page_view: false })
  if (ADS_ID) gtag('config', ADS_ID)
}

function loadPixel() {
  if (pixelReady || !PIXEL_ID) return
  pixelReady = true

  if (!window.fbq) {
    const n = function (...args) {
      if (n.callMethod) n.callMethod.apply(n, args)
      else n.queue.push(args)
    }
    n.queue = []
    n.push = n
    n.loaded = true
    n.version = '2.0'
    window.fbq = n
    window._fbq = n

    const t = document.createElement('script')
    t.async = true
    t.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(t)
  }

  window.fbq('init', PIXEL_ID)
}

/** Load all configured trackers. Safe to call multiple times. */
export function enableAnalytics() {
  if (!hasAnalytics) return
  loadGtag()
  loadPixel()
}

/** Report a single-page-app page view to the loaded trackers. */
export function trackPageView(path) {
  if (!hasAnalytics) return
  if (GA_ID && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_location: window.location.href,
      page_title: document.title,
    })
  }
  if (PIXEL_ID && window.fbq) {
    window.fbq('track', 'PageView')
  }
}
