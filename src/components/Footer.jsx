import { Link } from 'react-router-dom'
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline'
import { useContact } from '../hooks/useContent'
import { EXTRA_SERVICES } from '../content/services'

const NAV = {
  company: [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Notices Board', href: '/notices' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact Us', href: '/contact' },
  ],
  services: [
    { name: 'Sea Freight', href: '/services/sea-freight' },
    { name: 'Air Freight', href: '/services/air-freight' },
    { name: 'Warehousing', href: '/services/warehousing' },
    ...EXTRA_SERVICES.map((s) => ({ name: s.name, href: `/services/${s.slug}` })),
    { name: 'All Services', href: '/services' },
  ],
  resources: [
    { name: 'Sailing Schedule', href: '/sailing-schedule' },
    { name: 'Lead Time to East MY', href: '/lead-time' },
  ],
}

export default function Footer() {
  const { contact } = useContact()

  return (
    <footer style={{ backgroundColor: '#0c0a09' }}>
      {/* ── CTA strip ── */}
      <div className="border-b border-white/10" style={{ backgroundColor: '#1c1917' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white font-bold text-lg">Have a Shipment to Move?</h3>
            <p className="text-stone-300 text-sm mt-1">Get in touch with our logistics experts today.</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white hover:bg-stone-200 text-stone-900 font-semibold px-6 py-3 rounded-full transition-colors shadow-lg shadow-black/30 whitespace-nowrap"
          >
            <PhoneIcon className="w-4 h-4" />
            Contact Us Now
          </Link>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <img
                src="/logo.png"
                alt="Vision Total Logistics"
                className="h-10 w-auto object-contain"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
              <div className="leading-tight">
                <p className="text-white font-extrabold text-sm tracking-wide">VISION TOTAL</p>
                <p className="text-stone-400 text-[10px] font-semibold tracking-[0.22em] uppercase">Logistics</p>
              </div>
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed mb-5">
              Your reliable total logistics solution provider, connecting West Malaysia to East Malaysia since 2017.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href={`https://wasap.my/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-600 flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5">
              {NAV.company.map(item => (
                <li key={item.name}>
                  <Link to={item.href} className="text-stone-400 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Resources */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2.5 mb-6">
              {NAV.services.map(item => (
                <li key={item.name}>
                  <Link to={item.href} className="text-stone-400 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {NAV.resources.map(item => (
                <li key={item.name}>
                  <Link to={item.href} className="text-stone-400 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPinIcon className="w-4 h-4 text-stone-500 flex-shrink-0 mt-0.5" />
                <span className="text-stone-400 text-sm leading-relaxed whitespace-pre-line">
                  {contact.address}
                </span>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="w-4 h-4 text-stone-500 flex-shrink-0 mt-0.5" />
                <a href={`tel:${contact.phoneHref}`} className="text-stone-400 hover:text-white text-sm transition-colors">
                  {contact.phone}{contact.phoneLabel ? ` (${contact.phoneLabel})` : ''}
                </a>
              </li>
              <li className="flex gap-3">
                <EnvelopeIcon className="w-4 h-4 text-stone-500 flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-stone-400 hover:text-white text-sm transition-colors break-all"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-500 text-sm">
            © {new Date().getFullYear()} Vision Total Logistics Sdn Bhd. All rights reserved.
          </p>
          <p className="text-stone-600 text-xs">
            Reg. No. (Malaysia) · 41200 Klang, Selangor
          </p>
        </div>
      </div>
    </footer>
  )
}
