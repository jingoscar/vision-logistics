import { useState } from 'react'
import PageHero from '../components/PageHero'
import { useContact } from '../hooks/useContent'
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline'

/* ── Replace with your Formspree form ID after signing up at formspree.io ── */
const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORMSPREE_ID'

const INIT = { name: '', company: '', email: '', phone: '', service: '', message: '', _gotcha: '' }

const DIRECTORY = [
  {
    dept: 'Customer Service',
    people: [
      { name: 'Selly', phone: '011-3145 3943', email: 'operation1@visiontotallogistics.com.my', wa: '60113145394' },
      { name: 'Fia',   phone: '012-3235 199',  email: 'operation2@visiontotallogistics.com.my', wa: '60123235199' },
    ],
  },
  {
    dept: 'Shipment Status — Sarawak',
    people: [
      { name: 'Hidayah', phone: '010-2553 493', email: 'operation3@visiontotallogistics.com.my', wa: '60102553493' },
    ],
  },
  {
    dept: 'Shipment Status — Sabah',
    people: [
      { name: 'Imma', phone: '—', email: 'operation2@visiontotallogistics.com.my', wa: null },
    ],
  },
  {
    dept: 'Operations & Warehousing',
    people: [
      { name: 'Jenny', phone: '011-3145 3943', email: 'operation@visiontotallogistics.com.my', wa: '60113145394' },
    ],
  },
  {
    dept: 'Sales Department',
    people: [
      { name: 'CK Tan',    phone: '017-8782 199', email: 'ck@visioninternational.com.my',       wa: '60178782199' },
      { name: 'Jolene',    phone: '016-4357 627', email: 'jolenesys@visioninternational.com.my', wa: '60164357627' },
      { name: 'Billy Yap', phone: '010-8204 943', email: 'sales@visiontotallogistics.com.my',   wa: '60108204943' },
    ],
  },
]

