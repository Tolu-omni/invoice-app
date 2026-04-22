import { FileText } from 'lucide-react'

export default function EmptyState() {
  return (
    <div className="grid min-h-[320px] place-items-center rounded-[2rem] bg-white p-8 text-center shadow-sm dark:bg-[#1e2139]">
      <div>
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-100 text-violet-600 dark:bg-violet-600/20">
          <FileText className="h-10 w-10" />
        </div>
        <h3 className="mt-6 text-2xl font-bold">No invoices found</h3>
        <p className="mt-2 max-w-md text-slate-500 dark:text-slate-400">
          Try changing the filter, creating a new invoice, or searching with a
          different term.
        </p>
      </div>
    </div>
  )
}