import { ChevronRight } from 'lucide-react'
import type { Invoice } from '../types/invoice'
import StatusBadge from './StatusBadge'
import { currency, totalInvoice } from '../utils/helpers'

interface InvoiceCardProps {
  invoice: Invoice
  onOpen: () => void
}

export default function InvoiceCard({ invoice, onOpen }: InvoiceCardProps) {
  const amount = totalInvoice(invoice.items)

  return (
    <button
      onClick={onOpen}
      type="button"
      className="group grid w-full gap-4 rounded-3xl border border-transparent bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-violet-500 hover:shadow-lg dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <span className="text-slate-400">#</span>
          {invoice.id}
        </div>
        <div className="text-sm text-slate-500 dark:text-slate-400">
          Due {invoice.paymentDue}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_auto_auto] md:items-center">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {invoice.clientName}
          </p>
          <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
            {currency(amount)}
          </p>
        </div>

        <StatusBadge status={invoice.status} />

        <div className="hidden justify-self-end text-violet-600 md:block">
          <ChevronRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </div>
      </div>
    </button>
  )
}