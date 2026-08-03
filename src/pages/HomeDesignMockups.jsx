const GIF_LOTTIE  = 'https://assets-v2.lottiefiles.com/a/5cc25d9a-1179-11ee-a2e4-73418660b7cc/6LBbI0OeMr.gif'
const GIF_BEHANCE = 'https://mir-s3-cdn-cf.behance.net/project_modules/hd/67a7de82234979.5d17244f5398c.gif'

/* ─── shared tiny atoms ───────────────────────────────────────────── */

function MockNav({ mode = 'dark' }) {
  const dark = mode === 'dark'
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '10px 28px',
      background: dark ? 'rgba(11,38,101,0.97)' : 'rgba(255,255,255,0.97)',
      borderBottom: dark ? 'none' : '1px solid #e2e8f0',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontFamily: '"Montserrat","Arial Black",sans-serif', fontWeight: 800, fontSize: 15, letterSpacing: '0.05em', color: dark ? '#fff' : '#0B2665' }}>VISION</span>
        <span style={{ fontSize: 8.5, fontWeight: 700, color: dark ? '#93c5fd' : '#2563eb', lineHeight: 1.25 }}>TOTAL<br />LOGISTICS</span>
      </div>
      <div style={{ display: 'flex', gap: 18 }}>
        {['Home','About Us','Services','Schedule','Contact Us'].map(l => (
          <span key={l} style={{ fontSize: 9, fontWeight: 600, color: dark ? 'rgba(255,255,255,0.82)' : '#475569', letterSpacing: '0.02em' }}>{l}</span>
        ))}
      </div>
    </div>
  )
}

function MockStats({ light = false }) {
  const items = [['Est. 2017','Since founding'],['3+ Services','Sea · Air · Warehouse'],['East MY','Sabah & Sarawak'],['6 Days','Mon – Sat ops']]
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', background: light ? '#f1f5f9' : 'rgba(255,255,255,0.07)', borderTop: light ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.1)' }}>
      {items.map(([val, lbl]) => (
        <div key={lbl} style={{ padding: '10px 0', textAlign: 'center', borderRight: light ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontWeight: 800, fontSize: 14, color: light ? '#0B2665' : '#fff' }}>{val}</div>
          <div style={{ fontSize: 9, color: light ? '#64748b' : 'rgba(255,255,255,0.6)', marginTop: 1 }}>{lbl}</div>
        </div>
      ))}
    </div>
  )
}

function MockServices({ light = false }) {
  const services = [['🚢 Sea Freight','LCL & FCL, door-to-door, reefer, China routes'],['✈️ Air Freight','Express for time-sensitive cargo to East MY'],['🏭 Warehousing','Full inventory management, 41200 Klang']]
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, padding: '14px 20px' }}>
      {services.map(([title, desc]) => (
        <div key={title} style={{ background: light ? '#fff' : 'rgba(255,255,255,0.06)', borderRadius: 8, padding: '10px 12px', border: `1px solid ${light ? '#e2e8f0' : 'rgba(255,255,255,0.1)'}` }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: light ? '#0B2665' : '#fff', marginBottom: 3 }}>{title}</div>
          <div style={{ fontSize: 8.5, color: light ? '#64748b' : 'rgba(255,255,255,0.55)', lineHeight: 1.4 }}>{desc}</div>
        </div>
      ))}
    </div>
  )
}

function ConceptLabel({ id, name, description, tag }) {
  return (
    <div className="no-print" style={{ padding: '12px 24px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#0B2665', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14 }}>{id}</div>
        <div>
          <div style={{ fontWeight: 700, color: '#0B2665', fontSize: 15 }}>{name}</div>
          <div style={{ fontSize: 11, color: '#64748b' }}>{description}</div>
        </div>
      </div>
      <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', background: '#f1f5f9', padding: '4px 10px', borderRadius: 20 }}>{tag}</span>
    </div>
  )
}

