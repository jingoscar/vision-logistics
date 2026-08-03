import { useState } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { isSupabaseConfigured } from '../../lib/supabaseClient'
import { LockClosedIcon } from '@heroicons/react/24/outline'

export default function AdminLogin() {
    const { signIn, user, isAdmin, loading } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const from = location.state?.from || '/admin'

    // Already signed in as an admin → go straight to the panel.
    if (!loading && user && isAdmin) {
        return <Navigate to={from} replace />
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSubmitting(true)
        const { error: signInError } = await signIn(email.trim(), password)
        setSubmitting(false)
        if (signInError) {
            setError(signInError.message || 'Unable to sign in.')
            return
        }
        navigate(from, { replace: true })
    }

    const inputCls =
        'w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition'

    return (
        <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #0B2665 0%, #061230 100%)' }}>
            <div className="w-full max-w-md">
                <div className="text-center mb-6">
                    <p className="text-white font-extrabold tracking-wide">VISION TOTAL</p>
                    <p className="text-blue-300 text-[10px] font-semibold tracking-[0.22em] uppercase">Admin Panel</p>
                </div>

                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                            <LockClosedIcon className="w-5 h-5 text-blue-700" />
                        </div>
                        <div>
                            <h1 className="font-extrabold text-lg" style={{ color: '#0B2665' }}>Admin Sign In</h1>
                            <p className="text-slate-400 text-xs">Authorised staff only</p>
                        </div>
                    </div>

                    {!isSupabaseConfigured && (
                        <div className="mb-5 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-4 py-3 text-sm">
                            Supabase is not configured yet. Add your keys to <code className="bg-amber-100 px-1 rounded">.env.local</code> and restart the dev server.
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="username"
                                placeholder="you@visiontotallogistics.com.my"
                                className={inputCls}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                                placeholder="••••••••"
                                className={inputCls}
                            />
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>
                        )}

                        <button
                            type="submit"
                            disabled={submitting || !isSupabaseConfigured}
                            className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/30 text-sm"
                        >
                            {submitting ? 'Signing in…' : 'Sign In'}
                        </button>
                    </form>
                </div>

                <p className="text-center text-blue-300/60 text-xs mt-6">
                    Vision Total Logistics · Content Management
                </p>
            </div>
        </div>
    )
}
