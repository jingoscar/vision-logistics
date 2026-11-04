import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { PageHeader, Card } from '../../components/admin/ui'
import {
    MegaphoneIcon,
    DocumentArrowDownIcon,
    PhoneIcon,
    UsersIcon,
    ArrowRightIcon,
    PencilSquareIcon,
    InboxIcon,
    InformationCircleIcon,
    BriefcaseIcon,
} from '@heroicons/react/24/outline'

/*
 * Each card maps a public page/area → what the admin can edit there,
 * so the editable surface of the site is obvious at a glance.
 */
const SECTIONS = [
    {
        to: '/admin/enquiries',
        icon: InboxIcon,
        title: 'Enquiries',
        page: 'Contact page form',
        edits: ['Read enquiries & quotation requests', 'Reply by email or phone', 'Archive or delete'],
    },
    {
        to: '/admin/about',
        icon: InformationCircleIcon,
        title: 'About Us',
        page: 'Public page: /about',
        edits: ['Mission & vision', 'Leadership team', 'Testimonials', 'Achievements'],
    },
    {
        to: '/admin/notices',
        icon: MegaphoneIcon,
        title: 'Notices Board',
        page: 'Public page: /notices',
        edits: ['Add / edit / delete announcements', 'Category & colour tag', 'Mark as urgent', 'Publish or hide'],
    },
    {
        to: '/admin/schedules',
        icon: DocumentArrowDownIcon,
        title: 'Sailing Schedule',
        page: 'Public page: /sailing-schedule',
        edits: ['Add / edit / delete schedule cards', 'Upload / replace PDF files', 'Tag label & colour', 'Reorder cards'],
    },
    {
        to: '/admin/careers',
        icon: BriefcaseIcon,
        title: 'Careers',
        page: 'Public page: /careers',
        edits: ['Add / edit / delete job openings', 'Requirements & apply email', 'Publish or hide'],
    },
    {
        to: '/admin/contact',
        icon: PhoneIcon,
        title: 'Contact Details',
        page: 'Footer · Contact page · WhatsApp',
        edits: ['Office address', 'Phone & WhatsApp number', 'Email address', 'Office & warehouse hours'],
    },
]

const ROOT_SECTION = {
    to: '/admin/users',
    icon: UsersIcon,
    title: 'Admin Users',
    page: 'User Access Management',
    edits: ['View all admin accounts', 'Create new admins', 'Change roles', 'Remove access'],
}

function SectionCard({ to, icon: Icon, title, page, edits, root }) {
    return (
        <Card className="p-6 hover:shadow-lg transition-shadow group">
            <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-100 group-hover:bg-blue-600 flex items-center justify-center transition-colors">
                    <Icon className="w-6 h-6 text-blue-700 group-hover:text-white transition-colors" />
                </div>
                {root && (
                    <span className="text-[10px] font-bold uppercase tracking-wide bg-amber-100 text-amber-700 px-2 py-1 rounded">
                        Root only
                    </span>
                )}
            </div>
            <h3 className="font-extrabold text-base" style={{ color: '#0B2665' }}>{title}</h3>
            <p className="text-xs text-blue-600 font-medium mt-0.5 mb-4">{page}</p>
            <ul className="space-y-1.5 mb-5">
                {edits.map((e) => (
                    <li key={e} className="flex items-center gap-2 text-sm text-slate-500">
                        <PencilSquareIcon className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                        {e}
                    </li>
                ))}
            </ul>
            <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:gap-2.5 transition-all">
                Manage <ArrowRightIcon className="w-4 h-4" />
            </Link>
        </Card>
    )
}

export default function AdminDashboard() {
    const { profile, isRoot } = useAuth()

    return (
        <div>
            <PageHeader
                title={`Welcome${profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}`}
                subtitle="Manage the content that appears across the Vision Total Logistics website."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {SECTIONS.map((s) => (
                    <SectionCard key={s.to} {...s} />
                ))}
                {isRoot && <SectionCard {...ROOT_SECTION} root />}
            </div>
        </div>
    )
}
