import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'
import { useSchedules } from '../hooks/useContent'
import {
  DocumentArrowDownIcon,
  ArrowRightIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline'

export default function SailingSchedule() {
  const { schedules: SCHEDULES } = useSchedules()

  return (
    <>
      <PageHero
        badge="Resources"
        title="Sailing Schedule"
        subtitle="Download the latest sailing schedules for sea freight services from West to East Malaysia."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Notice banner */}
          <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-12">
            <InformationCircleIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-slate-600">
              <span className="font-semibold text-slate-800">Note: </span>
              Schedules are updated regularly. Contact our operations team if you need the most up-to-date information
              or a custom schedule not listed below.{' '}
              <Link to="/contact" className="text-blue-600 hover:underline font-medium">Contact us →</Link>
            </div>
          </div>

          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Download Schedules</span>
            <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#0B2665' }}>
              Available Schedule Types
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {SCHEDULES.map((s) => (
              <div
                key={s.id ?? s.title}
                className="bg-white border border-slate-100 rounded-2xl p-7 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-xl flex items-center justify-center transition-colors duration-300">
                    <DocumentArrowDownIcon className="w-6 h-6 text-blue-700 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${s.tagColor}`}>{s.tag}</span>
                </div>
                <h3 className="font-extrabold text-base mb-2" style={{ color: '#0B2665' }}>{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">{s.desc}</p>
                <a
                  href={s.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold text-sm transition-all duration-200"
                >
                  <DocumentArrowDownIcon className="w-4 h-4" />
                  Download Schedule
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-50 py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold mb-3" style={{ color: '#0B2665' }}>
            Need a Custom Booking?
          </h2>
          <p className="text-slate-500 text-sm mb-7">
            Reach out to our team for space availability and booking confirmation.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-blue-600/30"
          >
            Contact Us <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
