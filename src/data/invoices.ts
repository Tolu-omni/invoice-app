import type { Invoice } from '../types/invoice'

export const storageKey = 'invoice_app_data_v1'
export const themeKey = 'invoice_theme_v1'

export const seedInvoices: Invoice[] = [
  {
    id: 'RT3080',
    createdAt: '2026-04-18',
    paymentDue: '2026-05-18',
    description: 'Brand Guidelines',
    paymentTerms: 30,
    clientName: 'Jensen Huang',
    clientEmail: 'jensen@graphics.gg',
    status: 'pending',
    senderAddress: {
      street: '19 Union Terrace',
      city: 'London',
      postCode: 'E1 3EZ',
      country: 'United Kingdom',
    },
    clientAddress: {
      street: '84 Church Way',
      city: 'Bradford',
      postCode: 'BD1 9PB',
      country: 'United Kingdom',
    },
    items: [
      { name: 'Logo Design', quantity: 1, price: 1800 },
      { name: 'Brand Book', quantity: 1, price: 1200 },
    ],
  },
  {
    id: 'XM9141',
    createdAt: '2026-04-10',
    paymentDue: '2026-04-24',
    description: 'Website Redesign',
    paymentTerms: 14,
    clientName: 'Ada Lovelace',
    clientEmail: 'ada@analytical.dev',
    status: 'draft',
    senderAddress: {
      street: '72 Digital Lane',
      city: 'Lagos',
      postCode: '100001',
      country: 'Nigeria',
    },
    clientAddress: {
      street: '4 River Close',
      city: 'Manchester',
      postCode: 'M4 2QH',
      country: 'United Kingdom',
    },
    items: [{ name: 'UI Audit', quantity: 2, price: 450 }],
  },
  {
    id: 'RG0314',
    createdAt: '2026-03-28',
    paymentDue: '2026-04-27',
    description: 'App Landing Page',
    paymentTerms: 30,
    clientName: 'Grace Hopper',
    clientEmail: 'grace@compiler.io',
    status: 'paid',
    senderAddress: {
      street: '12 Syntax Street',
      city: 'Berlin',
      postCode: '10999',
      country: 'Germany',
    },
    clientAddress: {
      street: '91 Byte Road',
      city: 'Paris',
      postCode: '75001',
      country: 'France',
    },
    items: [{ name: 'Landing Page Build', quantity: 1, price: 2400 }],
  },
]

export const emptyForm: Invoice = {
  id: '',
  createdAt: new Date().toISOString().slice(0, 10),
  paymentDue: '',
  description: '',
  paymentTerms: 30,
  clientName: '',
  clientEmail: '',
  status: 'pending',
  senderAddress: { street: '', city: '', postCode: '', country: '' },
  clientAddress: { street: '', city: '', postCode: '', country: '' },
  items: [{ name: '', quantity: 1, price: 0 }],
}