/*
 * Built-in fallback content.
 *
 * These values are used to render the public site when Supabase is not yet
 * configured, or before the database tables have been seeded. They also match
 * the seed data inserted by `supabase/schema.sql`, so the site looks identical
 * whether the content comes from the database or from here.
 *
 * Field names here are camelCase (used by the React components). The data
 * hooks map Supabase snake_case columns onto these same shapes.
 */

export const DEFAULT_NOTICES = [
  {
    id: 'seed-1',
    date: '2025-07-01',
    category: 'Operations',
    categoryColor: 'bg-blue-100 text-blue-700',
    title: 'Updated Sailing Schedule — Q3 2025',
    body: 'Our Q3 2025 sailing schedules have been updated. Please download the latest schedules from the Sailing Schedule page. Bookings for July–September are now open. Contact our operations team for space allocation.',
    urgent: false,
  },
  {
    id: 'seed-2',
    date: '2025-06-15',
    category: 'Rates',
    categoryColor: 'bg-indigo-100 text-indigo-700',
    title: 'Fuel Surcharge Adjustment — Effective 1 July 2025',
    body: 'Please be advised that a fuel surcharge adjustment will take effect from 1 July 2025. This applies to all sea freight LCL and FCL shipments. Our sales team will reach out to affected customers with revised rates.',
    urgent: false,
  },
  {
    id: 'seed-3',
    date: '2025-04-20',
    category: 'Holiday Notice',
    categoryColor: 'bg-amber-100 text-amber-700',
    title: 'Hari Raya Aidilfitri — Office Closure',
    body: 'Our office and warehouse will be closed from 30 March to 5 April 2025 for Hari Raya Aidilfitri. We will resume normal operations on 6 April 2025. Cargo cut-offs may be adjusted — please check with our team in advance.',
    urgent: false,
  },
  {
    id: 'seed-4',
    date: '2025-01-10',
    category: 'Alert',
    categoryColor: 'bg-red-100 text-red-700',
    title: 'Port Congestion Advisory — Kota Kinabalu',
    body: 'Due to increased cargo volumes at Kota Kinabalu port, there may be delays of 1–2 additional days for Sabah-bound shipments. We are monitoring the situation closely and will update affected customers directly.',
    urgent: true,
  },
]

export const DEFAULT_SCHEDULES = [
  {
    id: 'seed-1',
    title: 'Dry / Ambient Schedule',
    desc: 'LCL dry cargo consolidation sailing schedule — week-by-week departure dates from Port Klang to East Malaysia.',
    images: ['/schedules/dry-ambient.svg', '/schedules/dry-ambient-2.svg'],
    file: '/schedules/dry-ambient.svg',
    tag: 'LCL',
    tagColor: 'bg-blue-100 text-blue-700',
  },
  {
    id: 'seed-2',
    title: 'Frozen & Chill Schedule',
    desc: 'LCL reefer (frozen & chilled) consolidation sailing schedule for temperature-sensitive cargo.',
    images: ['/schedules/frozen-chill.svg', '/schedules/frozen-chill-2.svg'],
    file: '/schedules/frozen-chill.svg',
    tag: 'Reefer',
    tagColor: 'bg-sky-100 text-sky-700',
  },
  {
    id: 'seed-3',
    title: 'FCL Dry / Ambient Schedule',
    desc: 'Full container load (FCL) dry cargo sailing schedule for direct Port Klang to Sabah & Sarawak services.',
    images: ['/schedules/fcl-dry-ambient.svg', '/schedules/fcl-dry-ambient-2.svg'],
    file: '/schedules/fcl-dry-ambient.svg',
    tag: 'FCL',
    tagColor: 'bg-indigo-100 text-indigo-700',
  },
  {
    id: 'seed-4',
    title: 'FCL Frozen & Chill Schedule',
    desc: 'Full container load reefer (frozen & chilled) sailing schedule for direct FCL shipments to East Malaysia.',
    images: ['/schedules/fcl-reefer-chill.svg', '/schedules/fcl-reefer-chill-2.svg'],
    file: '/schedules/fcl-reefer-chill.svg',
    tag: 'FCL Reefer',
    tagColor: 'bg-teal-100 text-teal-700',
  },
]

