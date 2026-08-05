import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ConsentBanner from './ConsentBanner'
import {
    hasAnalytics,
    getStoredConsent,
    storeConsent,
    enableAnalytics,
    trackPageView,
} from '../lib/analytics'

/**
 * Orchestrates consent + analytics. Loads trackers only after the visitor
 * grants consent, then reports SPA page views on route changes. Shows the
 * consent banner while the choice is still undecided.
 */
export default function Analytics() {
    const location = useLocation()
    const [consent, setConsent] = useState(() => getStoredConsent())
    const enabledRef = useRef(false)

    // Load trackers once, after consent is granted (or was granted previously).
    useEffect(() => {
        if (consent === 'granted' && hasAnalytics && !enabledRef.current) {
            enabledRef.current = true
            enableAnalytics()
        }
    }, [consent])

    // Report page views (skip the internal admin area).
    useEffect(() => {
        if (consent !== 'granted' || !hasAnalytics) return
        if (location.pathname.startsWith('/admin')) return
        const path = location.pathname + location.search
        // Defer one tick so RouteSeo can update document.title first.
        const id = setTimeout(() => trackPageView(path), 0)
        return () => clearTimeout(id)
    }, [location, consent])

    const decide = (value) => {
        storeConsent(value)
        setConsent(value)
    }

    const showBanner =
        hasAnalytics && consent == null && !location.pathname.startsWith('/admin')

    if (!showBanner) return null
    return <ConsentBanner onAccept={() => decide('granted')} onDecline={() => decide('denied')} />
}
