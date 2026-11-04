import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline'
import { EXTRA_SERVICES } from '../content/services'

const SERVICES = [
  { name: 'Sea Freight', href: '/services/sea-freight' },
  { name: 'Air Freight', href: '/services/air-freight' },
  { name: 'Warehousing', href: '/services/warehousing' },
  ...EXTRA_SERVICES.map((s) => ({ name: s.name, href: `/services/${s.slug}` })),
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef(null)

  const openServices = () => {
    clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const closeServices = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120)
  }
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [location.pathname])

  const linkCls = ({ isActive }) =>
    `text-sm font-medium px-3 py-2 rounded-lg transition-colors duration-200 ${isActive
      ? 'text-blue-300 bg-white/10'
      : 'text-white/80 hover:text-white hover:bg-white/10'
    }`

  const mobileLinkCls = ({ isActive }) =>
    `block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-white/75 hover:text-white hover:bg-white/10'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${scrolled ? 'shadow-2xl' : ''}`}
      style={{ backgroundColor: '#0B2665' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <div
              role="img"
              aria-label="Vision Total Logistics"
              className="logo-badge h-10 w-[170px] flex-shrink-0"
            />
            <div className="leading-tight hidden sm:block">
              <p className="text-white font-extrabold text-sm tracking-wide">TOTAL</p>
              <p className="text-blue-300 text-[10px] font-semibold tracking-[0.22em] uppercase">Logistics</p>
            </div>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden xl:flex items-center gap-0.5">
            <NavLink to="/" end className={linkCls}>Home</NavLink>
            <NavLink to="/about" className={linkCls}>About Us</NavLink>

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={openServices}
              onMouseLeave={closeServices}
            >
              <button
                className="flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-200"
              >
                Services
                <ChevronDownIcon
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? '-rotate-180' : ''}`}
                />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 w-60 z-50 pt-2">
                  <div className="bg-white rounded-xl shadow-2xl border border-slate-100 py-2 animate-fade-up">
                    <Link
                      to="/services"
                      className="block px-4 py-2.5 text-sm font-semibold text-slate-500 hover:bg-blue-50 hover:text-blue-700 border-b border-slate-100"
                    >
                      All Services →
                    </Link>
                    {SERVICES.map((s) => (
                      <Link
                        key={s.href}
                        to={s.href}
                        className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/sailing-schedule" className={linkCls}>Sailing Schedule</NavLink>
            <NavLink to="/lead-time" className={linkCls}>Lead Time</NavLink>
            <NavLink to="/notices" className={linkCls}>Notices</NavLink>
            <NavLink to="/careers" className={linkCls}>Careers</NavLink>

            <Link
              to="/contact"
              className="ml-2 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 shadow-lg shadow-blue-900/40"
            >
              <PhoneIcon className="w-4 h-4" />
              Contact Us
            </Link>
          </nav>

          {/* ── Mobile hamburger ── */}
          <button
            className="xl:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-white/10" style={{ backgroundColor: '#061230' }}>
          <div className="px-4 py-4 space-y-1">
            {[
              { to: '/', label: 'Home', end: true },
              { to: '/about', label: 'About Us' },
              { to: '/sailing-schedule', label: 'Sailing Schedule' },
              { to: '/lead-time', label: 'Lead Time' },
              { to: '/notices', label: 'Notices' },
              { to: '/careers', label: 'Careers' },
            ].map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={mobileLinkCls}>
                {label}
              </NavLink>
            ))}

            {/* Services group */}
            <div>
              <button
                onClick={() => setServicesOpen(v => !v)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              >
                Services
                <ChevronDownIcon className={`w-4 h-4 transition-transform ${servicesOpen ? '-rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="ml-4 mt-1 space-y-0.5">
                  <Link to="/services" className="block px-4 py-2 text-sm text-blue-300 hover:text-white">All Services</Link>
                  {SERVICES.map(s => (
                    <Link key={s.href} to={s.href} className="block px-4 py-2 text-sm text-white/60 hover:text-white">{s.name}</Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className="block mt-2 bg-blue-600 hover:bg-blue-500 text-white text-center px-4 py-3 rounded-xl text-sm font-semibold transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
