import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { mapSchedule } from '../../hooks/useContent'
import { BADGE_COLORS } from '../../content/defaults'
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
    Label,
} from '../../components/admin/ui'
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    DocumentArrowDownIcon,
    ArrowUpTrayIcon,
} from '@heroicons/react/24/outline'

const STORAGE_BUCKET = 'schedules'

const EMPTY = {
    title: '',
    description: '',
    tag: '',
    tag_color: BADGE_COLORS[0].value,
    file_url: '',
    sort_order: 0,
}

export default function AdminSchedules() {
    const [rows, setRows] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [status, setStatus] = useState('')
    const [modalOpen, setModalOpen] = useState(false)
    const [editing, setEditing] = useState(null)
    const [form, setForm] = useState(EMPTY)
    const [saving, setSaving] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [confirmDelete, setConfirmDelete] = useState(null)

    const load = useCallback(async () => {
        setLoading(true)
        const { data, error: err } = await supabase
            .from('schedules')
            .select('*')
            .order('sort_order', { ascending: true })
        if (err) setError(err.message)
        else setRows(data)
        setLoading(false)
    }, [])

    useEffect(() => {
        load()
    }, [load])

    const openCreate = () => {
        setEditing(null)
        setForm({ ...EMPTY, sort_order: rows.length })
        setModalOpen(true)
    }

    const openEdit = (row) => {
        setEditing(row.id)
        setForm({
            title: row.title,
            description: row.description,
            tag: row.tag,
            tag_color: row.tag_color,
            file_url: row.file_url,
            sort_order: row.sort_order,
        })
        setModalOpen(true)
    }

    const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

    const handleUpload = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return
        if (file.type !== 'application/pdf') {
            setError('Please upload a PDF file.')
            return
        }
        setUploading(true)
        setError('')
        const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '-')
        const path = `${Date.now()}-${safeName}`
        const { error: upErr } = await supabase.storage.from(STORAGE_BUCKET).upload(path, file, {
            cacheControl: '3600',
            upsert: false,
            contentType: 'application/pdf',
        })
        if (upErr) {
            setUploading(false)
            setError(`Upload failed: ${upErr.message}`)
            return
        }
        const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path)
        setForm((f) => ({ ...f, file_url: data.publicUrl }))
        setUploading(false)
        setStatus('PDF uploaded. Remember to save.')
    }

    const save = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        const payload = { ...form, sort_order: Number(form.sort_order) || 0 }
        const query = editing
            ? supabase.from('schedules').update(payload).eq('id', editing)
            : supabase.from('schedules').insert(payload)
        const { error: err } = await query
        setSaving(false)
        if (err) {
            setError(err.message)
            return
        }
        setModalOpen(false)
        setStatus(editing ? 'Schedule updated.' : 'Schedule created.')
        load()
    }

    const remove = async () => {
        const id = confirmDelete.id
        setConfirmDelete(null)
        const { error: err } = await supabase.from('schedules').delete().eq('id', id)
        if (err) setError(err.message)
        else {
            setStatus('Schedule deleted.')
            load()
        }
    }

    return (
        <div>
            <PageHeader
                title="Sailing Schedule"
                subtitle="Schedule cards and downloadable PDFs on the public /sailing-schedule page."
                action={
                    <Button onClick={openCreate}>
                        <PlusIcon className="w-4 h-4" /> New Schedule
                    </Button>
                }
            />

            {status && <div className="mb-4"><Banner type="success" onClose={() => setStatus('')}>{status}</Banner></div>}
            {error && <div className="mb-4"><Banner type="error" onClose={() => setError('')}>{error}</Banner></div>}

            {loading ? (
                <Spinner />
            ) : rows.length === 0 ? (
                <Card className="p-12 text-center text-slate-400">No schedules yet. Create your first one.</Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {rows.map(mapSchedule).map((s) => (

                        <Card key={s.id} className="p-5">
                            <div className="flex items-start justify-between mb-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                                    <DocumentArrowDownIcon className="w-5 h-5 text-blue-700" />
                                </div>
                                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${s.tagColor}`}>{s.tag}</span>
                            </div>
                            <h3 className="font-bold text-sm mb-1" style={{ color: '#0B2665' }}>{s.title}</h3>
                            <p className="text-slate-500 text-sm line-clamp-2 mb-3">{s.desc}</p>
                            <div className="flex items-center justify-between">
                                {s.file ? (
                                    <a href={s.file} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline truncate max-w-[55%]">
                                        View PDF ↗
                                    </a>
                                ) : (
                                    <span className="text-xs text-amber-500">No PDF</span>
                                )}
                                <div className="flex items-center gap-1.5">
                                    <button onClick={() => openEdit(rows.find((r) => r.id === s.id))} title="Edit" className="p-2 rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                                        <PencilSquareIcon className="w-4.5 h-4.5" />
                                    </button>
                                    <button onClick={() => setConfirmDelete(s)} title="Delete" className="p-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600">
                                        <TrashIcon className="w-4.5 h-4.5" />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Schedule' : 'New Schedule'}>
                <form onSubmit={save} className="space-y-4">
                    <TextField label="Title" required value={form.title} onChange={setField('title')} placeholder="e.g. Dry / Ambient Schedule" />
                    <TextArea label="Description" required rows={3} value={form.description} onChange={setField('description')} placeholder="Short description of this schedule…" />
                    <div className="grid grid-cols-2 gap-4">
                        <TextField label="Tag" required value={form.tag} onChange={setField('tag')} placeholder="e.g. LCL" />
                        <SelectField label="Tag Colour" value={form.tag_color} onChange={setField('tag_color')} options={BADGE_COLORS} />
                    </div>
                    <TextField label="Sort Order" type="number" value={form.sort_order} onChange={setField('sort_order')} placeholder="0" />

                    <div>
                        <Label>Schedule PDF</Label>
                        <div className="flex items-center gap-3">
                            <label className="inline-flex items-center gap-2 cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors">
                                <ArrowUpTrayIcon className="w-4 h-4" />
                                {uploading ? 'Uploading…' : 'Upload PDF'}
                                <input type="file" accept="application/pdf" className="hidden" onChange={handleUpload} disabled={uploading} />
                            </label>
                            {form.file_url && (
                                <a href={form.file_url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline truncate">
                                    Current PDF ↗
                                </a>
                            )}
                        </div>
                        <TextField
                            label="…or PDF URL / path"
                            value={form.file_url}
                            onChange={setField('file_url')}
                            placeholder="/schedules/dry-ambient.pdf or https://…"
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button type="submit" disabled={saving || uploading}>{saving ? 'Saving…' : 'Save Schedule'}</Button>
                    </div>
                </form>
            </Modal>

            <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Delete Schedule" maxWidth="max-w-md">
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
