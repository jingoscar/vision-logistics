# Vision Total Logistics — Website + Admin CMS

React 19 + Vite + Tailwind CSS marketing site with a built-in admin content
management system (CMS) and user access management (UAM), powered by Supabase.

The public site works **with or without** Supabase configured. Until you add
your keys, it renders using built-in fallback content. Once Supabase is set up,
admins can edit that content live.

---

## 1. Quick start (local)

```bash
npm install
npm run dev
```

The site runs at http://localhost:5173. The admin panel lives at `/admin`.

---

## 2. Where to insert your Supabase keys

1. Copy the example env file:

   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and paste your two **public** keys
   (Supabase Dashboard → **Project Settings → API**):

   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

3. Restart the dev server (`npm run dev`).

> These two keys are safe for the browser — access is enforced by Row Level
> Security in the database. **Never** put the `service_role` key in `.env.local`
> or any frontend file. It is used only inside the Edge Function, where Supabase
> injects it automatically.

For **production (Vercel)**, add the same two variables under
**Project → Settings → Environment Variables**.

---

## 3. One-time Supabase setup

1. **Create the database schema.** In the Supabase Dashboard open
   **SQL Editor → New query**, paste the contents of
   [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
   This creates the tables, security policies, the `schedules` storage bucket,
   and seeds the current site content.

2. **Deploy the admin-management Edge Function** (needed for creating/deleting
   admin users). With the [Supabase CLI](https://supabase.com/docs/guides/cli):

   ```bash
   supabase link --project-ref your-project-ref
   supabase functions deploy manage-admins
   ```

   The `service_role` key is provided to the function automatically — you don't
   paste it anywhere.

3. **Create the root user.**
   - Dashboard → **Authentication → Users → Add user** (set email + password,
     mark the email as confirmed).
   - Back in **SQL Editor**, promote that account to root:

     ```sql
     update public.profiles set role = 'root' where email = 'you@example.com';
     ```

4. Go to `/admin/login`, sign in as the root user, and you're in.

---

## 4. Roles & access

| Role  | Can edit content | Can manage admin users |
| ----- | :--------------: | :--------------------: |
| root  |        Yes       |          Yes           |
| admin |        Yes       |          No            |

- Public visitors have **no** access to `/admin` — they're redirected to the
  login page.
- Signed-in users without an admin/root profile see an "access denied" screen.
- Only **root** can view, create, change roles for, and delete admin users
  (self-deletion and self-demotion are blocked).

---

## 5. What admins can edit

Each area maps to a public page — visible from the admin dashboard:

| Admin page           | Public location                       | Editable |
| -------------------- | ------------------------------------- | -------- |
| **Notices Board**    | `/notices`                            | Add / edit / delete announcements, category & colour, urgent flag, publish/hide |
| **Sailing Schedule** | `/sailing-schedule`                   | Add / edit / delete cards, upload/replace PDFs, tag & colour, order |
| **Contact Details**  | Footer · `/contact` · WhatsApp button | Address, phone, WhatsApp, email, office/warehouse hours, Facebook URL |
| **Admin Users**      | — (root only)                         | View / create / change role / remove admins |

---

## 6. Project structure

```
src/
  lib/supabaseClient.js      Supabase client (reads .env.local)
  context/AuthContext.jsx    Session + role state
  hooks/useContent.js        Public data hooks (with fallback)
  content/defaults.js        Built-in fallback + seed content
  components/admin/          ProtectedRoute, AdminLayout, shared UI
  pages/admin/               Login, Dashboard, Notices, Schedules, Contact, Users
supabase/
  schema.sql                 Tables, RLS, storage, seed
  functions/manage-admins/   Edge Function for admin UAM
```

---

## 7. Commands

```bash
npm run dev       # start dev server
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # oxlint
```
