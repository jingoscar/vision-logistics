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
> Security in the database. **Never** put the `service_role` key in a `VITE_`
> variable or any frontend file. It is only used server-side: by the Edge
> Function (injected automatically) and by the `api/enquiry.js` Vercel function
> (see section 3, step 5).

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

5. **Enquiry form (Contact page).** Submissions go to `api/enquiry.js`, a
   Vercel serverless function that saves each enquiry to the `enquiries` table
   (shown under **Admin → Enquiries**) and emails it via [Resend](https://resend.com).
   In **Vercel → Project → Settings → Environment Variables** add:

   | Variable | Value |
   | --- | --- |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API → `service_role` |
   | `RESEND_API_KEY` | Resend → API Keys |
   | `ENQUIRY_TO_EMAIL` | Inbox that receives enquiries (comma-separate for several) |
   | `ENQUIRY_FROM_EMAIL` | Sender, e.g. `Vision Total Logistics <noreply@yourdomain.com>` — the domain must be verified in Resend |

   If only the Supabase key is set, enquiries are saved but not emailed; if
   only Resend is set, they're emailed but not saved. `npm run dev` does not
   run `/api` functions — use `npx vercel dev` to test the form locally.

> Already ran an older `schema.sql`? Run it again — it is safe to re-run and
> adds the new tables (`enquiries`, `about_content`, `leaders`, `testimonials`,
> `achievements`, `jobs`) and the `media` storage bucket with placeholder content.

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
| **Enquiries**        | `/contact` form                       | Read enquiries & quotation requests, reply, archive, delete |
| **About Us**         | `/about`                              | Mission & vision, leadership team, testimonials, achievements |
| **Notices Board**    | `/notices`                            | Add / edit / delete announcements, category & colour, urgent flag, publish/hide |
| **Sailing Schedule** | `/sailing-schedule`                   | Add / edit / delete cards, upload/replace PDFs, tag & colour, order |
| **Careers**          | `/careers`                            | Add / edit / delete job openings, publish/hide |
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
  content/services.js        Extra service pages (Transport, Customs, Project, Reefer)
  components/admin/          ProtectedRoute, AdminLayout, shared UI
  pages/admin/               Login, Dashboard, Enquiries, About, Notices, Schedules, Careers, Contact, Users
api/
  enquiry.js                 Vercel function: saves + emails Contact form enquiries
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
