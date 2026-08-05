import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { Card, Button, Banner, Modal, TextField, TextArea, Spinner, Label } from './ui'
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    ChevronUpIcon,
    ChevronDownIcon,
    PhoneIcon,
    EnvelopeIcon,
} from '@heroicons/react/24/outline'

const NAVY = '#0B2665'

const EMPTY_DEPT = { mode: 'create', id: null, name: '', greeting: '' }
const emptyPerson = (deptId) => ({
    mode: 'create',
    deptId,
    id: null,
    name: '',
    phone: '',
    email: '',
    whatsapp: '',
})

/**
 * Full CRUD editor for the contact directory (departments → people).
 * This drives both the /contact "Contact Directory" grid and the floating
 * WhatsApp button, so edits here update both places on the public site.
 */
export default function ContactDirectoryEditor() {
    const [depts, setDepts] = useState([])
    const [loading, setLoading] = useState(true)
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState('')
    const [status, setStatus] = useState('')

    const [deptModal, setDeptModal] = useState(null)     // { mode, id, name, greeting }
    const [personModal, setPersonModal] = useState(null) // { mode, deptId, id, name, phone, email, whatsapp }
    const [confirm, setConfirm] = useState(null)         // { type, id, label }

    const load = async () => {
        if (!supabase) {
            setLoading(false)
            return
        }
        const { data, error: err } = await supabase
            .from('contact_departments')
            .select('*, contact_people(*)')
            .order('sort_order', { ascending: true })
            .order('sort_order', { foreignTable: 'contact_people', ascending: true })
        if (err) setError(err.message)
        else setDepts((data || []).map((d) => ({ ...d, contact_people: d.contact_people || [] })))
        setLoading(false)
    }

    useEffect(() => {
        load()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    /* ── Department mutations ── */
    const submitDept = async (e) => {
        e.preventDefault()
        const name = deptModal.name.trim()
        if (!name) {
            setError('Department name is required.')
            return
        }
        setBusy(true)
        setError('')
        setStatus('')
        const payload = { name, greeting: deptModal.greeting.trim() }
        const { error: err } =
            deptModal.mode === 'edit'
                ? await supabase.from('contact_departments').update(payload).eq('id', deptModal.id)
                : await supabase.from('contact_departments').insert({ ...payload, sort_order: depts.length })
        setBusy(false)
        if (err) {
            setError(err.message)
            return
        }
        setDeptModal(null)
        setStatus(deptModal.mode === 'edit' ? 'Department updated.' : 'Department added.')
        load()
    }

    /* ── Person mutations ── */
    const submitPerson = async (e) => {
        e.preventDefault()
        const name = personModal.name.trim()
        const phone = personModal.phone.trim()
        const email = personModal.email.trim()
        const whatsapp = personModal.whatsapp.trim()
        if (!name) {
            setError('Person name is required.')
            return
        }
        if (!phone && !email && !whatsapp) {
            setError('Add at least one contact method (phone, email, or WhatsApp).')
            return
        }
        setBusy(true)
        setError('')
        setStatus('')
        const payload = { name, phone, email, whatsapp }
        let err
        if (personModal.mode === 'edit') {
            ({ error: err } = await supabase.from('contact_people').update(payload).eq('id', personModal.id))
        } else {
            const dept = depts.find((d) => d.id === personModal.deptId)
            const nextOrder = dept ? dept.contact_people.length : 0
                ; ({ error: err } = await supabase
                    .from('contact_people')
                    .insert({ ...payload, department_id: personModal.deptId, sort_order: nextOrder }))
        }
        setBusy(false)
        if (err) {
            setError(err.message)
            return
        }
        setPersonModal(null)
        setStatus(personModal.mode === 'edit' ? 'Person updated.' : 'Person added.')
        load()
    }

    /* ── Delete (departments cascade to their people) ── */
    const doDelete = async () => {
        const { type, id } = confirm
        setBusy(true)
        setError('')
        setStatus('')
        const table = type === 'dept' ? 'contact_departments' : 'contact_people'
        const { error: err } = await supabase.from(table).delete().eq('id', id)
        setBusy(false)
        if (err) {
            setError(err.message)
            return
        }
        setConfirm(null)
        setStatus(type === 'dept' ? 'Department deleted.' : 'Person deleted.')
        load()
    }

    /* ── Reorder: swap the two rows' sort_order values ── */
    const swapOrder = async (table, a, b) => {
        setBusy(true)
        setError('')
        setStatus('')
        const [r1, r2] = await Promise.all([
            supabase.from(table).update({ sort_order: b.sort_order }).eq('id', a.id),
            supabase.from(table).update({ sort_order: a.sort_order }).eq('id', b.id),
        ])
        setBusy(false)
        const err = r1.error || r2.error
        if (err) {
            setError(err.message)
            return
        }
        load()
    }

    const moveDept = (index, dir) => {
        const target = index + dir
        if (target < 0 || target >= depts.length) return
        swapOrder('contact_departments', depts[index], depts[target])
    }

    const movePerson = (dept, index, dir) => {
        const target = index + dir
        if (target < 0 || target >= dept.contact_people.length) return
        swapOrder('contact_people', dept.contact_people[index], dept.contact_people[target])
    }

    if (loading) return <Spinner />

    return (
        <div>
            {status && (
                <div className="mb-4">
                    <Banner type="success" onClose={() => setStatus('')}>{status}</Banner>
                </div>
            )}
            {error && (
                <div className="mb-4">
                    <Banner type="error" onClose={() => setError('')}>{error}</Banner>
                </div>
            )}

            <div className="flex items-center justify-between gap-4 mb-4">
                <p className="text-sm text-slate-500">
                    Departments and the people shown on the <span className="font-semibold">Contact</span> page grid and the
                    floating WhatsApp button. Reorder with the arrows.
                </p>
                <Button
                    onClick={() => setDeptModal({ ...EMPTY_DEPT })}
                    disabled={busy}
                    className="flex-shrink-0"
                >
                    <PlusIcon className="w-4 h-4" /> Add Department
                </Button>
            </div>

            {depts.length === 0 && (
                <Card className="p-8 text-center text-slate-500 text-sm">
                    No departments yet. Click <span className="font-semibold">Add Department</span> to create the first one.
                </Card>
            )}

            <div className="space-y-5">
                {depts.map((dept, di) => (
                    <Card key={dept.id} className="overflow-hidden">
                        {/* Department header */}
                        <div className="flex items-center gap-3 px-5 py-3" style={{ backgroundColor: NAVY }}>
                            <div className="flex flex-col">
                                <button
                                    onClick={() => moveDept(di, -1)}
                                    disabled={busy || di === 0}
                                    className="text-white/60 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed"
                                    aria-label="Move department up"
                                >
                                    <ChevronUpIcon className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => moveDept(di, 1)}
                                    disabled={busy || di === depts.length - 1}
                                    className="text-white/60 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed"
                                    aria-label="Move department down"
                                >
                                    <ChevronDownIcon className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="text-white font-semibold text-sm truncate">{dept.name}</h3>
                                {dept.greeting && (
                                    <p className="text-white/60 text-xs truncate">WhatsApp msg: “{dept.greeting}”</p>
                                )}
                            </div>
                            <button
                                onClick={() =>
                                    setDeptModal({ mode: 'edit', id: dept.id, name: dept.name, greeting: dept.greeting || '' })
                                }
                                disabled={busy}
                                className="text-white/70 hover:text-white disabled:opacity-40"
                                aria-label="Edit department"
                                title="Edit department"
                            >
                                <PencilSquareIcon className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setConfirm({ type: 'dept', id: dept.id, label: dept.name })}
                                disabled={busy}
                                className="text-white/70 hover:text-red-300 disabled:opacity-40"
                                aria-label="Delete department"
                                title="Delete department"
                            >
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>

                        {/* People */}
                        <div className="divide-y divide-slate-100">
                            {dept.contact_people.length === 0 && (
                                <p className="px-5 py-4 text-xs text-slate-400">No people in this department yet.</p>
                            )}
                            {dept.contact_people.map((p, pi) => (
                                <div key={p.id} className="flex items-center gap-3 px-5 py-3">
                                    <div className="flex flex-col">
                                        <button
                                            onClick={() => movePerson(dept, pi, -1)}
                                            disabled={busy || pi === 0}
                                            className="text-slate-300 hover:text-slate-600 disabled:opacity-25 disabled:cursor-not-allowed"
                                            aria-label="Move person up"
                                        >
                                            <ChevronUpIcon className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                            onClick={() => movePerson(dept, pi, 1)}
                                            disabled={busy || pi === dept.contact_people.length - 1}
                                            className="text-slate-300 hover:text-slate-600 disabled:opacity-25 disabled:cursor-not-allowed"
                                            aria-label="Move person down"
                                        >
                                            <ChevronDownIcon className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-sm" style={{ color: NAVY }}>{p.name}</p>
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5 text-xs text-slate-500">
                                            {p.phone && (
                                                <span className="inline-flex items-center gap-1">
                                                    <PhoneIcon className="w-3.5 h-3.5 text-slate-400" /> {p.phone}
                                                </span>
                                            )}
                                            {p.email && (
                                                <span className="inline-flex items-center gap-1 break-all">
                                                    <EnvelopeIcon className="w-3.5 h-3.5 text-slate-400" /> {p.email}
                                                </span>
                                            )}
                                            {p.whatsapp && (
                                                <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                                                    WA {p.whatsapp}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <button
                                        onClick={() =>
                                            setPersonModal({
                                                mode: 'edit',
                                                deptId: dept.id,
                                                id: p.id,
                                                name: p.name || '',
                                                phone: p.phone || '',
                                                email: p.email || '',
                                                whatsapp: p.whatsapp || '',
                                            })
                                        }
                                        disabled={busy}
                                        className="text-slate-400 hover:text-blue-600 disabled:opacity-40"
                                        aria-label="Edit person"
                                        title="Edit person"
                                    >
                                        <PencilSquareIcon className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setConfirm({ type: 'person', id: p.id, label: p.name })}
                                        disabled={busy}
                                        className="text-slate-400 hover:text-red-600 disabled:opacity-40"
                                        aria-label="Delete person"
                                        title="Delete person"
                                    >
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="px-5 py-3 border-t border-slate-100">
                            <Button
                                variant="ghost"
                                onClick={() => setPersonModal(emptyPerson(dept.id))}
                                disabled={busy}
                            >
                                <PlusIcon className="w-4 h-4" /> Add Person
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Department modal */}
            <Modal
                open={Boolean(deptModal)}
                onClose={() => setDeptModal(null)}
                title={deptModal?.mode === 'edit' ? 'Edit Department' : 'Add Department'}
            >
                {deptModal && (
                    <form onSubmit={submitDept} className="space-y-5">
                        <TextField
                            label="Department name"
                            required
                            value={deptModal.name}
                            onChange={(e) => setDeptModal((m) => ({ ...m, name: e.target.value }))}
                            placeholder="Customer Service"
                        />
                        <TextArea
                            label="WhatsApp greeting message"
                            rows={2}
                            value={deptModal.greeting}
                            onChange={(e) => setDeptModal((m) => ({ ...m, greeting: e.target.value }))}
                            placeholder="Hi! I need assistance with my shipment."
                        />
                        <p className="text-xs text-slate-400 -mt-2">
                            Pre-filled message when a visitor taps a WhatsApp contact in this department.
                        </p>
                        <div className="flex justify-end gap-3 pt-1">
                            <Button type="button" variant="ghost" onClick={() => setDeptModal(null)} disabled={busy}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={busy}>
                                {busy ? 'Saving…' : 'Save Department'}
                            </Button>
                        </div>
                    </form>
                )}
            </Modal>

            {/* Person modal */}
            <Modal
                open={Boolean(personModal)}
                onClose={() => setPersonModal(null)}
                title={personModal?.mode === 'edit' ? 'Edit Person' : 'Add Person'}
            >
                {personModal && (
                    <form onSubmit={submitPerson} className="space-y-5">
                        <TextField
                            label="Name"
                            required
                            value={personModal.name}
                            onChange={(e) => setPersonModal((m) => ({ ...m, name: e.target.value }))}
                            placeholder="Selly"
                        />
                        <TextField
                            label="Phone (display)"
                            value={personModal.phone}
                            onChange={(e) => setPersonModal((m) => ({ ...m, phone: e.target.value }))}
                            placeholder="011-3145 3943"
                        />
                        <TextField
                            label="Email"
                            type="email"
                            value={personModal.email}
                            onChange={(e) => setPersonModal((m) => ({ ...m, email: e.target.value }))}
                            placeholder="operation1@visiontotallogistics.com.my"
                        />
                        <div>
                            <Label>WhatsApp number</Label>
                            <TextField
                                value={personModal.whatsapp}
                                onChange={(e) => setPersonModal((m) => ({ ...m, whatsapp: e.target.value }))}
                                placeholder="60113145394"
                            />
                            <p className="text-xs text-slate-400 mt-1.5">
                                Digits only, including country code (60 for Malaysia). Leave blank if none — the contact will
                                fall back to email.
                            </p>
                        </div>
                        <div className="flex justify-end gap-3 pt-1">
                            <Button type="button" variant="ghost" onClick={() => setPersonModal(null)} disabled={busy}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={busy}>
                                {busy ? 'Saving…' : 'Save Person'}
                            </Button>
                        </div>
                    </form>
                )}
            </Modal>

            {/* Delete confirmation */}
            <Modal
                open={Boolean(confirm)}
                onClose={() => setConfirm(null)}
                title={confirm?.type === 'dept' ? 'Delete Department' : 'Delete Person'}
                maxWidth="max-w-md"
            >
                {confirm && (
                    <div className="space-y-5">
                        <p className="text-sm text-slate-600">
                            {confirm.type === 'dept' ? (
                                <>
                                    Delete the department <span className="font-semibold">“{confirm.label}”</span> and all of its
                                    people? This cannot be undone.
                                </>
                            ) : (
                                <>
                                    Delete <span className="font-semibold">“{confirm.label}”</span> from this department? This
                                    cannot be undone.
                                </>
                            )}
                        </p>
                        <div className="flex justify-end gap-3">
                            <Button type="button" variant="ghost" onClick={() => setConfirm(null)} disabled={busy}>
                                Cancel
                            </Button>
                            <Button type="button" variant="danger" onClick={doDelete} disabled={busy}>
                                {busy ? 'Deleting…' : 'Delete'}
                            </Button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    )
}
