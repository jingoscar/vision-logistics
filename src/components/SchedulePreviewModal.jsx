import { useEffect, useRef, useState, useCallback } from 'react'
import {
    XMarkIcon,
    ArrowDownTrayIcon,
    ArrowTopRightOnSquareIcon,
    MagnifyingGlassPlusIcon,
    MagnifyingGlassMinusIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    PhotoIcon,
} from '@heroicons/react/24/outline'
import { downloadScheduleImages } from '../lib/scheduleDownload'

const NAVY = '#1c1917'

/**
 * Full-screen preview popup for a sailing schedule.
 * Supports multiple images via a carousel (arrows, dots, counter, swipe,
 * arrow keys) and a fit / actual-size toggle so visitors can read the
 * schedule before downloading.
 */
export default function SchedulePreviewModal({ schedule, onClose }) {
    const images = (schedule?.images?.length ? schedule.images : schedule?.file ? [schedule.file] : []).filter(Boolean)
    const total = images.length

    const [index, setIndex] = useState(0)
    const [loaded, setLoaded] = useState(false)
    const [errored, setErrored] = useState(false)
    const [actualSize, setActualSize] = useState(false)
    const closeRef = useRef(null)
    const touchStartX = useRef(null)

    const url = images[index] || ''
    const isPdf = /\.pdf(?:$|[?#])/i.test(url)

    const go = useCallback(
        (dir) => {
            if (total <= 1) return
            setIndex((i) => (i + dir + total) % total)
        },
        [total],
    )

    // Reset per-image state whenever the active slide changes.
    useEffect(() => {
        setLoaded(false)
        setErrored(false)
        setActualSize(false)
    }, [index])

    // Esc to close, arrow keys to navigate, lock body scroll while open.
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose()
            else if (e.key === 'ArrowLeft') go(-1)
            else if (e.key === 'ArrowRight') go(1)
        }
        document.addEventListener('keydown', onKey)
        const prev = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeRef.current?.focus()
        return () => {
            document.removeEventListener('keydown', onKey)
            document.body.style.overflow = prev
        }
    }, [onClose, go])

    if (!schedule) return null

    const onTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX
    }
    const onTouchEnd = (e) => {
        if (touchStartX.current == null) return
        const dx = e.changedTouches[0].clientX - touchStartX.current
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1)
        touchStartX.current = null
    }

    return (
        <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${schedule.title} preview`}
        >
            <div className="absolute inset-0 bg-stone-900/70 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-3.5 border-b border-stone-100">
                    <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2.5">
                            <h3 className="font-extrabold text-sm sm:text-base truncate" style={{ color: NAVY }}>
                                {schedule.title}
                            </h3>
                            {schedule.tag && (
                                <span className={`hidden sm:inline text-[11px] font-bold px-2.5 py-0.5 rounded-full ${schedule.tagColor}`}>
                                    {schedule.tag}
                                </span>
                            )}
                        </div>
                        {schedule.desc && <p className="text-xs text-stone-500 mt-0.5 truncate">{schedule.desc}</p>}
                    </div>
                    {total > 1 && (
                        <span className="flex-shrink-0 text-xs font-semibold text-stone-500 bg-stone-100 rounded-full px-3 py-1 tabular-nums">
                            {index + 1} / {total}
                        </span>
                    )}
                    <button
                        ref={closeRef}
                        onClick={onClose}
                        className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-stone-500 hover:bg-stone-100 hover:text-stone-800 transition-colors"
                        aria-label="Close preview"
                    >
                        <XMarkIcon className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <div
                    className="relative flex-1 overflow-auto bg-stone-100"
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                >
                    {/* Loading */}
                    {!loaded && !errored && !isPdf && total > 0 && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-stone-400 pointer-events-none">
                            <div className="w-8 h-8 border-2 border-stone-900 border-t-transparent rounded-full animate-spin" />
                            <span className="text-xs">Loading preview…</span>
                        </div>
                    )}

                    {/* Content */}
                    {total === 0 || errored ? (
                        <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-center px-6 py-16">
                            <PhotoIcon className="w-12 h-12 text-stone-300" />
                            <p className="text-sm font-semibold text-stone-600">Preview unavailable</p>
                            <p className="text-xs text-stone-400 max-w-xs">
                                {total === 0
                                    ? 'No images have been added to this schedule yet.'
                                    : 'This image can’t be previewed right now. You can still download it or open it in a new tab.'}
                            </p>
                        </div>
                    ) : isPdf ? (
                        <iframe title={`${schedule.title} preview`} src={url} className="w-full h-[75vh] bg-white" />
                    ) : (
                        <div className={`flex min-h-full ${actualSize ? '' : 'items-center justify-center p-4'}`}>
                            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
                            <img
                                key={url}
                                src={url}
                                alt={`${schedule.title} — page ${index + 1}`}
                                onLoad={() => setLoaded(true)}
                                onError={() => setErrored(true)}
                                onClick={() => setActualSize((v) => !v)}
                                className={
                                    actualSize
                                        ? 'w-full max-w-none cursor-zoom-out'
                                        : `max-h-[74vh] w-auto max-w-full object-contain cursor-zoom-in rounded-lg shadow-sm transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`
                                }
                            />
                        </div>
                    )}

                    {/* Prev / Next arrows */}
                    {total > 1 && (
                        <>
                            <button
                                onClick={() => go(-1)}
                                aria-label="Previous image"
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-stone-700 shadow-lg flex items-center justify-center transition-colors"
                            >
                                <ChevronLeftIcon className="w-6 h-6" />
                            </button>
                            <button
                                onClick={() => go(1)}
                                aria-label="Next image"
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-stone-700 shadow-lg flex items-center justify-center transition-colors"
                            >
                                <ChevronRightIcon className="w-6 h-6" />
                            </button>
                        </>
                    )}
                </div>

                {/* Dot indicators */}
                {total > 1 && (
                    <div className="flex items-center justify-center gap-2 py-3 bg-white border-t border-stone-100">
                        {images.map((img, i) => (
                            <button
                                key={img + i}
                                onClick={() => setIndex(i)}
                                aria-label={`Go to image ${i + 1}`}
                                aria-current={i === index}
                                className={`rounded-full transition-all ${i === index ? 'w-6 h-2.5 bg-stone-900' : 'w-2.5 h-2.5 bg-stone-300 hover:bg-stone-400'
                                    }`}
                            />
                        ))}
                    </div>
                )}

                {/* Footer actions */}
                <div className="flex items-center gap-2 px-4 sm:px-5 py-3 border-t border-stone-100 bg-white">
                    {!isPdf && !errored && total > 0 && (
                        <button
                            onClick={() => setActualSize((v) => !v)}
                            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 px-3 py-2 rounded-lg hover:bg-stone-100 transition-colors"
                        >
                            {actualSize ? <MagnifyingGlassMinusIcon className="w-4 h-4" /> : <MagnifyingGlassPlusIcon className="w-4 h-4" />}
                            {actualSize ? 'Fit to screen' : 'Actual size'}
                        </button>
                    )}

                    <div className="flex-1" />

                    {url && (
                        <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 px-4 py-2.5 rounded-xl transition-colors"
                        >
                            <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                            <span className="hidden sm:inline">Open in new tab</span>
                            <span className="sm:hidden">Open</span>
                        </a>
                    )}
                    {total > 0 && (
                        <button
                            onClick={() => downloadScheduleImages(images, schedule.title)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-stone-900 hover:bg-stone-700 px-4 py-2.5 rounded-xl transition-colors shadow-lg shadow-stone-900/20"
                        >
                            <ArrowDownTrayIcon className="w-4 h-4" />
                            {total > 1 ? `Download all (${total})` : 'Download'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
