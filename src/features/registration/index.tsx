import { useEffect } from 'react'
import { User, Mail, Calendar, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRegistration } from '@/context/registration-context'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { ActionPanel } from './components/action-panel'
import { StatusBanner } from './components/status-banner'
import { StatusTimeline } from './components/status-timeline'

export function Registration() {
  const {
    fetchRegistrationStatus,
    registrationDetails,
    accountStatus,
    isLoading,
  } = useRegistration()

  useEffect(() => {
    fetchRegistrationStatus()
  }, [fetchRegistrationStatus])

  if (isLoading && !registrationDetails) {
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
            <Skeleton className='mb-2 h-7 w-40' />
            <Skeleton className='h-4 w-56' />
          </div>
          <Skeleton className='h-[120px] w-full rounded-xl' />
          <div className='grid grid-cols-2 gap-3'>
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className='h-[70px] w-full rounded-xl' />
            ))}
          </div>
          <Skeleton className='h-[250px] w-full rounded-xl' />
        </Main>
      </>
    )
  }

  const statusColors: Record<string, { text: string; bg: string }> = {
    active: {
      text: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    },
    pending: {
      text: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/30',
    },
    suspended: {
      text: 'text-red-600 dark:text-red-400',
      bg: 'bg-red-50 dark:bg-red-950/30',
    },
  }

  const currentStatusColors = statusColors[accountStatus || 'pending']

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
            <Shield className='h-5 w-5 sm:h-6 sm:w-6' />
            Account Status
          </h2>
          <p className='text-sm text-muted-foreground'>
            Registration and account information
          </p>
        </div>

        {/* Status Banner */}
        <StatusBanner />

        {/* Account Info Grid */}
        {registrationDetails && (
          <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
            <Card>
              <CardContent className='flex items-center gap-2.5 p-3'>
                <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted'>
                  <User className='h-4 w-4 text-muted-foreground' />
                </div>
                <div className='min-w-0'>
                  <p className='text-[10px] sm:text-xs text-muted-foreground'>
                    Customer
                  </p>
                  <p className='truncate text-sm font-medium'>
                    {registrationDetails.customerName}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className='flex items-center gap-2.5 p-3'>
                <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted'>
                  <Mail className='h-4 w-4 text-muted-foreground' />
                </div>
                <div className='min-w-0'>
                  <p className='text-[10px] sm:text-xs text-muted-foreground'>
                    Email
                  </p>
                  <p className='truncate text-sm font-medium'>
                    {registrationDetails.email}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className='flex items-center gap-2.5 p-3'>
                <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted'>
                  <Calendar className='h-4 w-4 text-muted-foreground' />
                </div>
                <div className='min-w-0'>
                  <p className='text-[10px] sm:text-xs text-muted-foreground'>
                    Registered
                  </p>
                  <p className='text-sm font-medium'>
                    {new Date(
                      registrationDetails.registeredAt
                    ).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className='flex items-center gap-2.5 p-3'>
                <div
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                    currentStatusColors.bg
                  )}
                >
                  <Shield
                    className={cn('h-4 w-4', currentStatusColors.text)}
                  />
                </div>
                <div className='min-w-0'>
                  <p className='text-[10px] sm:text-xs text-muted-foreground'>
                    Status
                  </p>
                  <p
                    className={cn(
                      'text-sm font-semibold capitalize',
                      currentStatusColors.text
                    )}
                  >
                    {accountStatus}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Timeline and Actions - Stack on mobile, side-by-side on desktop */}
        <div className='grid gap-4 lg:grid-cols-2'>
          <StatusTimeline />
          <ActionPanel />
        </div>
      </Main>
    </>
  )
}
