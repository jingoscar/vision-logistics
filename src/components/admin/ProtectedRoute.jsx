import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { isSupabaseConfigured } from '../../lib/supabaseClient'

function FullScreen({ children }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <div className="max-w-md w-full text-center">{children}</div>
        </div>
    )
}

/**
 * Guards the admin area.
 * - Not configured  → setup instructions.
 * - Loading         → spinner.
 * - Not signed in   → redirect to /admin/login.
 * - requireRoot and not root → access denied.
 */
export default function ProtectedRoute({ children, requireRoot = false }) {
    const { user, profile, loading, isRoot, isAdmin } = useAuth()
    const location = useLocation()

    if (!isSupabaseConfigured) {
        return (
            <FullScreen>
                <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                    <h1 className="text-xl font-extrabold mb-3" style={{ color: '#0B2665' }}>
                        Supabase not configured
                    </h1>
                    <p className="text-slate-500 text-sm leading-relaxed">
                        Add your <code className="bg-slate-100 px-1 rounded">VITE_SUPABASE_URL</code> and{' '}
                        <code className="bg-slate-100 px-1 rounded">VITE_SUPABASE_ANON_KEY</code> to a{' '}
                        <code className="bg-slate-100 px-1 rounded">.env.local</code> file, then restart the
                        dev server to access the admin panel.
                    </p>
                </div>
            </FullScreen>
        )
    }

    if (loading) {
        return (
            <FullScreen>
                <div className="inline-block w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </FullScreen>
        )
    }

    if (!user) {
        return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />
    }

    // Signed in but no admin profile / not an admin role.
    if (!isAdmin) {
        return (
            <FullScreen>
                <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                    <h1 className="text-xl font-extrabold mb-3 text-red-600">Access denied</h1>
                    <p className="text-slate-500 text-sm">
                        Your account ({profile?.email || user.email}) does not have admin access.
                        Please contact the site owner.
                    </p>
                </div>
            </FullScreen>
        )
    }

    if (requireRoot && !isRoot) {
        return (
            <FullScreen>
                <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                    <h1 className="text-xl font-extrabold mb-3 text-amber-600">Root access required</h1>
                    <p className="text-slate-500 text-sm">
                        Only the root account can manage admin users.
                    </p>
                </div>
            </FullScreen>
        )
    }

    return children
}
