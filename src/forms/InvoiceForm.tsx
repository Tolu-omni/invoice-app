import { useState } from 'react'
import { Trash2, X } from 'lucide-react'
import Field from '../components/Field'
import Input from '../components/Input'
import { makeId } from '../utils/helpers'
import { validateInvoice, type InvoiceErrors } from '../utils/validation'
import type { Invoice } from '../types/invoice'

type InvoiceFormProps = {
  initialData: Invoice
  onClose: () => void
  onSave: (invoice: Invoice) => void
}

export default function InvoiceForm({
  initialData,
  onClose,
  onSave,
}: InvoiceFormProps) {
  const [form, setForm] = useState<Invoice>(initialData)
  const [errors, setErrors] = useState<InvoiceErrors>({})

  const setField = (path: string, value: string | number) => {
    setForm((prev) => {
      const next: Invoice = structuredClone(prev)
      const keys = path.split('.')
      let current: Record<string, unknown> = next as unknown as Record<string, unknown>

      for (let i = 0; i < keys.length - 1; i += 1) {
        current = current[keys[i]] as Record<string, unknown>
      }

      current[keys[keys.length - 1]] = value
      return next
    })
  }

  const handleSave = (status: Invoice['status']) => {
    const next: Invoice = { ...form, status }

    if (status !== 'draft') {
      const nextErrors = validateInvoice(next)
      setErrors(nextErrors)
      if (Object.keys(nextErrors).length > 0) return
    }

    onSave({
      ...next,
      id: next.id || makeId(),
      paymentDue: next.paymentDue || next.createdAt,
      paymentTerms: Number(next.paymentTerms),
      items: next.items.map((item) => ({
        ...item,
        quantity: Number(item.quantity),
        price: Number(item.price),
      })),
    })
  }

  const addItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, { name: '', quantity: 1, price: 0 }],
    }))
  }

  const removeItem = (index: number) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }))
  }

  return (
    <div className="h-full overflow-y-auto rounded-r-[2rem] bg-white p-6 dark:bg-slate-900 md:p-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {form.id ? `Edit #${form.id}` : 'New Invoice'}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Clean structure, sharp spacing, and proper validation.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close invoice form"
          className="btn-animate rounded-2xl p-3 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form className="grid gap-8" onSubmit={(e) => e.preventDefault()}>
        <section className="grid gap-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600">
            Bill From
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Street Address">
              <Input
                value={form.senderAddress.street}
                onChange={(e) => setField('senderAddress.street', e.target.value)}
              />
            </Field>

            <Field label="City">
              <Input
                value={form.senderAddress.city}
                onChange={(e) => setField('senderAddress.city', e.target.value)}
              />
            </Field>

            <Field label="Post Code">
              <Input
                value={form.senderAddress.postCode}
                onChange={(e) => setField('senderAddress.postCode', e.target.value)}
              />
            </Field>

            <Field label="Country">
              <Input
                value={form.senderAddress.country}
                onChange={(e) => setField('senderAddress.country', e.target.value)}
              />
            </Field>
          </div>
        </section>

        <section className="grid gap-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600">
            Bill To
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Client's Name" error={errors.clientName}>
              <Input
                name="clientName"
                value={form.clientName}
                onChange={(e) => setField('clientName', e.target.value)}
              />
            </Field>

            <Field label="Client's Email" error={errors.clientEmail}>
              <Input
                type="email"
                value={form.clientEmail}
                onChange={(e) => setField('clientEmail', e.target.value)}
              />
            </Field>

            <Field label="Street Address">
              <Input
                value={form.clientAddress.street}
                onChange={(e) => setField('clientAddress.street', e.target.value)}
              />
            </Field>

            <Field label="City">
              <Input
                value={form.clientAddress.city}
                onChange={(e) => setField('clientAddress.city', e.target.value)}
              />
            </Field>

            <Field label="Post Code">
              <Input
                value={form.clientAddress.postCode}
                onChange={(e) => setField('clientAddress.postCode', e.target.value)}
              />
            </Field>

            <Field label="Country">
              <Input
                value={form.clientAddress.country}
                onChange={(e) => setField('clientAddress.country', e.target.value)}
              />
            </Field>

            <Field label="Invoice Date">
              <Input
                type="date"
                value={form.createdAt}
                onChange={(e) => setField('createdAt', e.target.value)}
              />
            </Field>

            <Field label="Payment Due" error={errors.paymentDue}>
              <Input
                type="date"
                value={form.paymentDue}
                onChange={(e) => setField('paymentDue', e.target.value)}
              />
            </Field>
          </div>

          <Field label="Project Description" error={errors.description}>
            <Input
              value={form.description}
              onChange={(e) => setField('description', e.target.value)}
            />
          </Field>
        </section>

        <section className="grid gap-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600">
              Item List
            </h3>

            <button
              type="button"
              onClick={addItem}
              className="btn-animate rounded-2xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
            >
              + Add Item
            </button>
          </div>

          {errors.items ? (
            <p className="text-sm font-semibold text-rose-500">{errors.items}</p>
          ) : null}

          <div className="grid gap-3">
            {form.items.map((item, idx) => (
              <div
                key={idx}
                className="grid gap-3 rounded-3xl border border-slate-200 p-4 dark:border-slate-800 md:grid-cols-[2fr_1fr_1fr_auto]"
              >
                <Field label="Item Name" error={errors[`item-name-${idx}`]}>
                  <Input
                    value={item.name}
                    onChange={(e) => setField(`items.${idx}.name`, e.target.value)}
                  />
                </Field>

                <Field label="Qty" error={errors[`item-quantity-${idx}`]}>
                  <Input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => setField(`items.${idx}.quantity`, e.target.value)}
                  />
                </Field>

                <Field label="Price" error={errors[`item-price-${idx}`]}>
                  <Input
                    type="number"
                    min="1"
                    value={item.price}
                    onChange={(e) => setField(`items.${idx}.price`, e.target.value)}
                  />
                </Field>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    aria-label={`Remove item ${idx + 1}`}
                    className="btn-animate rounded-2xl p-3 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="sticky bottom-0 -mx-6 mt-2 flex flex-wrap justify-end gap-3 border-t border-slate-200 bg-white px-6 pt-6 dark:border-slate-800 dark:bg-slate-900 md:-mx-8 md:px-8">
         <button
            type="button"
            onClick={onClose}
            className="btn-animate rounded-2xl bg-slate-100 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
          >
            Discard
          </button>

          <button
            type="button"
            onClick={() => handleSave('draft')}
            className="btn-animate rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            Save as Draft
          </button>

          <button
            type="button"
            onClick={() =>
              handleSave(form.status === 'draft' ? 'pending' : form.status)
            }
            className="btn-animate rounded-2xl bg-violet-600 px-5 py-3 font-semibold text-white hover:bg-violet-500"
          >
            Save Invoice
          </button>
        </div>
      </form>
    </div>
  )
}