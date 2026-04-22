import { FileText } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

interface SidebarProps {
  theme: 'dark' | 'light'
  setTheme: React.Dispatch<React.SetStateAction<'dark' | 'light'>>
}

export default function Sidebar({ theme, setTheme }: SidebarProps) {
  return (
    <aside className="rounded-[2rem] bg-slate-900 p-6 text-white shadow-2xl dark:bg-[#1e2139] lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
      <div className="flex h-full flex-col justify-between gap-8">
        <div>
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-violet-600 shadow-lg shadow-violet-600/30">
            <FileText className="h-8 w-8" />
          </div>
          <h1 className="mt-8 text-3xl font-black tracking-tight">Invoices</h1>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">
            A sharp React invoice manager with CRUD, filters, drafts, payments,
            validation, dark mode, and responsive UX.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-3xl bg-white/5 p-4 backdrop-blur">
          <div>
            <p className="text-sm text-slate-300">Theme</p>
            <p className="font-semibold">{theme === 'dark' ? 'Dark' : 'Light'}</p>
          </div>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
      </div>
    </aside>
  )
}