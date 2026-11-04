import PageHero from '../components/PageHero'
import { useContact, useJobs } from '../hooks/useContent'
import { BriefcaseIcon, MapPinIcon, ClockIcon, CheckCircleIcon, EnvelopeIcon } from '@heroicons/react/24/outline'

function applyHref(email, subject) {
    return `mailto:${email}?subject=${encodeURIComponent(subject)}`
}

export default function Careers() {
    const { jobs } = useJobs()
    const { contact } = useContact()

    return (
        <>
            <PageHero
                badge="Careers"
                title="We're Hiring"
                subtitle="Grow your career with a logistics team connecting West and East Malaysia."
            />

            <section className="bg-white py-20 md:py-28">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-10">
                        <BriefcaseIcon className="w-6 h-6 text-stone-700 flex-shrink-0" />
                        <h2 className="text-xl font-extrabold" style={{ color: '#1c1917' }}>Open Positions</h2>
                    </div>

                    {jobs.length === 0 ? (
                        <div className="text-center py-16 text-stone-400">
                            <BriefcaseIcon className="w-12 h-12 mx-auto mb-4 opacity-40" />
                            <p>There are no open positions at the moment. Check back soon.</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {jobs.map((job) => {
                                const requirements = (job.requirements || '').split('\n').map((r) => r.trim()).filter(Boolean)
                                const email = job.applyEmail || contact.email
                                return (
                                    <article key={job.id} className="bg-white rounded-2xl border border-stone-200 p-7 hover:shadow-xl transition-shadow duration-300">
                                        <h3 className="font-extrabold text-lg mb-3" style={{ color: '#1c1917' }}>{job.title}</h3>
                                        <div className="flex flex-wrap gap-4 text-xs text-stone-500 mb-4">
                                            {job.location && (
                                                <span className="flex items-center gap-1.5"><MapPinIcon className="w-4 h-4" />{job.location}</span>
                                            )}
                                            {job.employmentType && (
                                                <span className="flex items-center gap-1.5"><ClockIcon className="w-4 h-4" />{job.employmentType}</span>
                                            )}
                                        </div>
                                        {job.description && (
                                            <p className="text-stone-600 text-sm leading-relaxed mb-5 whitespace-pre-line">{job.description}</p>
                                        )}
                                        {requirements.length > 0 && (
                                            <ul className="space-y-2 mb-6">
                                                {requirements.map((r) => (
                                                    <li key={r} className="flex items-start gap-2.5 text-sm text-stone-600">
                                                        <CheckCircleIcon className="w-4 h-4 text-stone-700 flex-shrink-0 mt-0.5" />
                                                        {r}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                        {email && (
                                            <a
                                                href={applyHref(email, `Application: ${job.title}`)}
                                                className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all shadow-lg shadow-stone-900/20"
                                            >
                                                <EnvelopeIcon className="w-4 h-4" /> Apply via Email
                                            </a>
                                        )}
                                    </article>
                                )
                            })}
                        </div>
                    )}

                    {contact.email && (
                        <div className="mt-12 bg-stone-100 border border-stone-200 rounded-2xl p-7 text-center">
                            <p className="text-stone-600 text-sm mb-4">
                                Don&apos;t see a suitable role? Send us your CV and we&apos;ll keep you in mind for future openings.
                            </p>
                            <a
                                href={applyHref(contact.email, 'General Job Application')}
                                className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all shadow-lg shadow-stone-900/20"
                            >
                                <EnvelopeIcon className="w-4 h-4" /> Send Your CV
                            </a>
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}
