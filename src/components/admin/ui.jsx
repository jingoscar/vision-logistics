import { XMarkIcon } from '@heroicons/react/24/outline'

const NAVY = '#0B2665'

export function PageHeader({ title, subtitle, action }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
                <h1 className="text-2xl font-extrabold" style={{ color: NAVY }}>{title}</h1>
                {subtitle && <p className="text-slate-500 text-sm mt-1">{subtitle}</p>}
            </div>
            {action}
        </div>
    )
}

export function Card({ children, className = '' }) {
    return (
        <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm ${className}`}>{children}</div>
    )
}

export function SectionTitle({ children, description }) {
    return (
        <div className="mb-4">
            <h2 className="text-lg font-extrabold" style={{ color: NAVY }}>{children}</h2>
            {description && <p className="text-slate-500 text-sm mt-1">{description}</p>}
        </div>
    )
}

export function Label({ children, required }) {
    return (
        <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">
            {children} {required && <span className="text-red-500">*</span>}
        </label>
    )
}

const inputCls =
    'w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition'

export function TextField({ label, required, ...props }) {
    return (
        <div>
            {label && <Label required={required}>{label}</Label>}
            <input className={inputCls} {...props} />
        </div>
    )
}

export function TextArea({ label, required, rows = 4, ...props }) {
    return (
        <div>
            {label && <Label required={required}>{label}</Label>}
            <textarea rows={rows} className={`${inputCls} resize-none`} {...props} />
        </div>
    )
}

export function SelectField({ label, required, options, ...props }) {
    return (
        <div>
            {label && <Label required={required}>{label}</Label>}
            <select className={inputCls} {...props}>
                {options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
        </div>
    )
}

export function Button({ variant = 'primary', className = '', ...props }) {
    const variants = {
        primary: 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30',
        ghost: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50',
        danger: 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30',
        dangerGhost: 'bg-white border border-red-200 text-red-600 hover:bg-red-50',
    }
    return (
        <button
            className={`inline-flex items-center justify-center gap-2 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
            {...props}
        />
    )
}

export function Banner({ type = 'info', children, onClose }) {
    const styles = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error: 'bg-red-50 border-red-200 text-red-800',
        info: 'bg-blue-50 border-blue-200 text-blue-800',
        warn: 'bg-amber-50 border-amber-200 text-amber-800',
    }
    if (!children) return null
    return (
        <div className={`flex items-start gap-3 border rounded-xl px-4 py-3 text-sm ${styles[type]}`}>
            <span className="flex-1">{children}</span>
            {onClose && (
                <button onClick={onClose} className="opacity-60 hover:opacity-100" aria-label="Dismiss">
                    <XMarkIcon className="w-4 h-4" />
                </button>
            )}
        </div>
    )
}

export function Modal({ open, onClose, title, children, maxWidth = 'max-w-lg' }) {
    if (!open) return null
    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className={`relative bg-white rounded-2xl shadow-2xl w-full ${maxWidth} max-h-[90vh] overflow-y-auto`}>
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl">
                    <h3 className="font-extrabold text-base" style={{ color: NAVY }}>{title}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700" aria-label="Close">
                        <XMarkIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>
    )
}

export function Spinner() {
    return (
        <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
    )
}
