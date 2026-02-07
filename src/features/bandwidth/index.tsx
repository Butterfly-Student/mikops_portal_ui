import { useEffect } from 'react'
import {
  RefreshCw,
  Activity,
  ArrowDownToLine,
  ArrowUpFromLine,
  Gauge,
  Calendar,
  TrendingUp,
} from 'lucide-react'
import { useBandwidth } from '@/context/bandwidth-context'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { formatBytes } from './data/schema'
import { ChartTypeToggle } from './components/chart-type-toggle'
import { TimeRangeSelector } from './components/time-range-selector'
import { UsageChart } from './components/usage-chart'
import { RealtimeTraffic } from './components/realtime-traffic'

export function Bandwidth() {
  const {
    fetchUsageData,
    selectedTimeRange,
    isLoading,
    currentUsage,
    stats,
  } = useBandwidth()

  useEffect(() => {
    fetchUsageData(selectedTimeRange)
  }, [fetchUsageData, selectedTimeRange])

  if (isLoading && !currentUsage) {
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
          <div className='grid gap-3 grid-cols-2 lg:grid-cols-4'>
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className='h-[100px] w-full rounded-xl' />
            ))}
          </div>
          <Skeleton className='h-[320px] w-full rounded-xl' />
          <Skeleton className='h-[400px] w-full rounded-xl' />
        </Main>
      </>
    )
  }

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
        <div className='flex items-center justify-between'>
          <div>
            <h2 className='flex items-center gap-2 font-bold text-lg sm:text-2xl tracking-tight'>
              <Activity className='h-5 w-5 sm:h-6 sm:w-6' />
              Bandwidth Usage
            </h2>
            <p className='text-sm text-muted-foreground'>
              Monitor your network traffic and data consumption
            </p>
          </div>
          <button
            onClick={() => fetchUsageData(selectedTimeRange)}
            disabled={isLoading}
            className='flex h-9 w-9 items-center justify-center rounded-lg border border-input transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-50'
          >
            <RefreshCw
              className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
            />
          </button>
        </div>

        {/* Quick Stats - Mobile Optimized Grid */}
        {currentUsage && (
          <div className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
            {/* Today's Usage */}
            <Card className='overflow-hidden'>
              <CardContent className='p-3 sm:p-4'>
                <div className='mb-2 flex items-center justify-between'>
                  <span className='text-xs font-medium text-muted-foreground'>
                    Today
                  </span>
                  <Calendar className='h-3.5 w-3.5 text-muted-foreground' />
                </div>
                <p className='font-bold text-lg sm:text-2xl tabular-nums'>
                  {formatBytes(currentUsage.today.total)}
                </p>
                <div className='mt-1.5 flex items-center gap-2 text-[10px] sm:text-xs'>
                  <span className='flex items-center gap-0.5 text-blue-500'>
                    <ArrowDownToLine className='h-3 w-3' />
                    {formatBytes(currentUsage.today.rx)}
                  </span>
                  <span className='flex items-center gap-0.5 text-emerald-500'>
                    <ArrowUpFromLine className='h-3 w-3' />
                    {formatBytes(currentUsage.today.tx)}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Monthly Usage with progress */}
            <Card className='overflow-hidden'>
              <CardContent className='p-3 sm:p-4'>
                <div className='mb-2 flex items-center justify-between'>
                  <span className='text-xs font-medium text-muted-foreground'>
                    This Month
                  </span>
                  <Gauge className='h-3.5 w-3.5 text-muted-foreground' />
                </div>
                <p className='font-bold text-lg sm:text-2xl tabular-nums'>
                  {formatBytes(currentUsage.thisMonth.total)}
                </p>
                <div className='mt-1.5'>
                  <div className='h-1.5 w-full overflow-hidden rounded-full bg-muted'>
                    <div
                      className='h-full rounded-full bg-primary transition-all duration-500'
                      style={{
                        width: `${Math.min(currentUsage.percentageUsed, 100)}%`,
                      }}
                    />
                  </div>
                  <p className='mt-1 text-[10px] sm:text-xs text-muted-foreground'>
                    {currentUsage.percentageUsed.toFixed(0)}% of{' '}
                    {currentUsage.planLimit} GB
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Average Daily */}
            <Card className='overflow-hidden'>
              <CardContent className='p-3 sm:p-4'>
                <div className='mb-2 flex items-center justify-between'>
                  <span className='text-xs font-medium text-muted-foreground'>
                    Avg. Daily
                  </span>
                  <TrendingUp className='h-3.5 w-3.5 text-muted-foreground' />
                </div>
                <p className='font-bold text-lg sm:text-2xl tabular-nums'>
                  {stats ? formatBytes(stats.averageDaily) : '-'}
                </p>
                <p className='mt-1 text-[10px] sm:text-xs text-muted-foreground'>
                  {stats?.daysRemaining} days left
                </p>
              </CardContent>
            </Card>

            {/* Projected */}
            <Card className='overflow-hidden'>
              <CardContent className='p-3 sm:p-4'>
                <div className='mb-2 flex items-center justify-between'>
                  <span className='text-xs font-medium text-muted-foreground'>
                    Projected
                  </span>
                  <Activity className='h-3.5 w-3.5 text-muted-foreground' />
                </div>
                <p className='font-bold text-lg sm:text-2xl tabular-nums'>
                  {stats ? `${stats.projectedUsage} GB` : '-'}
                </p>
                <p className='mt-1 text-[10px] sm:text-xs text-muted-foreground'>
                  End of month est.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Real-Time Traffic Monitor */}
        <RealtimeTraffic />

        {/* Historical Usage Section */}
        <Card>
          <CardHeader className='pb-3'>
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <CardTitle className='text-base'>Historical Usage</CardTitle>
                <CardDescription className='text-xs'>
                  View your data trends over time
                </CardDescription>
              </div>
              <div className='flex items-center gap-2'>
                <ChartTypeToggle />
              </div>
            </div>
          </CardHeader>
          <CardContent className='space-y-4'>
            <TimeRangeSelector />
            <UsageChart />
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
