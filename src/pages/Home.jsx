import { Link } from 'react-router-dom'
import {
  GlobeAltIcon,
  BuildingStorefrontIcon,
  PaperAirplaneIcon,
  ShieldCheckIcon,
  ClockIcon,
  UserGroupIcon,
  MapPinIcon,
  ArrowRightIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline'

/* ── Indigo Cascade logo (matches /mockups Design D) ── */
function AtomIcon({ height = '5.25rem', color = '#7ABDE0' }) {
  return (
    <svg
      viewBox="0 0 56 56"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', height, width: height, flexShrink: 0 }}
    >
      <ellipse cx="28" cy="28" rx="22" ry="13" fill="none" stroke={color} strokeWidth="3" />
      <ellipse cx="28" cy="28" rx="22" ry="13" fill="none" stroke={color} strokeWidth="3"
        transform="rotate(60 28 28)" />
      <ellipse cx="28" cy="28" rx="22" ry="13" fill="none" stroke={color} strokeWidth="3"
        transform="rotate(-60 28 28)" />
      <circle cx="28" cy="28" r="8" fill={color} />
      <circle cx="28" cy="28" r="5" fill="rgba(0,0,0,0.55)" />
      <circle cx="28" cy="28" r="3" fill={color} opacity="0.9" />
    </svg>
  )
}

function HeroLogo() {
  const fontSize = '5rem'
  const atomH = `${parseFloat(fontSize) * 1.05}rem`
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0px',
      fontFamily: '"Impact", "Anton", "Franklin Gothic Heavy", "Arial Black", sans-serif',
      fontSize,
      fontWeight: 400,
      color: '#FFFFFF',
      letterSpacing: '0.03em',
      lineHeight: 1,
      userSelect: 'none',
      textTransform: 'uppercase',
    }}>
      <span>VISI</span>
      <AtomIcon height={atomH} color="#7ABDE0" />
      <span>N</span>
    </div>
  )
}

const STATS = [
  { value: '2017', label: 'Established', sub: 'Klang, Selangor' },
  { value: '3+', label: 'Core Services', sub: 'Sea · Air · Warehouse' },
  { value: 'East MY', label: 'Specialists', sub: 'Sabah & Sarawak' },
  { value: '6 Days', label: 'Operational', sub: 'Mon – Sat' },
]

const FEATURES = [
  { icon: ShieldCheckIcon, title: 'Reliable & Insured', desc: 'Fully insured logistics operations with comprehensive cargo coverage for total peace of mind.' },
  { icon: ClockIcon, title: 'Fast Turnaround', desc: 'Express handling with direct connections to East Malaysia for swift, on-time deliveries.' },
  { icon: MapPinIcon, title: 'East Malaysia Specialists', desc: 'Deep expertise in Sabah & Sarawak routes, backed by trusted local agent partnerships.' },
  { icon: UserGroupIcon, title: 'Dedicated Support Team', desc: 'Our certified experts manage all documentation, customs clearance, and coordination on your behalf.' },
]

const SERVICES = [
  {
    icon: GlobeAltIcon,
    name: 'Sea Freight',
    desc: 'LCL & FCL services including door-to-door delivery, reefer cargo, and China-to-East Malaysia routes.',
    href: '/services/sea-freight',
    image: '/seaFreightService.png',
  },
  {
    icon: PaperAirplaneIcon,
    name: 'Air Freight',
    desc: 'Fast, reliable air freight for time-sensitive shipments across West and East Malaysia.',
    href: '/services/air-freight',
    image: '/airFreightService.png',
  },
  {
    icon: BuildingStorefrontIcon,
    name: 'Warehousing',
    desc: 'Professional distribution centre with full inventory management and supply chain solutions.',
    href: '/services/warehousing',
    image: '/warehousingService.png',
  },
]

export default function Home() {
  return (
    <>
      {/* ─────────────────────────── HERO ─────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        style={{ background: '#061230' }}
      >
        {/* Video background */}
        <video
          src="/heroBackground.mp4"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* dark overlay */}
        <div className="absolute inset-0" style={{ background: 'rgba(6,18,48,0.60)' }} />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 text-center animate-fade-up">
          <span className="inline-flex items-center bg-blue-600/20 text-blue-300 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border border-blue-500/30 mb-6">
            Est. 2017 · Klang, Selangor, Malaysia
          </span>
          {/* Indigo Cascade logo badge */}
          <div className="flex justify-center mt-4 mb-2">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #1e1b4b 0% 25%, #312e81 25% 50%, #3730a3 50% 75%, #4338ca 75% 100%)' }}
            >
              <div style={{ padding: '2rem 3rem' }}>
                <HeroLogo />
              </div>
            </div>
          </div>
          <p className="mt-6 text-blue-100/75 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Connecting West Malaysia to East Malaysia with reliable sea freight, air freight, and warehousing solutions. Fully insured. Expert handling. One-stop service.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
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
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/eastMalaysiaShipping.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 30%' }}
          />
          <div className="absolute inset-0 bg-blue-950/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-blue-300 font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold leading-tight text-white">
              What You Can Expect<br className="hidden sm:block" /> From Us
            </h2>
            <p className="mt-4 text-blue-100/70 max-w-xl mx-auto text-sm md:text-base">
              We understand the complexities of modern logistics. Here is what sets us apart from the rest.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-7 border border-white/20 hover:bg-white/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-blue-500/30 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <f.icon className="w-6 h-6 text-blue-200 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-base mb-2 text-white">{f.title}</h3>
                <p className="text-blue-100/70 text-sm leading-relaxed">{f.desc}</p>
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
                className="group relative block rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 min-h-[320px]"
              >
                {/* Background image */}
                <img
                  src={s.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-blue-950/60" />
                {/* Content */}
                <div className="relative z-10 p-8 flex flex-col h-full">
                  <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <s.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{s.name}</h3>
                  <p className="text-blue-100/80 text-sm leading-relaxed mb-5">{s.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-blue-200 text-sm font-semibold group-hover:gap-3 transition-all duration-200 mt-auto">
                    Learn More <ArrowRightIcon className="w-4 h-4" />
                  </span>
                </div>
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
