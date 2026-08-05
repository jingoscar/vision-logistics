import { useLocation } from 'react-router-dom'
import { getSeoForPath } from '../content/seo'
import { useSeo } from '../hooks/useSeo'

/**
 * Applies per-route <title> / meta description / canonical / social tags.
 * Rendered once near the top of the app; re-runs on every route change.
 */
export default function RouteSeo() {
    const { pathname } = useLocation()
    useSeo(getSeoForPath(pathname))
    return null
}
