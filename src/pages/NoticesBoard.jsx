import { Link } from 'react-router-dom'
import { useState } from 'react'
import PageHero from '../components/PageHero'
import FilterTabs from '../components/FilterTabs'
import { useNotices } from '../hooks/useContent'
import { ArrowRightIcon, MegaphoneIcon, CalendarDaysIcon } from '@heroicons/react/24/outline'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function NoticesBoard() {
  const { notices: NOTICES } = useNotices()
  const [filter, setFilter] = useState('All')
  const categories = [...new Set(NOTICES.map((n) => n.category).filter(Boolean))]
  const visible = filter === 'All' ? NOTICES : NOTICES.filter((n) => n.category === filter)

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
            <MegaphoneIcon className="w-6 h-6 text-stone-700 flex-shrink-0" />
            <h2 className="text-xl font-extrabold" style={{ color: '#1c1917' }}>
              Latest Notices &amp; Announcements
            </h2>
          </div>

          {categories.length > 1 && (
            <FilterTabs options={['All', ...categories]} value={filter} onChange={setFilter} />
          )}

          <div className="space-y-6">
            {visible.map((n) => (
              <article
                key={n.id}
                className={`relative bg-white rounded-2xl border p-7 hover:shadow-xl transition-shadow duration-300 ${n.urgent ? 'border-red-200 bg-red-50/30' : 'border-stone-100'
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
                  <span className="flex items-center gap-1.5 text-xs text-stone-400">
                    <CalendarDaysIcon className="w-3.5 h-3.5" />
                    {formatDate(n.date)}
                  </span>
                </div>
                <h3 className="font-extrabold text-base mb-2" style={{ color: '#1c1917' }}>{n.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{n.body}</p>
              </article>
            ))}
          </div>

          {/* Empty state placeholder (uncomment if no notices) */}
          {NOTICES.length === 0 && (
            <div className="text-center py-20 text-stone-400">
              <MegaphoneIcon className="w-12 h-12 mx-auto mb-4 opacity-40" />
              <p>No notices at this time. Check back soon.</p>
            </div>
          )}

          {/* Contact for more info */}
          <div className="mt-12 bg-stone-100 border border-stone-200 rounded-2xl p-7 text-center">
            <p className="text-stone-600 text-sm mb-4">
              Have a question about any of the above notices? Our team is happy to clarify.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all shadow-lg shadow-stone-900/20"
            >
              Contact Us <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
