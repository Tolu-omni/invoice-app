import type { Invoice } from '../types/invoice'

export type InvoiceErrors = Record<string, string>

export function validateInvoice(form: Invoice): InvoiceErrors {
  const errors: InvoiceErrors = {}

  if (!form.clientName.trim()) errors.clientName = 'Client name is required'

  if (!form.clientEmail.trim()) {
    errors.clientEmail = 'Client email is required'
  } else if (!/^\S+@\S+\.\S+$/.test(form.clientEmail)) {
    errors.clientEmail = 'Enter a valid email'
  }

  if (!form.description.trim()) errors.description = 'Project description is required'
  if (!form.paymentDue) errors.paymentDue = 'Payment due date is required'
  if (!form.items.length) errors.items = 'At least one item is required'

  form.items.forEach((item, idx) => {
    if (!item.name.trim()) errors[`item-name-${idx}`] = 'Item name is required'
    if (Number(item.quantity) <= 0) {
      errors[`item-quantity-${idx}`] = 'Quantity must be greater than 0'
    }
    if (Number(item.price) <= 0) {
      errors[`item-price-${idx}`] = 'Price must be greater than 0'
    }
  })

  return errors
}