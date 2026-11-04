import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { CheckCircleIcon, ArrowRightIcon, PhoneIcon } from '@heroicons/react/24/outline'

export default function ServiceDetail({ service }) {
    const quoteHref = `/contact?type=quotation&service=${encodeURIComponent(service.name)}#enquiry`

    return (
        <>
            <PageHero badge={service.name} title={service.name} subtitle={service.subtitle} />

            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
                        <div>
                            <span className="text-stone-500 font-semibold text-sm uppercase tracking-widest">Overview</span>
                            <h2 className="mt-3 text-3xl font-extrabold mb-5" style={{ color: '#1c1917' }}>
                                {service.name}
                            </h2>
                            {service.intro.map((p) => (
                                <p key={p} className="text-stone-600 text-sm leading-relaxed mb-6 last:mb-8">{p}</p>
                            ))}
                            <Link
                                to={quoteHref}
                                className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-stone-900/20"
                            >
                                <PhoneIcon className="w-4 h-4" />
                                Request a Quotation
                            </Link>
                        </div>

                        <div className="bg-stone-100 rounded-2xl p-8 border border-stone-200">
                            <h3 className="font-extrabold text-base mb-5" style={{ color: '#1c1917' }}>Services Offered</h3>
                            <ul className="space-y-3">
                                {service.points.map((p) => (
                                    <li key={p} className="flex items-start gap-3 text-sm text-stone-700">
                                        <CheckCircleIcon className="w-5 h-5 text-stone-700 flex-shrink-0 mt-0.5" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-stone-100 py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-stone-500 font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
                        <h2 className="mt-3 text-2xl font-extrabold" style={{ color: '#1c1917' }}>What We Specialise In</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {service.features.map((f) => (
                            <div key={f.title} className="bg-white rounded-2xl p-6 border border-stone-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <h3 className="font-bold text-sm mb-2" style={{ color: '#1c1917' }}>{f.title}</h3>
                                <p className="text-stone-500 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section
                className="py-14"
                style={{ background: 'linear-gradient(135deg, #292524 0%, #0c0a09 100%)' }}
            >
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-extrabold text-white mb-3">Ready to Get Started?</h2>
                    <p className="text-stone-300 text-sm mb-7">Tell us about your cargo and we&apos;ll recommend the right solution.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to={quoteHref} className="inline-flex items-center gap-2 bg-white hover:bg-stone-200 text-stone-900 font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-black/30">
                            Request a Quotation <ArrowRightIcon className="w-4 h-4" />
                        </Link>
                        <Link to="/services" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-full border border-white/20 transition-all">
                            All Services <ArrowRightIcon className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}
