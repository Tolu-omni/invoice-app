import type { ReactNode } from 'react'

interface FieldProps {
  label: string
  error?: string
  children: ReactNode
}

export default function Field({ label, error, children }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
      <div className="flex items-center justify-between gap-2">
        <span>{label}</span>
        {error && <span className="text-xs font-semibold text-rose-500">{error}</span>}
      </div>
      {children}
    </label>
  )
}