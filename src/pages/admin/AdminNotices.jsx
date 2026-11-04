import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { mapNotice } from '../../hooks/useContent'
import { BADGE_COLORS, NOTICE_CATEGORIES } from '../../content/defaults'
import {
    PageHeader,
    Card,
    Button,
    Banner,
    Modal,
    Spinner,
    TextField,
    TextArea,
    SelectField,
} from '../../components/admin/ui'
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    EyeIcon,
    EyeSlashIcon,
    CalendarDaysIcon,
} from '@heroicons/react/24/outline'

const EMPTY = {
    date: new Date().toISOString().slice(0, 10),
    category: NOTICE_CATEGORIES[0],
    category_color: BADGE_COLORS[0].value,
    title: '',
    body: '',
    urgent: false,
    published: true,
}

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function AdminNotices() {
    const [notices, setNotices] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [status, setStatus] = useState('')
    const [modalOpen, setModalOpen] = useState(false)
    const [editing, setEditing] = useState(null) // id or null (create)
    const [form, setForm] = useState(EMPTY)
    const [saving, setSaving] = useState(false)
    const [confirmDelete, setConfirmDelete] = useState(null)

    const load = useCallback(async () => {
        setLoading(true)
        const { data, error: err } = await supabase
            .from('notices')
            .select('*')
            .order('date', { ascending: false })
        if (err) setError(err.message)
        else setNotices(data.map(mapNotice))
        setLoading(false)
    }, [])

    useEffect(() => {
        load()
    }, [load])

    const openCreate = () => {
        setEditing(null)
        setForm(EMPTY)
        setModalOpen(true)
    }

    const openEdit = (n) => {
        setEditing(n.id)
        setForm({
            date: n.date,
            category: n.category,
            category_color: n.categoryColor,
            title: n.title,
            body: n.body,
            urgent: n.urgent,
            published: n.published,
        })
        setModalOpen(true)
    }

    const setField = (key) => (e) => {
        const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
        setForm((f) => ({ ...f, [key]: val }))
    }

    const categoryOptions = [
        ...(form.category && !NOTICE_CATEGORIES.includes(form.category) ? [form.category] : []),
        ...NOTICE_CATEGORIES,
    ].map((c) => ({ value: c, label: c }))

    const save = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        const payload = { ...form }
        const query = editing
            ? supabase.from('notices').update(payload).eq('id', editing)
            : supabase.from('notices').insert(payload)
        const { error: err } = await query
        setSaving(false)
        if (err) {
            setError(err.message)
            return
        }
        setModalOpen(false)
        setStatus(editing ? 'Notice updated.' : 'Notice created.')
        load()
    }

    const togglePublished = async (n) => {
        const { error: err } = await supabase
            .from('notices')
            .update({ published: !n.published })
            .eq('id', n.id)
        if (err) setError(err.message)
        else load()
    }

    const remove = async () => {
        const id = confirmDelete.id
        setConfirmDelete(null)
        const { error: err } = await supabase.from('notices').delete().eq('id', id)
        if (err) setError(err.message)
        else {
            setStatus('Notice deleted.')
            load()
        }
    }

    return (
        <div>
            <PageHeader
                title="Notices Board"
                subtitle="Announcements shown on the public /notices page."
                action={
                    <Button onClick={openCreate}>
                        <PlusIcon className="w-4 h-4" /> New Notice
                    </Button>
                }
            />

            {status && <div className="mb-4"><Banner type="success" onClose={() => setStatus('')}>{status}</Banner></div>}
            {error && <div className="mb-4"><Banner type="error" onClose={() => setError('')}>{error}</Banner></div>}

            {loading ? (
                <Spinner />
            ) : notices.length === 0 ? (
                <Card className="p-12 text-center text-slate-400">No notices yet. Create your first one.</Card>
            ) : (
                <div className="space-y-4">
                    {notices.map((n) => (
                        <Card key={n.id} className="p-5">
                            <div className="flex items-start gap-4">
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 mb-2">
                                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${n.categoryColor}`}>{n.category}</span>
                                        {n.urgent && <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-red-600 text-white">Urgent</span>}
                                        {!n.published && <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-600">Hidden</span>}
                                        <span className="flex items-center gap-1 text-xs text-slate-400">
                                            <CalendarDaysIcon className="w-3.5 h-3.5" />
                                            {formatDate(n.date)}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-sm mb-1" style={{ color: '#0B2665' }}>{n.title}</h3>
                                    <p className="text-slate-500 text-sm line-clamp-2">{n.body}</p>
                                </div>
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                    <button onClick={() => togglePublished(n)} title={n.published ? 'Hide' : 'Publish'} className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                                        {n.published ? <EyeIcon className="w-4.5 h-4.5" /> : <EyeSlashIcon className="w-4.5 h-4.5" />}
                                    </button>
                                    <button onClick={() => openEdit(n)} title="Edit" className="p-2 rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                                        <PencilSquareIcon className="w-4.5 h-4.5" />
                                    </button>
                                    <button onClick={() => setConfirmDelete(n)} title="Delete" className="p-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600">
                                        <TrashIcon className="w-4.5 h-4.5" />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Create / Edit modal */}
            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Notice' : 'New Notice'}>
                <form onSubmit={save} className="space-y-4">
                    <TextField label="Title" required value={form.title} onChange={setField('title')} placeholder="e.g. Updated Sailing Schedule — Q3 2025" />
                    <TextArea label="Body" required rows={5} value={form.body} onChange={setField('body')} placeholder="Announcement details…" />
                    <div className="grid grid-cols-2 gap-4">
                        <SelectField label="Category" required value={form.category} onChange={setField('category')} options={categoryOptions} />
                        <TextField label="Date" required type="date" value={form.date} onChange={setField('date')} />
                    </div>
                    <SelectField label="Tag Colour" value={form.category_color} onChange={setField('category_color')} options={BADGE_COLORS} />
                    <div className="flex flex-col gap-3 pt-1">
                        <label className="flex items-center gap-2.5 text-sm text-slate-700">
                            <input type="checkbox" checked={form.urgent} onChange={setField('urgent')} className="w-4 h-4 rounded accent-red-600" />
                            Mark as <strong>urgent</strong> (red highlight)
                        </label>
                        <label className="flex items-center gap-2.5 text-sm text-slate-700">
                            <input type="checkbox" checked={form.published} onChange={setField('published')} className="w-4 h-4 rounded accent-blue-600" />
                            Published (visible on the website)
                        </label>
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                        <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Notice'}</Button>
                    </div>
                </form>
            </Modal>

            {/* Delete confirm */}
            <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Delete Notice" maxWidth="max-w-md">
                <p className="text-slate-600 text-sm mb-6">
                    Delete <strong>{confirmDelete?.title}</strong>? This cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                    <Button variant="ghost" onClick={() => setConfirmDelete(null)}>Cancel</Button>
                    <Button variant="danger" onClick={remove}>Delete</Button>
                </div>
            </Modal>
        </div>
    )
}
