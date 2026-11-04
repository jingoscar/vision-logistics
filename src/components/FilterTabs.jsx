export default function FilterTabs({ options, value, onChange }) {
    return (
        <div role="tablist" className="flex flex-wrap justify-center gap-2 mb-10">
            {options.map((option) => {
                const active = option === value
                return (
                    <button
                        key={option}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(option)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${active
                            ? 'bg-stone-900 border-stone-900 text-white'
                            : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-900'
                            }`}
                    >
                        {option}
                    </button>
                )
            })}
        </div>
    )
}
