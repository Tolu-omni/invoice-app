import type { InvoiceStatus } from '../types/invoice'
import { Filter } from 'lucide-react'
import { cls } from '../utils/helpers'

interface FilterMenuProps {
  active: 'all' | InvoiceStatus
  setActive: React.Dispatch<React.SetStateAction<'all' | InvoiceStatus>>
}

export default function FilterMenu({ active, setActive }: FilterMenuProps) {
  const statuses: Array<'all' | InvoiceStatus> = ['all', 'draft', 'pending', 'paid']

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-2 flex items-center gap-2 px-2 pt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
        <Filter className="h-4 w-4" /> Filter by status
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {statuses.map((status) => {
          const checked = active === status

          return (
            <button
              key={status}
              onClick={() => setActive(status)}
              type="button"
              className={cls(
                'rounded-2xl border px-3 py-2 text-sm font-medium capitalize transition',
                checked
                  ? 'border-violet-600 bg-violet-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-300',
              )}
            >
              {status}
            </button>
          )
        })}
      </div>
    </div>
  )
}