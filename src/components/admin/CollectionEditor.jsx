import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { Card, Button, Banner, Modal, Spinner, TextField, TextArea, Label } from './ui'
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    EyeIcon,
    EyeSlashIcon,
    ArrowUpTrayIcon,
    PhotoIcon,
} from '@heroicons/react/24/outline'

const MEDIA_BUCKET = 'media'

function emptyForm(fields, sortOrder) {
    const form = { sort_order: sortOrder, published: true }
    fields.forEach((f) => {
        form[f.key] = ''
    })
    return form
}

// CRUD list for tables with sort_order + published. Field types: text | email | textarea | image.
export default function CollectionEditor({ table, itemLabel, fields, titleKey, subtitleKey, imageKey }) {
    const [rows, setRows] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [status, setStatus] = useState('')
    const [modalOpen, setModalOpen] = useState(false)
    const [editing, setEditing] = useState(null)
    const [form, setForm] = useState(() => emptyForm(fields, 0))
    const [saving, setSaving] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [confirmDelete, setConfirmDelete] = useState(null)

    const load = useCallback(async () => {
        setLoading(true)
        const { data, error: err } = await supabase
            .from(table)
            .select('*')
            .order('sort_order', { ascending: true })
            .order('created_at', { ascending: true })
        if (err) setError(err.message)
        else setRows(data)
        setLoading(false)
    }, [table])

    useEffect(() => {
        load()
    }, [load])

    const openCreate = () => {
        setEditing(null)
        setError('')
        setForm(emptyForm(fields, rows.length))
        setModalOpen(true)
    }

    const openEdit = (row) => {
        const next = { sort_order: row.sort_order, published: row.published }
        fields.forEach((f) => {
            next[f.key] = row[f.key] ?? ''
        })
        setEditing(row.id)
        setError('')
        setForm(next)
        setModalOpen(true)
    }

    const setField = (key) => (e) => {
        const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
        setForm((f) => ({ ...f, [key]: val }))
    }

    const handleUpload = (key) => async (e) => {
        const file = e.target.files?.[0]
        e.target.value = ''
        if (!file) return
        if (!file.type.startsWith('image/')) {
            setError(`"${file.name}" is not an image.`)
            return
        }
        setUploading(true)
        setError('')
        const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '-')
        const path = `${table}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`
        const { error: upErr } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, {
            cacheControl: '3600',
            upsert: false,
            contentType: file.type,
        })
        setUploading(false)
        if (upErr) {
            setError(`Upload failed: ${upErr.message}`)
            return
        }
        const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)
        setForm((f) => ({ ...f, [key]: data.publicUrl }))
    }

    const save = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        const payload = { ...form, sort_order: Number(form.sort_order) || 0 }
        const query = editing
            ? supabase.from(table).update(payload).eq('id', editing)
            : supabase.from(table).insert(payload)
        const { error: err } = await query
        setSaving(false)
        if (err) {
            setError(err.message)
            return
        }
        setModalOpen(false)
        setStatus(editing ? `${itemLabel} updated.` : `${itemLabel} added.`)
        load()
    }

    const togglePublished = async (row) => {
        const { error: err } = await supabase.from(table).update({ published: !row.published }).eq('id', row.id)
        if (err) setError(err.message)
        else load()
    }

    const remove = async () => {
        const id = confirmDelete.id
        setConfirmDelete(null)
        const { error: err } = await supabase.from(table).delete().eq('id', id)
        if (err) setError(err.message)
        else {
            setStatus(`${itemLabel} deleted.`)
            load()
        }
    }

    const renderField = (f) => {
        if (f.type === 'textarea') {
            return (
                <TextArea
                    key={f.key}
                    label={f.label}
                    required={f.required}
                    rows={f.rows || 4}
                    value={form[f.key]}
                    onChange={setField(f.key)}
                    placeholder={f.placeholder}
                />
            )
        }
        if (f.type === 'image') {
            const url = form[f.key]
            return (
                <div key={f.key}>
                    <Label>{f.label}</Label>
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0">
                            {url ? <img src={url} alt="" className="w-full h-full object-cover" /> : <PhotoIcon className="w-8 h-8 text-slate-300" />}
                        </div>
                        <div className="flex-1 space-y-2">
                            <TextField value={url} onChange={setField(f.key)} placeholder="Image URL, or upload a file" />
                            <div className="flex items-center gap-3">
                                <label className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 ${uploading ? 'opacity-60 pointer-events-none' : 'cursor-pointer'}`}>
                                    <ArrowUpTrayIcon className="w-4 h-4" />
                                    {uploading ? 'Uploading…' : 'Upload image'}
                                    <input type="file" accept="image/*" className="hidden" onChange={handleUpload(f.key)} disabled={uploading} />
                                </label>
                                {url && (
                                    <button type="button" onClick={() => setForm((prev) => ({ ...prev, [f.key]: '' }))} className="text-sm text-red-600 hover:underline">
                                        Remove
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
        return (
            <TextField
                key={f.key}
                label={f.label}
                required={f.required}
                type={f.type === 'email' ? 'email' : 'text'}
                value={form[f.key]}
                onChange={setField(f.key)}
                placeholder={f.placeholder}
            />
        )
    }

    return (
        <div>
            <div className="flex justify-end mb-4">
                <Button onClick={openCreate}>
                    <PlusIcon className="w-4 h-4" /> Add {itemLabel}
                </Button>
            </div>

            {status && <div className="mb-4"><Banner type="success" onClose={() => setStatus('')}>{status}</Banner></div>}
            {error && !modalOpen && <div className="mb-4"><Banner type="error" onClose={() => setError('')}>{error}</Banner></div>}

            {loading ? (
                <Spinner />
            ) : rows.length === 0 ? (
                <Card className="p-10 text-center text-slate-400 text-sm">Nothing here yet. Add the first {itemLabel.toLowerCase()}.</Card>
            ) : (
                <div className="space-y-3">
                    {rows.map((row) => (
                        <Card key={row.id} className="p-4">
                            <div className="flex items-center gap-4">
                                {imageKey && (
                                    <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center flex-shrink-0">
                                        {row[imageKey] ? <img src={row[imageKey]} alt="" className="w-full h-full object-cover" /> : <PhotoIcon className="w-6 h-6 text-slate-300" />}
                                    </div>
                                )}
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-bold text-sm text-slate-800 truncate">{row[titleKey] || '(untitled)'}</h3>
                                        {!row.published && <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-600">Hidden</span>}
                                    </div>
                                    {subtitleKey && row[subtitleKey] && <p className="text-slate-500 text-sm truncate">{row[subtitleKey]}</p>}
                                </div>
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                    <button onClick={() => togglePublished(row)} title={row.published ? 'Hide' : 'Publish'} className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                                        {row.published ? <EyeIcon className="w-4.5 h-4.5" /> : <EyeSlashIcon className="w-4.5 h-4.5" />}
                                    </button>
                                    <button onClick={() => openEdit(row)} title="Edit" className="p-2 rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                                        <PencilSquareIcon className="w-4.5 h-4.5" />
                                    </button>
                                    <button onClick={() => setConfirmDelete(row)} title="Delete" className="p-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600">
                                        <TrashIcon className="w-4.5 h-4.5" />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? `Edit ${itemLabel}` : `Add ${itemLabel}`}>
                <form onSubmit={save} className="space-y-4">
                    {error && <Banner type="error" onClose={() => setError('')}>{error}</Banner>}
                    {fields.map(renderField)}
                    <div className="grid grid-cols-2 gap-4 items-end">
                        <TextField label="Display order" type="number" value={form.sort_order} onChange={setField('sort_order')} />
                        <label className="flex items-center gap-2.5 text-sm text-slate-700 pb-3">
                            <input type="checkbox" checked={form.published} onChange={setField('published')} className="w-4 h-4 rounded accent-blue-600" />
                            Visible on the website
                        </label>
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                        <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button type="submit" disabled={saving || uploading}>{saving ? 'Saving…' : `Save ${itemLabel}`}</Button>
                    </div>
                </form>
            </Modal>

            <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title={`Delete ${itemLabel}`} maxWidth="max-w-md">
                <p className="text-slate-600 text-sm mb-6">
                    Delete <strong>{confirmDelete?.[titleKey] || `this ${itemLabel.toLowerCase()}`}</strong>? This cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                    <Button variant="ghost" onClick={() => setConfirmDelete(null)}>Cancel</Button>
                    <Button variant="danger" onClick={remove}>Delete</Button>
                </div>
            </Modal>
        </div>
    )
}
