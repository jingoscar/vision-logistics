import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { mapAbout } from '../../hooks/useContent'
import { DEFAULT_ABOUT } from '../../content/defaults'
import CollectionEditor from '../../components/admin/CollectionEditor'
import { PageHeader, Card, Button, Banner, Spinner, TextArea, SectionTitle } from '../../components/admin/ui'

const LEADER_FIELDS = [
    { key: 'name', label: 'Name', required: true, placeholder: 'e.g. Tan Ah Kow' },
    { key: 'role', label: 'Role / Title', required: true, placeholder: 'e.g. Managing Director' },
    { key: 'bio', label: 'Short bio', type: 'textarea', rows: 3 },
    { key: 'photo_url', label: 'Photo', type: 'image' },
]

const TESTIMONIAL_FIELDS = [
    { key: 'quote', label: 'Testimonial', type: 'textarea', required: true, rows: 4 },
    { key: 'author', label: 'Customer name', required: true },
    { key: 'company', label: 'Company' },
    { key: 'logo_url', label: 'Company logo', type: 'image' },
]

const ACHIEVEMENT_FIELDS = [
    { key: 'title', label: 'Title', required: true, placeholder: 'e.g. Best Logistics Provider Award' },
    { key: 'year', label: 'Year', placeholder: 'e.g. 2025' },
    { key: 'description', label: 'Description', type: 'textarea', rows: 3 },
]

export default function AdminAbout() {
    const [about, setAbout] = useState(DEFAULT_ABOUT)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [status, setStatus] = useState('')

    useEffect(() => {
        ; (async () => {
            const { data, error: err } = await supabase.from('about_content').select('*').eq('id', 1).single()
            if (!err && data) setAbout(mapAbout(data))
            setLoading(false)
        })()
    }, [])

    const setField = (key) => (e) => setAbout((a) => ({ ...a, [key]: e.target.value }))

    const save = async (e) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        setStatus('')
        const { error: err } = await supabase
            .from('about_content')
            .upsert({ id: 1, mission: about.mission, vision: about.vision, updated_at: new Date().toISOString() }, { onConflict: 'id' })
        setSaving(false)
        if (err) setError(err.message)
        else setStatus('Mission & vision saved.')
    }

    if (loading) return <Spinner />

    return (
        <div className="max-w-4xl space-y-12">
            <PageHeader title="About Us Page" subtitle="Mission, vision, leadership team, testimonials and achievements on the public /about page." />

            <section>
                <SectionTitle description="Leave a field empty to hide it on the website.">Mission &amp; Vision</SectionTitle>
                {status && <div className="mb-4"><Banner type="success" onClose={() => setStatus('')}>{status}</Banner></div>}
                {error && <div className="mb-4"><Banner type="error" onClose={() => setError('')}>{error}</Banner></div>}
                <Card className="p-6">
                    <form onSubmit={save} className="space-y-5">
                        <TextArea label="Our Mission" rows={4} value={about.mission} onChange={setField('mission')} />
                        <TextArea label="Our Vision" rows={4} value={about.vision} onChange={setField('vision')} />
                        <div className="flex justify-end">
                            <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Mission & Vision'}</Button>
                        </div>
                    </form>
                </Card>
            </section>

            <section>
                <SectionTitle description="“Our Leadership Team” section.">Leadership Team</SectionTitle>
                <CollectionEditor table="leaders" itemLabel="Leader" fields={LEADER_FIELDS} titleKey="name" subtitleKey="role" imageKey="photo_url" />
            </section>

            <section>
                <SectionTitle description="“Our Happy Customers” section.">Testimonials</SectionTitle>
                <CollectionEditor table="testimonials" itemLabel="Testimonial" fields={TESTIMONIAL_FIELDS} titleKey="author" subtitleKey="company" imageKey="logo_url" />
            </section>

            <section>
                <SectionTitle description="“Our Achievements” section.">Achievements</SectionTitle>
                <CollectionEditor table="achievements" itemLabel="Achievement" fields={ACHIEVEMENT_FIELDS} titleKey="title" subtitleKey="year" />
            </section>
        </div>
    )
}
