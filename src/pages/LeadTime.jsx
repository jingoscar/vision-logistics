import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { InformationCircleIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

const SEA_LCL = [
  { origin: 'Port Klang',  dest: 'Kota Kinabalu (Sabah)',  transit: '3 – 5',  cutoff: 'Monday/Friday' },
  { origin: 'Port Klang',  dest: 'Sandakan (Sabah)',       transit: '4 – 6',  cutoff: 'Monday/Friday' },
  { origin: 'Port Klang',  dest: 'Tawau (Sabah)',          transit: '5 – 7',  cutoff: 'Monday'        },
  { origin: 'Port Klang',  dest: 'Kuching (Sarawak)',      transit: '3 – 5',  cutoff: 'Tuesday/Friday' },
  { origin: 'Port Klang',  dest: 'Sibu (Sarawak)',         transit: '4 – 6',  cutoff: 'Tuesday'       },
  { origin: 'Port Klang',  dest: 'Miri (Sarawak)',         transit: '5 – 7',  cutoff: 'Tuesday'       },
  { origin: 'Port Klang',  dest: 'Bintulu (Sarawak)',      transit: '4 – 6',  cutoff: 'Tuesday'       },
]

const AIR = [
  { origin: 'KL (KLIA/Subang)', dest: 'Kota Kinabalu (BKI)',  transit: '1 – 2' },
  { origin: 'KL (KLIA/Subang)', dest: 'Kuching (KCH)',         transit: '1 – 2' },
  { origin: 'KL (KLIA/Subang)', dest: 'Miri (MYY)',            transit: '1 – 2' },
  { origin: 'KL (KLIA/Subang)', dest: 'Sibu (SBW)',            transit: '1 – 2' },
  { origin: 'KL (KLIA/Subang)', dest: 'Sandakan (SDK)',        transit: '1 – 3' },
]

function Table({ headers, rows, colCount }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-100 shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr style={{ backgroundColor: '#1c1917' }}>
            {headers.map((h) => (
              <th key={h} className="px-5 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100 bg-white">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-stone-50 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className="px-5 py-4 text-stone-600 whitespace-nowrap">
                  {j === colCount - 1 ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-stone-800">
                      {cell} <span className="text-xs text-stone-400 font-normal">working days</span>
                    </span>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function LeadTime() {
  return (
    <>
      <PageHero
        badge="Resources"
        title="Lead Time to East Malaysia"
        subtitle="Estimated transit times for sea freight and air freight from West Malaysia to East Malaysia destinations."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Disclaimer */}
          <div className="flex items-start gap-3 bg-stone-100 border border-stone-200 rounded-2xl p-5 mb-14">
            <InformationCircleIcon className="w-5 h-5 text-stone-700 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-stone-600">
              <span className="font-semibold text-stone-800">Disclaimer: </span>
              All lead times are estimates based on standard conditions. Actual transit times may vary depending on vessel/flight schedules,
              port congestion, public holidays, and customs clearance. Contact us for confirmed transit times specific to your shipment.
            </p>
          </div>

          {/* Sea Freight LCL */}
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-stone-900 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Sea Freight – LCL</span>
              <span className="text-stone-400 text-sm">Port Klang → East Malaysia</span>
            </div>
            <Table
              headers={['Origin', 'Destination', 'Transit Time', 'Cargo Cut-Off']}
              rows={SEA_LCL.map(r => [r.origin, r.dest, r.transit, r.cutoff])}
              colCount={4}
            />
            <p className="text-xs text-stone-400 mt-3">
              * Transit times are from cargo cut-off date to estimated arrival at destination port/warehouse.
              Does not include last-mile delivery unless door-to-door service is selected.
            </p>
          </div>

          {/* Air Freight */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-stone-700 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Air Freight</span>
              <span className="text-stone-400 text-sm">Kuala Lumpur → East Malaysia</span>
            </div>
            <Table
              headers={['Origin', 'Destination', 'Transit Time']}
              rows={AIR.map(r => [r.origin, r.dest, r.transit])}
              colCount={3}
            />
            <p className="text-xs text-stone-400 mt-3">
              * Air freight transit times are from collection / drop-off at origin to arrival at destination airport.
              Subject to airline capacity and flight availability.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-100 py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold mb-3" style={{ color: '#1c1917' }}>
            Need a Confirmed Lead Time?
          </h2>
          <p className="text-stone-500 text-sm mb-7">
            Contact our team with your shipment details for an accurate transit time quote.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-stone-900/20"
          >
            Contact Us <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
