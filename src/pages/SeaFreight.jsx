import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { CheckCircleIcon, ArrowRightIcon, PhoneIcon } from '@heroicons/react/24/outline'

const SERVICES = [
  'Door to Door Delivery',
  'LCL (Loose Container Load) Cargo to East Malaysia',
  'FCL (Full Container Load) to East Malaysia',
  'LCL & FCL Reefer to East Malaysia',
  'LCL & FCL from East to West Malaysia',
  'LCL & FCL from China to East Malaysia',
]

const FEATURES = [
  { title: 'LCL Consolidation',   desc: 'Share container space with other shippers and only pay for what you use — ideal for smaller shipments.' },
  { title: 'FCL Shipments',       desc: 'Exclusive container use for larger volumes, offering better security and faster turnaround.' },
  { title: 'Reefer (Cold Chain)', desc: 'Temperature-controlled containers for frozen, chilled, or ambient-sensitive cargo.' },
  { title: 'China Sourcing',      desc: 'Direct LCL & FCL routes from China to East Malaysia, handling all customs and documentation.' },
]

export default function SeaFreight() {
  return (
    <>
      <PageHero
        badge="Sea Freight"
        title="Sea Freight Services"
        subtitle="Reliable LCL & FCL sea freight connecting West Malaysia to Sabah, Sarawak, and beyond."
      />

      {/* Intro + services list */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Overview</span>
              <h2 className="mt-3 text-3xl font-extrabold mb-5" style={{ color: '#0B2665' }}>
                End-to-End Sea Freight Solutions
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Vision Total Logistics offers comprehensive sea freight services designed for businesses shipping between
                Peninsular Malaysia and East Malaysia (Sabah & Sarawak). Whether you need a single pallet or a full
                container, we have the right solution for you.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                Our network of consolidated routes ensures competitive rates with frequent sailings, while our experienced
                team handles all customs clearance, documentation, and transloading requirements.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-blue-600/30"
              >
                <PhoneIcon className="w-4 h-4" />
                Get a Sea Freight Quote
              </Link>
            </div>

            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="font-extrabold text-base mb-5" style={{ color: '#0B2665' }}>Services Offered</h3>
              <ul className="space-y-3">
                {SERVICES.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircleIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature breakdown */}
      <section className="bg-blue-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Service Types</span>
            <h2 className="mt-3 text-2xl font-extrabold" style={{ color: '#0B2665' }}>What We Specialise In</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-blue-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <h3 className="font-bold text-sm mb-2" style={{ color: '#0B2665' }}>{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-14"
        style={{ background: 'linear-gradient(135deg, #0B2665 0%, #061230 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-white mb-3">Ready to Ship?</h2>
          <p className="text-blue-200 text-sm mb-7">Contact us for sea freight rates and sailing schedules.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-blue-900/50">
              Contact Us <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link to="/sailing-schedule" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-full border border-white/20 transition-all">
              Sailing Schedule <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
