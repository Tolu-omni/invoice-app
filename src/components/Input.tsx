import type { InputHTMLAttributes } from 'react'
import { cls } from '../utils/helpers'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export default function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      {...props}
      className={cls(
        'w-full rounded-2xl border bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:bg-slate-950 dark:text-white',
        className,
      )}
    />
  )
}