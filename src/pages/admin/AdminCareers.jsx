import CollectionEditor from '../../components/admin/CollectionEditor'
import { PageHeader } from '../../components/admin/ui'

const JOB_FIELDS = [
    { key: 'title', label: 'Job title', required: true, placeholder: 'e.g. Operations Executive' },
    { key: 'location', label: 'Location', placeholder: 'e.g. Klang, Selangor' },
    { key: 'employment_type', label: 'Employment type', placeholder: 'e.g. Full-time' },
    { key: 'description', label: 'Description', type: 'textarea', rows: 4 },
    { key: 'requirements', label: 'Requirements (one per line)', type: 'textarea', rows: 5 },
    { key: 'apply_email', label: 'Apply-to email', type: 'email', placeholder: 'Leave empty to use the main contact email' },
]

export default function AdminCareers() {
    return (
        <div className="max-w-4xl">
            <PageHeader title="Careers" subtitle="Job openings on the public /careers page. Hide a job to take it offline without deleting it." />
            <CollectionEditor table="jobs" itemLabel="Job" fields={JOB_FIELDS} titleKey="title" subtitleKey="location" />
        </div>
    )
}
