import { z } from 'zod'

export const invoiceStatusSchema = z.enum([
  'paid',
  'pending',
  'overdue',
  'cancelled',
])
export type InvoiceStatus = z.infer<typeof invoiceStatusSchema>

export const paymentMethodSchema = z.enum([
  'credit_card',
  'bank_transfer',
  'paypal',
])
export type PaymentMethod = z.infer<typeof paymentMethodSchema>

export const invoiceItemSchema = z.object({
  id: z.string(),
  description: z.string(),
  quantity: z.number(),
  unitPrice: z.number(),
  total: z.number(),
})
export type InvoiceItem = z.infer<typeof invoiceItemSchema>

export const billingProfileSchema = z.object({
  id: z.string(),
  customerName: z.string(),
  email: z.string(),
  phone: z.string(),
  address: z.string(),
  planName: z.string(),
  planId: z.string(),
  monthlyAmount: z.number(),
  currency: z.string().default('USD'),
  nextBillingDate: z.coerce.date(),
  paymentMethod: paymentMethodSchema,
  autoRenew: z.boolean().default(true),
})
export type BillingProfile = z.infer<typeof billingProfileSchema>

export const invoiceSchema = z.object({
  id: z.string(),
  invoiceNumber: z.string(),
  customerId: z.string(),
  amount: z.number(),
  taxAmount: z.number(),
  totalAmount: z.number(),
  currency: z.string().default('USD'),
  status: invoiceStatusSchema,
  issueDate: z.coerce.date(),
  dueDate: z.coerce.date(),
  paidDate: z.coerce.date().nullable(),
  description: z.string(),
  items: z.array(invoiceItemSchema),
  notes: z.string().optional(),
})
export type Invoice = z.infer<typeof invoiceSchema>

export type InvoiceFilters = {
  status?: InvoiceStatus[]
  dateFrom?: string
  dateTo?: string
}

export const billingListSchema = z.array(invoiceSchema)
