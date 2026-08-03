import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'

const AuthContext = createContext(null)

/**
 * Provides the current Supabase auth session, the signed-in admin's profile
 * (including their role: 'root' | 'admin'), and auth actions.
 *
 * Content-only pages never need this — it wraps the whole app so the admin
 * area can read auth state anywhere.
 */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)

    const loadProfile = useCallback(async (currentUser) => {
        if (!supabase || !currentUser) {
            setProfile(null)
            return
        }
        const { data, error } = await supabase
            .from('profiles')
            .select('id, email, full_name, role')
            .eq('id', currentUser.id)
            .single()

        if (error) {
            // No profile row (e.g. user created directly in Auth without a profile).
            setProfile(null)
            return
        }
        setProfile(data)
    }, [])

    useEffect(() => {
        if (!isSupabaseConfigured || !supabase) {
            setLoading(false)
            return
        }

        let active = true

        supabase.auth.getSession().then(async ({ data: { session } }) => {
            if (!active) return
            setUser(session?.user ?? null)
            await loadProfile(session?.user ?? null)
            if (active) setLoading(false)
        })

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(async (_event, session) => {
            setUser(session?.user ?? null)
            await loadProfile(session?.user ?? null)
        })

        return () => {
            active = false
            subscription?.unsubscribe()
        }
    }, [loadProfile])

    const signIn = useCallback(async (email, password) => {
        if (!supabase) {
            return { error: { message: 'Supabase is not configured. Add your keys to .env.local.' } }
        }
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        return { error }
    }, [])

    const signOut = useCallback(async () => {
        if (!supabase) return
        await supabase.auth.signOut()
        setUser(null)
        setProfile(null)
    }, [])

    const value = {
        user,
        profile,
        role: profile?.role ?? null,
        isRoot: profile?.role === 'root',
        isAdmin: profile?.role === 'root' || profile?.role === 'admin',
        loading,
        configured: isSupabaseConfigured,
        signIn,
        signOut,
        refreshProfile: () => loadProfile(user),
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
    return ctx
}
