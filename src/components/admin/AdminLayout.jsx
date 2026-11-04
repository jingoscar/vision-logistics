import { useState } from 'react'
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
    Squares2X2Icon,
    MegaphoneIcon,
    DocumentArrowDownIcon,
    PhoneIcon,
    UsersIcon,
    ArrowLeftOnRectangleIcon,
    ArrowTopRightOnSquareIcon,
    Bars3Icon,
    XMarkIcon,
    InboxIcon,
    InformationCircleIcon,
    BriefcaseIcon,
} from '@heroicons/react/24/outline'

const NAV = [
    { to: '/admin', label: 'Dashboard', icon: Squares2X2Icon, end: true },
    { to: '/admin/enquiries', label: 'Enquiries', icon: InboxIcon },
    { to: '/admin/about', label: 'About Us', icon: InformationCircleIcon },
    { to: '/admin/notices', label: 'Notices Board', icon: MegaphoneIcon },
    { to: '/admin/schedules', label: 'Sailing Schedule', icon: DocumentArrowDownIcon },
    { to: '/admin/careers', label: 'Careers', icon: BriefcaseIcon },
    { to: '/admin/contact', label: 'Contact Details', icon: PhoneIcon },
]

export default function AdminLayout() {
    const { profile, user, isRoot, signOut } = useAuth()
    const navigate = useNavigate()
    const [mobileOpen, setMobileOpen] = useState(false)

    const handleSignOut = async () => {
        await signOut()
        navigate('/admin/login', { replace: true })
    }

    const linkCls = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'text-slate-300 hover:bg-white/10 hover:text-white'
        }`

    const nav = (
        <>
            {NAV.map(({ to, label, icon: Icon, end }) => (
                <NavLink key={to} to={to} end={end} className={linkCls} onClick={() => setMobileOpen(false)}>
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {label}
                </NavLink>
            ))}
            {isRoot && (
                <NavLink to="/admin/users" className={linkCls} onClick={() => setMobileOpen(false)}>
                    <UsersIcon className="w-5 h-5 flex-shrink-0" />
                    Admin Users
                    <span className="ml-auto text-[10px] font-bold uppercase tracking-wide bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded">
                        Root
                    </span>
                </NavLink>
            )}
        </>
    )

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* ── Sidebar (desktop) ── */}
            <aside
                className="hidden lg:flex w-64 flex-col fixed inset-y-0 left-0 px-4 py-6"
                style={{ backgroundColor: '#0B2665' }}
            >
                <div className="px-2 mb-8">
                    <p className="text-white font-extrabold text-sm tracking-wide">VISION TOTAL</p>
                    <p className="text-blue-300 text-[10px] font-semibold tracking-[0.22em] uppercase">Admin Panel</p>
                </div>
                <nav className="space-y-1.5 flex-1">{nav}</nav>
                <div className="border-t border-white/10 pt-4 mt-4 space-y-1.5">
                    <Link
                        to="/"
                        target="_blank"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                    >
                        <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                        View Website
                    </Link>
                    <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-red-500/20 hover:text-red-200 transition-colors"
                    >
                        <ArrowLeftOnRectangleIcon className="w-5 h-5" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* ── Mobile drawer ── */}
            {mobileOpen && (
                <div className="lg:hidden fixed inset-0 z-50 flex">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
                    <aside className="relative w-64 flex flex-col px-4 py-6" style={{ backgroundColor: '#0B2665' }}>
                        <div className="flex items-center justify-between px-2 mb-8">
                            <div>
                                <p className="text-white font-extrabold text-sm tracking-wide">VISION TOTAL</p>
                                <p className="text-blue-300 text-[10px] font-semibold tracking-[0.22em] uppercase">Admin Panel</p>
                            </div>
                            <button onClick={() => setMobileOpen(false)} className="text-white/70 hover:text-white">
                                <XMarkIcon className="w-6 h-6" />
                            </button>
                        </div>
                        <nav className="space-y-1.5 flex-1">{nav}</nav>
                        <div className="border-t border-white/10 pt-4 mt-4 space-y-1.5">
                            <Link to="/" target="_blank" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white">
                                <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                                View Website
                            </Link>
                            <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-red-500/20 hover:text-red-200">
                                <ArrowLeftOnRectangleIcon className="w-5 h-5" />
                                Sign Out
                            </button>
                        </div>
                    </aside>
                </div>
            )}

            {/* ── Main ── */}
            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
                <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
                    <div className="flex items-center justify-between px-4 sm:px-8 h-16">
                        <button
                            className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open menu"
                        >
                            <Bars3Icon className="w-6 h-6" />
                        </button>
                        <div className="flex items-center gap-3 ml-auto">
                            <div className="text-right leading-tight">
                                <p className="text-sm font-semibold text-slate-800">{profile?.full_name || profile?.email || user?.email}</p>
                                <p className="text-xs text-slate-400 capitalize">{profile?.role} account</p>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm uppercase">
                                {(profile?.full_name || profile?.email || user?.email || '?').charAt(0)}
                            </div>
                        </div>
                    </div>
                </header>
                <main className="flex-1 px-4 sm:px-8 py-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
