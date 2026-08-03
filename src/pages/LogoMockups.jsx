import { useState } from 'react'
import { CheckIcon } from '@heroicons/react/24/outline'

/* Atom SVG — matches the actual VISION logo atom */
function AtomIcon({ height = '3.2rem', color = '#7ABDE0' }) {
  return (
    <svg
      viewBox="0 0 56 56"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', height, width: height, flexShrink: 0 }}
    >
      {/* Orbital ellipses — rounder proportions matching the real logo */}
      <ellipse cx="28" cy="28" rx="22" ry="13" fill="none" stroke={color} strokeWidth="3" />
      <ellipse cx="28" cy="28" rx="22" ry="13" fill="none" stroke={color} strokeWidth="3"
        transform="rotate(60 28 28)" />
      <ellipse cx="28" cy="28" rx="22" ry="13" fill="none" stroke={color} strokeWidth="3"
        transform="rotate(-60 28 28)" />
      {/* Layered nucleus: outer light ring → dark middle → light center dot */}
      <circle cx="28" cy="28" r="8" fill={color} />
      <circle cx="28" cy="28" r="5" fill="rgba(0,0,0,0.55)" />
      <circle cx="28" cy="28" r="3" fill={color} opacity="0.9" />
    </svg>
  )
}

/* VISION logo: "VISI" + Atom + "N" */
function VisionLogo({ textColor = '#FFFFFF', atomColor = '#7ABDE0', fontSize = '3rem' }) {
  const atomH = `${parseFloat(fontSize) * 1.05}rem`
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0px',
      fontFamily: '"Impact", "Anton", "Franklin Gothic Heavy", "Arial Black", sans-serif',
      fontSize,
      fontWeight: 400,
      color: textColor,
      letterSpacing: '0.03em',
      lineHeight: 1,
      userSelect: 'none',
      textTransform: 'uppercase',
    }}>
      <span>VISI</span>
      <AtomIcon height={atomH} color={atomColor} />
      <span>N</span>
    </div>
  )
}

