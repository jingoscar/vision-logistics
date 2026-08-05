import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { mapContact } from '../../hooks/useContent'
import { DEFAULT_CONTACT } from '../../content/defaults'
import ContactDirectoryEditor from '../../components/admin/ContactDirectoryEditor'
import {
    PageHeader,
    Card,
    Button,
    Banner,
    Spinner,
    TextField,
    TextArea,
} from '../../components/admin/ui'

const NAVY = '#0B2665'

function SectionTitle({ children, description }) {
    return (
        <div className="mb-4">
            <h2 className="text-lg font-extrabold" style={{ color: NAVY }}>{children}</h2>
            {description && <p className="text-slate-500 text-sm mt-1">{description}</p>}
        </div>
    )
}

const CONTACT_ID = 1

// Form uses DB (snake_case) column names directly.
const EMPTY = {
    address: '',
    phone: '',
    phone_label: '',
    phone_href: '',
    email: '',
    whatsapp_number: '',
    office_hours: '',
    warehouse_hours: '',
    facebook_url: '',
}

function toForm(contact) {
    return {
        address: contact.address || '',
        phone: contact.phone || '',
        phone_label: contact.phoneLabel || '',
        phone_href: contact.phoneHref || '',
        email: contact.email || '',
        whatsapp_number: contact.whatsappNumber || '',
        office_hours: contact.officeHours || '',
        warehouse_hours: contact.warehouseHours || '',
        facebook_url: contact.facebookUrl || '',
    }
}

export default function AdminContact() {
    const [form, setForm] = useState(EMPTY)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [status, setStatus] = useState('')

    useEffect(() => {
        ; (async () => {
            const { data, error: err } = await supabase
                .from('contact_details')
                .select('*')
                .eq('id', CONTACT_ID)
                .single()
            if (err) {
                // Row may not exist yet — start from defaults.
                setForm(toForm(DEFAULT_CONTACT))
            } else {
                setForm(toForm(mapContact(data)))
            }
            setLoading(false)
        })()
    }, [])

    const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

    const save = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        setStatus('')
        // Upsert the single row (id = 1).
        const { error: err } = await supabase
            .from('contact_details')
            .upsert({ id: CONTACT_ID, ...form }, { onConflict: 'id' })
        setSaving(false)
        if (err) setError(err.message)
        else setStatus('Contact details saved.')
    }

    if (loading) return <Spinner />

    return (
        <div className="max-w-4xl space-y-12">
            <PageHeader
                title="Contact Page"
                subtitle="Everything shown on the public Contact page — office info, and the staff directory."
            />

            {status && <div className="mb-4"><Banner type="success" onClose={() => setStatus('')}>{status}</Banner></div>}
            {error && <div className="mb-4"><Banner type="error" onClose={() => setError('')}>{error}</Banner></div>}

            {/* ── Section 1: Office information ── */}
            <section>
                <SectionTitle description="Address, phone, email and hours shown in the sidebar, footer, and WhatsApp button.">
                    Office Information
                </SectionTitle>
                <Card className="p-6">
                    <form onSubmit={save} className="space-y-5">
                        <TextArea
                            label="Office Address"
                            required
                            rows={3}
                            value={form.address}
                            onChange={setField('address')}
                            placeholder={'No. 15, Jalan Permata 9A/KS 09,\nTaman Perindustrian Air Hitam,\n41200 Klang, Selangor'}
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <TextField label="Phone (display)" value={form.phone} onChange={setField('phone')} placeholder="011-3145 3943" />
                            <TextField label="Phone label" value={form.phone_label} onChange={setField('phone_label')} placeholder="Jenny – Operations" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <TextField label="Phone dial link (tel:)" value={form.phone_href} onChange={setField('phone_href')} placeholder="+60113145394" />
                            <TextField label="WhatsApp number" value={form.whatsapp_number} onChange={setField('whatsapp_number')} placeholder="601131453943 (digits only)" />
                        </div>

                        <TextField label="Email" type="email" value={form.email} onChange={setField('email')} placeholder="operation@visiontotallogistics.com.my" />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <TextArea label="Office Hours" rows={2} value={form.office_hours} onChange={setField('office_hours')} placeholder="Mon – Fri: 8:00am – 5:00pm" />
                            <TextArea label="Warehouse Hours" rows={2} value={form.warehouse_hours} onChange={setField('warehouse_hours')} placeholder={'Mon – Fri: 8:30am – 5:30pm\nSaturday: 8:30am – 1:00pm'} />
                        </div>

                        <TextField label="Facebook URL" value={form.facebook_url} onChange={setField('facebook_url')} placeholder="https://www.facebook.com/…" />

                        <div className="flex justify-end pt-2">
                            <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Office Info'}</Button>
                        </div>
                    </form>
                </Card>
            </section>

            {/* ── Section 2: Staff directory ── */}
            <section>
                <SectionTitle description="The “Contact Directory” team grid and the floating WhatsApp button.">
                    Staff Directory
                </SectionTitle>
                <ContactDirectoryEditor />
            </section>
        </div>
    )
}
