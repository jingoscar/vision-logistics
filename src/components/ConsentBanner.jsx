const NAVY = '#1c1917'

/**
 * Cookie-consent banner. Shown until the visitor accepts or declines.
 * Positioned bottom-left so it never overlaps the WhatsApp button (bottom-right).
 */
export default function ConsentBanner({ onAccept, onDecline }) {
    return (
        <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-[70]">
            <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 p-5">
                <h2 className="font-extrabold text-sm" style={{ color: NAVY }}>
                    We value your privacy
                </h2>
                <p className="mt-2 text-xs text-stone-600 leading-relaxed">
                    We use cookies to analyse site traffic and measure our advertising. Analytics and
                    advertising cookies are only set with your consent. See our team if you have any questions.
                </p>
                <div className="mt-4 flex gap-2">
                    <button
                        onClick={onAccept}
                        className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-stone-900 hover:bg-stone-700 transition-colors shadow-lg shadow-stone-900/20"
                    >
                        Accept
                    </button>
                    <button
                        onClick={onDecline}
                        className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 transition-colors"
                    >
                        Decline
                    </button>
                </div>
            </div>
        </div>
    )
}
