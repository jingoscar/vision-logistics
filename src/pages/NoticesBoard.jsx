import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { ArrowRightIcon, MegaphoneIcon, CalendarDaysIcon } from '@heroicons/react/24/outline'

/* ── Static notice data — update these as needed ── */
const NOTICES = [
  {
    id: 1,
    date: '2025-07-01',
    category: 'Operations',
    categoryColor: 'bg-blue-100 text-blue-700',
    title: 'Updated Sailing Schedule — Q3 2025',
    body: 'Our Q3 2025 sailing schedules have been updated. Please download the latest schedules from the Sailing Schedule page. Bookings for July–September are now open. Contact our operations team for space allocation.',
    urgent: false,
  },
  {
    id: 2,
    date: '2025-06-15',
    category: 'Rates',
    categoryColor: 'bg-indigo-100 text-indigo-700',
    title: 'Fuel Surcharge Adjustment — Effective 1 July 2025',
    body: 'Please be advised that a fuel surcharge adjustment will take effect from 1 July 2025. This applies to all sea freight LCL and FCL shipments. Our sales team will reach out to affected customers with revised rates.',
    urgent: false,
  },
  {
    id: 3,
    date: '2025-04-20',
    category: 'Holiday Notice',
    categoryColor: 'bg-amber-100 text-amber-700',
    title: 'Hari Raya Aidilfitri — Office Closure',
    body: 'Our office and warehouse will be closed from 30 March to 5 April 2025 for Hari Raya Aidilfitri. We will resume normal operations on 6 April 2025. Cargo cut-offs may be adjusted — please check with our team in advance.',
    urgent: false,
  },
  {
    id: 4,
    date: '2025-01-10',
    category: 'Alert',
    categoryColor: 'bg-red-100 text-red-700',
    title: 'Port Congestion Advisory — Kota Kinabalu',
    body: 'Due to increased cargo volumes at Kota Kinabalu port, there may be delays of 1–2 additional days for Sabah-bound shipments. We are monitoring the situation closely and will update affected customers directly.',
    urgent: true,
  },
]

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function NoticesBoard() {
  return (
    <>
      <PageHero
        badge="Updates"
        title="Notices Board"
        subtitle="Important announcements, rate updates, and operational notices from Vision Total Logistics."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3 mb-10">
            <MegaphoneIcon className="w-6 h-6 text-blue-600 flex-shrink-0" />
            <h2 className="text-xl font-extrabold" style={{ color: '#0B2665' }}>
              Latest Notices &amp; Announcements
            </h2>
          </div>

          <div className="space-y-6">
            {NOTICES.map((n) => (
              <article
                key={n.id}
                className={`relative bg-white rounded-2xl border p-7 hover:shadow-xl transition-shadow duration-300 ${
                  n.urgent ? 'border-red-200 bg-red-50/30' : 'border-slate-100'
                }`}
              >
                {n.urgent && (
                  <span className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                    Important
                  </span>
                )}
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${n.categoryColor}`}>
                    {n.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400">
                    <CalendarDaysIcon className="w-3.5 h-3.5" />
                    {formatDate(n.date)}
                  </span>
                </div>
                <h3 className="font-extrabold text-base mb-2" style={{ color: '#0B2665' }}>{n.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{n.body}</p>
              </article>
            ))}
          </div>

          {/* Empty state placeholder (uncomment if no notices) */}
          {NOTICES.length === 0 && (
            <div className="text-center py-20 text-slate-400">
              <MegaphoneIcon className="w-12 h-12 mx-auto mb-4 opacity-40" />
              <p>No notices at this time. Check back soon.</p>
            </div>
          )}

          {/* Contact for more info */}
          <div className="mt-12 bg-blue-50 border border-blue-100 rounded-2xl p-7 text-center">
            <p className="text-slate-600 text-sm mb-4">
              Have a question about any of the above notices? Our team is happy to clarify.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all shadow-lg shadow-blue-600/30"
            >
              Contact Us <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
