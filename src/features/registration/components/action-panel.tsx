import {
  Mail,
  FileText,
  CreditCard,
  HeadphonesIcon,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRegistration } from '@/context/registration-context'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { PendingAction } from '@/features/registration/data/schema'

const actionIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  verify_email: Mail,
  upload_document: FileText,
  pay_balance: CreditCard,
  contact_support: HeadphonesIcon,
}

const priorityConfig: Record<
  string,
  { label: string; dotColor: string; bg: string }
> = {
  high: {
    label: 'High',
    dotColor: 'bg-red-500',
    bg: 'bg-red-50 dark:bg-red-950/20',
  },
  medium: {
    label: 'Medium',
    dotColor: 'bg-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-950/20',
  },
  low: {
    label: 'Low',
    dotColor: 'bg-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-950/20',
  },
}

export function ActionPanel() {
  const { registrationDetails, isLoading, resendVerification, contactSupport } =
    useRegistration()

  if (isLoading || !registrationDetails) {
    return null
  }

  const pendingActions = registrationDetails.pendingActions

  if (pendingActions.length === 0) {
    return (
      <Card>
        <CardContent className='flex flex-col items-center justify-center py-10 text-center'>
          <div className='mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/30'>
            <CheckCircle2 className='h-6 w-6 text-emerald-500' />
          </div>
          <p className='font-semibold text-sm'>All Caught Up!</p>
          <p className='mt-1 text-xs text-muted-foreground'>
            No pending actions. Your account is in good standing.
          </p>
        </CardContent>
      </Card>
    )
  }

  const handleAction = (action: PendingAction) => {
    switch (action.type) {
      case 'verify_email':
        resendVerification()
        break
      case 'contact_support':
        contactSupport()
        break
      case 'pay_balance':
        window.location.href = '/billing'
        break
      case 'upload_document':
        window.location.href = '/documents'
        break
    }
  }

  return (
    <Card>
      <CardHeader className='pb-3'>
        <CardTitle className='flex items-center gap-2 text-base'>
          Pending Actions
          <Badge variant='secondary' className='text-[10px] px-1.5'>
            {pendingActions.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className='p-0'>
        <div className='divide-y'>
          {pendingActions.map((action) => {
            const Icon = actionIcons[action.type] || AlertCircle
            const priority = priorityConfig[action.priority] || priorityConfig.medium

            return (
              <button
                key={action.id}
                onClick={() => handleAction(action)}
                className='flex w-full items-start gap-3 p-3 sm:p-4 text-left transition-colors hover:bg-muted/50'
              >
                <div
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                    priority.bg
                  )}
                >
                  <Icon className='h-4 w-4' />
                </div>
                <div className='min-w-0 flex-1'>
                  <div className='flex items-center gap-2'>
                    <p className='truncate text-sm font-medium'>
                      {action.title}
                    </p>
                    <div className='flex items-center gap-1'>
                      <div
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          priority.dotColor
                        )}
                      />
                      <span className='text-[10px] text-muted-foreground'>
                        {priority.label}
                      </span>
                    </div>
                  </div>
                  <p className='mt-0.5 text-xs text-muted-foreground line-clamp-2'>
                    {action.description}
                  </p>
                  {action.deadline && (
                    <p className='mt-1 text-[10px] text-muted-foreground'>
                      Due:{' '}
                      {new Date(action.deadline).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  )}
                </div>
                <ChevronRight className='mt-0.5 h-4 w-4 shrink-0 text-muted-foreground' />
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
