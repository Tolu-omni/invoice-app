import { Plus, Search } from 'lucide-react'
import type { InvoiceStatus } from '../types/invoice'
import FilterMenu from './FilterMenu'
import Input from './Input'

interface HeaderBarProps {
  count: number
  filter: 'all' | InvoiceStatus
  setFilter: React.Dispatch<React.SetStateAction<'all' | InvoiceStatus>>
  query: string
  setQuery: React.Dispatch<React.SetStateAction<string>>
  onNewInvoice: () => void
}

export default function HeaderBar({
  count,
  filter,
  setFilter,
  query,
  setQuery,
  onNewInvoice,
}: HeaderBarProps) {
  return (
    <div className="rounded-[2rem] bg-white p-5 shadow-sm dark:bg-[#1e2139] md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Invoices</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {count} invoice{count !== 1 ? 's' : ''} found
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search by ID or client"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-w-[240px] pl-11"
            />
          </div>

          <button
            onClick={onNewInvoice}
            type="button"
            className="rounded-2xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-500"
          >
            <Plus className="mr-2 inline h-4 w-4" /> New Invoice
          </button>
        </div>
      </div>

      <div className="mt-5">
        <FilterMenu active={filter} setActive={setFilter} />
      </div>
    </div>
  )
}