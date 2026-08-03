import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import {
  GlobeAltIcon,
  PaperAirplaneIcon,
  BuildingStorefrontIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline'

const SERVICES = [
  {
    icon: GlobeAltIcon,
    name: 'Sea Freight',
    href: '/services/sea-freight',
    image: '/seaFreightService.png',
    desc: 'LCL & FCL services with door-to-door delivery, reefer capability, and China-to-East Malaysia routes.',
    points: [
      'Door to Door Delivery',
      'LCL (Loose Container Load) to East Malaysia',
      'FCL (Full Container Load) to East Malaysia',
      'LCL & FCL Reefer to East Malaysia',
      'LCL & FCL from East to West Malaysia',
      'LCL & FCL from China to East Malaysia',
    ],
    badge: 'Most Popular',
    badgeColor: 'bg-blue-600',
  },
  {
    icon: PaperAirplaneIcon,
    name: 'Air Freight',
    href: '/services/air-freight',
    image: '/airFreightService.png',
    desc: 'Fast, reliable air freight solutions for urgent and time-critical shipments.',
    points: [
      'Air Freight to East Malaysia',
      'Door to Door Air Service',
      'West to East Malaysia Air Freight',
    ],
    badge: 'Express',
    badgeColor: 'bg-sky-600',
  },
  {
    icon: BuildingStorefrontIcon,
    name: 'Warehousing',
    href: '/services/warehousing',
    image: '/warehousingService.png',
    desc: 'Professional distribution centre services with inventory and supply chain management.',
    points: [
      'Distribution Centre Operations',
      'Inventory Management',
      'Logistics Management',
      'Supply Chain Management',
    ],
    badge: 'Full-Service',
    badgeColor: 'bg-indigo-600',
  },
]

export default function Services() {
  return (
    <>
      <PageHero
        badge="What We Offer"
        title="Our Logistics Services"
        subtitle="Comprehensive, reliable, and fully insured logistics solutions tailored to your business needs."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
              Sea · Air · Warehouse
            </span>
            <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#0B2665' }}>
              Three Core Service Areas
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto text-sm md:text-base">
              With expertise built since 2017, we specialise in connecting West Malaysia to Sabah and Sarawak
              with precision and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div
                key={s.name}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
              >
                {/* Card image header */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={s.image}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-blue-950/55" />
                  <div className="absolute inset-0 p-6 flex items-start justify-between">
                    <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <s.icon className="w-7 h-7 text-white" />
                    </div>
                    <span className={`${s.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {s.badge}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-8 pb-0">
                  <h3 className="text-xl font-extrabold mb-2" style={{ color: '#0B2665' }}>{s.name}</h3>
                  <p className="text-slate-500 text-sm mb-5">{s.desc}</p>
                </div>

                {/* Service list */}
                <div className="px-8 pb-6 flex-1">
                  <ul className="space-y-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <CheckCircleIcon className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="px-8 pb-8">
                  <Link
                    to={s.href}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold text-sm transition-all duration-200"
                  >
                    Learn More <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-blue-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-4" style={{ color: '#0B2665' }}>
            Not Sure Which Service You Need?
          </h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto mb-8">
            Our team is happy to assess your requirements and recommend the most cost-effective solution.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-blue-600/30"
          >
            Speak to an Expert <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
