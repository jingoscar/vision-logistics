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
    ArrowUpTrayIcon,
    PhotoIcon,
    XMarkIcon,
    ChevronUpIcon,
    ChevronDownIcon,
} from '@heroicons/react/24/outline'

const STORAGE_BUCKET = 'schedules'

const ACCEPTED_IMAGE = /^image\//

const EMPTY = {
    title: '',
    description: '',
    tag: '',
    tag_color: BADGE_COLORS[0].value,
    images: [],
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
    const [urlInput, setUrlInput] = useState('')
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
        setUrlInput('')
        setModalOpen(true)
    }

    const openEdit = (row) => {
        setEditing(row.id)
        setForm({
            title: row.title,
            description: row.description,
            tag: row.tag,
            tag_color: row.tag_color,
            images:
                Array.isArray(row.images) && row.images.length > 0
                    ? row.images.filter(Boolean)
                    : row.file_url
                        ? [row.file_url]
                        : [],
            sort_order: row.sort_order,
        })
        setUrlInput('')
        setModalOpen(true)
    }

    const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

    const addImage = (url) => {
        const trimmed = (url || '').trim()
        if (!trimmed) return
        setForm((f) => (f.images.includes(trimmed) ? f : { ...f, images: [...f.images, trimmed] }))
    }

    const removeImage = (i) => setForm((f) => ({ ...f, images: f.images.filter((_, idx) => idx !== i) }))

    const moveImage = (i, dir) => {
        setForm((f) => {
            const j = i + dir
            if (j < 0 || j >= f.images.length) return f
            const next = [...f.images]
                ;[next[i], next[j]] = [next[j], next[i]]
            return { ...f, images: next }
        })
    }

    const handleUpload = async (e) => {
        const files = Array.from(e.target.files || [])
        if (files.length === 0) return
        setUploading(true)
        setError('')
        const uploaded = []
        for (const file of files) {
            if (!ACCEPTED_IMAGE.test(file.type)) {
                setError(`"${file.name}" is not an image and was skipped.`)
                continue
            }
            const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '-')
            const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`
            const { error: upErr } = await supabase.storage.from(STORAGE_BUCKET).upload(path, file, {
                cacheControl: '3600',
                upsert: false,
                contentType: file.type,
            })
            if (upErr) {
                setError(`Upload failed: ${upErr.message}`)
                continue
            }
            const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path)
            uploaded.push(data.publicUrl)
        }
        if (uploaded.length > 0) {
            setForm((f) => ({ ...f, images: [...f.images, ...uploaded] }))
            setStatus(`${uploaded.length} image${uploaded.length > 1 ? 's' : ''} uploaded. Remember to save.`)
        }
        setUploading(false)
        e.target.value = ''
    }

    const save = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        const images = form.images.filter(Boolean)
        const payload = {
            title: form.title,
            description: form.description,
            tag: form.tag,
            tag_color: form.tag_color,
            images,
            file_url: images[0] || '',
            sort_order: Number(form.sort_order) || 0,
        }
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
                subtitle="Schedule cards and downloadable images on the public /sailing-schedule page."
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
                                <div className="relative w-14 h-14 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center flex-shrink-0">
                                    {s.images?.length ? (
                                        <img src={s.images[0]} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        <PhotoIcon className="w-6 h-6 text-slate-300" />
                                    )}
                                </div>
                                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${s.tagColor}`}>{s.tag}</span>
                            </div>
                            <h3 className="font-bold text-sm mb-1" style={{ color: '#0B2665' }}>{s.title}</h3>
                            <p className="text-slate-500 text-sm line-clamp-2 mb-3">{s.desc}</p>
                            <div className="flex items-center justify-between">
                                {s.images?.length ? (
                                    <span className="text-xs font-medium text-slate-500">
                                        {s.images.length} image{s.images.length > 1 ? 's' : ''}
                                    </span>
                                ) : (
                                    <span className="text-xs text-amber-500">No images</span>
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
                        <Label>Schedule Images</Label>
                        <p className="text-xs text-slate-400 mb-2 -mt-1">
                            Upload one or more images (PNG/JPG). The first image is used as the card thumbnail; visitors
                            swipe through the rest in the preview carousel. Drag order with the arrows.
                        </p>

                        {form.images.length > 0 && (
                            <ul className="space-y-2 mb-3">
                                {form.images.map((img, i) => (
                                    <li key={img + i} className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-2">
                                        <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-white border border-slate-200 flex-shrink-0 flex items-center justify-center">
                                            <img src={img} alt="" className="w-full h-full object-cover" />
                                            {i === 0 && (
                                                <span className="absolute bottom-0 inset-x-0 text-[9px] font-bold text-center text-white bg-blue-600/90 py-0.5">
                                                    COVER
                                                </span>
                                            )}
                                        </div>
                                        <span className="flex-1 text-xs text-slate-500 truncate">{img}</span>
                                        <div className="flex items-center gap-1 flex-shrink-0">
                                            <button type="button" onClick={() => moveImage(i, -1)} disabled={i === 0} title="Move up" className="p-1.5 rounded-lg text-slate-400 hover:bg-white hover:text-blue-600 disabled:opacity-30 disabled:pointer-events-none">
                                                <ChevronUpIcon className="w-4 h-4" />
                                            </button>
                                            <button type="button" onClick={() => moveImage(i, 1)} disabled={i === form.images.length - 1} title="Move down" className="p-1.5 rounded-lg text-slate-400 hover:bg-white hover:text-blue-600 disabled:opacity-30 disabled:pointer-events-none">
                                                <ChevronDownIcon className="w-4 h-4" />
                                            </button>
                                            <button type="button" onClick={() => removeImage(i)} title="Remove" className="p-1.5 rounded-lg text-slate-400 hover:bg-white hover:text-red-600">
                                                <XMarkIcon className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="flex items-center gap-3">
                            <label className="inline-flex items-center gap-2 cursor-pointer bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors">
                                <ArrowUpTrayIcon className="w-4 h-4" />
                                {uploading ? 'Uploading…' : 'Upload Images'}
                                <input type="file" accept="image/*" multiple className="hidden" onChange={handleUpload} disabled={uploading} />
                            </label>
                        </div>

                        <div className="flex items-end gap-2 mt-3">
                            <div className="flex-1">
                                <TextField
                                    label="…or add by URL / path"
                                    value={urlInput}
                                    onChange={(e) => setUrlInput(e.target.value)}
                                    placeholder="/schedules/dry-ambient.png or https://…"
                                />
                            </div>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => {
                                    addImage(urlInput)
                                    setUrlInput('')
                                }}
                            >
                                Add
                            </Button>
                        </div>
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