function PrintConceptHeader({ id, name, description }) {
  return (
    <div style={{ padding: '10px 0 6px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
      <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#0B2665', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13, flexShrink: 0 }}>{id}</div>
      <div>
        <span style={{ fontWeight: 700, color: '#0B2665', fontSize: 13 }}>{name}&nbsp;&nbsp;</span>
        <span style={{ fontSize: 10.5, color: '#64748b' }}>{description}</span>
      </div>
    </div>
  )
}

/* ─── Page wrapper ────────────────────────────────────────────────── */

function ConceptPage({ children }) {
  return (
    <div className="print-page-break" style={{ background: '#f8fafc', paddingBottom: 32 }}>
      {children}
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════ */

export default function HomeDesignMockups() {
  const handlePrint = () => window.print()
  const date = new Date().toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <>
      {/* ── Print CSS ─────────────────────────────────────────────── */}
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 12mm 10mm 10mm; }
          .no-print { display: none !important; }
          .print-page-break { break-after: page; page-break-after: always; background: #f8fafc !important; padding: 0 !important; }
          .print-title-page { break-after: page; page-break-after: always; }
          body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          nav, footer { display: none !important; }
          .mockup-frame { box-shadow: none !important; }
        }
      `}</style>

      {/* ── Sticky control bar (screen only) ──────────────────────── */}
      <div className="no-print" style={{
        position: 'fixed', top: 64, left: 0, right: 0, zIndex: 50,
        background: '#fff', borderBottom: '1px solid #e2e8f0',
        padding: '10px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}>
        <div>
          <span style={{ fontWeight: 700, color: '#0B2665', fontSize: 15 }}>Vision Total Logistics</span>
          <span style={{ color: '#64748b', fontSize: 12, marginLeft: 12 }}>Homepage Design Concepts &nbsp;·&nbsp; {date}</span>
        </div>
        <button
          onClick={handlePrint}
          style={{ background: '#0B2665', color: '#fff', padding: '8px 20px', borderRadius: 8, border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: 13, letterSpacing: '0.02em' }}
        >
          ⬇ Export PDF
        </button>
      </div>

      {/* ── Title page ────────────────────────────────────────────── */}
      <div className="print-title-page" style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        background: 'linear-gradient(160deg,#030d1e 0%,#0B2665 55%,#1e3a8a 100%)',
        paddingTop: 80,
      }}>
        {/* watermark rings */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: 0.07 }}>
          {[300,500,700,900].map(s => (
            <div key={s} style={{ position: 'absolute', left: '50%', top: '50%', width: s, height: s, borderRadius: '50%', border: '1px solid #fff', transform: 'translate(-50%,-50%)' }} />
          ))}
        </div>
        <div style={{ position: 'relative', textAlign: 'center', padding: '0 40px' }}>
          <div style={{ fontFamily: '"Montserrat","Arial Black",sans-serif', fontWeight: 800, fontSize: 44, letterSpacing: '0.1em', color: '#fff', marginBottom: 4 }}>VISION</div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#93c5fd', marginBottom: 40 }}>TOTAL LOGISTICS</div>
          <div style={{ width: 60, height: 2, background: '#2563eb', margin: '0 auto 32px' }} />
          <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', lineHeight: 1.3, marginBottom: 14 }}>Homepage Design Concepts</div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginBottom: 48 }}>Prepared for client review &nbsp;·&nbsp; {date}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12, maxWidth: 480, margin: '0 auto', textAlign: 'left' }}>
            {[
              ['A','Cinematic Motion','Animated GIF background, full-screen hero'],
              ['B','Dark Mesh Aurora','Multi-colour radial mesh gradient hero'],
              ['C','Bold Navy Classic','Brand-aligned solid navy design'],
              ['D','Light Minimal Split','Clean light split-screen layout'],
            ].map(([id, name, desc]) => (
              <div key={id} style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 10, padding: '12px 16px', border: '1px solid rgba(255,255,255,0.12)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', background: '#2563eb', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 11, flexShrink: 0 }}>{id}</span>
                  <span style={{ fontWeight: 700, color: '#fff', fontSize: 12 }}>{name}</span>
                </div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', lineHeight: 1.4 }}>{desc}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 52, fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>VISION TOTAL LOGISTICS SDN BHD &nbsp;·&nbsp; CONFIDENTIAL DESIGN PROPOSAL</div>
        </div>
      </div>

      {/* ══ CONCEPT A — Cinematic Motion ══════════════════════════════ */}
      <ConceptPage>
        <ConceptLabel id="A" name="Cinematic Motion Hero" description="Full-screen animated background with dark overlay" tag="High Impact" />
        <PrintConceptHeader id="A" name="Cinematic Motion Hero" description="Full-screen animated GIF/video background with dark overlay and centred CTA" />
        <div className="mockup-frame" style={{
          margin: '0 24px 12px', borderRadius: 12, overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(0,0,0,0.22)', border: '1px solid #e2e8f0',
        }}>
          <MockNav mode="dark" />
          {/* Hero */}
          <div style={{ position: 'relative', minHeight: 320 }}>
            <img src={GIF_LOTTIE} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,18,48,0.62)' }} />
            <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '52px 40px 48px' }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#93c5fd', marginBottom: 14 }}>Est. 2017 · Klang, Selangor, Malaysia</div>
              <h1 style={{ fontSize: 30, fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: 12, margin: '0 auto 14px', maxWidth: 520 }}>Your Total Logistics<br />Solution Provider</h1>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', maxWidth: 420, margin: '0 auto 22px', lineHeight: 1.6 }}>Connecting West Malaysia to East Malaysia with reliable sea freight, air freight, and warehousing solutions.</p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                <span style={{ background: '#2563eb', color: '#fff', padding: '8px 20px', borderRadius: 8, fontSize: 10, fontWeight: 700 }}>Explore Services</span>
                <span style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '8px 20px', borderRadius: 8, fontSize: 10, fontWeight: 700, border: '1px solid rgba(255,255,255,0.3)' }}>Get a Quote</span>
              </div>
              <div style={{ position: 'absolute', bottom: 8, right: 12, fontSize: 8, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>
                Animation: LottieFiles (lottiefiles.com) · free license
              </div>
            </div>
          </div>
          <MockStats />
          <div style={{ background: '#0B2665', padding: '8px 20px 4px' }}>
            <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.45)', marginBottom: 6 }}>Our Services</div>
          </div>
          <div style={{ background: '#0a1e50' }}>
            <MockServices light={false} />
          </div>
          {/* CTA strip */}
          <div style={{ background: '#1d4ed8', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: 11 }}>Ready to Ship with Confidence?</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Reach out to our team for a customised logistics solution.</div>
            </div>
            <span style={{ background: '#fff', color: '#1d4ed8', padding: '6px 16px', borderRadius: 6, fontSize: 9, fontWeight: 700 }}>Contact Us Today</span>
          </div>
        </div>
        <div style={{ padding: '0 24px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['Full-screen immersive entrance','Animated background draws attention','Dark overlay ensures text readability','Works with video or GIF backgrounds'].map(n => (
            <span key={n} style={{ fontSize: 10, background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', borderRadius: 20, padding: '3px 10px' }}>✓ {n}</span>
          ))}
        </div>
      </ConceptPage>

      {/* ══ CONCEPT B — Dark Mesh Aurora ══════════════════════════════ */}
      <ConceptPage>
        <ConceptLabel id="B" name="Dark Mesh Aurora" description="Multi-colour radial mesh gradient — moody and distinctive" tag="Bold & Modern" />
        <PrintConceptHeader id="B" name="Dark Mesh Aurora" description="Multi-colour dark radial mesh gradient hero — vibrant blended colour blobs on near-black" />
        <div className="mockup-frame" style={{
          margin: '0 24px 12px', borderRadius: 12, overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(0,0,0,0.22)', border: '1px solid #e2e8f0',
        }}>
          <MockNav mode="dark" />
          {/* Hero */}
          <div style={{
            minHeight: 320, position: 'relative',
            background: [
              'radial-gradient(ellipse at 10% 30%, rgba(109,40,217,0.92) 0%, transparent 55%)',
              'radial-gradient(ellipse at 84% 18%, rgba(6,78,59,0.85) 0%, transparent 48%)',
              'radial-gradient(ellipse at 58% 76%, rgba(159,18,57,0.88) 0%, transparent 48%)',
              'radial-gradient(ellipse at 22% 74%, rgba(146,64,14,0.82) 0%, transparent 46%)',
              '#0d0520',
            ].join(', '),
          }}>
            <div style={{ padding: '44px 40px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              {/* Left content */}
              <div style={{ flex: 1, maxWidth: 420 }}>
                <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#a78bfa', marginBottom: 12 }}>Est. 2017 · Klang, Selangor</div>
                <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', lineHeight: 1.22, marginBottom: 12, margin: '0 0 14px' }}>Your Total<br />Logistics<br />Solution Provider</h1>
                <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, marginBottom: 20 }}>Fully insured. Expert handling. One-stop service connecting West to East Malaysia.</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  <span style={{ background: '#7c3aed', color: '#fff', padding: '7px 18px', borderRadius: 8, fontSize: 9.5, fontWeight: 700 }}>Explore Services</span>
                  <span style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', padding: '7px 18px', borderRadius: 8, fontSize: 9.5, fontWeight: 700, border: '1px solid rgba(255,255,255,0.25)' }}>Get a Quote</span>
                </div>
              </div>
              {/* Right orbital decoration */}
              <div style={{ width: 180, height: 180, position: 'relative', flexShrink: 0 }}>
                <svg viewBox="0 0 180 180" style={{ width: '100%', height: '100%', opacity: 0.55 }}>
                  <ellipse cx="90" cy="90" rx="80" ry="32" fill="none" stroke="#a78bfa" strokeWidth="1.5" />
                  <ellipse cx="90" cy="90" rx="80" ry="32" fill="none" stroke="#5eead4" strokeWidth="1.5" transform="rotate(60 90 90)" />
                  <ellipse cx="90" cy="90" rx="80" ry="32" fill="none" stroke="#fb7185" strokeWidth="1.5" transform="rotate(-60 90 90)" />
                  <circle cx="90" cy="90" r="18" fill="rgba(167,139,250,0.35)" stroke="#a78bfa" strokeWidth="1.5" />
                  <circle cx="90" cy="90" r="6" fill="#a78bfa" />
                </svg>
              </div>
            </div>
          </div>
          <MockStats />
          {/* Features */}
          <div style={{ background: '#100825', padding: '14px 20px 10px' }}>
            <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(167,139,250,0.6)', marginBottom: 8 }}>What Sets Us Apart</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
              {['Reliable & Insured','Fast Turnaround','East MY Experts','Dedicated Support'].map(f => (
                <div key={f} style={{ background: 'rgba(167,139,250,0.08)', borderRadius: 6, padding: '8px 10px', border: '1px solid rgba(167,139,250,0.15)' }}>
                  <div style={{ fontSize: 8.5, fontWeight: 700, color: '#c4b5fd' }}>{f}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: '#0d0520' }}>
            <MockServices light={false} />
          </div>
        </div>
        <div style={{ padding: '0 24px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['Unique multi-colour gradient stands out','Dark moody aesthetic feels premium','Orbital atom echoes brand logo','High contrast with light blue atom'].map(n => (
            <span key={n} style={{ fontSize: 10, background: '#faf5ff', color: '#7c3aed', border: '1px solid #ddd6fe', borderRadius: 20, padding: '3px 10px' }}>✓ {n}</span>
          ))}
        </div>
      </ConceptPage>

      {/* ══ CONCEPT C — Bold Navy Classic ═════════════════════════════ */}
      <ConceptPage>
        <ConceptLabel id="C" name="Bold Navy Classic" description="Current brand colours — established, trustworthy, corporate" tag="On-Brand" />
        <PrintConceptHeader id="C" name="Bold Navy Classic" description="Solid navy hero with wave transition and orbital animation — current site design direction" />
        <div className="mockup-frame" style={{
          margin: '0 24px 12px', borderRadius: 12, overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(0,0,0,0.22)', border: '1px solid #e2e8f0',
        }}>
          <MockNav mode="dark" />
          {/* Hero */}
          <div style={{ minHeight: 320, position: 'relative', background: 'linear-gradient(135deg,#030d1e 0%,#061230 40%,#0B2665 80%,#1e3a8a 100%)' }}>
            {/* dot pattern */}
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px,transparent 1px)', backgroundSize: '22px 22px' }} />
            <div style={{ padding: '44px 40px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 2 }}>
              <div style={{ flex: 1, maxWidth: 420 }}>
                <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#60a5fa', marginBottom: 12 }}>Est. 2017 · Klang, Selangor, Malaysia</div>
                <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', lineHeight: 1.22, margin: '0 0 14px' }}>Your Total<br />Logistics<br />Solution Provider</h1>
                <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, marginBottom: 20 }}>Connecting West Malaysia to East Malaysia with reliable sea freight, air freight, and warehousing solutions. Fully insured. Expert handling.</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  <span style={{ background: '#2563eb', color: '#fff', padding: '7px 18px', borderRadius: 8, fontSize: 9.5, fontWeight: 700 }}>Explore Services</span>
                  <span style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', padding: '7px 18px', borderRadius: 8, fontSize: 9.5, fontWeight: 700, border: '1px solid rgba(255,255,255,0.25)' }}>Get a Quote</span>
                </div>
              </div>
              <div style={{ width: 180, height: 180, position: 'relative', flexShrink: 0 }}>
                <svg viewBox="0 0 180 180" style={{ width: '100%', height: '100%', opacity: 0.5 }}>
                  <ellipse cx="90" cy="90" rx="80" ry="30" fill="none" stroke="#60a5fa" strokeWidth="1.2" />
                  <ellipse cx="90" cy="90" rx="80" ry="30" fill="none" stroke="#93c5fd" strokeWidth="1.2" transform="rotate(60 90 90)" />
                  <ellipse cx="90" cy="90" rx="80" ry="30" fill="none" stroke="#7ABDE0" strokeWidth="1.2" transform="rotate(-60 90 90)" />
                  <circle cx="90" cy="90" r="22" fill="rgba(37,99,235,0.3)" stroke="#60a5fa" strokeWidth="1.2" />
                  <circle cx="90" cy="90" r="7" fill="#7ABDE0" />
                </svg>
              </div>
            </div>
            {/* Wave */}
            <svg viewBox="0 0 1440 40" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 32, position: 'absolute', bottom: 0, zIndex: 2 }}>
              <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" fill="#f1f5f9" />
            </svg>
          </div>
          <MockStats light={true} />
          <div style={{ background: '#f1f5f9', padding: '10px 20px 4px' }}>
            <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#64748b', marginBottom: 6 }}>Our Services</div>
          </div>
          <div style={{ background: '#f8fafc' }}>
            <MockServices light={true} />
          </div>
          <div style={{ background: '#0B2665', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: 11 }}>Ready to Ship with Confidence?</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Reach out to our team for a customised solution.</div>
            </div>
            <span style={{ background: '#2563eb', color: '#fff', padding: '6px 16px', borderRadius: 6, fontSize: 9, fontWeight: 700 }}>Contact Us Today</span>
          </div>
        </div>
        <div style={{ padding: '0 24px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['Consistent with brand identity','Navy conveys trust and stability','Wave transition adds depth','Light body sections improve readability'].map(n => (
            <span key={n} style={{ fontSize: 10, background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', borderRadius: 20, padding: '3px 10px' }}>✓ {n}</span>
          ))}
        </div>
      </ConceptPage>

      {/* ══ CONCEPT D — Light Minimal Split ═══════════════════════════ */}
      <ConceptPage>
        <ConceptLabel id="D" name="Light Minimal Split" description="Clean white layout with navy accent split — modern and approachable" tag="Clean & Fresh" />
        <PrintConceptHeader id="D" name="Light Minimal Split" description="White/light left panel with content, navy right panel with animated GIF accent — approachable and modern" />
        <div className="mockup-frame" style={{
          margin: '0 24px 12px', borderRadius: 12, overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(0,0,0,0.18)', border: '1px solid #e2e8f0',
        }}>
          <MockNav mode="light" />
          {/* Split hero */}
          <div style={{ display: 'flex', minHeight: 320 }}>
            {/* Left: light content panel */}
            <div style={{ flex: 1, background: '#fff', padding: '40px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRight: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#2563eb', marginBottom: 12 }}>Est. 2017 · Klang, Selangor</div>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0B2665', lineHeight: 1.25, margin: '0 0 12px' }}>Your Total<br />Logistics<br />Solution Provider</h1>
              <p style={{ fontSize: 10, color: '#475569', lineHeight: 1.65, marginBottom: 20 }}>Connecting West Malaysia to East Malaysia with reliable sea freight, air freight and warehousing — fully insured, expert handling.</p>
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ background: '#0B2665', color: '#fff', padding: '7px 18px', borderRadius: 8, fontSize: 9.5, fontWeight: 700 }}>Explore Services</span>
                <span style={{ background: '#eff6ff', color: '#0B2665', padding: '7px 18px', borderRadius: 8, fontSize: 9.5, fontWeight: 700, border: '1px solid #bfdbfe' }}>Get a Quote</span>
              </div>
              {/* Mini stats */}
              <div style={{ display: 'flex', gap: 20, marginTop: 24 }}>
                {[['Est. 2017','Established'],['East MY','Specialists'],['6 Days','Operational']].map(([v,l]) => (
                  <div key={l}>
                    <div style={{ fontWeight: 800, fontSize: 13, color: '#0B2665' }}>{v}</div>
                    <div style={{ fontSize: 8.5, color: '#94a3b8' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right: navy panel with GIF accent */}
            <div style={{ width: '45%', position: 'relative', background: '#0B2665', overflow: 'hidden', flexShrink: 0 }}>
              <img src={GIF_LOTTIE} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(11,38,101,0.6) 0%,rgba(29,78,216,0.4) 100%)' }} />
              {/* Orbital SVG */}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg viewBox="0 0 200 200" style={{ width: 200, height: 200, opacity: 0.7 }}>
                  <ellipse cx="100" cy="100" rx="88" ry="34" fill="none" stroke="#7ABDE0" strokeWidth="1.5" />
                  <ellipse cx="100" cy="100" rx="88" ry="34" fill="none" stroke="#93c5fd" strokeWidth="1.5" transform="rotate(60 100 100)" />
                  <ellipse cx="100" cy="100" rx="88" ry="34" fill="none" stroke="#60a5fa" strokeWidth="1.5" transform="rotate(-60 100 100)" />
                  <circle cx="100" cy="100" r="22" fill="rgba(122,189,224,0.25)" stroke="#7ABDE0" strokeWidth="1.5" />
                  <circle cx="100" cy="100" r="8" fill="#7ABDE0" />
                </svg>
              </div>
              <div style={{ position: 'absolute', bottom: 10, right: 12, fontSize: 7.5, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>
                Anim: LottieFiles · free license
              </div>
            </div>
          </div>
          {/* Below fold - light */}
          <MockStats light={true} />
          <div style={{ background: '#fff', padding: '10px 20px 4px', borderTop: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#94a3b8', marginBottom: 6 }}>Our Services</div>
          </div>
          <div style={{ background: '#fff' }}>
            <MockServices light={true} />
          </div>
          {/* CTA strip */}
          <div style={{ background: 'linear-gradient(90deg,#0B2665,#1d4ed8)', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: 11 }}>Ready to Ship with Confidence?</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Reach out to our logistics team today.</div>
            </div>
            <span style={{ background: '#fff', color: '#0B2665', padding: '6px 16px', borderRadius: 6, fontSize: 9, fontWeight: 700 }}>Contact Us Today</span>
          </div>
        </div>
        <div style={{ padding: '0 24px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['Light bg improves readability','Split layout creates visual interest','Navy panel maintains brand identity','Approachable for a wider audience'].map(n => (
            <span key={n} style={{ fontSize: 10, background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0', borderRadius: 20, padding: '3px 10px' }}>✓ {n}</span>
          ))}
        </div>
        {/* Footer note printed */}
        <div style={{ margin: '20px 24px 0', paddingTop: 12, borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 9, color: '#94a3b8' }}>Vision Total Logistics Sdn Bhd · Confidential Design Proposal · {date}</span>
          <span style={{ fontSize: 9, color: '#94a3b8' }}>visiontotallogistics.com.my</span>
        </div>
      </ConceptPage>
    </>
  )
}
