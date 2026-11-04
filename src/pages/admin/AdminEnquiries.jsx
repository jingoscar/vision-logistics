import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { PageHeader, Card, Button, Banner, Modal, Spinner } from '../../components/admin/ui'
import { EnvelopeIcon, PhoneIcon, TrashIcon, ArchiveBoxIcon, InboxIcon } from '@heroicons/react/24/outline'

const FILTERS = [
    { value: 'new', label: 'New' },
    { value: 'read', label: 'Read' },
    { value: 'archived', label: 'Archived' },
    { value: 'all', label: 'All' },
]

function formatDateTime(value) {
    return new Date(value).toLocaleString('en-MY', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })
}

function TypeBadge({ type }) {
    return type === 'quotation'
        ? <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700">Quotation</span>
        : <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">Enquiry</span>
}

export default function AdminEnquiries() {
    const [rows, setRows] = useState([])
    const [filter, setFilter] = useState('new')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [selected, setSelected] = useState(null)
    const [confirmDelete, setConfirmDelete] = useState(null)

    const load = useCallback(async () => {
        setLoading(true)
        let query = supabase.from('enquiries').select('*').order('created_at', { ascending: false })
        if (filter !== 'all') query = query.eq('status', filter)
        const { data, error: err } = await query
        if (err) setError(err.message)
        else setRows(data)
        setLoading(false)
    }, [filter])

    useEffect(() => {
        load()
    }, [load])

    const setStatus = async (row, status) => {
        const { error: err } = await supabase.from('enquiries').update({ status }).eq('id', row.id)
        if (err) {
            setError(err.message)
            return false
        }
        load()
        return true
    }

    const open = async (row) => {
        setSelected(row)
        if (row.status === 'new' && (await setStatus(row, 'read'))) {
            setSelected({ ...row, status: 'read' })
        }
    }

    const archive = async (row) => {
        if (await setStatus(row, 'archived')) setSelected(null)
    }

    const remove = async () => {
        const id = confirmDelete.id
        setConfirmDelete(null)
        setSelected(null)
        const { error: err } = await supabase.from('enquiries').delete().eq('id', id)
        if (err) setError(err.message)
        else load()
    }

    return (
        <div className="max-w-5xl">
            <PageHeader title="Enquiries" subtitle="Messages and quotation requests sent from the Contact page form." />

            {error && <div className="mb-4"><Banner type="error" onClose={() => setError('')}>{error}</Banner></div>}

            <div className="flex flex-wrap gap-2 mb-6">
                {FILTERS.map((f) => (
                    <button
                        key={f.value}
                        onClick={() => setFilter(f.value)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${filter === f.value ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {loading ? (
                <Spinner />
            ) : rows.length === 0 ? (
                <Card className="p-12 text-center text-slate-400">
                    <InboxIcon className="w-10 h-10 mx-auto mb-3 opacity-50" />
                    No enquiries here.
                </Card>
            ) : (
                <div className="space-y-3">
                    {rows.map((row) => (
                        <button key={row.id} onClick={() => open(row)} className="block w-full text-left">
                            <Card className={`p-5 hover:shadow-md transition-shadow ${row.status === 'new' ? 'border-blue-200' : ''}`}>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                    {row.status === 'new' && <span className="w-2 h-2 rounded-full bg-blue-600" aria-label="New" />}
                                    <TypeBadge type={row.type} />
                                    {row.service && <span className="text-xs text-slate-500">{row.service}</span>}
                                    <span className="text-xs text-slate-400 ml-auto">{formatDateTime(row.created_at)}</span>
                                </div>
                                <p className="font-bold text-sm text-slate-800">
                                    {row.name}{row.company ? <span className="font-normal text-slate-500"> · {row.company}</span> : null}
                                </p>
                                <p className="text-slate-500 text-sm line-clamp-1">{row.message}</p>
                            </Card>
                        </button>
                    ))}
                </div>
            )}

            <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.type === 'quotation' ? 'Quotation Request' : 'Enquiry'} maxWidth="max-w-2xl">
                {selected && (
                    <div className="space-y-5">
                        <div className="flex flex-wrap items-center gap-2">
                            <TypeBadge type={selected.type} />
                            <span className="text-xs text-slate-400">{formatDateTime(selected.created_at)}</span>
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div><dt className="text-xs font-semibold text-slate-500 uppercase">Name</dt><dd className="text-slate-800">{selected.name}</dd></div>
                            <div><dt className="text-xs font-semibold text-slate-500 uppercase">Company</dt><dd className="text-slate-800">{selected.company || '—'}</dd></div>
                            <div><dt className="text-xs font-semibold text-slate-500 uppercase">Email</dt><dd><a href={`mailto:${selected.email}`} className="text-blue-600 hover:underline break-all">{selected.email}</a></dd></div>
                            <div><dt className="text-xs font-semibold text-slate-500 uppercase">Phone</dt><dd>{selected.phone ? <a href={`tel:${selected.phone}`} className="text-blue-600 hover:underline">{selected.phone}</a> : '—'}</dd></div>
                            <div className="sm:col-span-2"><dt className="text-xs font-semibold text-slate-500 uppercase">Service</dt><dd className="text-slate-800">{selected.service || '—'}</dd></div>
                        </dl>
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase mb-1.5">Message</p>
                            <p className="text-sm text-slate-700 whitespace-pre-line bg-slate-50 border border-slate-200 rounded-xl p-4">{selected.message}</p>
                        </div>
                        <div className="flex flex-wrap justify-end gap-3 pt-2">
                            <Button variant="dangerGhost" onClick={() => setConfirmDelete(selected)}>
                                <TrashIcon className="w-4 h-4" /> Delete
                            </Button>
                            {selected.status !== 'archived' && (
                                <Button variant="ghost" onClick={() => archive(selected)}>
                                    <ArchiveBoxIcon className="w-4 h-4" /> Archive
                                </Button>
                            )}
                            {selected.phone && (
                                <a href={`tel:${selected.phone}`} className="inline-flex items-center gap-2 font-semibold px-5 py-2.5 rounded-xl text-sm bg-white border border-slate-200 text-slate-700 hover:bg-slate-50">
                                    <PhoneIcon className="w-4 h-4" /> Call
                                </a>
                            )}
                            <a
                                href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: Your ${selected.type === 'quotation' ? 'quotation request' : 'enquiry'} to Vision Total Logistics`)}`}
                                className="inline-flex items-center gap-2 font-semibold px-5 py-2.5 rounded-xl text-sm bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30"
                            >
                                <EnvelopeIcon className="w-4 h-4" /> Reply by Email
                            </a>
                        </div>
                    </div>
                )}
            </Modal>

            <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Delete Enquiry" maxWidth="max-w-md">
                <p className="text-slate-600 text-sm mb-6">
                    Delete the enquiry from <strong>{confirmDelete?.name}</strong>? This cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                    <Button variant="ghost" onClick={() => setConfirmDelete(null)}>Cancel</Button>
                    <Button variant="danger" onClick={remove}>Delete</Button>
                </div>
            </Modal>
        </div>
    )
}
