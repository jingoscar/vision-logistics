import { useState, useRef, useEffect } from 'react'

const CONTACTS = [
  {
    dept: 'Customer Service',
    greeting: "Hi! I need assistance with my shipment.",
    staff: [
      { name: 'Selly', wa: '60113145394' },
      { name: 'Fia',   wa: '60123235199' },
    ],
  },
  {
    dept: 'Shipment Status — Sarawak',
    greeting: "Hi! I have an enquiry about my Sarawak shipment status.",
    staff: [
      { name: 'Hidayah', wa: '60102553493' },
    ],
  },
  {
    dept: 'Shipment Status — Sabah',
    greeting: "Hi! I have an enquiry about my Sabah shipment status.",
    staff: [
      { name: 'Imma', wa: null, email: 'operation2@visiontotallogistics.com.my' },
    ],
  },
  {
    dept: 'Operations & Warehousing',
    greeting: "Hi! I have an operations or warehousing enquiry.",
    staff: [
      { name: 'Jenny', wa: '60113145394' },
    ],
  },
  {
    dept: 'Sales Department',
    greeting: "Hi! I'm interested in your logistics services.",
    staff: [
      { name: 'CK Tan',    wa: '60178782199' },
      { name: 'Jolene',    wa: '60164357627' },
      { name: 'Billy Yap', wa: '60108204943' },
    ],
  },
]

function WhatsAppIcon({ size = 28, fill = '#fff' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
      width={size}
      height={size}
      fill={fill}
      aria-hidden="true"
    >
      {/* Font Awesome WhatsApp brand icon */}
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  )
}

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <div ref={ref} className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">

      {/* Popup panel */}
      {open && (
        <div
          className="w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"
          style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.18)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3" style={{ background: '#25D366' }}>
            <div className="flex items-center gap-2">
              <WhatsAppIcon size={20} fill="#fff" />
              <span className="text-white font-semibold text-sm">Chat with us</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white text-lg leading-none transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          {/* Intro */}
          <div className="px-4 pt-3 pb-1">
            <p className="text-slate-500 text-xs leading-relaxed">
              Select the department you need — we&apos;ll open WhatsApp for you.
            </p>
          </div>

          {/* Department list */}
          <div className="px-3 pb-3 pt-2 space-y-3 max-h-80 overflow-y-auto">
            {CONTACTS.map(({ dept, greeting, staff }) => (
              <div key={dept}>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5 px-1">
                  {dept}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {staff.map(({ name, wa, email }) => {
                    const isEmail = !wa && email
                    const href = isEmail
                      ? `mailto:${email}?subject=${encodeURIComponent(dept + ' Enquiry')}`
                      : `https://wa.me/${wa}?text=${encodeURIComponent(greeting)}`
                    return (
                      <a
                        key={name}
                        href={href}
                        target={isEmail ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors duration-150"
                        style={isEmail
                          ? { background: '#eff6ff', borderColor: '#bfdbfe', color: '#1d4ed8' }
                          : { background: '#f0fdf4', borderColor: '#bbf7d0', color: '#15803d' }
                        }
                        onMouseEnter={e => {
                          e.currentTarget.style.background = isEmail ? '#dbeafe' : '#dcfce7'
                          e.currentTarget.style.borderColor = isEmail ? '#93c5fd' : '#86efac'
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.background = isEmail ? '#eff6ff' : '#f0fdf4'
                          e.currentTarget.style.borderColor = isEmail ? '#bfdbfe' : '#bbf7d0'
                        }}
                      >
                        {isEmail
                          ? <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                          : <WhatsAppIcon size={12} fill="#16a34a" />
                        }
                        {name}
                      </a>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="px-4 pb-3">
            <p className="text-[10px] text-slate-300 text-center">
              Vision Total Logistics · WhatsApp Business
            </p>
          </div>
        </div>
      )}

      {/* FAB button */}
      <button
        onClick={() => setOpen(v => !v)}
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-transform duration-200 hover:scale-110 active:scale-95"
        style={{ background: '#25D366', boxShadow: '0 4px 24px rgba(37,211,102,0.45)' }}
      >
        <WhatsAppIcon size={30} fill="#fff" />
      </button>
    </div>
  )
}
