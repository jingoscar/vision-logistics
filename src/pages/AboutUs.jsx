import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useAboutContent, useLeaders, useTestimonials, useAchievements } from '../hooks/useContent'
import {
  BuildingOffice2Icon,
  CalendarDaysIcon,
  GlobeAltIcon,
  UserGroupIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  FlagIcon,
  EyeIcon,
  TrophyIcon,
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
  { icon: UserGroupIcon, title: 'Client First', desc: 'Every decision we make is guided by the long-term success and satisfaction of our clients and partners.' },
  { icon: TruckIcon, title: 'Reliability', desc: 'Consistent, on-time deliveries backed by fully insured operations and meticulous cargo handling.' },
  { icon: GlobeAltIcon, title: 'Full Coverage', desc: 'Connecting West to East Malaysia with expert management of all customs documentation and duties.' },
  { icon: ShieldCheckIcon, title: 'Professionalism', desc: 'Our certified logistics team brings expertise and genuine dedication to every shipment we handle.' },
]

const QUICK_FACTS = [
  { icon: CalendarDaysIcon, label: 'Established', val: '2017' },
  { icon: GlobeAltIcon, label: 'Coverage', val: 'East Malaysia' },
  { icon: TruckIcon, label: 'Services', val: '3+ Core' },
  { icon: BuildingOffice2Icon, label: 'Base', val: 'Klang, Selangor' },
]

export default function AboutUs() {
  const { about } = useAboutContent()
  const { leaders } = useLeaders()
  const { testimonials } = useTestimonials()
  const { achievements } = useAchievements()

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
              <span className="text-stone-500 font-semibold text-sm uppercase tracking-widest">Who We Are</span>
              <h2 className="mt-3 text-3xl font-extrabold mb-6" style={{ color: '#1c1917' }}>
                A One-Stop Logistics Solution Provider
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed text-sm md:text-base">
                <p>
                  Established in 2017 and headquartered in Klang, Selangor, Malaysia,{' '}
                  <strong className="text-stone-800">Vision International Freight</strong> has built a strong reputation as a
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
                  <strong className="text-stone-800">Vision Total Logistics Sdn Bhd</strong>, expanding into warehousing and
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
                  className="bg-stone-100 border border-stone-200 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-11 h-11 bg-stone-200 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-stone-800" />
                  </div>
                  <div className="font-extrabold text-xl mb-1" style={{ color: '#1c1917' }}>{val}</div>
                  <div className="text-xs text-stone-500 font-semibold uppercase tracking-wide">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      {(about.mission || about.vision) && (
        <section className="bg-stone-100 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: FlagIcon, label: 'Our Mission', text: about.mission },
                { icon: EyeIcon, label: 'Our Vision', text: about.vision },
              ].filter((b) => b.text).map(({ icon: Icon, label, text }) => (
                <div key={label} className="bg-white rounded-2xl p-8 md:p-10 border border-stone-200">
                  <div className="w-12 h-12 bg-stone-900 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-extrabold mb-3" style={{ color: '#1c1917' }}>{label}</h2>
                  <p className="text-stone-600 leading-relaxed text-sm md:text-base whitespace-pre-line">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Values ── */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-stone-500 font-semibold text-sm uppercase tracking-widest">Our Promise</span>
            <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#1c1917' }}>Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-stone-100 border border-stone-200 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-stone-200 group-hover:bg-stone-900 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <v.icon className="w-6 h-6 text-stone-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: '#1c1917' }}>{v.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="bg-stone-100 py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-stone-500 font-semibold text-sm uppercase tracking-widest">Our Journey</span>
            <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#1c1917' }}>Company Milestones</h2>
          </div>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-stone-300" />
            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className="relative pl-16">
                  <div className="absolute left-0 w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-stone-900/20">
                    {i === MILESTONES.length - 1 ? '★' : `'${m.year.slice(2)}`}
                  </div>
                  <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-lg transition-shadow">
                    <div className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">{m.year}</div>
                    <h3 className="font-bold text-base mb-2" style={{ color: '#1c1917' }}>{m.title}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      {leaders.length > 0 && (
        <section className="bg-white py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-stone-500 font-semibold text-sm uppercase tracking-widest">Our People</span>
              <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#1c1917' }}>Our Leadership Team</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {leaders.map((l) => (
                <div key={l.id} className="bg-stone-100 border border-stone-200 rounded-2xl p-7 text-center">
                  {l.photoUrl ? (
                    <img
                      src={l.photoUrl}
                      alt={l.name}
                      loading="lazy"
                      className="w-28 h-28 rounded-full object-cover mx-auto mb-5 border-4 border-white shadow"
                    />
                  ) : (
                    <div className="w-28 h-28 rounded-full bg-stone-300 mx-auto mb-5 flex items-center justify-center border-4 border-white shadow">
                      <UserGroupIcon className="w-10 h-10 text-stone-500" />
                    </div>
                  )}
                  <h3 className="font-bold text-base" style={{ color: '#1c1917' }}>{l.name}</h3>
                  <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mt-1 mb-3">{l.role}</p>
                  {l.bio && <p className="text-stone-500 text-sm leading-relaxed whitespace-pre-line">{l.bio}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonials ── */}
      {testimonials.length > 0 && (
        <section className="bg-stone-100 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-stone-500 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
              <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#1c1917' }}>Our Happy Customers</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <figure key={t.id} className="bg-white border border-stone-200 rounded-2xl p-7 flex flex-col">
                  <span className="text-5xl leading-none font-extrabold text-stone-300" aria-hidden="true">&ldquo;</span>
                  <blockquote className="text-stone-600 text-sm leading-relaxed flex-1 whitespace-pre-line">{t.quote}</blockquote>
                  <figcaption className="flex items-center gap-3 mt-6 pt-5 border-t border-stone-100">
                    {t.logoUrl && (
                      <img src={t.logoUrl} alt={t.company} loading="lazy" className="h-10 w-10 object-contain flex-shrink-0" />
                    )}
                    <div>
                      <p className="font-bold text-sm" style={{ color: '#1c1917' }}>{t.author}</p>
                      {t.company && <p className="text-xs text-stone-500">{t.company}</p>}
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Achievements ── */}
      {achievements.length > 0 && (
        <section className="bg-white py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-stone-500 font-semibold text-sm uppercase tracking-widest">Recognition</span>
              <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#1c1917' }}>Our Achievements</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((a) => (
                <div key={a.id} className="bg-stone-100 border border-stone-200 rounded-2xl p-7">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 bg-stone-900 rounded-xl flex items-center justify-center">
                      <TrophyIcon className="w-6 h-6 text-white" />
                    </div>
                    {a.year && <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">{a.year}</span>}
                  </div>
                  <h3 className="font-bold text-base mb-2" style={{ color: '#1c1917' }}>{a.title}</h3>
                  {a.description && <p className="text-stone-500 text-sm leading-relaxed">{a.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section
        className="py-16"
        style={{ background: 'linear-gradient(135deg, #292524 0%, #0c0a09 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
            Get in Touch With Our Team
          </h2>
          <p className="text-stone-300 text-sm mb-8">
            Have a shipment requirement? Our logistics experts are ready to help.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white hover:bg-stone-200 text-stone-900 font-semibold px-7 py-3.5 rounded-full transition-all shadow-xl shadow-black/30"
          >
            Contact Us <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
