import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  Mail,
  CreditCard,
  HeadphonesIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRegistration } from '@/context/registration-context'
import { Button } from '@/components/ui/button'

export function StatusBanner() {
  const {
    accountStatus,
    registrationDetails,
    resendVerification,
    contactSupport,
    isLoading,
  } = useRegistration()

  if (isLoading || !accountStatus) {
    return null
  }

  const statusConfig = {
    active: {
      icon: CheckCircle2,
      title: 'Account Active',
      description: 'Your account is in good standing and fully functional.',
      border: 'border-emerald-200 dark:border-emerald-800/50',
      bg: 'bg-emerald-50/80 dark:bg-emerald-950/20',
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      titleColor: 'text-emerald-900 dark:text-emerald-100',
      descColor: 'text-emerald-700 dark:text-emerald-300',
      actions: (
        <Button
          variant='outline'
          size='sm'
          className='text-xs'
          onClick={() => (window.location.href = '/')}
        >
          Go to Dashboard
        </Button>
      ),
    },
    pending: {
      icon: Clock,
      title: 'Verification Pending',
      description:
        'Complete the verification steps below to activate your account.',
      border: 'border-amber-200 dark:border-amber-800/50',
      bg: 'bg-amber-50/80 dark:bg-amber-950/20',
      iconBg: 'bg-amber-100 dark:bg-amber-900/50',
      iconColor: 'text-amber-600 dark:text-amber-400',
      titleColor: 'text-amber-900 dark:text-amber-100',
      descColor: 'text-amber-700 dark:text-amber-300',
      actions: (
        <Button
          variant='outline'
          size='sm'
          className='text-xs'
          onClick={resendVerification}
          disabled={isLoading}
        >
          <Mail className='mr-1.5 h-3.5 w-3.5' />
          Resend Verification
        </Button>
      ),
    },
    suspended: {
      icon: AlertTriangle,
      title: 'Account Suspended',
      description:
        registrationDetails?.suspension?.reason ||
        'Your account access has been temporarily suspended.',
      border: 'border-red-200 dark:border-red-800/50',
      bg: 'bg-red-50/80 dark:bg-red-950/20',
      iconBg: 'bg-red-100 dark:bg-red-900/50',
      iconColor: 'text-red-600 dark:text-red-400',
      titleColor: 'text-red-900 dark:text-red-100',
      descColor: 'text-red-700 dark:text-red-300',
      actions: (
        <div className='flex flex-wrap gap-2'>
          <Button
            variant='outline'
            size='sm'
            className='text-xs'
            onClick={contactSupport}
          >
            <HeadphonesIcon className='mr-1.5 h-3.5 w-3.5' />
            Support
          </Button>
          <Button
            size='sm'
            className='bg-red-600 text-xs hover:bg-red-700'
            onClick={() => (window.location.href = '/billing')}
          >
            <CreditCard className='mr-1.5 h-3.5 w-3.5' />
            Pay Balance
          </Button>
        </div>
      ),
    },
  }

  const config = statusConfig[accountStatus]
  const Icon = config.icon

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-xl border p-3 sm:p-4',
        config.border,
        config.bg
      )}
    >
      <div
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
          config.iconBg
        )}
      >
        <Icon className={cn('h-5 w-5', config.iconColor)} />
      </div>
      <div className='min-w-0 flex-1 space-y-2'>
        <div>
          <p className={cn('font-semibold text-sm sm:text-base', config.titleColor)}>
            {config.title}
          </p>
          <p className={cn('mt-0.5 text-xs sm:text-sm', config.descColor)}>
            {config.description}
          </p>
        </div>
        {config.actions}
      </div>
    </div>
  )
}
