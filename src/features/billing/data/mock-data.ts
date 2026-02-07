import type { BillingProfile, Invoice } from './schema'

export const mockBillingProfile: BillingProfile = {
  id: 'cust_001',
  customerName: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  address: '123 Main Street, New York, NY 10001',
  planName: 'Premium 100Mbps',
  planId: 'plan_premium_100',
  monthlyAmount: 79.99,
  currency: 'USD',
  nextBillingDate: new Date('2026-03-01'),
  paymentMethod: 'credit_card',
  autoRenew: true,
}

export const mockInvoices: Invoice[] = [
  {
    id: 'inv_001',
    invoiceNumber: 'INV-2026-001',
    customerId: 'cust_001',
    amount: 79.99,
    taxAmount: 0,
    totalAmount: 79.99,
    currency: 'USD',
    status: 'paid',
    issueDate: new Date('2026-01-01'),
    dueDate: new Date('2026-01-15'),
    paidDate: new Date('2026-01-10'),
    description: 'Monthly subscription - January 2026',
    items: [
      {
        id: 'item_001',
        description: 'Premium 100Mbps Plan',
        quantity: 1,
        unitPrice: 79.99,
        total: 79.99,
      },
    ],
  },
  {
    id: 'inv_002',
    invoiceNumber: 'INV-2026-002',
    customerId: 'cust_001',
    amount: 79.99,
    taxAmount: 0,
    totalAmount: 79.99,
    currency: 'USD',
    status: 'pending',
    issueDate: new Date('2026-02-01'),
    dueDate: new Date('2026-02-15'),
    paidDate: null,
    description: 'Monthly subscription - February 2026',
    items: [
      {
        id: 'item_002',
        description: 'Premium 100Mbps Plan',
        quantity: 1,
        unitPrice: 79.99,
        total: 79.99,
      },
    ],
  },
  {
    id: 'inv_003',
    invoiceNumber: 'INV-2025-012',
    customerId: 'cust_001',
    amount: 79.99,
    taxAmount: 0,
    totalAmount: 79.99,
    currency: 'USD',
    status: 'overdue',
    issueDate: new Date('2025-12-01'),
    dueDate: new Date('2025-12-15'),
    paidDate: null,
    description: 'Monthly subscription - December 2025',
    items: [
      {
        id: 'item_003',
        description: 'Premium 100Mbps Plan',
        quantity: 1,
        unitPrice: 79.99,
        total: 79.99,
      },
    ],
  },
]

export const generateMockInvoices = (count: number): Invoice[] => {
  const invoices: Invoice[] = []
  const statuses = ['paid', 'pending', 'overdue'] as const

  for (let i = 0; i < count; i++) {
    const date = new Date()
    date.setMonth(date.getMonth() - i)

    const status = i === 0 ? 'pending' : statuses[i % 3]

    invoices.push({
      id: `inv_${String(i + 1).padStart(3, '0')}`,
      invoiceNumber: `INV-2026-${String(i + 1).padStart(3, '0')}`,
      customerId: 'cust_001',
      amount: 79.99 + Math.random() * 50,
      taxAmount: 0,
      totalAmount: 79.99 + Math.random() * 50,
      currency: 'USD',
      status,
      issueDate: date,
      dueDate: new Date(date.setDate(date.getDate() + 14)),
      paidDate:
        status === 'paid' ? new Date(date.setDate(date.getDate() - 5)) : null,
      description: `Monthly subscription - ${date.toLocaleString('default', { month: 'long', year: 'numeric' })}`,
      items: [
        {
          id: `item_${i}`,
          description: 'Premium 100Mbps Plan',
          quantity: 1,
          unitPrice: 79.99,
          total: 79.99,
        },
      ],
    })
  }

  return invoices
}
