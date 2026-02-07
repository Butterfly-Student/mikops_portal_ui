import { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown, Eye, Download, CreditCard } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Invoice, InvoiceStatus } from '@/features/billing/data/schema'

const statusColors: Record<InvoiceStatus, string> = {
  paid: 'bg-emerald-100 text-emerald-900 border-emerald-200 hover:bg-emerald-200',
  pending: 'bg-amber-100 text-amber-900 border-amber-200 hover:bg-amber-200',
  overdue: 'bg-red-100 text-red-900 border-red-200 hover:bg-red-200',
  cancelled:
    'bg-neutral-100 text-neutral-900 border-neutral-200 hover:bg-neutral-200',
}

const statusLabels: Record<InvoiceStatus, string> = {
  paid: 'Paid',
  pending: 'Pending',
  overdue: 'Overdue',
  cancelled: 'Cancelled',
}

export const invoiceColumns: ColumnDef<Invoice>[] = [
  {
    accessorKey: 'invoiceNumber',
    header: ({ column }) => {
      return (
        <Button
          variant='ghost'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className='p-0 hover:bg-transparent'
        >
          Invoice
          <ArrowUpDown className='ml-2 h-4 w-4' />
        </Button>
      )
    },
    cell: ({ row }) => {
      return <div className='font-medium'>{row.getValue('invoiceNumber')}</div>
    },
  },
  {
    accessorKey: 'issueDate',
    header: ({ column }) => {
      return (
        <Button
          variant='ghost'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className='p-0 hover:bg-transparent'
        >
          Date
          <ArrowUpDown className='ml-2 h-4 w-4' />
        </Button>
      )
    },
    cell: ({ row }) => {
      const date = new Date(row.getValue('issueDate'))
      return (
        <div className='text-muted-foreground'>
          {date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </div>
      )
    },
  },
  {
    accessorKey: 'amount',
    header: ({ column }) => {
      return (
        <div className='text-right'>
          <Button
            variant='ghost'
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            className='p-0 hover:bg-transparent'
          >
            Amount
            <ArrowUpDown className='ml-2 h-4 w-4' />
          </Button>
        </div>
      )
    },
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('amount'))
      const currency = row.original.currency || 'USD'
      return (
        <div className='text-right font-medium'>
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
          }).format(amount)}
        </div>
      )
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as InvoiceStatus
      return (
        <Badge variant='outline' className={statusColors[status]}>
          {statusLabels[status]}
        </Badge>
      )
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      const invoice = row.original
      return (
        <div className='flex items-center gap-2'>
          <Button
            variant='ghost'
            size='icon'
            onClick={() => {
              // View details action - will be handled by parent
              console.log('View invoice:', invoice.id)
            }}
          >
            <Eye className='h-4 w-4' />
            <span className='sr-only'>View</span>
          </Button>
          <Button
            variant='ghost'
            size='icon'
            onClick={() => {
              // Download action - will be handled by parent
              console.log('Download invoice:', invoice.id)
            }}
          >
            <Download className='h-4 w-4' />
            <span className='sr-only'>Download</span>
          </Button>
          {invoice.status !== 'paid' && (
            <Button
              variant='ghost'
              size='icon'
              onClick={() => {
                // Pay action - will be handled by parent
                console.log('Pay invoice:', invoice.id)
              }}
            >
              <CreditCard className='h-4 w-4' />
              <span className='sr-only'>Pay</span>
            </Button>
          )}
        </div>
      )
    },
  },
]
