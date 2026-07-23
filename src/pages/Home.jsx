import { Link } from 'react-router-dom'
import {
  GlobeAltIcon,
  TruckIcon,
  BuildingStorefrontIcon,
  PaperAirplaneIcon,
  ShieldCheckIcon,
  ClockIcon,
  UserGroupIcon,
  MapPinIcon,
  ArrowRightIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline'

const BG_PATTERN = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`

const STATS = [
  { value: '2017',      label: 'Established',   sub: 'Klang, Selangor' },
  { value: '3+',        label: 'Core Services',  sub: 'Sea · Air · Warehouse' },
  { value: 'East MY',   label: 'Specialists',    sub: 'Sabah & Sarawak' },
  { value: '6 Days',    label: 'Operational',    sub: 'Mon – Sat' },
]

const FEATURES = [
  { icon: ShieldCheckIcon, title: 'Reliable & Insured',           desc: 'Fully insured logistics operations with comprehensive cargo coverage for total peace of mind.' },
  { icon: ClockIcon,        title: 'Fast Turnaround',              desc: 'Express handling with direct connections to East Malaysia for swift, on-time deliveries.' },
  { icon: MapPinIcon,       title: 'East Malaysia Specialists',    desc: 'Deep expertise in Sabah & Sarawak routes, backed by trusted local agent partnerships.' },
  { icon: UserGroupIcon,    title: 'Dedicated Support Team',       desc: 'Our certified experts manage all documentation, customs clearance, and coordination on your behalf.' },
]

const SERVICES = [
  {
    icon: GlobeAltIcon,
    name: 'Sea Freight',
    desc: 'LCL & FCL services including door-to-door delivery, reefer cargo, and China-to-East Malaysia routes.',
    href: '/services/sea-freight',
    iconBg: 'bg-blue-100',
  },
  {
    icon: PaperAirplaneIcon,
    name: 'Air Freight',
    desc: 'Fast, reliable air freight for time-sensitive shipments across West and East Malaysia.',
    href: '/services/air-freight',
    iconBg: 'bg-sky-100',
  },
  {
    icon: BuildingStorefrontIcon,
    name: 'Warehousing',
    desc: 'Professional distribution centre with full inventory management and supply chain solutions.',
    href: '/services/warehousing',
    iconBg: 'bg-indigo-100',
  },
]

const FLOAT_ICONS = [
  { Icon: PaperAirplaneIcon, pos: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
  { Icon: TruckIcon,         pos: 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2' },
  { Icon: BuildingStorefrontIcon, pos: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
  { Icon: ShieldCheckIcon,   pos: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2' },
]

export default function Home() {
  return (
    <>
      {/* ─────────────────────────── HERO ─────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden pt-16"
        style={{ background: 'linear-gradient(135deg, #0B2665 0%, #0e2d75 50%, #061230 100%)' }}
      >
        {/* pattern overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: BG_PATTERN }} />
        {/* glow blobs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: '#2563EB' }} />
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-5"  style={{ background: '#60A5FA' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left — text */}
            <div className="animate-fade-up">
              <span className="inline-flex items-center bg-blue-600/20 text-blue-300 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border border-blue-500/30 mb-6">
                Est. 2017 · Klang, Selangor, Malaysia
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
                Your Total<br />
                <span style={{ color: '#60A5FA' }}>Logistics</span><br />
                Solution Provider
              </h1>
              <p className="mt-6 text-blue-100/70 text-base sm:text-lg max-w-lg leading-relaxed">
                Connecting West Malaysia to East Malaysia with reliable sea freight, air freight, and warehousing solutions. Fully insured. Expert handling. One-stop service.
              </p>
              <div className="flex flex-wrap gap-4 mt-10">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 shadow-xl shadow-blue-900/50 hover:-translate-y-0.5"
                >
                  Explore Services
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-full border border-white/20 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <PhoneIcon className="w-4 h-4" />
                  Get a Quote
                </Link>
              </div>
            </div>

            {/* Right — decorative orbital */}
            <div className="hidden lg:flex items-center justify-center animate-fade-up-d2">
              <div className="relative w-80 h-80">
                <div
                  className="absolute inset-0 rounded-full border border-blue-400/20"
                  style={{ animation: 'spin 30s linear infinite' }}
                />
                <div className="absolute inset-6 rounded-full border border-blue-400/25" />
                <div
                  className="absolute inset-12 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(37,99,235,0.1)' }}
                >
                  <GlobeAltIcon className="w-20 h-20" style={{ color: 'rgba(147,197,253,0.55)' }} />
                </div>
                {FLOAT_ICONS.map(({ Icon, pos }, i) => (
                  <div
                    key={i}
                    className={`absolute ${pos} w-14 h-14 rounded-full flex items-center justify-center border border-blue-400/30`}
                    style={{ background: 'rgba(37,99,235,0.2)', backdropFilter: 'blur(4px)' }}
                  >
                    <Icon className="w-6 h-6 text-blue-300" />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* wave to white */}
        <div className="absolute bottom-0 left-0 right-0 leading-none">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-14">
            <path d="M0,60 L0,30 C360,0 720,60 1080,30 L1440,0 L1440,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ─────────────────────── STATS BAR ─────────────────────── */}
      <section className="bg-white pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 overflow-hidden rounded-2xl border border-slate-100 shadow-xl divide-x divide-slate-100">
            {STATS.map((s) => (
              <div key={s.label} className="p-6 md:p-8 text-center hover:bg-blue-50 transition-colors">
                <div className="text-2xl md:text-3xl font-extrabold mb-1" style={{ color: '#0B2665' }}>{s.value}</div>
                <div className="text-xs font-bold text-blue-600 uppercase tracking-wide">{s.label}</div>
                <div className="text-xs text-slate-400 mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── FEATURES ─────────────────────── */}
      <section className="bg-blue-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold leading-tight" style={{ color: '#0B2665' }}>
              What You Can Expect<br className="hidden sm:block" /> From Us
            </h2>
            <p className="mt-4 text-slate-500 max-w-xl mx-auto text-sm md:text-base">
              We understand the complexities of modern logistics. Here is what sets us apart from the rest.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-7 shadow-sm border border-blue-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <f.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: '#0B2665' }}>{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── SERVICES ─────────────────────── */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold" style={{ color: '#0B2665' }}>Our Logistics Services</h2>
              <p className="mt-3 text-slate-500 max-w-lg text-sm md:text-base">
                Comprehensive solutions tailored to your cargo needs, wherever your destination.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              View All Services <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <Link
                key={s.name}
                to={s.href}
                className="group block bg-white border border-slate-100 rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-2 hover:border-blue-200 transition-all duration-300"
              >
                <div className={`w-14 h-14 ${s.iconBg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <s.icon className="w-7 h-7 text-blue-700" />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#0B2665' }}>{s.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{s.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-blue-600 text-sm font-semibold group-hover:gap-3 transition-all duration-200">
                  Learn More <ArrowRightIcon className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── CTA BANNER ─────────────────────── */}
      <section
        className="py-20 md:py-28"
        style={{ background: 'linear-gradient(135deg, #0B2665 0%, #061230 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Ship with Confidence?
          </h2>
          <p className="text-blue-200 text-sm md:text-base max-w-xl mx-auto mb-10">
            Reach out to our team and let us craft the right logistics solution for your business needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-xl shadow-blue-900/50 hover:-translate-y-0.5"
            >
              <PhoneIcon className="w-5 h-5" />
              Contact Us Today
            </Link>
            <Link
              to="/sailing-schedule"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              View Sailing Schedule <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
