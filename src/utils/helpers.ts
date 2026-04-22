import type { InvoiceItem } from '../types/invoice'

export function cls(...args: Array<string | false | null | undefined>) {
  return args.filter(Boolean).join(' ')
}

export function currency(value: number) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(value || 0)
}

export function totalInvoice(items: InvoiceItem[]) {
  return items.reduce(
    (sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0),
    0,
  )
}

export function makeId() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const nums = '0123456789'

  return (
    letters[Math.floor(Math.random() * letters.length)] +
    letters[Math.floor(Math.random() * letters.length)] +
    nums[Math.floor(Math.random() * nums.length)] +
    nums[Math.floor(Math.random() * nums.length)] +
    nums[Math.floor(Math.random() * nums.length)] +
    nums[Math.floor(Math.random() * nums.length)]
  )
}