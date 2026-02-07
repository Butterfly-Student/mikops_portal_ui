import { createContext, useContext, useState, useCallback } from 'react'
import {
  mockBillingProfile,
  mockInvoices,
} from '@/features/billing/data/mock-data'
import type {
  BillingProfile,
  Invoice,
  InvoiceFilters,
} from '@/features/billing/data/schema'

interface BillingContextType {
  billingProfile: BillingProfile | null
  invoices: Invoice[]
  selectedInvoice: Invoice | null
  isLoading: boolean
  error: string | null

  fetchBillingProfile: () => Promise<void>
  fetchInvoices: (filters?: InvoiceFilters) => Promise<void>
  selectInvoice: (invoiceId: string) => void
  downloadInvoicePDF: (invoiceId: string) => Promise<void>
  initiatePayment: (invoiceId: string) => Promise<void>
}

const BillingContext = createContext<BillingContextType | null>(null)

export function BillingProvider({ children }: { children: React.ReactNode }) {
  const [billingProfile, setBillingProfile] = useState<BillingProfile | null>(
    null
  )
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchBillingProfile = useCallback(async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setBillingProfile(mockBillingProfile)
    } catch (_err) {
      setError('Failed to fetch billing profile')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const fetchInvoices = useCallback(async (filters?: InvoiceFilters) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      let filtered = [...mockInvoices]
      if (filters?.status?.length) {
        filtered = filtered.filter((inv) =>
          filters.status!.includes(inv.status)
        )
      }

      setInvoices(filtered)
    } catch (_err) {
      setError('Failed to fetch invoices')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const selectInvoice = useCallback(
    (invoiceId: string) => {
      const invoice = invoices.find((inv) => inv.id === invoiceId) || null
      setSelectedInvoice(invoice)
    },
    [invoices]
  )

  const downloadInvoicePDF = useCallback(
    async (invoiceId: string) => {
      setIsLoading(true)
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500))

        const invoice = invoices.find((inv) => inv.id === invoiceId)
        const content = `
INVOICE
=======
Invoice #: ${invoice?.invoiceNumber}
Date: ${invoice?.issueDate.toLocaleDateString()}
Due Date: ${invoice?.dueDate.toLocaleDateString()}
Status: ${invoice?.status}

Amount: $${invoice?.totalAmount}
Status: ${invoice?.status}

Items:
${invoice?.items.map((item) => `- ${item.description}: $${item.total}`).join('\n')}
      `
        const blob = new Blob([content], { type: 'application/pdf' })
        const url = window.URL.createObjectURL(blob)

        const link = document.createElement('a')
        link.href = url
        link.download = `${invoice?.invoiceNumber}.pdf`
        link.click()

        window.URL.revokeObjectURL(url)
      } finally {
        setIsLoading(false)
      }
    },
    [invoices]
  )

  const initiatePayment = useCallback(async (_invoiceId: string) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
    } finally {
      setIsLoading(false)
    }
  }, [])

  return (
    <BillingContext.Provider
      value={{
        billingProfile,
        invoices,
        selectedInvoice,
        isLoading,
        error,
        fetchBillingProfile,
        fetchInvoices,
        selectInvoice,
        downloadInvoicePDF,
        initiatePayment,
      }}
    >
      {children}
    </BillingContext.Provider>
  )
}

export function useBilling() {
  const context = useContext(BillingContext)
  if (!context) {
    throw new Error('useBilling must be used within BillingProvider')
  }
  return context
}
