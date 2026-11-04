import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

export default function NotFound() {
    return (
        <section className="min-h-[70vh] flex items-center justify-center pt-32 pb-20 px-4 bg-white">
            <div className="text-center max-w-md">
                <p className="text-6xl font-extrabold text-stone-300 mb-4">404</p>
                <h1 className="text-2xl font-extrabold mb-3" style={{ color: '#1c1917' }}>Page not found</h1>
                <p className="text-stone-500 text-sm mb-8">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-stone-900/20"
                >
                    Back to Home <ArrowRightIcon className="w-4 h-4" />
                </Link>
            </div>
        </section>
    )
}
