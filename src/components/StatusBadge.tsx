import type { InvoiceStatus } from '../types/invoice'
import { cls } from '../utils/helpers'

interface StatusBadgeProps {
  status: InvoiceStatus
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const styles: Record<InvoiceStatus, string> = {
    paid: 'bg-emerald-500/10 text-emerald-400',
    pending: 'bg-amber-500/10 text-amber-400',
    draft: 'bg-slate-500/15 text-slate-300 dark:text-slate-300',
  }

  return (
    <span
      className={cls(
        'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold capitalize',
        styles[status],
      )}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
      {status}
    </span>
  )
}