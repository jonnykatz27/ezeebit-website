import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { TALK } from '../../lib/solutions'

/**
 * The two rates every account pays: a percentage on the way in and a flat fee
 * on the way out. They are not alternatives, so they sit side by side as one
 * panel and not as a choice of plan.
 */
const RATES = [
  {
    name: 'Crypto In',
    figure: '1%',
    unit: 'or less per payment',
    note: 'Excluding VAT',
    points: [
      'In store, online checkout and platform deposits',
      'Settled the same day, in local currency or stablecoin',
      'The customer sees and accepts the rate before paying, and it is locked when they pay',
    ],
  },
  {
    name: 'Crypto Out',
    figure: '$0.75',
    unit: 'or less per payout',
    note: 'Excluding VAT',
    points: [
      'A payout link per order',
      'USDT today, more stablecoins soon',
      'Funded from your fiat balance, at a quoted rate your customer accepts',
    ],
  },
]

/** What else can appear on a bill, in one place. */
const LEDGER = [
  { name: 'Converting fiat and USDT', value: 'Quoted rate', note: 'Shown before you convert. Hold both, withdraw to your bank or your own wallet.' },
  { name: 'Setup', value: 'No setup fees', note: 'Create an account and go live with nothing to pay up front.' },
  { name: 'Platform', value: 'No monthly platform fees', note: 'You pay when money moves.' },
]

/** The rate panel, the other charges, volume pricing, the optional ePOS rental, and the VAT note. */
const PricingPlans = () => (
  <>
    <div className="grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 md:grid-cols-2">
      {RATES.map((rate) => (
        <article key={rate.name} className="bg-white p-6 lg:p-8">
          <h2 className="text-xl font-semibold text-neutral-900">{rate.name}</h2>
          <p className="mt-4 text-5xl font-bold leading-none tracking-[-0.03em] text-neutral-900">
            {rate.figure}
            <span className="ml-2 text-base font-normal tracking-normal text-neutral-600">{rate.unit}</span>
          </p>
          <p className="mt-2 text-sm text-neutral-600">{rate.note}</p>
          <ul className="mt-6 space-y-2.5">
            {rate.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-neutral-700">
                <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary-600" strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>

    <dl className="mt-4 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
      {LEDGER.map((row) => (
        <div key={row.name} className="grid gap-x-6 gap-y-1 px-5 py-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,2fr)] sm:items-baseline">
          <dt className="text-sm font-medium text-neutral-600">{row.name}</dt>
          <dd className="font-semibold text-neutral-900">{row.value}</dd>
          <dd className="text-neutral-600">{row.note}</dd>
        </div>
      ))}
    </dl>

    {/* Volume pricing is set with the team: a plain band, not a fourth plan */}
    <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
      <div>
        <h2 className="text-xl font-semibold text-neutral-900">Moving money both ways at scale?</h2>
        <p className="mt-1 max-w-2xl text-neutral-600">
          Volume pricing is set with the team, based on your volumes. It suits gaming operators, PSPs and platforms paying out as well as taking in.
        </p>
      </div>
      <Link to={TALK.to} className="btn-primary inline-flex shrink-0 items-center justify-center">
        {TALK.label}
      </Link>
    </div>

    {/* The one monthly charge, and only for a shop that wants the device */}
    <div className="mt-4 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4">
      <div className="flex min-w-0 items-center gap-4">
        <img src="/tour/epos.webp" alt="" width={224} height={601} loading="lazy" className="h-14 w-auto mx-0 shrink-0" />
        <p className="text-neutral-600 leading-relaxed">
          <b className="font-semibold text-neutral-900">Taking payments in a shop?</b> The Ezeebit ePOS is optional: rent one for R150 a month per device, with printable receipts and cash-ups, or take payments with a free Ezeebit Pay QR code.
        </p>
      </div>
      <Link to="/in-store" className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap font-semibold text-primary-600 hover:text-primary-700">
        In-store payments
        <ArrowRight aria-hidden="true" className="w-4 h-4" />
      </Link>
    </div>
    <p className="mt-3 text-sm text-neutral-600">Prices exclude VAT. Payout fees are in US dollars and the ePOS rental in rand.</p>
  </>
)

export default PricingPlans
