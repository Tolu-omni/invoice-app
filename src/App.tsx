import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import HeaderBar from './components/HeaderBar'
import InvoiceCard from './components/InvoiceCard'
import EmptyState from './components/EmptyState'
import InvoiceDetail from './pages/InvoiceDetail'
import InvoiceForm from './forms/InvoiceForm'
import Modal from './components/Modal'
import { seedInvoices, emptyForm, storageKey, themeKey } from './data/invoices'
import { useLocalStorageState } from './hooks/useLocalStorageState'
import type { Invoice, InvoiceStatus } from './types/invoice'

export default function App() {
  const [theme, setTheme] = useLocalStorageState<'dark' | 'light'>(themeKey, 'dark')
  const [invoices, setInvoices] = useLocalStorageState<Invoice[]>(storageKey, () => seedInvoices)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | InvoiceStatus>('all')
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null)
  const [showDelete, setShowDelete] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      const matchesFilter = filter === 'all' || invoice.status === filter
      const search = query.trim().toLowerCase()
      const matchesQuery =
        !search ||
        invoice.id.toLowerCase().includes(search) ||
        invoice.clientName.toLowerCase().includes(search)

      return matchesFilter && matchesQuery
    })
  }, [invoices, filter, query])

  const selectedInvoice = invoices.find((item) => item.id === selectedId) ?? null

  const handleOpenNew = () => {
    setEditingInvoice(null)
    setShowForm(true)
  }

  const handleEdit = () => {
    if (!selectedInvoice) return
    setEditingInvoice(selectedInvoice)
    setShowForm(true)
  }

  const handleSaveInvoice = (invoice: Invoice) => {
    setInvoices((prev) => {
      const exists = prev.some((item) => item.id === invoice.id)
      return exists ? prev.map((item) => (item.id === invoice.id ? invoice : item)) : [invoice, ...prev]
    })

    setSelectedId(invoice.id)
    setEditingInvoice(null)
    setShowForm(false)
  }

  const handleDelete = () => {
    if (!selectedInvoice) return

    setInvoices((prev) => prev.filter((item) => item.id !== selectedInvoice.id))
    setSelectedId(null)
    setShowDelete(false)
  }

  const handleMarkPaid = () => {
    if (!selectedInvoice || selectedInvoice.status !== 'pending') return

    setInvoices((prev) =>
      prev.map((item) =>
        item.id === selectedInvoice.id ? { ...item, status: 'paid' } : item,
      ),
    )
  }

  return (
    <motion.div
      layout
      className="min-h-screen bg-[#f8f8fb] text-slate-900 transition-colors duration-300 dark:bg-[#141625] dark:text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8 lg:py-10">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <Sidebar theme={theme} setTheme={setTheme} />

          <main className="grid gap-6">
            <HeaderBar
              count={filteredInvoices.length}
              filter={filter}
              setFilter={setFilter}
              query={query}
              setQuery={setQuery}
              onNewInvoice={handleOpenNew}
            />

            {!selectedInvoice ? (
              <section className="grid gap-4">
                {filteredInvoices.length ? (
                  filteredInvoices.map((invoice) => (
                    <InvoiceCard
                      key={invoice.id}
                      invoice={invoice}
                      onOpen={() => setSelectedId(invoice.id)}
                    />
                  ))
                ) : (
                  <EmptyState />
                )}
              </section>
            ) : (
              <InvoiceDetail
                invoice={selectedInvoice}
                onBack={() => setSelectedId(null)}
                onEdit={handleEdit}
                onDelete={() => setShowDelete(true)}
                onMarkPaid={handleMarkPaid}
              />
            )}
          </main>
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full max-w-3xl"
            >
              <InvoiceForm
                initialData={editingInvoice ?? emptyForm}
                onClose={() => setShowForm(false)}
                onSave={handleSaveInvoice}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Modal
        open={showDelete}
        title="Confirm Deletion"
        onClose={() => setShowDelete(false)}
      >
        <p className="text-sm leading-7 text-slate-500 dark:text-slate-400">
          Are you sure you want to delete invoice{' '}
          <span className="font-bold text-slate-900 dark:text-white">
            #{selectedInvoice?.id}
          </span>
          ? This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setShowDelete(false)}
            className="btn-animate rounded-2xl bg-slate-100 px-4 py-3 font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="btn-animate rounded-2xl bg-rose-600 px-4 py-3 font-semibold text-white hover:bg-rose-500"
          >
            Delete
          </button>
        </div>
      </Modal>
    </motion.div>
  )
}