export const DEFAULT_CONTACT = {
  address: 'No. 15, Jalan Permata 9A/KS 09,\nTaman Perindustrian Air Hitam,\n41200 Klang, Selangor',
  phone: '011-3145 3943',
  phoneLabel: 'Jenny – Operations',
  phoneHref: '+60113145394',
  email: 'operation@visiontotallogistics.com.my',
  whatsappNumber: '601131453943',
  officeHours: 'Mon – Fri: 8:00am – 5:00pm',
  warehouseHours: 'Mon – Fri: 8:30am – 5:30pm\nSaturday: 8:30am – 1:00pm',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100077742033355',
}

// Contact directory — departments + people. Drives the /contact team grid and
// the floating WhatsApp button (single source of truth). `wa` = WhatsApp number
// (digits only) or null when the person has no WhatsApp.
export const DEFAULT_DIRECTORY = [
  {
    id: 'seed-cs',
    dept: 'Customer Service',
    greeting: 'Hi! I need assistance with my shipment.',
    people: [
      { id: 'seed-cs-1', name: 'Selly', phone: '011-3145 3943', email: 'operation1@visiontotallogistics.com.my', wa: '60113145394' },
      { id: 'seed-cs-2', name: 'Fia', phone: '012-3235 199', email: 'operation2@visiontotallogistics.com.my', wa: '60123235199' },
    ],
  },
  {
    id: 'seed-swk',
    dept: 'Shipment Status — Sarawak',
    greeting: 'Hi! I have an enquiry about my Sarawak shipment status.',
    people: [
      { id: 'seed-swk-1', name: 'Hidayah', phone: '010-2553 493', email: 'operation3@visiontotallogistics.com.my', wa: '60102553493' },
    ],
  },
  {
    id: 'seed-sbh',
    dept: 'Shipment Status — Sabah',
    greeting: 'Hi! I have an enquiry about my Sabah shipment status.',
    people: [
      { id: 'seed-sbh-1', name: 'Imma', phone: '', email: 'operation2@visiontotallogistics.com.my', wa: null },
    ],
  },
  {
    id: 'seed-ops',
    dept: 'Operations & Warehousing',
    greeting: 'Hi! I have an operations or warehousing enquiry.',
    people: [
      { id: 'seed-ops-1', name: 'Jenny', phone: '011-3145 3943', email: 'operation@visiontotallogistics.com.my', wa: '60113145394' },
    ],
  },
  {
    id: 'seed-sales',
    dept: 'Sales Department',
    greeting: "Hi! I'm interested in your logistics services.",
    people: [
      { id: 'seed-sales-1', name: 'CK Tan', phone: '017-8782 199', email: 'ck@visioninternational.com.my', wa: '60178782199' },
      { id: 'seed-sales-2', name: 'Jolene', phone: '016-4357 627', email: 'jolenesys@visioninternational.com.my', wa: '60164357627' },
      { id: 'seed-sales-3', name: 'Billy Yap', phone: '010-8204 943', email: 'sales@visiontotallogistics.com.my', wa: '60108204943' },
    ],
  },
]

// Colour presets shared by the admin editors (Tailwind badge classes).
export const BADGE_COLORS = [
  { label: 'Blue', value: 'bg-blue-100 text-blue-700' },
  { label: 'Indigo', value: 'bg-indigo-100 text-indigo-700' },
  { label: 'Sky', value: 'bg-sky-100 text-sky-700' },
  { label: 'Teal', value: 'bg-teal-100 text-teal-700' },
  { label: 'Amber', value: 'bg-amber-100 text-amber-700' },
  { label: 'Red', value: 'bg-red-100 text-red-700' },
  { label: 'Green', value: 'bg-green-100 text-green-700' },
]
