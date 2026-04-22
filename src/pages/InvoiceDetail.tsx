import { CheckCircle2, Pencil, Trash2 } from 'lucide-react'
import type { Invoice } from '../types/invoice'
import StatusBadge from '../components/StatusBadge'
import { currency, totalInvoice } from '../utils/helpers'

interface InvoiceDetailProps {
  invoice: Invoice
  onBack: () => void
  onEdit: () => void
  onDelete: () => void
  onMarkPaid: () => void
}

export default function InvoiceDetail({
  invoice,
  onBack,
  onEdit,
  onDelete,
  onMarkPaid,
}: InvoiceDetailProps) {
  const total = totalInvoice(invoice.items)

  return (
    <div className="grid gap-6">
      <button
        onClick={onBack}
        type="button"
        className="w-fit rounded-2xl px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
      >
        ← Go back
      </button>

      <div className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900 md:p-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Status
            </span>
            <StatusBadge status={invoice.status} />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onEdit}
              type="button"
              className="rounded-2xl bg-slate-100 px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
            >
              <Pencil className="mr-2 inline h-4 w-4" /> Edit
            </button>

            <button
              onClick={onDelete}
              type="button"
              className="rounded-2xl bg-rose-600 px-4 py-3 font-semibold text-white transition hover:bg-rose-500"
            >
              <Trash2 className="mr-2 inline h-4 w-4" /> Delete
            </button>

            {invoice.status === 'pending' && (
              <button
                onClick={onMarkPaid}
                type="button"
                className="rounded-2xl bg-violet-600 px-4 py-3 font-semibold text-white transition hover:bg-violet-500"
              >
                <CheckCircle2 className="mr-2 inline h-4 w-4" /> Mark as Paid
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              <span className="text-slate-400">#</span>
              {invoice.id}
            </h1>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              {invoice.description}
            </p>
            <div className="mt-6 text-sm leading-7 text-slate-500 dark:text-slate-400">
              <p>{invoice.senderAddress.street}</p>
              <p>{invoice.senderAddress.city}</p>
              <p>{invoice.senderAddress.postCode}</p>
              <p>{invoice.senderAddress.country}</p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Invoice Date
              </p>
              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {invoice.createdAt}
              </p>
              <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
                Payment Due
              </p>
              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {invoice.paymentDue}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Bill To</p>
              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {invoice.clientName}
              </p>
              <div className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
                <p>{invoice.clientAddress.street}</p>
                <p>{invoice.clientAddress.city}</p>
                <p>{invoice.clientAddress.postCode}</p>
                <p>{invoice.clientAddress.country}</p>
              </div>
            </div>

            <div className="sm:col-span-2">
              <p className="text-sm text-slate-500 dark:text-slate-400">Sent to</p>
              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {invoice.clientEmail}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl bg-slate-50 dark:bg-slate-950">
          <div className="hidden grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-6 py-5 text-sm font-semibold text-slate-500 dark:text-slate-400 md:grid">
            <div>Item Name</div>
            <div>QTY.</div>
            <div>Price</div>
            <div className="text-right">Total</div>
          </div>

          <div className="grid gap-4 px-6 py-6">
            {invoice.items.map((item, idx) => (
              <div
                key={idx}
                className="grid gap-2 md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center"
              >
                <div className="font-bold text-slate-900 dark:text-white">
                  {item.name}
                </div>
                <div className="text-slate-500 dark:text-slate-400">
                  {item.quantity}
                </div>
                <div className="text-slate-500 dark:text-slate-400">
                  {currency(item.price)}
                </div>
                <div className="text-left font-bold text-slate-900 dark:text-white md:text-right">
                  {currency(item.quantity * item.price)}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between bg-slate-900 px-6 py-6 text-white">
            <span>Grand Total</span>
            <span className="text-2xl font-bold">{currency(total)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}