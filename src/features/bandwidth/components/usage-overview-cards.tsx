import { Activity, TrendingUp, TrendingDown, Wifi } from 'lucide-react'
import { useBandwidth } from '@/context/bandwidth-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { formatBytes } from '@/features/bandwidth/data/schema'

export function UsageOverviewCards() {
  const { currentUsage, stats, isLoading } = useBandwidth()

  if (isLoading || !currentUsage) {
    return (
      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className='h-[140px] w-full' />
        ))}
      </div>
    )
  }

  return (
    <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {/* Today's Usage */}
      <Card>
        <CardHeader className='flex flex-row items-center justify-between pb-2'>
          <CardTitle className='font-medium text-sm'>Today's Usage</CardTitle>
          <Activity className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='font-bold text-2xl'>
            {formatBytes(currentUsage.today.total)}
          </div>
          <div className='mt-1 flex items-center gap-2 text-xs text-muted-foreground'>
            <span className='flex items-center gap-1'>
              <TrendingDown className='h-3 w-3 text-blue-500' />
              {formatBytes(currentUsage.today.rx)}
            </span>
            <span className='flex items-center gap-1'>
              <TrendingUp className='h-3 w-3 text-emerald-500' />
              {formatBytes(currentUsage.today.tx)}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Usage */}
      <Card>
        <CardHeader className='flex flex-row items-center justify-between pb-2'>
          <CardTitle className='font-medium text-sm'>Monthly Usage</CardTitle>
          <Wifi className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='font-bold text-2xl'>
            {formatBytes(currentUsage.thisMonth.total)}
          </div>
          <div className='mt-2 h-2 w-full overflow-hidden rounded-full bg-muted'>
            <div
              className='h-full rounded-full bg-primary'
              style={{
                width: `${Math.min(currentUsage.percentageUsed, 100)}%`,
              }}
            />
          </div>
          <p className='mt-2 text-xs text-muted-foreground'>
            {currentUsage.percentageUsed.toFixed(1)}% of{' '}
            {currentUsage.planLimit}GB used
          </p>
        </CardContent>
      </Card>

      {/* Average Daily */}
      <Card>
        <CardHeader className='flex flex-row items-center justify-between pb-2'>
          <CardTitle className='font-medium text-sm'>Average Daily</CardTitle>
          <TrendingUp className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='font-bold text-2xl'>
            {stats ? formatBytes(stats.averageDaily) : '-'}
          </div>
          <p className='mt-1 text-xs text-muted-foreground'>
            {stats?.daysRemaining} days remaining
          </p>
        </CardContent>
      </Card>

      {/* Projected */}
      <Card>
        <CardHeader className='flex flex-row items-center justify-between pb-2'>
          <CardTitle className='font-medium text-sm'>Projected EOM</CardTitle>
          <Activity className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='font-bold text-2xl'>
            {stats ? `${stats.projectedUsage} GB` : '-'}
          </div>
          <p className='mt-1 text-xs text-muted-foreground'>
            Based on current trends
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
