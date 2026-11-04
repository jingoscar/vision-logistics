-- ============================================================================
--  Vision Total Logistics — Supabase schema
--  Run this in: Supabase Dashboard → SQL Editor → New query → Run
--  (Safe to re-run: uses IF NOT EXISTS / ON CONFLICT where possible.)
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. PROFILES  (one row per admin, linked to auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  email      text,
  full_name  text default '',
  role       text not null default 'admin' check (role in ('root', 'admin')),
  created_at timestamptz not null default now()
);

-- Helper: current user's role, SECURITY DEFINER so it bypasses RLS on profiles
-- (prevents infinite recursion inside the profiles policies).
create or replace function public.current_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- Auto-create a profile whenever a new auth user is created (by the Edge
-- Function or the Supabase dashboard). Role/name come from user metadata.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'role', 'admin')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 2. NOTICES
-- ----------------------------------------------------------------------------
create table if not exists public.notices (
  id             uuid primary key default gen_random_uuid(),
  date           date not null default current_date,
  category       text not null default '',
  category_color text not null default 'bg-blue-100 text-blue-700',
  title          text not null,
  body           text not null default '',
  urgent         boolean not null default false,
  published      boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 3. SCHEDULES
-- ----------------------------------------------------------------------------
create table if not exists public.schedules (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text not null default '',
  tag         text not null default '',
  tag_color   text not null default 'bg-blue-100 text-blue-700',
  file_url    text default '',
  images      text[] not null default '{}',
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Backfill for existing installs (safe to re-run): add the images column and
-- seed it from any legacy single file_url so nothing is lost.
alter table public.schedules
  add column if not exists images text[] not null default '{}';
update public.schedules
  set images = array[file_url]
  where coalesce(array_length(images, 1), 0) = 0
    and coalesce(file_url, '') <> '';

-- ----------------------------------------------------------------------------
-- 4. CONTACT DETAILS  (single row, id = 1)
-- ----------------------------------------------------------------------------
create table if not exists public.contact_details (
  id              integer primary key default 1 check (id = 1),
  address         text default '',
  phone           text default '',
  phone_label     text default '',
  phone_href      text default '',
  email           text default '',
  whatsapp_number text default '',
  office_hours    text default '',
  warehouse_hours text default '',
  facebook_url    text default '',
  updated_at      timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 5. CONTACT DIRECTORY  (departments → people; drives the /contact team grid
--    AND the floating WhatsApp button — single source of truth)
-- ----------------------------------------------------------------------------
create table if not exists public.contact_departments (
  id         uuid primary key default gen_random_uuid(),
  name       text not null default '',
  greeting   text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_people (
  id            uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.contact_departments (id) on delete cascade,
  name          text not null default '',
  phone         text default '',
  email         text default '',
  whatsapp      text default '',
  sort_order    integer not null default 0,
  created_at    timestamptz not null default now()
);

create index if not exists contact_people_department_id_idx
  on public.contact_people (department_id);

-- ----------------------------------------------------------------------------
-- 6. ABOUT US  (mission/vision single row + leadership, testimonials, achievements)
-- ----------------------------------------------------------------------------
create table if not exists public.about_content (
  id         integer primary key default 1 check (id = 1),
  mission    text not null default '',
  vision     text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.leaders (
  id         uuid primary key default gen_random_uuid(),
  name       text not null default '',
  role       text not null default '',
  bio        text not null default '',
  photo_url  text not null default '',
  sort_order integer not null default 0,
  published  boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id         uuid primary key default gen_random_uuid(),
  quote      text not null default '',
  author     text not null default '',
  company    text not null default '',
  logo_url   text not null default '',
  sort_order integer not null default 0,
  published  boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.achievements (
  id          uuid primary key default gen_random_uuid(),
  year        text not null default '',
  title       text not null default '',
  description text not null default '',
  sort_order  integer not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 7. CAREERS
-- ----------------------------------------------------------------------------
create table if not exists public.jobs (
  id              uuid primary key default gen_random_uuid(),
  title           text not null default '',
  location        text not null default '',
  employment_type text not null default '',
  description     text not null default '',
  requirements    text not null default '',
  apply_email     text not null default '',
  sort_order      integer not null default 0,
  published       boolean not null default true,
  created_at      timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 8. ENQUIRIES  (inserted only by the /api/enquiry Vercel function)
-- ----------------------------------------------------------------------------
create table if not exists public.enquiries (
  id         uuid primary key default gen_random_uuid(),
  type       text not null default 'general' check (type in ('general', 'quotation')),
  name       text not null,
  company    text not null default '',
  email      text not null,
  phone      text not null default '',
  service    text not null default '',
  message    text not null,
  status     text not null default 'new' check (status in ('new', 'read', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

-- ============================================================================
--  ROW LEVEL SECURITY
-- ============================================================================
alter table public.profiles            enable row level security;
alter table public.notices             enable row level security;
alter table public.schedules           enable row level security;
alter table public.contact_details     enable row level security;
alter table public.contact_departments enable row level security;
alter table public.contact_people      enable row level security;
alter table public.about_content       enable row level security;
alter table public.leaders             enable row level security;
alter table public.testimonials        enable row level security;
alter table public.achievements        enable row level security;
alter table public.jobs                enable row level security;
alter table public.enquiries           enable row level security;

-- ---- profiles ----
drop policy if exists "profiles self or root read" on public.profiles;
create policy "profiles self or root read"
  on public.profiles for select
  using (id = auth.uid() or public.current_role() = 'root');

drop policy if exists "profiles root update" on public.profiles;
create policy "profiles root update"
  on public.profiles for update
  using (public.current_role() = 'root')
  with check (public.current_role() = 'root');

-- ---- notices ----
drop policy if exists "notices read" on public.notices;
create policy "notices read"
  on public.notices for select
  using (published = true or public.current_role() in ('root', 'admin'));

drop policy if exists "notices admin write" on public.notices;
create policy "notices admin write"
  on public.notices for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- schedules ----
drop policy if exists "schedules read" on public.schedules;
create policy "schedules read"
  on public.schedules for select
  using (true);

drop policy if exists "schedules admin write" on public.schedules;
create policy "schedules admin write"
  on public.schedules for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- contact_details ----
drop policy if exists "contact read" on public.contact_details;
create policy "contact read"
  on public.contact_details for select
  using (true);

drop policy if exists "contact admin write" on public.contact_details;
create policy "contact admin write"
  on public.contact_details for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- contact_departments ----
drop policy if exists "departments read" on public.contact_departments;
create policy "departments read"
  on public.contact_departments for select
  using (true);

drop policy if exists "departments admin write" on public.contact_departments;
create policy "departments admin write"
  on public.contact_departments for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- contact_people ----
drop policy if exists "people read" on public.contact_people;
create policy "people read"
  on public.contact_people for select
  using (true);

drop policy if exists "people admin write" on public.contact_people;
create policy "people admin write"
  on public.contact_people for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- about_content ----
drop policy if exists "about read" on public.about_content;
create policy "about read"
  on public.about_content for select
  using (true);

drop policy if exists "about admin write" on public.about_content;
create policy "about admin write"
  on public.about_content for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- leaders ----
drop policy if exists "leaders read" on public.leaders;
create policy "leaders read"
  on public.leaders for select
  using (published = true or public.current_role() in ('root', 'admin'));

drop policy if exists "leaders admin write" on public.leaders;
create policy "leaders admin write"
  on public.leaders for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- testimonials ----
drop policy if exists "testimonials read" on public.testimonials;
create policy "testimonials read"
  on public.testimonials for select
  using (published = true or public.current_role() in ('root', 'admin'));

drop policy if exists "testimonials admin write" on public.testimonials;
create policy "testimonials admin write"
  on public.testimonials for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- achievements ----
drop policy if exists "achievements read" on public.achievements;
create policy "achievements read"
  on public.achievements for select
  using (published = true or public.current_role() in ('root', 'admin'));

drop policy if exists "achievements admin write" on public.achievements;
create policy "achievements admin write"
  on public.achievements for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- jobs ----
drop policy if exists "jobs read" on public.jobs;
create policy "jobs read"
  on public.jobs for select
  using (published = true or public.current_role() in ('root', 'admin'));

drop policy if exists "jobs admin write" on public.jobs;
create policy "jobs admin write"
  on public.jobs for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ---- enquiries (no public access; the Vercel function uses the service role) ----
drop policy if exists "enquiries admin all" on public.enquiries;
create policy "enquiries admin all"
  on public.enquiries for all
  using (public.current_role() in ('root', 'admin'))
  with check (public.current_role() in ('root', 'admin'));

-- ============================================================================
--  STORAGE: bucket for schedule PDFs
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('schedules', 'schedules', true)
on conflict (id) do nothing;

drop policy if exists "schedules storage public read" on storage.objects;
create policy "schedules storage public read"
  on storage.objects for select
  using (bucket_id = 'schedules');

drop policy if exists "schedules storage admin write" on storage.objects;
create policy "schedules storage admin write"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'schedules' and public.current_role() in ('root', 'admin'));

drop policy if exists "schedules storage admin update" on storage.objects;
create policy "schedules storage admin update"
  on storage.objects for update to authenticated
  using (bucket_id = 'schedules' and public.current_role() in ('root', 'admin'));

drop policy if exists "schedules storage admin delete" on storage.objects;
create policy "schedules storage admin delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'schedules' and public.current_role() in ('root', 'admin'));

-- Bucket for leader photos and testimonial logos.
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media storage public read" on storage.objects;
create policy "media storage public read"
  on storage.objects for select
  using (bucket_id = 'media');

drop policy if exists "media storage admin write" on storage.objects;
create policy "media storage admin write"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.current_role() in ('root', 'admin'));

drop policy if exists "media storage admin update" on storage.objects;
create policy "media storage admin update"
  on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.current_role() in ('root', 'admin'));

drop policy if exists "media storage admin delete" on storage.objects;
create policy "media storage admin delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.current_role() in ('root', 'admin'));

-- ============================================================================
--  SEED DATA  (matches the site's built-in fallback content)
-- ============================================================================
insert into public.notices (date, category, category_color, title, body, urgent, published)
select * from (values
  ('2025-07-01'::date, 'Operations', 'bg-blue-100 text-blue-700',
   'Updated Sailing Schedule — Q3 2025',
   'Our Q3 2025 sailing schedules have been updated. Please download the latest schedules from the Sailing Schedule page. Bookings for July–September are now open. Contact our operations team for space allocation.',
   false, true),
  ('2025-06-15'::date, 'Rates', 'bg-indigo-100 text-indigo-700',
   'Fuel Surcharge Adjustment — Effective 1 July 2025',
   'Please be advised that a fuel surcharge adjustment will take effect from 1 July 2025. This applies to all sea freight LCL and FCL shipments. Our sales team will reach out to affected customers with revised rates.',
   false, true),
  ('2025-04-20'::date, 'Public Holiday / Office Closure', 'bg-amber-100 text-amber-700',
   'Hari Raya Aidilfitri — Office Closure',
   'Our office and warehouse will be closed from 30 March to 5 April 2025 for Hari Raya Aidilfitri. We will resume normal operations on 6 April 2025. Cargo cut-offs may be adjusted — please check with our team in advance.',
   false, true),
  ('2025-01-10'::date, 'Alert', 'bg-red-100 text-red-700',
   'Port Congestion Advisory — Kota Kinabalu',
   'Due to increased cargo volumes at Kota Kinabalu port, there may be delays of 1–2 additional days for Sabah-bound shipments. We are monitoring the situation closely and will update affected customers directly.',
   true, true)
) as v(date, category, category_color, title, body, urgent, published)
where not exists (select 1 from public.notices);

insert into public.schedules (title, description, tag, tag_color, file_url, images, sort_order)
select * from (values
  ('Dry / Ambient Schedule',
   'LCL dry cargo consolidation sailing schedule — week-by-week departure dates from Port Klang to East Malaysia.',
   'LCL', 'bg-blue-100 text-blue-700', '/schedules/dry-ambient.svg',
   array['/schedules/dry-ambient.svg', '/schedules/dry-ambient-2.svg'], 0),
  ('Frozen & Chill Schedule',
   'LCL reefer (frozen & chilled) consolidation sailing schedule for temperature-sensitive cargo.',
   'Reefer', 'bg-sky-100 text-sky-700', '/schedules/frozen-chill.svg',
   array['/schedules/frozen-chill.svg', '/schedules/frozen-chill-2.svg'], 1),
  ('FCL Dry / Ambient Schedule',
   'Full container load (FCL) dry cargo sailing schedule for direct Port Klang to Sabah & Sarawak services.',
   'FCL', 'bg-indigo-100 text-indigo-700', '/schedules/fcl-dry-ambient.svg',
   array['/schedules/fcl-dry-ambient.svg', '/schedules/fcl-dry-ambient-2.svg'], 2),
  ('FCL Reefer & Chill Schedule',
   'Full container load reefer (frozen & chilled) sailing schedule for direct FCL shipments to East Malaysia.',
   'FCL Reefer', 'bg-teal-100 text-teal-700', '/schedules/fcl-reefer-chill.svg',
   array['/schedules/fcl-reefer-chill.svg', '/schedules/fcl-reefer-chill-2.svg'], 3)
) as v(title, description, tag, tag_color, file_url, images, sort_order)
where not exists (select 1 from public.schedules);

insert into public.contact_details (id, address, phone, phone_label, phone_href, email, whatsapp_number, office_hours, warehouse_hours, facebook_url)
values (
  1,
  E'No. 15, Jalan Permata 9A/KS 09,\nTaman Perindustrian Air Hitam,\n41200 Klang, Selangor',
  '011-3145 3943',
  'Jenny – Operations',
  '+60113145394',
  'operation@visiontotallogistics.com.my',
  '601131453943',
  'Mon – Fri: 8:00am – 5:00pm',
  E'Mon – Fri: 8:30am – 5:30pm\nSaturday: 8:30am – 1:00pm',
  'https://www.facebook.com/profile.php?id=100077742033355'
)
on conflict (id) do nothing;

-- Contact directory: departments + people (seeded only when both are empty).
do $$
declare
  d_cs    uuid;
  d_swk   uuid;
  d_sbh   uuid;
  d_ops   uuid;
  d_sales uuid;
begin
  if not exists (select 1 from public.contact_departments) then
    insert into public.contact_departments (name, greeting, sort_order)
    values ('Customer Service', 'Hi! I need assistance with my shipment.', 0)
    returning id into d_cs;

    insert into public.contact_departments (name, greeting, sort_order)
    values ('Shipment Status — Sarawak', 'Hi! I have an enquiry about my Sarawak shipment status.', 1)
    returning id into d_swk;

    insert into public.contact_departments (name, greeting, sort_order)
    values ('Shipment Status — Sabah', 'Hi! I have an enquiry about my Sabah shipment status.', 2)
    returning id into d_sbh;

    insert into public.contact_departments (name, greeting, sort_order)
    values ('Operations & Warehousing', 'Hi! I have an operations or warehousing enquiry.', 3)
    returning id into d_ops;

    insert into public.contact_departments (name, greeting, sort_order)
    values ('Sales Department', 'Hi! I''m interested in your logistics services.', 4)
    returning id into d_sales;

    insert into public.contact_people (department_id, name, phone, email, whatsapp, sort_order)
    values
      (d_cs,    'Selly',     '011-3145 3943', 'operation1@visiontotallogistics.com.my', '60113145394', 0),
      (d_cs,    'Fia',       '012-3235 199',  'operation2@visiontotallogistics.com.my', '60123235199', 1),
      (d_swk,   'Hidayah',   '010-2553 493',  'operation3@visiontotallogistics.com.my', '60102553493', 0),
      (d_sbh,   'Imma',      '',              'operation2@visiontotallogistics.com.my', '',            0),
      (d_ops,   'Jenny',     '011-3145 3943', 'operation@visiontotallogistics.com.my',  '60113145394', 0),
      (d_sales, 'CK Tan',    '017-8782 199',  'ck@visioninternational.com.my',          '60178782199', 0),
      (d_sales, 'Jolene',    '016-4357 627',  'jolenesys@visioninternational.com.my',   '60164357627', 1),
      (d_sales, 'Billy Yap', '010-8204 943',  'sales@visiontotallogistics.com.my',      '60108204943', 2);
  end if;
end $$;

-- About Us + Careers placeholders. Replace them from the admin panel.
insert into public.about_content (id, mission, vision)
values (
  1,
  '[Placeholder] Our mission statement — what Vision Total Logistics does and for whom.',
  '[Placeholder] Our vision statement — where Vision Total Logistics aims to be in the future.'
)
on conflict (id) do nothing;

insert into public.leaders (name, role, bio, sort_order)
select * from (values
  ('[Placeholder] Leader Name', '[Placeholder] Managing Director', '[Placeholder] Short biography.', 0),
  ('[Placeholder] Leader Name', '[Placeholder] Operations Director', '[Placeholder] Short biography.', 1),
  ('[Placeholder] Leader Name', '[Placeholder] Sales Director', '[Placeholder] Short biography.', 2)
) as v(name, role, bio, sort_order)
where not exists (select 1 from public.leaders);

insert into public.testimonials (quote, author, company, sort_order)
select * from (values
  ('[Placeholder] Customer testimonial describing their experience with our services.', '[Placeholder] Customer Name', '[Placeholder] Company Name', 0),
  ('[Placeholder] Customer testimonial describing their experience with our services.', '[Placeholder] Customer Name', '[Placeholder] Company Name', 1),
  ('[Placeholder] Customer testimonial describing their experience with our services.', '[Placeholder] Customer Name', '[Placeholder] Company Name', 2)
) as v(quote, author, company, sort_order)
where not exists (select 1 from public.testimonials);

insert into public.achievements (year, title, description, sort_order)
select * from (values
  ('[Year]', '[Placeholder] Achievement or award title', '[Placeholder] Short description of the achievement.', 0),
  ('[Year]', '[Placeholder] Achievement or award title', '[Placeholder] Short description of the achievement.', 1),
  ('[Year]', '[Placeholder] Achievement or award title', '[Placeholder] Short description of the achievement.', 2)
) as v(year, title, description, sort_order)
where not exists (select 1 from public.achievements);

insert into public.jobs (title, location, employment_type, description, requirements, sort_order)
select * from (values
  ('[Placeholder] Job Title', 'Klang, Selangor', 'Full-time',
   '[Placeholder] Short description of the role and its responsibilities.',
   E'[Placeholder] Requirement one\n[Placeholder] Requirement two\n[Placeholder] Requirement three', 0)
) as v(title, location, employment_type, description, requirements, sort_order)
where not exists (select 1 from public.jobs);

-- ============================================================================
--  BOOTSTRAP THE ROOT USER
--  1. Create your first user in: Dashboard → Authentication → Users → Add user
--     (set a password, and confirm the email).
--  2. Then run the line below with that user's email to make them root:
--
--     update public.profiles set role = 'root' where email = 'you@example.com';
-- ============================================================================
