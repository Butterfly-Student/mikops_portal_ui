import { Download, CreditCard } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { Invoice } from '@/features/billing/data/schema'

interface InvoiceDetailDialogProps {
  invoice: Invoice | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onDownload: (invoiceId: string) => void
  onPay: (invoiceId: string) => void
}

export function InvoiceDetailDialog({
  invoice,
  open,
  onOpenChange,
  onDownload,
  onPay,
}: InvoiceDetailDialogProps) {
  if (!invoice) return null

  const formatDate = (date: Date | null) => {
    if (!date) return '-'
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const statusColors: Record<string, string> = {
    paid: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    pending: 'bg-amber-100 text-amber-900 border-amber-200',
    overdue: 'bg-red-100 text-red-900 border-red-200',
    cancelled: 'bg-neutral-100 text-neutral-900 border-neutral-200',
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-2xl'>
        <DialogHeader>
          <div className='flex items-center justify-between'>
            <div>
              <DialogTitle className='text-xl'>
                {invoice.invoiceNumber}
              </DialogTitle>
              <DialogDescription>{invoice.description}</DialogDescription>
            </div>
            <Badge variant='outline' className={statusColors[invoice.status]}>
              {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
            </Badge>
          </div>
        </DialogHeader>

        <div className='space-y-6'>
          {/* Invoice Info Cards */}
          <div className='grid grid-cols-2 gap-4'>
            <Card>
              <CardContent className='pt-4'>
                <div className='text-sm text-muted-foreground'>Issue Date</div>
                <div className='font-medium'>
                  {formatDate(invoice.issueDate)}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className='pt-4'>
                <div className='text-sm text-muted-foreground'>Due Date</div>
                <div className='font-medium'>{formatDate(invoice.dueDate)}</div>
              </CardContent>
            </Card>
            {invoice.paidDate && (
              <Card>
                <CardContent className='pt-4'>
                  <div className='text-sm text-muted-foreground'>Paid Date</div>
                  <div className='font-medium'>
                    {formatDate(invoice.paidDate)}
                  </div>
                </CardContent>
              </Card>
            )}
            <Card>
              <CardContent className='pt-4'>
                <div className='text-sm text-muted-foreground'>Amount</div>
                <div className='font-bold text-2xl'>
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: invoice.currency || 'USD',
                  }).format(invoice.totalAmount)}
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Line Items */}
          <div>
            <h4 className='mb-3 font-medium'>Line Items</h4>
            <div className='rounded-md border'>
              <table className='w-full'>
                <thead>
                  <tr className='border-b bg-muted/50'>
                    <th className='h-10 px-4 text-left align-middle font-medium text-muted-foreground'>
                      Description
                    </th>
                    <th className='h-10 px-4 text-right align-middle font-medium text-muted-foreground'>
                      Qty
                    </th>
                    <th className='h-10 px-4 text-right align-middle font-medium text-muted-foreground'>
                      Unit Price
                    </th>
                    <th className='h-10 px-4 text-right align-middle font-medium text-muted-foreground'>
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item) => (
                    <tr key={item.id} className='border-b'>
                      <td className='p-4'>{item.description}</td>
                      <td className='p-4 text-right'>{item.quantity}</td>
                      <td className='p-4 text-right'>
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: invoice.currency || 'USD',
                        }).format(item.unitPrice)}
                      </td>
                      <td className='p-4 text-right font-medium'>
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: invoice.currency || 'USD',
                        }).format(item.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className='border-t bg-muted/50'>
                    <td colSpan={3} className='p-4 text-right font-medium'>
                      Subtotal
                    </td>
                    <td className='p-4 text-right font-medium'>
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: invoice.currency || 'USD',
                      }).format(invoice.amount)}
                    </td>
                  </tr>
                  {invoice.taxAmount > 0 && (
                    <tr>
                      <td
                        colSpan={3}
                        className='p-4 text-right text-muted-foreground'
                      >
                        Tax
                      </td>
                      <td className='p-4 text-right text-muted-foreground'>
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: invoice.currency || 'USD',
                        }).format(invoice.taxAmount)}
                      </td>
                    </tr>
                  )}
                  <tr className='border-t bg-muted'>
                    <td colSpan={3} className='p-4 text-right font-bold'>
                      Total
                    </td>
                    <td className='p-4 text-right font-bold text-lg'>
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: invoice.currency || 'USD',
                      }).format(invoice.totalAmount)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>

        <DialogFooter className='flex gap-2'>
          <Button variant='outline' onClick={() => onDownload(invoice.id)}>
            <Download className='mr-2 h-4 w-4' />
            Download PDF
          </Button>
          {invoice.status !== 'paid' && (
            <Button onClick={() => onPay(invoice.id)}>
              <CreditCard className='mr-2 h-4 w-4' />
              Pay Now
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
