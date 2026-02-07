import { useEffect, useState } from 'react'
import {
  FileText,
  CreditCard,
  Download,
  Receipt,
  CircleDollarSign,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Eye,
} from 'lucide-react'
import { useBilling } from '@/context/billing-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import type { Invoice } from '@/features/billing/data/schema'
import { BillingProfileCard } from './components/billing-profile-card'
import { InvoiceDetailDialog } from './components/invoice-detail-dialog'
import { InvoiceTable } from './components/invoice-table'

const statusConfig: Record<
  string,
  { color: string; bg: string; icon: React.ComponentType<{ className?: string }> }
> = {
  paid: { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30', icon: CheckCircle2 },
  pending: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/30', icon: AlertCircle },
  overdue: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950/30', icon: AlertCircle },
  cancelled: { color: 'text-muted-foreground', bg: 'bg-muted', icon: FileText },
}

function formatCurrency(amount: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

export function Billing() {
  const {
    fetchBillingProfile,
    fetchInvoices,
    invoices,
    billingProfile,
    isLoading,
    downloadInvoicePDF,
    initiatePayment,
  } = useBilling()

  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [detailDialogOpen, setDetailDialogOpen] = useState(false)

  useEffect(() => {
    fetchBillingProfile()
    fetchInvoices()
  }, [fetchBillingProfile, fetchInvoices])

  const handleViewDetails = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    setDetailDialogOpen(true)
  }

  const handleDownload = async (invoiceId: string) => {
    await downloadInvoicePDF(invoiceId)
  }

  const handlePay = async (invoiceId: string) => {
    await initiatePayment(invoiceId)
  }

  if (isLoading && !billingProfile) {
    return (
      <>
        <Header fixed>
          <Search />
          <div className='ms-auto flex items-center space-x-4'>
            <ThemeSwitch />
            <ConfigDrawer />
            <ProfileDropdown />
          </div>
        </Header>
        <Main className='flex flex-col gap-4 sm:gap-6'>
          <div>
            <Skeleton className='mb-2 h-7 w-32' />
            <Skeleton className='h-4 w-56' />
          </div>
          <div className='grid grid-cols-3 gap-3'>
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className='h-[80px] w-full rounded-xl' />
            ))}
          </div>
          <Skeleton className='h-[300px] w-full rounded-xl' />
        </Main>
      </>
    )
  }

  const pendingInvoices = invoices.filter(
    (inv) => inv.status === 'pending' || inv.status === 'overdue'
  )
  const paidInvoices = invoices.filter((inv) => inv.status === 'paid')
  const totalPaid = paidInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0)
  const totalPending = pendingInvoices.reduce(
    (sum, inv) => sum + inv.totalAmount,
    0
  )

  return (
    <>
      <Header fixed>
        <Search />
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main className='flex flex-col gap-4 sm:gap-6'>
        {/* Page Header */}
        <div>
          <h2 className='flex items-center gap-2 font-bold text-lg sm:text-2xl tracking-tight'>
            <Receipt className='h-5 w-5 sm:h-6 sm:w-6' />
            Billing
          </h2>
          <p className='text-sm text-muted-foreground'>
            Manage invoices and payment methods
          </p>
        </div>

        {/* Pending Payment Alert */}
        {pendingInvoices.length > 0 && (
          <div className='flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4 dark:border-amber-800/50 dark:bg-amber-950/20'>
            <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/50'>
              <CreditCard className='h-5 w-5 text-amber-600 dark:text-amber-400' />
            </div>
            <div className='min-w-0 flex-1'>
              <p className='font-medium text-sm text-amber-900 dark:text-amber-100'>
                {pendingInvoices.length} unpaid invoice
                {pendingInvoices.length > 1 ? 's' : ''}
              </p>
              <p className='text-xs text-amber-700 dark:text-amber-300'>
                {formatCurrency(totalPending)} total due
              </p>
            </div>
            <Button
              size='sm'
              onClick={() => handlePay(pendingInvoices[0]?.id)}
              className='shrink-0 bg-amber-600 text-xs hover:bg-amber-700'
            >
              Pay Now
            </Button>
          </div>
        )}

        {/* Quick Stats */}
        <div className='grid grid-cols-3 gap-3'>
          <Card>
            <CardContent className='p-3 sm:p-4'>
              <div className='mb-1.5 flex items-center gap-1.5'>
                <Receipt className='h-3.5 w-3.5 text-muted-foreground' />
                <span className='text-[10px] sm:text-xs font-medium text-muted-foreground'>
                  Total
                </span>
              </div>
              <p className='font-bold text-lg sm:text-2xl tabular-nums'>
                {invoices.length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className='p-3 sm:p-4'>
              <div className='mb-1.5 flex items-center gap-1.5'>
                <CheckCircle2 className='h-3.5 w-3.5 text-emerald-500' />
                <span className='text-[10px] sm:text-xs font-medium text-muted-foreground'>
                  Paid
                </span>
              </div>
              <p className='font-bold text-lg sm:text-2xl tabular-nums text-emerald-600 dark:text-emerald-400'>
                {formatCurrency(totalPaid)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className='p-3 sm:p-4'>
              <div className='mb-1.5 flex items-center gap-1.5'>
                <CircleDollarSign className='h-3.5 w-3.5 text-amber-500' />
                <span className='text-[10px] sm:text-xs font-medium text-muted-foreground'>
                  Due
                </span>
              </div>
              <p className='font-bold text-lg sm:text-2xl tabular-nums text-amber-600 dark:text-amber-400'>
                {formatCurrency(totalPending)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue='overview' className='space-y-4'>
          <TabsList className='w-full sm:w-auto'>
            <TabsTrigger value='overview' className='flex-1 sm:flex-none gap-1.5 text-xs sm:text-sm'>
              <FileText className='h-3.5 w-3.5' />
              Overview
            </TabsTrigger>
            <TabsTrigger value='invoices' className='flex-1 sm:flex-none gap-1.5 text-xs sm:text-sm'>
              <CreditCard className='h-3.5 w-3.5' />
              Invoices
            </TabsTrigger>
          </TabsList>

          <TabsContent value='overview' className='space-y-4'>
            <BillingProfileCard />

            {/* Recent Invoices - Mobile Card List */}
            <Card>
              <CardHeader className='pb-3'>
                <CardTitle className='text-base'>Recent Invoices</CardTitle>
              </CardHeader>
              <CardContent className='p-0'>
                <div className='divide-y'>
                  {invoices.slice(0, 5).map((inv) => {
                    const config = statusConfig[inv.status] || statusConfig.cancelled
                    const StatusIcon = config.icon
                    return (
                      <button
                        key={inv.id}
                        onClick={() => handleViewDetails(inv)}
                        className='flex w-full items-center gap-3 p-3 sm:p-4 text-left transition-colors hover:bg-muted/50'
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${config.bg}`}
                        >
                          <StatusIcon className={`h-4 w-4 ${config.color}`} />
                        </div>
                        <div className='min-w-0 flex-1'>
                          <div className='flex items-center gap-2'>
                            <p className='truncate text-sm font-medium'>
                              {inv.invoiceNumber}
                            </p>
                            <Badge
                              variant='outline'
                              className='text-[10px] px-1.5 py-0'
                            >
                              {inv.status}
                            </Badge>
                          </div>
                          <p className='text-xs text-muted-foreground'>
                            {new Date(inv.issueDate).toLocaleDateString(
                              'en-US',
                              { month: 'short', day: 'numeric', year: 'numeric' }
                            )}
                          </p>
                        </div>
                        <div className='flex items-center gap-2'>
                          <span className='font-semibold text-sm tabular-nums'>
                            {formatCurrency(inv.totalAmount, inv.currency)}
                          </span>
                          <ChevronRight className='h-4 w-4 text-muted-foreground' />
                        </div>
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='invoices'>
            {/* Mobile Invoice List */}
            <div className='space-y-3 sm:hidden'>
              {invoices.map((inv) => {
                const config = statusConfig[inv.status] || statusConfig.cancelled
                const StatusIcon = config.icon
                return (
                  <Card key={inv.id} className='overflow-hidden'>
                    <CardContent className='p-3'>
                      <div className='flex items-start gap-3'>
                        <div
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${config.bg}`}
                        >
                          <StatusIcon className={`h-4 w-4 ${config.color}`} />
                        </div>
                        <div className='min-w-0 flex-1'>
                          <div className='flex items-center justify-between'>
                            <p className='font-medium text-sm'>
                              {inv.invoiceNumber}
                            </p>
                            <Badge
                              variant='outline'
                              className='text-[10px] px-1.5 py-0 capitalize'
                            >
                              {inv.status}
                            </Badge>
                          </div>
                          <p className='mt-0.5 text-xs text-muted-foreground'>
                            {inv.description}
                          </p>
                          <div className='mt-2 flex items-center justify-between'>
                            <p className='font-bold text-base tabular-nums'>
                              {formatCurrency(inv.totalAmount, inv.currency)}
                            </p>
                            <div className='flex items-center gap-1'>
                              <Button
                                variant='ghost'
                                size='icon'
                                className='h-8 w-8'
                                onClick={() => handleViewDetails(inv)}
                              >
                                <Eye className='h-4 w-4' />
                              </Button>
                              <Button
                                variant='ghost'
                                size='icon'
                                className='h-8 w-8'
                                onClick={() => handleDownload(inv.id)}
                              >
                                <Download className='h-4 w-4' />
                              </Button>
                              {inv.status !== 'paid' &&
                                inv.status !== 'cancelled' && (
                                  <Button
                                    size='sm'
                                    className='h-8 text-xs'
                                    onClick={() => handlePay(inv.id)}
                                  >
                                    Pay
                                  </Button>
                                )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Desktop Table */}
            <Card className='hidden sm:block'>
              <CardHeader className='pb-3'>
                <div className='flex items-center justify-between'>
                  <CardTitle className='text-base'>Invoice History</CardTitle>
                  <button
                    onClick={() => {
                      const firstInvoice = invoices[0]
                      if (firstInvoice) handleDownload(firstInvoice.id)
                    }}
                    className='flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground'
                  >
                    <Download className='h-3.5 w-3.5' />
                    Export
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <InvoiceTable
                  data={invoices}
                  onViewDetails={handleViewDetails}
                  onDownload={handleDownload}
                  onPay={handlePay}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Main>

      <InvoiceDetailDialog
        invoice={selectedInvoice}
        open={detailDialogOpen}
        onOpenChange={setDetailDialogOpen}
        onDownload={handleDownload}
        onPay={handlePay}
      />
    </>
  )
}
