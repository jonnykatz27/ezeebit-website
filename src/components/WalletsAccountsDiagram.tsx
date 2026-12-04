import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight, Plus } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * Customer accounts at a glance, for the Wallets page: a simplified version
 * of the diagram on docs.ezeebit.com/customer-accounts/overview. The
 * merchant's own fiat and USDT wallets sit on the left, each customer's USDT
 * account in the middle, and what moves in and out of those accounts on the
 * right. Conversions pair a customer account with the merchant's fiat
 * wallet; transfers pair it with the merchant's USDT wallet. Amounts and
 * account IDs are illustrative.
 */

const Label = ({ children }: { children: ReactNode }) => (
  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">{children}</p>
)

const Wallet = ({ mark, name, amount, unit }: { mark: string; name: string; amount: string; unit: string }) => (
  <div className="rounded-2xl border border-neutral-200 bg-white p-4">
    <div className="flex items-center gap-2">
      <img src={mark} alt="" width={20} height={20} className="size-5 shrink-0 rounded-full object-cover !mx-0 ring-1 ring-black/5" />
      <span className="text-sm font-medium text-neutral-600">{name}</span>
    </div>
    <p className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-neutral-900">
      {amount} <span className="text-base font-semibold text-neutral-500">{unit}</span>
    </p>
  </div>
)

/** A labelled two-way link between columns: across on a wide screen, down on a narrow one. */
const Link = ({ label }: { label: string }) => (
  <div className="relative flex items-center justify-center">
    {/* On a wide screen a line runs through the label and across the gaps, joining the wallet to the customer accounts */}
    <span className="absolute -inset-x-6 top-1/2 hidden h-px bg-neutral-300 lg:block" aria-hidden="true" />
    <span className="relative inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-3 py-1.5 text-xs font-semibold text-white">
      <ArrowLeftRight className="size-3.5 rotate-90 text-primary-400 lg:rotate-0" aria-hidden="true" />
      {label}
    </span>
  </div>
)

const CUSTOMERS = [
  ['cust-1001', '250.00'],
  ['cust-1002', '80.50'],
  ['cust-1003', '1,200.00'],
] as const

const Flow = ({ icon, title, body }: { icon: ReactNode; title: string; body: string }) => (
  <div className="relative rounded-2xl border border-neutral-200 bg-white p-4">
    {/* On a wide screen a short line joins it back to the customer accounts */}
    <span className="absolute right-full top-1/2 hidden h-px w-6 bg-neutral-300 lg:block" aria-hidden="true" />
    <div className="flex items-center gap-2.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-neutral-950 text-primary-400 [&_svg]:size-4" aria-hidden="true">{icon}</span>
      <p className="font-semibold text-neutral-900">{title}</p>
    </div>
    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{body}</p>
  </div>
)

const WalletsAccountsDiagram = () => (
  <figure
    className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_7rem_minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-6"
    aria-label="Your fiat and USDT wallets convert and transfer with your customers' USDT accounts, which take deposits and withdraw to whitelisted addresses"
  >
    {/* Your merchant account */}
    <div>
      <Label>Your merchant account</Label>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <Wallet mark="/za-flag.svg" name="Fiat wallet" amount="R 12,500.00" unit="ZAR" />
        <Wallet mark="/usdt-logo.svg" name="USDT wallet" amount="3,400.00" unit="USDT" />
      </div>
    </div>

    {/* How the two sides connect */}
    <div className="flex justify-center gap-3 lg:flex-col lg:gap-[4.5rem] lg:pt-7">
      <Link label="Convert" />
      <Link label="Transfer" />
    </div>

    {/* Each customer's own USDT account */}
    <div>
      <Label>Customer accounts</Label>
      <div className="rounded-2xl border border-primary-500/30 bg-primary-50/60 p-3">
        <ul className="space-y-2">
          {CUSTOMERS.map(([id, amount]) => (
            <li key={id} className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5">
              <span className="font-mono text-[13px] text-neutral-600">{id}</span>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
                {amount} USDT
                <img src="/usdt-logo.svg" alt="" width={16} height={16} className="size-4 !mx-0" />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-primary-500/40 px-3.5 py-2.5 text-sm font-medium text-primary-600">
          <Plus className="size-4" aria-hidden="true" />
          Open another account
        </p>
      </div>
    </div>

    {/* What moves in and out of them */}
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:pt-7">
      <Flow icon={<ArrowDownLeft />} title="Deposits in" body="Each account has its own addresses on Ethereum, BSC, Tron, and Solana." />
      <Flow icon={<ArrowUpRight />} title="Withdrawals out" body="To whitelisted addresses, with Travel Rule screening." />
    </div>
  </figure>
)

export default WalletsAccountsDiagram
