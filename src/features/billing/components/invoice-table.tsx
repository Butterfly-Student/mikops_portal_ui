'use client'

import { useState } from 'react'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
  SortingState,
  VisibilityState,
  ColumnFiltersState,
} from '@tanstack/react-table'
import { ChevronDown, Download, Filter } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Invoice } from '@/features/billing/data/schema'

interface InvoiceTableProps {
  data: Invoice[]
  onViewDetails: (invoice: Invoice) => void
  onDownload: (invoiceId: string) => void
  onPay: (invoiceId: string) => void
}

export function InvoiceTable({
  data,
  onViewDetails,
  onDownload,
  onPay,
}: InvoiceTableProps) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})

  const columns: ColumnDef<Invoice>[] = [
    {
      accessorKey: 'invoiceNumber',
      header: 'Invoice',
      cell: ({ row }) => (
        <div className='font-medium'>{row.getValue('invoiceNumber')}</div>
      ),
    },
    {
      accessorKey: 'issueDate',
      header: 'Date',
      cell: ({ row }) => {
        const date = new Date(row.getValue('issueDate'))
        return (
          <div className='text-muted-foreground'>
            {date.toLocaleDateString()}
          </div>
        )
      },
    },
    {
      accessorKey: 'dueDate',
      header: 'Due Date',
      cell: ({ row }) => {
        const date = new Date(row.getValue('dueDate'))
        return (
          <div className='text-muted-foreground'>
            {date.toLocaleDateString()}
          </div>
        )
      },
    },
    {
      accessorKey: 'amount',
      header: () => <div className='text-right'>Amount</div>,
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue('amount'))
        return (
          <div className='text-right font-medium'>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: row.original.currency || 'USD',
            }).format(amount)}
          </div>
        )
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const status = row.getValue('status') as string
        const colors: Record<string, string> = {
          paid: 'bg-emerald-100 text-emerald-900 border-emerald-200',
          pending: 'bg-amber-100 text-amber-900 border-amber-200',
          overdue: 'bg-red-100 text-red-900 border-red-200',
          cancelled: 'bg-neutral-100 text-neutral-900 border-neutral-200',
        }
        return (
          <Badge
            variant='outline'
            className={colors[status] || 'bg-neutral-100'}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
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
          <div className='flex items-center gap-1'>
            <Button
              variant='ghost'
              size='icon'
              onClick={() => onViewDetails(invoice)}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='16'
                height='16'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <path d='M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z' />
                <circle cx='12' cy='12' r='3' />
              </svg>
            </Button>
            <Button
              variant='ghost'
              size='icon'
              onClick={() => onDownload(invoice.id)}
            >
              <Download className='h-4 w-4' />
            </Button>
            {invoice.status !== 'paid' && (
              <Button
                variant='ghost'
                size='icon'
                onClick={() => onPay(invoice.id)}
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='16'
                  height='16'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <rect width='20' height='14' x='2' y='5' rx='2' />
                  <line x1='2' x2='22' y1='10' y2='10' />
                </svg>
              </Button>
            )}
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  const statusFilters = ['paid', 'pending', 'overdue', 'cancelled']

  return (
    <div className='space-y-4'>
      {/* Filters */}
      <div className='flex flex-wrap items-center gap-2'>
        <div className='relative max-w-sm flex-1'>
          <Input
            placeholder='Search invoices...'
            value={
              (table.getColumn('invoiceNumber')?.getFilterValue() as string) ??
              ''
            }
            onChange={(event) =>
              table
                .getColumn('invoiceNumber')
                ?.setFilterValue(event.target.value)
            }
            className='pl-8'
          />
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='absolute top-2.5 left-2.5 text-muted-foreground'
          >
            <circle cx='11' cy='11' r='8' />
            <path d='m21 21-4.3-4.3' />
          </svg>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant='outline' size='sm'>
              <Filter className='mr-2 h-4 w-4' />
              Filter Status
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            {statusFilters.map((status) => (
              <DropdownMenuCheckboxItem
                key={status}
                checked={table.getColumn('status')?.getFilterValue() === status}
                onCheckedChange={(checked) => {
                  if (checked) {
                    table.getColumn('status')?.setFilterValue(status)
                  } else {
                    table.getColumn('status')?.setFilterValue(undefined)
                  }
                }}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant='outline' size='sm'>
              Columns
              <ChevronDown className='ml-2 h-4 w-4' />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  className='capitalize'
                  checked={column.getIsVisible()}
                  onCheckedChange={(value) => column.toggleVisibility(!!value)}
                >
                  {column.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant='outline'
          size='sm'
          onClick={() => {
            table.getColumn('invoiceNumber')?.setFilterValue('')
            table.getColumn('status')?.setFilterValue(undefined)
          }}
        >
          Reset
        </Button>
      </div>

      {/* Table */}
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center'
                >
                  No invoices found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className='flex items-center justify-between px-2'>
        <div className='flex items-center gap-2'>
          <p className='text-sm text-muted-foreground'>
            Page {table.getState().pagination.pageIndex + 1} of{' '}
            {table.getPageCount()}
          </p>
        </div>
        <div className='flex items-center gap-2'>
          <Button
            variant='outline'
            size='sm'
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant='outline'
            size='sm'
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
