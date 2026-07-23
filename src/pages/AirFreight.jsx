import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { CheckCircleIcon, ArrowRightIcon, PhoneIcon, ClockIcon, ShieldCheckIcon, TruckIcon } from '@heroicons/react/24/outline'

const SERVICES = [
  'Air Freight – To East Malaysia',
  'Air Freight – Door to Door Service',
  'Air Freight – West to East Malaysia',
]

const ADVANTAGES = [
  { icon: ClockIcon,      title: 'Fastest Delivery',    desc: 'Air freight delivers your cargo in 1–3 days, ideal for urgent or time-sensitive shipments.' },
  { icon: ShieldCheckIcon,title: 'Fully Insured',       desc: 'All air shipments are comprehensively insured against loss, damage, or delay.' },
  { icon: TruckIcon,      title: 'Door to Door',        desc: 'We handle pick-up, airline booking, customs clearance, and last-mile delivery to your door.' },
]

export default function AirFreight() {
  return (
    <>
      <PageHero
        badge="Air Freight"
        title="Air Freight Services"
        subtitle="Fast, reliable air freight for time-sensitive cargo across West and East Malaysia."
      />

      {/* Intro */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Overview</span>
              <h2 className="mt-3 text-3xl font-extrabold mb-5" style={{ color: '#0B2665' }}>
                Swift Air Cargo Solutions
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                When your shipment cannot wait, Vision Total Logistics offers expedited air freight services connecting
                Peninsular Malaysia to East Malaysia. Our air freight solutions are designed for businesses that require
                fast, secure, and trackable cargo movement.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                We manage the complete logistics chain — from collection at your premises to delivery at the final
                destination — including all airline documentation and customs clearance formalities.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-blue-600/30"
              >
                <PhoneIcon className="w-4 h-4" />
                Get an Air Freight Quote
              </Link>
            </div>

            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="font-extrabold text-base mb-5" style={{ color: '#0B2665' }}>Services Offered</h3>
              <ul className="space-y-3 mb-6">
                {SERVICES.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircleIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    {s}
                  </li>
                ))}
              </ul>
              <div className="border-t border-blue-200 pt-5">
                <p className="text-xs text-slate-500 leading-relaxed">
                  <span className="font-semibold text-slate-700">Typical Transit:</span> 1–3 business days to major East Malaysia airports (BKI, KCH, MYY).
                  Subject to airline schedules and cargo availability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="bg-blue-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Why Air?</span>
            <h2 className="mt-3 text-2xl font-extrabold" style={{ color: '#0B2665' }}>Key Advantages</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADVANTAGES.map((a) => (
              <div key={a.title} className="bg-white rounded-2xl p-7 border border-blue-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <a.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: '#0B2665' }}>{a.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14" style={{ background: 'linear-gradient(135deg, #0B2665 0%, #061230 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-white mb-3">Need an Urgent Shipment?</h2>
          <p className="text-blue-200 text-sm mb-7">Contact us now for air freight rates and availability.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-blue-900/50">
            Contact Us <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