export default function ContactUs() {
  const { contact } = useContact()
  const [form, setForm]           = useState(INIT)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess]     = useState(false)
  const [error, setError]         = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(false)

    /* honeypot — if _gotcha has a value, silently discard */
    if (form._gotcha) {
      setSuccess(true)
      setSubmitting(false)
      return
    }

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name:    form.name,
          company: form.company,
          email:   form.email,
          phone:   form.phone,
          service: form.service,
          message: form.message,
        }),
      })
      if (res.ok) {
        setSuccess(true)
        setForm(INIT)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  const inputCls = 'w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition'

  return (
    <>
      <PageHero
        badge="Get In Touch"
        title="Contact Us"
        subtitle="Our team is ready to assist with any logistics enquiry, quote, or shipment question."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* ── Enquiry Form ── */}
            <div className="lg:col-span-3">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Send Us a Message</span>
              <h2 className="mt-2 text-2xl font-extrabold mb-7" style={{ color: '#0B2665' }}>
                Enquiry Form
              </h2>

              {success ? (
                <div className="flex flex-col items-center justify-center py-16 text-center bg-green-50 border border-green-200 rounded-2xl">
                  <CheckCircleIcon className="w-14 h-14 text-green-500 mb-4" />
                  <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                  <p className="text-green-700 text-sm max-w-xs">
                    Thank you for reaching out. Our team will get back to you within 1–2 business days.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-6 text-sm text-green-700 underline underline-offset-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Honeypot — hidden from real users */}
                  <input
                    type="text"
                    name="_gotcha"
                    value={form._gotcha}
                    onChange={handleChange}
                    tabIndex={-1}
                    aria-hidden="true"
                    style={{ display: 'none' }}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Ahmad bin Ali"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company name"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@company.com"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+60 12-345 6789"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                      Service Required
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={inputCls}
                    >
                      <option value="">Select a service...</option>
                      <option value="Sea Freight – LCL">Sea Freight – LCL</option>
                      <option value="Sea Freight – FCL">Sea Freight – FCL</option>
                      <option value="Sea Freight – Reefer">Sea Freight – Reefer</option>
                      <option value="Air Freight">Air Freight</option>
                      <option value="Warehousing">Warehousing</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Please describe your shipment requirements, cargo type, origin, destination, and any other relevant details..."
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2.5 text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm">
                      <ExclamationCircleIcon className="w-5 h-5 flex-shrink-0" />
                      Something went wrong. Please try again or email us directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/30 text-sm"
                  >
                    {submitting ? 'Sending…' : 'Send Enquiry'}
                  </button>

                  <p className="text-xs text-slate-400 text-center">
                    ⚠ To activate the form, replace <code className="bg-slate-100 px-1 rounded">YOUR_FORMSPREE_ID</code> in <code className="bg-slate-100 px-1 rounded">ContactUs.jsx</code> with your Formspree form ID.
                    Sign up free at{' '}
                    <a href="https://formspree.io" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">formspree.io</a>.
                  </p>
                </form>
              )}
            </div>

            {/* ── Contact info sidebar ── */}
            <div className="lg:col-span-2 space-y-6">
              {/* Office info */}
              <div className="bg-blue-50 rounded-2xl p-7 border border-blue-100">
                <h3 className="font-extrabold text-sm mb-5" style={{ color: '#0B2665' }}>Our Office</h3>
                <ul className="space-y-4 text-sm">
                  <li className="flex gap-3">
                    <MapPinIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600 leading-relaxed whitespace-pre-line">
                      {contact.address}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <ClockIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-slate-600">
                      <p className="font-medium text-slate-800">Office Hours</p>
                      <p className="whitespace-pre-line">{contact.officeHours}</p>
                      <p className="mt-1 font-medium text-slate-800">Warehouse Hours</p>
                      <p className="whitespace-pre-line">{contact.warehouseHours}</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <EnvelopeIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <a href={`mailto:${contact.email}`} className="text-blue-600 hover:underline break-all text-sm">
                      {contact.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <PhoneIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <a href={`tel:${contact.phoneHref}`} className="text-blue-600 hover:underline text-sm">
                      {contact.phone}{contact.phoneLabel ? ` (${contact.phoneLabel})` : ''}
                    </a>
                  </li>
                </ul>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={`https://wasap.my/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-6 py-4 rounded-2xl transition-colors shadow-lg shadow-green-600/30 group"
              >
                <svg className="w-6 h-6 fill-current flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <div>
                  <p className="font-semibold text-sm">WhatsApp Us Now</p>
                  <p className="text-green-100 text-xs">Quick response during office hours</p>
                </div>
              </a>
            </div>
          </div>

          {/* ── Staff Directory ── */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Our Team</span>
              <h2 className="mt-3 text-2xl font-extrabold" style={{ color: '#0B2665' }}>
                Contact Directory
              </h2>
              <p className="mt-2 text-slate-500 text-sm">
                Reach the right person directly for faster assistance.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {DIRECTORY.map((dept) => (
                <div key={dept.dept} className="bg-blue-50 rounded-2xl border border-blue-100 overflow-hidden">
                  <div className="px-5 py-3 border-b border-blue-200" style={{ backgroundColor: '#0B2665' }}>
                    <h3 className="text-white text-xs font-semibold uppercase tracking-widest">{dept.dept}</h3>
                  </div>
                  <div className="divide-y divide-blue-100">
                    {dept.people.map((p) => (
                      <div key={p.name} className="px-5 py-4">
                        <p className="font-bold text-sm mb-2" style={{ color: '#0B2665' }}>{p.name}</p>
                        <div className="space-y-1.5 text-xs text-slate-600">
                          {p.phone !== '—' && (
                            <div className="flex items-center gap-2">
                              <PhoneIcon className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                              <a href={`tel:+6${p.phone.replace(/[-\s]/g,'')}`} className="hover:text-blue-600 transition-colors">
                                {p.phone}
                              </a>
                              {p.wa && (
                                <a
                                  href={`https://wasap.my/${p.wa}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="ml-1 bg-green-100 text-green-700 hover:bg-green-600 hover:text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md transition-colors"
                                >
                                  WA
                                </a>
                              )}
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <EnvelopeIcon className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                            <a href={`mailto:${p.email}`} className="hover:text-blue-600 transition-colors break-all">
                              {p.email}
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