const DESIGNS = [
  /* ── PATCHES GRADIENT (4 hard-stop shades of same hue, diagonal) ── */
  {
    id: 'A',
    name: 'Navy Cascade',
    desc: '4 shades of deep navy — darkest to medium, hard diagonal patches.',
    textColor: '#FFFFFF',
    cardBg: { background: 'linear-gradient(135deg, #030d1e 0% 25%, #061230 25% 50%, #0B2665 50% 75%, #1a3d7a 75% 100%)' },
    overlay: null, glass: false, wrapBg: null,
  },
  {
    id: 'B',
    name: 'Crimson Cascade',
    desc: '4 shades of crimson red — dark to bold red, hard diagonal patches.',
    textColor: '#FFFFFF',
    cardBg: { background: 'linear-gradient(135deg, #3b0505 0% 25%, #7f1d1d 25% 50%, #b91c1c 50% 75%, #dc2626 75% 100%)' },
    overlay: null, glass: false, wrapBg: null,
  },
  {
    id: 'C',
    name: 'Forest Cascade',
    desc: '4 shades of forest green — rich dark to vivid green, hard diagonal patches.',
    textColor: '#FFFFFF',
    cardBg: { background: 'linear-gradient(135deg, #052e16 0% 25%, #14532d 25% 50%, #166534 50% 75%, #15803d 75% 100%)' },
    overlay: null, glass: false, wrapBg: null,
  },
  {
    id: 'D',
    name: 'Indigo Cascade',
    desc: '4 shades of deep indigo — darkest to vivid indigo, hard diagonal patches.',
    textColor: '#FFFFFF',
    cardBg: { background: 'linear-gradient(135deg, #1e1b4b 0% 25%, #312e81 25% 50%, #3730a3 50% 75%, #4338ca 75% 100%)' },
    overlay: null, glass: false, wrapBg: null,
  },
  /* ── VERTICAL LINE GRADIENT (4 equal-width stripes of same hue, repeating) ── */
  {
    id: 'E',
    name: 'Ocean Lines',
    desc: '4 blue shades as equal vertical stripes — bold, rhythmic, nautical.',
    textColor: '#FFFFFF',
    cardBg: {
      backgroundImage: 'repeating-linear-gradient(90deg, #0c1445 0px, #0c1445 30px, #0B2665 30px, #0B2665 60px, #1e3a8a 60px, #1e3a8a 90px, #2563eb 90px, #2563eb 120px)',
    },
    overlay: null, glass: false, wrapBg: null,
  },
  {
    id: 'F',
    name: 'Ember Lines',
    desc: '4 amber-orange shades as vertical stripes — warm, fiery contrast to the atom.',
    textColor: '#FFFFFF',
    cardBg: {
      backgroundImage: 'repeating-linear-gradient(90deg, #431407 0px, #431407 30px, #7c2d12 30px, #7c2d12 60px, #b45309 60px, #b45309 90px, #d97706 90px, #d97706 120px)',
    },
    overlay: null, glass: false, wrapBg: null,
  },
  {
    id: 'G',
    name: 'Graphite Lines',
    desc: '4 charcoal-slate shades as vertical stripes — neutral, structured, minimal.',
    textColor: '#FFFFFF',
    cardBg: {
      backgroundImage: 'repeating-linear-gradient(90deg, #0f172a 0px, #0f172a 30px, #1e293b 30px, #1e293b 60px, #334155 60px, #334155 90px, #475569 90px, #475569 120px)',
    },
    overlay: null, glass: false, wrapBg: null,
  },
  {
    id: 'H',
    name: 'Violet Lines',
    desc: '4 violet-purple shades as vertical stripes — rich, regal, high contrast.',
    textColor: '#FFFFFF',
    cardBg: {
      backgroundImage: 'repeating-linear-gradient(90deg, #2e1065 0px, #2e1065 30px, #4c1d95 30px, #4c1d95 60px, #5b21b6 60px, #5b21b6 90px, #7c3aed 90px, #7c3aed 120px)',
    },
    overlay: null, glass: false, wrapBg: null,
  },
  /* ── MESH / AURORA GRADIENT (soft radial blobs blended, 4 colours) ── */
  {
    id: 'I',
    name: 'Tropical Aurora',
    desc: 'Soft radial mesh of coral, orange, yellow & mint — warm and vibrant.',
    textColor: '#0B2665',
    cardBg: {
      background: [
        'radial-gradient(ellipse at 15% 20%, rgba(134,239,172,0.75) 0%, transparent 52%)',
        'radial-gradient(ellipse at 85% 22%, rgba(196,181,253,0.70) 0%, transparent 50%)',
        'radial-gradient(ellipse at 50% 68%, rgba(253,224,71,0.88) 0%, transparent 48%)',
        'radial-gradient(ellipse at 72% 48%, rgba(251,146,60,0.72) 0%, transparent 46%)',
        '#fff8f0',
      ].join(', '),
    },
    overlay: null, glass: false, wrapBg: null,
  },
  {
    id: 'J',
    name: 'Sunset Bloom',
    desc: 'Soft radial mesh of pink, lavender, amber & peach — dreamy sunset feel.',
    textColor: '#0B2665',
    cardBg: {
      background: [
        'radial-gradient(ellipse at 80% 18%, rgba(249,168,212,0.80) 0%, transparent 50%)',
        'radial-gradient(ellipse at 18% 28%, rgba(196,181,253,0.65) 0%, transparent 52%)',
        'radial-gradient(ellipse at 50% 72%, rgba(253,186,116,0.85) 0%, transparent 46%)',
        'radial-gradient(ellipse at 28% 68%, rgba(252,211,77,0.72) 0%, transparent 46%)',
        '#fff5f5',
      ].join(', '),
    },
    overlay: null, glass: false, wrapBg: null,
  },
  {
    id: 'K',
    name: 'Dark Aurora',
    desc: 'Dark mesh of deep violet, dark emerald, crimson & dark amber — moody aurora.',
    textColor: '#FFFFFF',
    cardBg: {
      background: [
        'radial-gradient(ellipse at 10% 30%, rgba(109,40,217,0.92) 0%, transparent 55%)',
        'radial-gradient(ellipse at 84% 18%, rgba(6,78,59,0.85) 0%, transparent 48%)',
        'radial-gradient(ellipse at 58% 76%, rgba(159,18,57,0.88) 0%, transparent 48%)',
        'radial-gradient(ellipse at 22% 74%, rgba(146,64,14,0.82) 0%, transparent 46%)',
        '#0d0520',
      ].join(', '),
    },
    overlay: null, glass: false, wrapBg: null,
  },
  {
    id: 'L',
    name: 'Dark Ember Mesh',
    desc: 'Dark mesh of deep crimson, dark forest, dark amber & midnight indigo — rich and bold.',
    textColor: '#FFFFFF',
    cardBg: {
      background: [
        'radial-gradient(ellipse at 18% 16%, rgba(159,18,57,0.90) 0%, transparent 50%)',
        'radial-gradient(ellipse at 82% 26%, rgba(20,83,45,0.82) 0%, transparent 46%)',
        'radial-gradient(ellipse at 50% 64%, rgba(120,53,15,0.95) 0%, transparent 54%)',
        'radial-gradient(ellipse at 74% 80%, rgba(30,27,75,0.85) 0%, transparent 46%)',
        '#0a0810',
      ].join(', '),
    },
    overlay: null, glass: false, wrapBg: null,
  },
]

