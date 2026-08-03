import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'

/**
 * Chrome for the public marketing site (navbar, footer, WhatsApp button).
 * The admin area uses its own AdminLayout instead.
 */
export default function PublicLayout() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
            <WhatsAppFloat />
        </div>
    )
}
