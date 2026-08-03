import { createClient } from '@supabase/supabase-js'

/*
 * ────────────────────────────────────────────────────────────────
 *  WHERE TO INSERT YOUR SUPABASE KEYS
 * ────────────────────────────────────────────────────────────────
 *  Do NOT hardcode keys here. Instead create a `.env.local` file in
 *  the project root (copy from `.env.example`) with:
 *
 *      VITE_SUPABASE_URL=https://your-project-ref.supabase.co
 *      VITE_SUPABASE_ANON_KEY=your-anon-public-key
 *
 *  Then restart `npm run dev`.
 * ────────────────────────────────────────────────────────────────
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// `true` once real keys are provided in .env.local
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('YOUR-PROJECT') &&
    !supabaseAnonKey.includes('YOUR-ANON'),
)

// When keys are missing the client is `null`. The public site still renders
// using the built-in fallback content, and admin pages show a setup notice.
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