function LogoCard({ design }) {
  const card = (
    <div
      className="relative flex items-center justify-center rounded-2xl overflow-hidden"
      style={{ minHeight: '180px', ...design.cardBg }}
    >
      {/* Diagonal pattern overlay (B) */}
      {design.overlay && (
        <div className="absolute inset-0 rounded-2xl" style={design.overlay} />
      )}

      {/* Glass fade label (C) */}
      {design.glass && (
        <span className="absolute top-3 right-4 text-[9px] font-medium tracking-widest uppercase italic"
          style={{ color: 'rgba(255,255,255,0.22)' }}>
          fades →
        </span>
      )}

      {/* Logo */}
      <div className="relative z-10 px-12 py-10">
        <VisionLogo textColor={design.textColor ?? '#FFFFFF'} />
      </div>
    </div>
  )

  if (design.wrapBg) {
    return (
      <div className="rounded-2xl overflow-hidden p-[3px]" style={design.wrapBg}>
        {card}
      </div>
    )
  }
  return card
}

export default function LogoMockups() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="pt-16 min-h-screen" style={{ background: '#f1f5f9' }}>

      <div className="bg-white border-b border-slate-200 py-10 px-6 text-center">
        <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Design Review</span>
        <h1 className="mt-2 text-3xl font-extrabold" style={{ color: '#0B2665' }}>Logo Design Mockups</h1>
        <p className="mt-3 text-slate-500 text-sm max-w-md mx-auto">
          Same VISION logo — four different background treatments.
          Font and atom icon preserved. Pick your favourite.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10">
          {DESIGNS.map((design) => (
            <div key={design.id}>
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full text-white text-sm font-extrabold flex items-center justify-center shadow-md flex-shrink-0"
                    style={{ background: selected === design.id ? '#16a34a' : '#2563eb' }}
                  >
                    {design.id}
                  </div>
                  <span className="font-bold text-slate-800 text-sm">{design.name}</span>
                </div>
                <button
                  onClick={() => setSelected(design.id)}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full border transition-all duration-200 ${
                    selected === design.id
                      ? 'bg-green-600 border-green-600 text-white shadow'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-blue-500 hover:text-blue-600'
                  }`}
                >
                  {selected === design.id
                    ? <><CheckIcon className="w-3.5 h-3.5" /> Selected!</>
                    : 'Choose This'}
                </button>
              </div>

              <LogoCard design={design} />

              <p className="text-xs text-slate-400 mt-2.5 px-1 leading-relaxed">{design.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center">
          <p className="text-slate-600 text-sm">
            The font is <strong>Impact / Anton</strong> — matching the bold, condensed style of your original logo.
            Once confirmed, the chosen design will be applied as the live logo across the entire site.
          </p>
        </div>
      </div>

      {selected && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-green-600 text-white px-8 py-4 rounded-full shadow-2xl font-semibold text-sm whitespace-nowrap">
          <CheckIcon className="w-5 h-5" />
          Design {selected} — &ldquo;{DESIGNS.find(d => d.id === selected)?.name}&rdquo; selected!
        </div>
      )}
    </div>
  )
}
