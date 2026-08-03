import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import {
  BuildingOffice2Icon,
  CalendarDaysIcon,
  GlobeAltIcon,
  UserGroupIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline'

const MILESTONES = [
  {
    year: '2017',
    title: 'Vision International Freight Founded',
    desc: 'Established in Klang, Selangor, specialising in air freight, sea freight, inbound & outbound logistics, transloading, and warehousing services.',
  },
  {
    year: '2023',
    title: 'Vision Total Logistics Sdn Bhd Incorporated',
    desc: 'Expanded into dedicated warehousing and East Malaysia consolidation services. Established trusted partnerships with local agents in Sabah and Sarawak.',
  },
  {
    year: '2025',
    title: 'Vision Cold Chain & Vision Integrated Launched',
    desc: 'Expanded the group with two new ventures — Vision Cold Chain, offering LCL cold chain services to East Malaysia, and Vision Integrated, providing comprehensive transportation solutions across Malaysia.',
  },
  {
    year: 'Today',
    title: 'Growing Across Malaysia',
    desc: 'Providing one-stop logistics solutions with expert handling, full customs clearance, and door-to-door delivery across Peninsular and East Malaysia.',
  },
]

const VALUES = [
  { icon: UserGroupIcon,        title: 'Client First',      desc: 'Every decision we make is guided by the long-term success and satisfaction of our clients and partners.' },
  { icon: TruckIcon,            title: 'Reliability',       desc: 'Consistent, on-time deliveries backed by fully insured operations and meticulous cargo handling.' },
  { icon: GlobeAltIcon,         title: 'Full Coverage',     desc: 'Connecting West to East Malaysia with expert management of all customs documentation and duties.' },
  { icon: ShieldCheckIcon,      title: 'Professionalism',   desc: 'Our certified logistics team brings expertise and genuine dedication to every shipment we handle.' },
]

const QUICK_FACTS = [
  { icon: CalendarDaysIcon,     label: 'Established',  val: '2017' },
  { icon: GlobeAltIcon,         label: 'Coverage',     val: 'East Malaysia' },
  { icon: TruckIcon,            label: 'Services',     val: '3+ Core' },
  { icon: BuildingOffice2Icon,  label: 'Base',         val: 'Klang, Selangor' },
]

export default function AboutUs() {
  return (
    <>
      <PageHero
        badge="Our Story"
        title="About Vision Total Logistics"
        subtitle="A trusted logistics partner dedicated to connecting Malaysia's supply chains since 2017."
      />

      {/* ── Story ── */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Who We Are</span>
              <h2 className="mt-3 text-3xl font-extrabold mb-6" style={{ color: '#0B2665' }}>
                A One-Stop Logistics Solution Provider
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-sm md:text-base">
                <p>
                  Established in 2017 and headquartered in Klang, Selangor, Malaysia,{' '}
                  <strong className="text-slate-800">Vision International Freight</strong> has built a strong reputation as a
                  reliable air freight, sea freight, transportation, inbound &amp; outbound total logistics, transloading, and
                  warehouse services provider.
                </p>
                <p>
                  We offer our customers a reliable, efficient, and fully insured logistics and transportation management
                  one-stop solution. Our logistics-certified experts efficiently manage the complexities of imported and
                  exported goods. We are dedicated to the success of our clients and partners for long-term growth potential
                  and profitability.
                </p>
                <p>
                  In May 2023, we established{' '}
                  <strong className="text-slate-800">Vision Total Logistics Sdn Bhd</strong>, expanding into warehousing and
                  East Malaysia consolidation services. We currently work with trusted local agents in Sabah and Sarawak to
                  ensure your cargo arrives safely and on time.
                </p>
                <p>
                  Whether you require road haulage, ocean freight, air freight, or warehousing solutions — we deliver the
                  freight forwarding service you need, whenever and wherever.
                </p>
              </div>
            </div>

            {/* Quick facts grid */}
            <div className="grid grid-cols-2 gap-5">
              {QUICK_FACTS.map(({ icon: Icon, label, val }) => (
                <div
                  key={label}
                  className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-blue-700" />
                  </div>
                  <div className="font-extrabold text-xl mb-1" style={{ color: '#0B2665' }}>{val}</div>
                  <div className="text-xs text-slate-500 font-semibold uppercase tracking-wide">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="bg-blue-50 py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Our Journey</span>
            <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#0B2665' }}>Company Milestones</h2>
          </div>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-blue-200" />
            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className="relative pl-16">
                  <div className="absolute left-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-blue-600/30">
                    {i === MILESTONES.length - 1 ? '★' : `'${m.year.slice(2)}`}
                  </div>
                  <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-lg transition-shadow">
                    <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">{m.year}</div>
                    <h3 className="font-bold text-base mb-2" style={{ color: '#0B2665' }}>{m.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Our Promise</span>
            <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#0B2665' }}>Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-blue-50 border border-blue-100 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <v.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: '#0B2665' }}>{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-16"
        style={{ background: 'linear-gradient(135deg, #0B2665 0%, #061230 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
            Get in Touch With Our Team
          </h2>
          <p className="text-blue-200 text-sm mb-8">
            Have a shipment requirement? Our logistics experts are ready to help.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-xl shadow-blue-900/50"
          >
            Contact Us <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
