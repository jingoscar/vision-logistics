import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import {
    PageHeader,
    Card,
    Button,
    Banner,
    Modal,
    Spinner,
    TextField,
    SelectField,
} from '../../components/admin/ui'
import { PlusIcon, TrashIcon, ShieldCheckIcon, UserIcon } from '@heroicons/react/24/outline'

const ROLE_OPTIONS = [
    { value: 'admin', label: 'Admin — can edit all content' },
    { value: 'root', label: 'Root — full access + user management' },
]

const EMPTY = { email: '', password: '', full_name: '', role: 'admin' }

export default function AdminUsers() {
    const { user } = useAuth()
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [status, setStatus] = useState('')
    const [modalOpen, setModalOpen] = useState(false)
    const [form, setForm] = useState(EMPTY)
    const [saving, setSaving] = useState(false)
    const [confirmDelete, setConfirmDelete] = useState(null)

    const load = useCallback(async () => {
        setLoading(true)
        const { data, error: err } = await supabase
            .from('profiles')
            .select('id, email, full_name, role, created_at')
            .order('created_at', { ascending: true })
        if (err) setError(err.message)
        else setUsers(data)
        setLoading(false)
    }, [])

    useEffect(() => {
        load()
    }, [load])

    const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

    // Create a new admin via the secure Edge Function (needs service_role).
    const createUser = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        const { data, error: fnErr } = await supabase.functions.invoke('manage-admins', {
            body: { action: 'create', ...form },
        })
        setSaving(false)
        if (fnErr || data?.error) {
            setError(data?.error || fnErr.message || 'Failed to create user.')
            return
        }
        setModalOpen(false)
        setForm(EMPTY)
        setStatus(`Admin ${form.email} created.`)
        load()
    }

    // Role change is a direct profiles update (root is allowed by RLS).
    const changeRole = async (u, role) => {
        setError('')
        const { error: err } = await supabase.from('profiles').update({ role }).eq('id', u.id)
        if (err) setError(err.message)
        else {
            setStatus(`${u.email} is now ${role}.`)
            load()
        }
    }

    const deleteUser = async () => {
        const target = confirmDelete
        setConfirmDelete(null)
        setError('')
        const { data, error: fnErr } = await supabase.functions.invoke('manage-admins', {
            body: { action: 'delete', user_id: target.id },
        })
        if (fnErr || data?.error) {
            setError(data?.error || fnErr.message || 'Failed to delete user.')
            return
        }
        setStatus(`Admin ${target.email} removed.`)
        load()
    }

    return (
        <div>
            <PageHeader
                title="Admin Users"
                subtitle="Create and manage accounts that can log in and edit the website."
                action={
                    <Button onClick={() => { setForm(EMPTY); setModalOpen(true) }}>
                        <PlusIcon className="w-4 h-4" /> New Admin
                    </Button>
                }
            />

            {status && <div className="mb-4"><Banner type="success" onClose={() => setStatus('')}>{status}</Banner></div>}
            {error && <div className="mb-4"><Banner type="error" onClose={() => setError('')}>{error}</Banner></div>}

            {loading ? (
                <Spinner />
            ) : (
                <Card className="overflow-hidden">
                    <div className="divide-y divide-slate-100">
                        {users.map((u) => {
                            const isSelf = u.id === user?.id
                            return (
                                <div key={u.id} className="flex items-center gap-4 px-5 py-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${u.role === 'root' ? 'bg-amber-100' : 'bg-blue-100'}`}>
                                        {u.role === 'root'
                                            ? <ShieldCheckIcon className="w-5 h-5 text-amber-600" />
                                            : <UserIcon className="w-5 h-5 text-blue-600" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-sm text-slate-800 truncate">
                                            {u.full_name || u.email}
                                            {isSelf && <span className="ml-2 text-xs text-slate-400">(you)</span>}
                                        </p>
                                        <p className="text-xs text-slate-400 truncate">{u.email}</p>
                                    </div>

                                    <select
                                        value={u.role}
                                        onChange={(e) => changeRole(u, e.target.value)}
                                        disabled={isSelf}
                                        title={isSelf ? "You can't change your own role" : 'Change role'}
                                        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <option value="admin">Admin</option>
                                        <option value="root">Root</option>
                                    </select>

                                    <button
                                        onClick={() => setConfirmDelete(u)}
                                        disabled={isSelf}
                                        title={isSelf ? "You can't remove yourself" : 'Remove'}
                                        className="p-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                                    >
                                        <TrashIcon className="w-4.5 h-4.5" />
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </Card>
            )}

            {/* Create modal */}
            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="New Admin User">
                <form onSubmit={createUser} className="space-y-4">
                    <TextField label="Full Name" value={form.full_name} onChange={setField('full_name')} placeholder="e.g. Jenny Tan" />
                    <TextField label="Email" required type="email" value={form.email} onChange={setField('email')} placeholder="name@visiontotallogistics.com.my" autoComplete="off" />
                    <TextField label="Temporary Password" required type="password" value={form.password} onChange={setField('password')} placeholder="At least 8 characters" minLength={8} autoComplete="new-password" />
                    <SelectField label="Role" value={form.role} onChange={setField('role')} options={ROLE_OPTIONS} />
                    <div className="flex justify-end gap-3 pt-2">
                        <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button type="submit" disabled={saving}>{saving ? 'Creating…' : 'Create Admin'}</Button>
                    </div>
                </form>
            </Modal>

            {/* Delete confirm */}
            <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} title="Remove Admin" maxWidth="max-w-md">
                <p className="text-slate-600 text-sm mb-6">
                    Remove access for <strong>{confirmDelete?.email}</strong>? Their account will be permanently deleted.
                </p>
                <div className="flex justify-end gap-3">
                    <Button variant="ghost" onClick={() => setConfirmDelete(null)}>Cancel</Button>
                    <Button variant="danger" onClick={deleteUser}>Remove</Button>
                </div>
            </Modal>
        </div>
    )
}
