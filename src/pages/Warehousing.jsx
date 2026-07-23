import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import {
  CheckCircleIcon,
  ArrowRightIcon,
  PhoneIcon,
  CubeIcon,
  ClipboardDocumentListIcon,
  TruckIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline'

const SERVICES = [
  'Distribution Centre Operations',
  'Inventory Management',
  'Logistics Management',
  'Supply Chain Management',
]

const FEATURES = [
  {
    icon: CubeIcon,
    title: 'Distribution Centre',
    desc: 'Strategically located in Klang, our distribution centre provides efficient storage and dispatch for your goods.',
  },
  {
    icon: ClipboardDocumentListIcon,
    title: 'Inventory Control',
    desc: 'Real-time inventory tracking and management, ensuring accurate stock levels and reducing carrying costs.',
  },
  {
    icon: TruckIcon,
    title: 'Outbound Logistics',
    desc: 'Coordinated dispatch and delivery services to your customers or onward logistics partners.',
  },
  {
    icon: ArrowPathIcon,
    title: 'Supply Chain Management',
    desc: 'End-to-end supply chain solutions to streamline your operations from factory to final destination.',
  },
]

const WAREHOUSE_INFO = [
  { label: 'Location',        value: 'No.15, Jalan Permata 9A/KS 09, Taman Perindustrian Air Hitam, 41200 Klang, Selangor' },
  { label: 'Warehouse Hours', value: '8:30am – 5:30pm (Mon – Fri) / 8:30am – 1:00pm (Sat)' },
  { label: 'Office Hours',    value: '8:00am – 5:00pm (Monday – Friday)' },
]

export default function Warehousing() {
  return (
    <>
      <PageHero
        badge="Warehousing"
        title="Warehousing Services"
        subtitle="Professional distribution centre and supply chain management in Klang, Selangor."
      />

      {/* Intro */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Overview</span>
              <h2 className="mt-3 text-3xl font-extrabold mb-5" style={{ color: '#0B2665' }}>
                Strategic Storage & Distribution
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Vision Total Logistics Sdn Bhd operates a professional warehousing facility in Klang, Selangor — the
                logistics hub of Malaysia. Our distribution centre is strategically positioned to serve businesses
                requiring efficient storage, inventory management, and outbound distribution.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                Established in 2023, our warehousing arm was built to complement our sea and air freight services,
                providing a seamless one-stop logistics solution for businesses operating across East and West Malaysia.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-blue-600/30"
              >
                <PhoneIcon className="w-4 h-4" />
                Enquire About Warehousing
              </Link>
            </div>

            <div className="space-y-4">
              {/* Services list */}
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

              {/* Warehouse info */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="font-bold text-sm mb-4" style={{ color: '#0B2665' }}>Warehouse Information</h3>
                <dl className="space-y-3">
                  {WAREHOUSE_INFO.map((i) => (
                    <div key={i.label}>
                      <dt className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{i.label}</dt>
                      <dd className="text-sm text-slate-700 mt-0.5">{i.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="bg-blue-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Our Capabilities</span>
            <h2 className="mt-3 text-2xl font-extrabold" style={{ color: '#0B2665' }}>
              What We Provide
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-7 border border-blue-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <f.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-sm mb-2" style={{ color: '#0B2665' }}>{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14" style={{ background: 'linear-gradient(135deg, #0B2665 0%, #061230 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-white mb-3">Need Warehousing Space?</h2>
          <p className="text-blue-200 text-sm mb-7">Speak to our operations team for availability and rates.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-blue-900/50">
            Contact Us <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
