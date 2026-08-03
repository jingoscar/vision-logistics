// ============================================================================
//  Edge Function: manage-admins
//  Securely creates / deletes admin accounts using the service_role key.
//  The service_role key is injected automatically by Supabase as the
//  SUPABASE_SERVICE_ROLE_KEY environment variable — you do NOT paste it here.
//
//  Deploy:
//    supabase functions deploy manage-admins
//  (or via the Dashboard → Edge Functions → Deploy)
//
//  Only callers whose profile role is 'root' are allowed.
// ============================================================================
import { createClient } from 'jsr:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!
  const ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!
  const SERVICE_ROLE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return json({ error: 'Missing authorization header.' }, 401)

    // Identify the caller from their JWT.
    const callerClient = createClient(SUPABASE_URL, ANON_KEY, {
      global: { headers: { Authorization: authHeader } },
    })
    const {
      data: { user: caller },
    } = await callerClient.auth.getUser()
    if (!caller) return json({ error: 'Invalid session.' }, 401)

    // Admin client (bypasses RLS) — used to verify role and perform actions.
    const admin = createClient(SUPABASE_URL, SERVICE_ROLE)

    const { data: callerProfile } = await admin
      .from('profiles')
      .select('role')
      .eq('id', caller.id)
      .single()

    if (callerProfile?.role !== 'root') {
      return json({ error: 'Only the root account can manage admin users.' }, 403)
    }

    const body = await req.json()
    const action = body.action

    if (action === 'create') {
      const { email, password, full_name, role } = body
      if (!email || !password) return json({ error: 'Email and password are required.' }, 400)
      if (!['root', 'admin'].includes(role ?? 'admin')) return json({ error: 'Invalid role.' }, 400)

      const { data, error } = await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: full_name ?? '', role: role ?? 'admin' },
      })
      if (error) return json({ error: error.message }, 400)
      return json({ user: { id: data.user?.id, email: data.user?.email } })
    }

    if (action === 'delete') {
      const { user_id } = body
      if (!user_id) return json({ error: 'user_id is required.' }, 400)
      if (user_id === caller.id) return json({ error: 'You cannot delete your own account.' }, 400)

      const { error } = await admin.auth.admin.deleteUser(user_id)
      if (error) return json({ error: error.message }, 400)
      return json({ success: true })
    }

    return json({ error: 'Unknown action.' }, 400)
  } catch (err) {
    return json({ error: (err as Error).message }, 500)
  }
})
