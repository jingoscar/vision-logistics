import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useSchedules } from '../hooks/useContent'
import SchedulePreviewModal from '../components/SchedulePreviewModal'
import FilterTabs from '../components/FilterTabs'
import { downloadScheduleImages } from '../lib/scheduleDownload'
import {
  DocumentArrowDownIcon,
  ArrowRightIcon,
  InformationCircleIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  PhotoIcon,
  Square2StackIcon,
} from '@heroicons/react/24/outline'

export default function SailingSchedule() {
  const { schedules: SCHEDULES } = useSchedules()
  const [preview, setPreview] = useState(null)
  const [filter, setFilter] = useState('All')
  const tags = [...new Set(SCHEDULES.map((s) => s.tag).filter(Boolean))]
  const visible = filter === 'All' ? SCHEDULES : SCHEDULES.filter((s) => s.tag === filter)

  return (
    <>
      <PageHero
        badge="Resources"
        title="Sailing Schedule"
        subtitle="Preview and download the latest sailing schedules for sea freight services from West to East Malaysia."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Notice banner */}
          <div className="flex items-start gap-3 bg-stone-100 border border-stone-200 rounded-2xl p-5 mb-12">
            <InformationCircleIcon className="w-5 h-5 text-stone-700 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-stone-600">
              <span className="font-semibold text-stone-800">Note: </span>
              Schedules are updated regularly. Contact our operations team if you need the most up-to-date information
              or a custom schedule not listed below.{' '}
              <Link to="/contact" className="text-stone-900 hover:underline font-medium">Contact us →</Link>
            </div>
          </div>

          <div className="text-center mb-12">
            <span className="text-stone-500 font-semibold text-sm uppercase tracking-widest">Preview &amp; Download</span>
            <h2 className="mt-3 text-3xl font-extrabold" style={{ color: '#1c1917' }}>
              Available Schedule Types
            </h2>
            <p className="mt-3 text-stone-500 text-sm">
              Click any schedule to open a full preview before you download.
            </p>
          </div>

          {tags.length > 1 && (
            <FilterTabs options={['All', ...tags]} value={filter} onChange={setFilter} />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {visible.map((s) => (
              <ScheduleCard key={s.id ?? s.title} schedule={s} onPreview={() => setPreview(s)} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-100 py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold mb-3" style={{ color: '#1c1917' }}>
            Need a Custom Booking?
          </h2>
          <p className="text-stone-500 text-sm mb-7">
            Reach out to our team for space availability and booking confirmation.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-stone-900/20"
          >
            Contact Us <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {preview && <SchedulePreviewModal schedule={preview} onClose={() => setPreview(null)} />}
    </>
  )
}

/* One schedule card: image thumbnail that opens a preview; quick download icon. */
function ScheduleCard({ schedule: s, onPreview }) {
  const [thumbError, setThumbError] = useState(false)
  const images = s.images?.length ? s.images : s.file ? [s.file] : []
  const cover = images[0] || ''
  const count = images.length

  const openPreview = () => onPreview()
  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onPreview()
    }
  }
  const downloadAll = (e) => {
    e.stopPropagation()
    downloadScheduleImages(images, s.title)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={openPreview}
      onKeyDown={onKeyDown}
      aria-label={`Preview ${s.title}`}
      className="group cursor-pointer bg-white border border-stone-100 rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 flex flex-col"
    >
      {/* Thumbnail */}
      <div className="relative h-52 bg-stone-100 overflow-hidden">
        {thumbError || !cover ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-stone-300">
            <PhotoIcon className="w-10 h-10" />
            <span className="text-xs text-stone-400">Preview not available yet</span>
          </div>
        ) : (
          <img
            src={cover}
            alt={`${s.title} preview`}
            loading="lazy"
            onError={() => setThumbError(true)}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        )}

        {/* Tag badge */}
        {s.tag && (
          <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full shadow-sm ${s.tagColor}`}>
            {s.tag}
          </span>
        )}

        {/* Multi-image badge */}
        {count > 1 && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-[11px] font-semibold text-white bg-stone-900/70 backdrop-blur px-2.5 py-1 rounded-full">
            <Square2StackIcon className="w-3.5 h-3.5" /> {count} images
          </span>
        )}

        {/* Quick download (doesn't open the preview) */}
        {count > 0 && (
          <button
            type="button"
            onClick={downloadAll}
            title={count > 1 ? `Download all ${count} images` : 'Download schedule'}
            aria-label={`Download ${s.title}`}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur text-stone-700 hover:bg-stone-900 hover:text-white flex items-center justify-center shadow-sm transition-colors"
          >
            <ArrowDownTrayIcon className="w-4 h-4" />
          </button>
        )}

        {/* Hover overlay hint */}
        <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/35 transition-colors duration-300 flex items-center justify-center">
          <span className="flex items-center gap-2 text-white font-semibold text-sm px-4 py-2 rounded-full bg-stone-900/90 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
            <EyeIcon className="w-4 h-4" /> Preview
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-extrabold text-base mb-2" style={{ color: '#1c1917' }}>{s.title}</h3>
        <p className="text-stone-500 text-sm leading-relaxed mb-5 flex-1">{s.desc}</p>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-stone-900 font-semibold text-sm">
            <EyeIcon className="w-4 h-4" /> Click to preview
          </span>
          {count > 0 && (
            <button
              type="button"
              onClick={downloadAll}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500 hover:text-stone-900 transition-colors"
            >
              <DocumentArrowDownIcon className="w-4 h-4" /> {count > 1 ? `Download all (${count})` : 'Download'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
